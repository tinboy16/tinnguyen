#!/usr/bin/env node
/**
 * `prestart` / `predev` / `prestart:en` guard for this vi/en site.
 *
 * Why it exists
 * -------------
 * Docusaurus 3.0.1 serves ONE locale per dev server, and a dev server only has
 * the routes of its own locale:
 *
 *   npm run start      -> vi (default) at http://localhost:3000/  (no /en/* route!)
 *   npm run start:en   -> en at http://localhost:3001/en/          (no vi route!)
 *
 * Two dev servers must never run at the same time on this project: both write
 * the generated routes/client bundle into the same `.docusaurus/` folder, so
 * the second server silently overwrites the first one's route table and breaks
 * it (the first server then renders "Page Not Found" for its own pages).
 *
 * This script prints the workflow and aborts when a dev server is already
 * listening on port 3000/3001. Use `npm run preview` to test both locales
 * together (it builds all locales and serves them with a single `docusaurus
 * serve` process on http://localhost:3000).
 */
import net from 'node:net';

const DEV_PORTS = [3000, 3001];

// `docusaurus start` binds to `localhost`, which resolves to ::1 on macOS, so
// both families have to be probed.
const PROBE_HOSTS = ['127.0.0.1', '::1'];

function probeHost(port, host) {
    return new Promise((resolve) => {
        const socket = net.connect({port, host});
        socket.setTimeout(500);
        socket.once('connect', () => {
            socket.destroy();
            resolve(true);
        });
        socket.once('timeout', () => {
            socket.destroy();
            resolve(false);
        });
        socket.once('error', () => resolve(false));
    });
}

async function isPortInUse(port) {
    for (const host of PROBE_HOSTS) {
        if (await probeHost(port, host)) {
            return true;
        }
    }
    return false;
}

const busyPorts = [];

for (const port of DEV_PORTS) {
    if (await isPortInUse(port)) {
        busyPorts.push(port);
    }
}

const banner = '─'.repeat(72);

if (busyPorts.length > 0) {
    console.error(`
${banner}
✗ A server is already listening on port ${busyPorts.join(' and ')}.

  Docusaurus dev servers for different locales share the ".docusaurus/" folder
  and overwrite each other's routes, so only ONE dev server may run at a time.

  • Stop the running dev server first (Ctrl+C in its terminal), or
  • run both locales in a production-like way instead:

      npm run preview      # builds vi + en, serves both on http://localhost:3000
${banner}
`);
    process.exit(1);
}

console.log(`
${banner}
ℹ i18n dev modes (default locale: vi, secondary: en)

    npm run start          →  http://localhost:3000/        (Vietnamese only)
    npm run start:en       →  http://localhost:3001/en/     (English only)
    npm run preview        →  http://localhost:3000/  and  /en/   (both, production build)

  In dev, a single locale is served, so /en/* only exists while "start:en" runs.
  Never start two dev servers together (they share .docusaurus/).
${banner}
`);
