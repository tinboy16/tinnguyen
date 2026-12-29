/**
 * Locale switcher (navbar `localeDropdown` item).
 *
 * This is an override of `@theme/NavbarItem/LocaleDropdownNavbarItem`
 * (theme-classic 3.0.1) that keeps the original markup/behaviour and only
 * replaces the URL computation: Docusaurus' `useAlternatePageUtils()` produces
 * duplicated locale prefixes (`/en/en/docs/intro`) whenever `siteConfig.baseUrl`
 * does not already contain the locale segment — see `src/utils/localePath.js`
 * for the detailed explanation.
 */
import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {translate} from '@docusaurus/Translate';
import {useLocation} from '@docusaurus/router';
import {getLocalizedPathname} from '@site/src/utils/localePath';
import DropdownNavbarItem from '@theme/NavbarItem/DropdownNavbarItem';
import IconLanguage from '@theme/Icon/Language';
import styles from './styles.module.css';

export default function LocaleDropdownNavbarItem({
  mobile,
  dropdownItemsBefore,
  dropdownItemsAfter,
  queryString = '',
  ...props
}) {
  const {
    siteConfig: {baseUrl, trailingSlash},
    i18n: {currentLocale, defaultLocale, locales, localeConfigs},
  } = useDocusaurusContext();
  const {pathname, search, hash} = useLocation();

  const localeItems = locales.map((locale) => {
    const localizedPathname = getLocalizedPathname({
      pathname,
      targetLocale: locale,
      baseUrl,
      currentLocale,
      defaultLocale,
      locales,
      trailingSlash,
    });

    // `pathname://` tells Docusaurus' <Link> to keep the URL untouched (no
    // baseUrl localization, since it has already been applied) and to perform a
    // regular navigation, which preserves history (back/forward) and works with
    // direct URL access.
    const to = `pathname://${localizedPathname}${search}${hash}${queryString}`;

    return {
      label: localeConfigs[locale].label,
      lang: localeConfigs[locale].htmlLang,
      to,
      target: '_self',
      autoAddBaseUrl: false,
      className:
        // eslint-disable-next-line no-nested-ternary
        locale === currentLocale
          ? // Similar idea as DefaultNavbarItem: select the right Infima active
            // class name. This cannot be substituted with isActive, because the
            // target URLs contain `pathname://` and therefore are not NavLinks!
            mobile
            ? 'menu__link--active'
            : 'dropdown__link--active'
          : '',
    };
  });

  const items = [...dropdownItemsBefore, ...localeItems, ...dropdownItemsAfter];

  // Mobile is handled a bit differently
  const dropdownLabel = mobile
    ? translate({
        message: 'Languages',
        id: 'theme.navbar.mobileLanguageDropdown.label',
        description: 'The label for the mobile language switcher dropdown',
      })
    : localeConfigs[currentLocale].label;

  return (
    <DropdownNavbarItem
      {...props}
      mobile={mobile}
      label={
        <>
          <IconLanguage className={styles.iconLanguage} />
          {dropdownLabel}
        </>
      }
      items={items}
    />
  );
}
