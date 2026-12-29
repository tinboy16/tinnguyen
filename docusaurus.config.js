
// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Docusaurus evaluates this config once per locale (build/start) and exposes
// the locale being built through DOCUSAURUS_CURRENT_LOCALE, so site-wide
// metadata such as the <title> suffix can be localized without duplicating
// the whole config file. Defaults to the default locale (vi).
const currentLocale = process.env.DOCUSAURUS_CURRENT_LOCALE ?? 'vi';
const siteTitle =
    currentLocale === 'en'
        ? 'Tín Nguyễn - Documentation Archive'
        : 'Tín Nguyễn - Trang lưu trữ tài liệu';

/** @type {import('@docusaurus/types').Config} */
const config = {
    title: siteTitle,
    favicon: 'img/favicon.ico',

    // Website URL
    url: 'https://docs.tinnguyen.xyz',
    baseUrl: '/',

    // Deployment
    organizationName: 'Tín Nguyễn',
    projectName: 'TinNguyen',
    trailingSlash: false,

    // Broken links
    onBrokenLinks: 'throw',
    onBrokenMarkdownLinks: 'warn',

    // ========================================
    // INTERNATIONALIZATION
    // ========================================
    i18n: {
        defaultLocale: 'vi',
        locales: ['vi', 'en'],

        localeConfigs: {
            vi: {
                label: 'Tiếng Việt',
                direction: 'ltr',
                htmlLang: 'vi-VN',
            },

            en: {
                label: 'English',
                direction: 'ltr',
                htmlLang: 'en-US',
            },
        },
    },

    // ========================================
    // PRESETS
    // ========================================
    presets: [
        [
            'classic',
            /** @type {import('@docusaurus/preset-classic').Options} */
            ({
                docs: {
                    sidebarPath: './sidebars.js',
                    remarkPlugins: [remarkMath],
                    rehypePlugins: [rehypeKatex],
                },

                theme: {
                    customCss: './src/css/custom.scss',
                },
            }),
        ],
    ],

    // ========================================
    // THEME CONFIG
    // ========================================
    themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
        image: 'img/logo.svg',

        // Documentation sidebar
        docs: {
            sidebar: {
                hideable: true,
            },
        },

        // ========================================
        // NAVBAR
        // ========================================
        navbar: {
            title: 'Tín Nguyễn',

            logo: {
                alt: 'Tín Nguyễn Logo',
                src: 'img/logo.svg',
            },

            items: [
                // Documentation
                {
                    type: 'doc',
                    docId: 'intro',
                    position: 'left',
                    label: 'Tài liệu',
                },

                // PC Builder
                {
                    to: '/build-pc',
                    position: 'left',
                    label: 'Build PC',
                },

                // Blog
                {
                    to: '/blog',
                    position: 'left',
                    label: 'Blog',
                },

                // GitHub
                {
                    href: 'https://github.com/tinboy16/',
                    label: 'GitHub',
                    position: 'right',
                },

                // Language switcher
                {
                    type: 'localeDropdown',
                    position: 'right',
                },
            ],
        },

        // ========================================
        // FOOTER
        // ========================================
        footer: {
            style: 'dark',

            links: [
                {
                    title: 'Tài liệu',

                    items: [
                        {
                            label: 'Tài liệu',
                            to: '/docs/intro',
                        },
                    ],
                },

                {
                    title: 'Liên hệ',

                    items: [
                        {
                            label: 'Telegram',
                            href: 'https://t.me/tinnboy',
                        },
                        {
                            label: 'Twitter',
                            href: 'https://twitter.com/NguynThngTn7',
                        },
                    ],
                },

                {
                    title: 'Khác',

                    items: [
                        {
                            label: 'Blog',
                            to: '/blog',
                        },
                        {
                            label: 'GitHub',
                            href: 'https://github.com/tinboy16',
                        },
                    ],
                },
            ],

            copyright: `Copyright © ${new Date().getFullYear()} Tín Nguyễn. All rights reserved.`,
        },

        // ========================================
        // PRISM CODE HIGHLIGHTING
        // ========================================
        prism: {
            theme: prismThemes.github,
            darkTheme: prismThemes.dracula,
        },
    }),

    // ========================================
    // STYLESHEETS
    // ========================================
    stylesheets: [
        {
            href: 'https://cdn.jsdelivr.net/npm/katex@0.13.24/dist/katex.min.css',
            type: 'text/css',

            integrity:
                'sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM',

            crossorigin: 'anonymous',
        },
    ],

    // ========================================
    // PLUGINS
    // ========================================
    plugins: [
        'docusaurus-plugin-sass',

        // Disable used exports optimization
        async function disableUsedExports() {
            return {
                name: 'disable-used-exports',

                configureWebpack() {
                    return {
                        optimization: {
                            usedExports: false,
                        },
                    };
                },
            };
        },

        // Docusaurus 3.0.1's SSR pipeline occasionally writes a stray U+0000
        // byte into the generated HTML when a stream chunk boundary falls inside
        // a multi-byte UTF-8 character (observed as "DỰ \u0000ÁN", "vườn \u0000ươm").
        // Browsers drop the byte so the page still renders, but the HTML source
        // is corrupted. NUL can never be legitimate in HTML, so strip it after
        // the build (byte level, so multi-byte characters stay untouched).
        async function stripNullBytesFromHtml() {
            return {
                name: 'strip-null-bytes-from-html',

                async postBuild({outDir}) {
                    const fs = await import('node:fs');
                    const path = await import('node:path');

                    const cleanFile = (filePath) => {
                        const content = fs.readFileSync(filePath);

                        if (!content.includes(0)) {
                            return 0;
                        }

                        const cleaned = content.filter((byte) => byte !== 0);
                        fs.writeFileSync(filePath, cleaned);

                        return content.length - cleaned.length;
                    };

                    const walk = (dir) => {
                        let removed = 0;

                        for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
                            const entryPath = path.join(dir, entry.name);

                            if (entry.isDirectory()) {
                                removed += walk(entryPath);
                            } else if (entry.name.endsWith('.html')) {
                                removed += cleanFile(entryPath);
                            }
                        }

                        return removed;
                    };

                    const removed = walk(outDir);

                    if (removed > 0) {
                        console.log(
                            `[strip-null-bytes-from-html] removed ${removed} stray NUL byte(s) from generated HTML`,
                        );
                    }
                },
            };
        },

        // Google Analytics
        [
            '@docusaurus/plugin-google-gtag',
            {
                trackingID: 'G-9X3YKECFCL',
                anonymizeIP: true,
            },
        ],
    ],

    // ========================================
    // LOCAL SEARCH
    // ========================================
    themes: [
        [
            require.resolve('@easyops-cn/docusaurus-search-local'),

            /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
            ({
                hashed: true,
                indexBlog: false,
            }),
        ],
    ],
};

export default config;
