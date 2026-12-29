/**
 * Locale-aware pathname helpers, used by the navbar language switcher
 * (`src/theme/NavbarItem/LocaleDropdownNavbarItem`).
 *
 * Why this exists instead of `useAlternatePageUtils()`:
 *
 * Docusaurus 3.0.1 builds the alternate-locale URL in
 * `@docusaurus/theme-common/src/utils/useAlternatePageUtils.ts` like this:
 *
 *   const baseUrlUnlocalized = currentLocale === defaultLocale
 *     ? baseUrl
 *     : baseUrl.replace(`/${currentLocale}/`, '/');
 *   const pathnameSuffix = canonicalPathname.replace(baseUrl, '');
 *   return `${localizedBaseUrl}${pathnameSuffix}`;
 *
 * That logic assumes `siteConfig.baseUrl` already contains the locale prefix,
 * which is only true for a multi-locale build (`docusaurus build`, where the
 * `en` build has `baseUrl: '/en/'`) or for `docusaurus start --locale en`.
 * With `baseUrl: '/'` the `String.replace(baseUrl, '')` call only removes the
 * leading slash, so `/en/docs/intro` keeps the `en/` in the suffix and the
 * switcher returns `/en/en/docs/intro` (and `/en/en/en/...` on every next
 * click). This happens in two real situations:
 *
 *   1. `docusaurus start` (default locale `vi` is served at `/`): the switcher
 *      navigates to `/en/docs/intro`, the dev server only knows the `vi`
 *      routes, the page renders "Page Not Found" while `currentLocale` stays
 *      `vi` and the pathname stays `/en/docs/intro`.
 *   2. `docusaurus build --locale en` (single-locale build): Docusaurus sets
 *      `localizePath: false`, so `siteConfig.baseUrl` stays `/` while
 *      `currentLocale` is `en` and the pathname is `/en/docs/intro`.
 *
 * The helpers below do the same job, but idempotently: strip the baseUrl, strip
 * every known non-default locale prefix (repeatedly, so even already broken
 * URLs such as `/en/en/docs/intro` are healed), then rebuild the URL for the
 * target locale. Running them twice always returns the same URL, therefore a
 * duplicated prefix such as `/en/en/` can never be produced.
 */

/** Normalizes a baseUrl to the canonical `/a/b/` shape. */
export function normalizeBaseUrl(baseUrl) {
    if (!baseUrl) {
        return '/';
    }

    const withLeadingSlash = baseUrl.startsWith('/') ? baseUrl : `/${baseUrl}`;

    return withLeadingSlash.endsWith('/')
        ? withLeadingSlash
        : `${withLeadingSlash}/`;
}

/**
 * Removes the locale segment Docusaurus adds to `siteConfig.baseUrl` on
 * localized builds: `/en/` -> `/`, `/docs/en/` -> `/docs/`, `/` -> `/`.
 */
export function getUnlocalizedBaseUrl(baseUrl, {currentLocale, defaultLocale}) {
    const normalized = normalizeBaseUrl(baseUrl);

    if (!currentLocale || currentLocale === defaultLocale) {
        return normalized;
    }

    const localeSuffix = `/${currentLocale}/`;

    return normalized.endsWith(localeSuffix)
        ? `${normalized.slice(0, -localeSuffix.length)}/`
        : normalized;
}

/**
 * Returns the locale-agnostic part of a pathname: `docs/intro` for both
 * `/docs/intro`, `/en/docs/intro` and `/en/en/docs/intro`; an empty string for
 * the homepages (`/`, `/en`, `/en/`).
 */
export function getLocaleAgnosticPathnameSuffix(
    pathname,
    {baseUrl, currentLocale, defaultLocale, locales},
) {
    const unlocalizedBaseUrl = getUnlocalizedBaseUrl(baseUrl, {
        currentLocale,
        defaultLocale,
    });

    const rawPathname = pathname || '/';

    let suffix = rawPathname.startsWith(unlocalizedBaseUrl)
        ? rawPathname.slice(unlocalizedBaseUrl.length)
        : rawPathname.replace(/^\/+/, '');

    suffix = suffix.replace(/\/{2,}/g, '/');

    const localePrefixes = (locales || []).filter(
        (locale) => locale !== defaultLocale,
    );

    // Strip repeatedly so `/en/en/docs` is healed as well.
    let stripped = true;

    while (stripped) {
        stripped = false;

        for (const locale of localePrefixes) {
            if (suffix === locale) {
                suffix = '';
                stripped = true;
                break;
            }

            if (suffix.startsWith(`${locale}/`)) {
                suffix = suffix.slice(locale.length + 1);
                stripped = true;
                break;
            }
        }
    }

    return suffix.replace(/^\/+|\/+$/g, '');
}

/**
 * Computes the pathname of the current page in another locale.
 *
 * `getLocalizedPathname({pathname: '/docs/intro', targetLocale: 'en', ...})`
 * returns `/en/docs/intro`, and the same call made from `/en/docs/intro` with
 * `targetLocale: 'vi'` returns `/docs/intro`.
 */
export function getLocalizedPathname({
    pathname,
    targetLocale,
    baseUrl,
    currentLocale,
    defaultLocale,
    locales,
    trailingSlash,
}) {
    const unlocalizedBaseUrl = getUnlocalizedBaseUrl(baseUrl, {
        currentLocale,
        defaultLocale,
    });
    const suffix = getLocaleAgnosticPathnameSuffix(pathname, {
        baseUrl,
        currentLocale,
        defaultLocale,
        locales,
    });
    const localePrefix =
        !targetLocale || targetLocale === defaultLocale
            ? ''
            : `${targetLocale}/`;

    // Homepage (or unknown path with no suffix): keep the trailing slash shape
    // Docusaurus uses for the locale root (`/` and `/en/`).
    if (!suffix) {
        return `${unlocalizedBaseUrl}${localePrefix}`;
    }

    let target = `${unlocalizedBaseUrl}${localePrefix}${suffix}`.replace(
        /\/{2,}/g,
        '/',
    );

    if (trailingSlash === true) {
        target = target.endsWith('/') ? target : `${target}/`;
    } else if (trailingSlash === false) {
        target = target.replace(/\/+$/, '') || '/';
    }

    return target;
}
