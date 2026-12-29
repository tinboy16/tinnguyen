#!/usr/bin/env node
/**
 * End-to-end i18n verification of the *built* site (vi + en).
 *
 * "The build compiled" is not proof that the English routes resolve, so this
 * script starts `docusaurus serve` on a free port and, for both locales,
 * asserts that
 *   - the URL answers HTTP 200 (after following Docusaurus' redirects),
 *   - `<html lang>` is the expected vi-VN / en-US,
 *   - the translated navbar label is applied (Tài liệu vs Documentation),
 *   - the language switcher points to the two non-duplicated counterpart URLs,
 *   - the poisoned URL /en/en/docs/intro still answers 404.
 * It also inspects the build folder itself (both locales must be present).
 *
 * Usage: npm run build && npm run verify:i18n
 */
import {spawn} from 'node:child_process';
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUILD_DIR = path.join(SITE_DIR, 'build');
const CLI = path.join(SITE_DIR, 'node_modules/@docusaurus/core/bin/docusaurus.mjs');

const LOCALES = {
    vi: {lang: 'vi-VN', navLabel: 'Tài liệu'},
    en: {lang: 'en-US', navLabel: 'Documentation'},
};

const PAGES = [
    {name: 'homepage', vi: '/', en: '/en/'},
    {name: 'docs intro', vi: '/docs/intro', en: '/en/docs/intro'},
    {name: 'PC Hardware', vi: '/docs/PC-Hardware', en: '/en/docs/PC-Hardware'},
    {name: 'PC Builder', vi: '/build-pc', en: '/en/build-pc'},
    {name: 'blog', vi: '/blog', en: '/en/blog'},
];

const failures = [];
const rows = [];

const norm = (urlPath) => {
    const pathname = urlPath.split('#')[0].split('?')[0];
    return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
};

function check(ok, message) {
    if (ok) {
        console.log(`   ✓ ${message}`);
    } else {
        failures.push(message);
        console.log(`   ✗ ${message}`);
    }
    return ok;
}

function walkHtml(dir, acc = []) {
    for (const entry of readdirSync(dir)) {
        const full = path.join(dir, entry);
        if (statSync(full).isDirectory()) {
            walkHtml(full, acc);
        } else if (entry.endsWith('.html')) {
            acc.push(full);
        }
    }
    return acc;
}

// ---------------------------------------------------------------------------
// [1/3] build output structure
// ---------------------------------------------------------------------------
console.log('\n[1/3] Build output');

const viIndex = path.join(BUILD_DIR, 'index.html');
const enIndex = path.join(BUILD_DIR, 'en', 'index.html');

if (!existsSync(viIndex)) {
    console.log(`   ✗ ${path.relative(SITE_DIR, viIndex)} is missing — run \`npm run build\` first.`);
    process.exit(1);
}

const viIndexHtml = readFileSync(viIndex, 'utf8');

if (!existsSync(enIndex)) {
    console.log(`   ✗ ${path.relative(SITE_DIR, enIndex)} is missing.`);
    console.log(`
   The build folder contains only ONE locale. That happens when Docusaurus is
   called with --locale (e.g. \`npm run build -- --locale en\`): it wipes build/
   (including build/en/) and writes an un-prefixed site with baseUrl "/".
   Deploying such an output is what makes /en/... URLs return 404.

   Build all locales instead:   npm run build`);
    process.exit(1);
}

check(viIndexHtml.includes('lang="vi-VN"'), 'build/index.html     -> Vietnamese (lang="vi-VN")');
check(
    readFileSync(enIndex, 'utf8').includes('lang="en-US"'),
    'build/en/index.html  -> English (lang="en-US")',
);

const htmlFiles = walkHtml(BUILD_DIR);
const duplicated = htmlFiles.filter((file) => readFileSync(file, 'utf8').includes('/en/en'));
check(duplicated.length === 0, `${htmlFiles.length} HTML files scanned, no "/en/en" prefix found`);

// ---------------------------------------------------------------------------
// [2/3] serve the build
// ---------------------------------------------------------------------------
console.log('\n[2/3] Starting docusaurus serve');

const port = await new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
        const {port: freePort} = probe.address();
        probe.close(() => resolve(freePort));
    });
});

const baseUrl = `http://127.0.0.1:${port}`;
let serverLog = '';
const server = spawn(process.execPath, [CLI, 'serve', '--port', String(port), '--no-open'], {
    cwd: SITE_DIR,
    stdio: ['ignore', 'pipe', 'pipe'],
});
server.stdout.on('data', (chunk) => {
    serverLog += chunk;
});
server.stderr.on('data', (chunk) => {
    serverLog += chunk;
});

async function waitForServer(timeoutMs = 90000) {
    const startedAt = Date.now();
    while (Date.now() - startedAt < timeoutMs) {
        try {
            const res = await fetch(`${baseUrl}/`, {redirect: 'manual'});
            if (res.status < 500) {
                return true;
            }
        } catch {
            // server not up yet
        }
        await new Promise((resolve) => setTimeout(resolve, 250));
    }
    return false;
}

if (!(await waitForServer())) {
    console.log(`   ✗ docusaurus serve did not start on ${baseUrl}`);
    console.log(serverLog.split('\n').slice(-10).join('\n'));
    server.kill('SIGTERM');
    process.exit(1);
}

console.log(`   ✓ serving ${path.relative(SITE_DIR, BUILD_DIR)}/ on ${baseUrl}`);


// ---------------------------------------------------------------------------
// [3/3] URL / locale / switcher checks
// ---------------------------------------------------------------------------
console.log('\n[3/3] HTTP checks (both locales)');

const dropdownRe = /<a[^>]+href="([^"]+)"[^>]*class="dropdown__link[^"]*"[^>]*>([^<]*)<\/a>/g;

for (const page of PAGES) {
    for (const locale of ['vi', 'en']) {
        const requested = page[locale];
        const expectedPair = [norm(page.vi), norm(page.en)].sort();
        const res = await fetch(`${baseUrl}${requested}`, {redirect: 'follow'});
        const html = await res.text();
        const finalPath = norm(new URL(res.url).pathname);
        const links = [...html.matchAll(dropdownRe)].map((m) => norm(m[1])).sort();
        const lang = (html.match(/<html lang="([^"]+)"/) || [, '?'])[1];
        const ok =
            res.status === 200 &&
            finalPath === norm(requested) &&
            html.includes(`<html lang="${LOCALES[locale].lang}"`) &&
            html.includes(LOCALES[locale].navLabel) &&
            JSON.stringify(links) === JSON.stringify(expectedPair) &&
            !html.includes('/en/en');

        rows.push({
            url: requested,
            status: res.status,
            lang,
            switcher: links.join(' | '),
            ok,
        });

        if (!ok) {
            failures.push(
                `${requested} failed (status ${res.status}, final ${finalPath}, lang ${lang}, switcher ${links.join(' | ')})`,
            );
        }
    }
}

// Regression guard: the URL that the old switcher used to produce must not exist.
const poisoned = await fetch(`${baseUrl}/en/en/docs/intro`, {redirect: 'manual'});
check(poisoned.status === 404, `/en/en/docs/intro    -> ${poisoned.status} (must be 404)`);

server.kill('SIGTERM');

console.log('\nReport');
console.log('URL                      | Status | Lang   | Language switcher                        | OK');
console.log('-------------------------+--------+--------+------------------------------------------+----');
for (const row of rows) {
    console.log(
        `${row.url.padEnd(24)} | ${String(row.status).padEnd(6)} | ${row.lang.padEnd(6)} | ${row.switcher.padEnd(40)} | ${row.ok ? ' ✓ ' : ' ✗ '}`,
    );
}

if (failures.length > 0) {
    console.log(`\n${failures.length} check(s) failed:`);
    for (const failure of failures) {
        console.log(`  ✗ ${failure}`);
    }
    process.exit(1);
}

console.log(`\nAll checks passed: ${rows.length} URLs answered HTTP 200 with the expected locale content.`);
process.exit(0);

