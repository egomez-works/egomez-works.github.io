import type { Locale, LocalizedList, LocalizedText } from '../types/portfolio';

const MONTHS: Record<Locale, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
};

/**
 * Returns the localized string with a safe fallback to English when Spanish is omitted or empty.
 */
export function t(value: LocalizedText | undefined, locale: Locale): string {
  if (!value) return '';
  if (locale === 'es' && value.es && value.es.trim().length > 0) {
    return value.es;
  }
  return value.en;
}

/**
 * Returns the localized list with a safe fallback to English.
 */
export function tList(value: LocalizedList | undefined, locale: Locale): string[] {
  if (!value) return [];
  if (locale === 'es' && value.es && value.es.length > 0) {
    return value.es;
  }
  return value.en;
}

/**
 * Builds an internal route for the requested locale.
 * English is served at the root (/), Spanish under /es/.
 */
export function localizeRoute(route: string, locale: Locale): string {
  const normalized = route.startsWith('/') ? route : `/${route}`;
  const stripped = normalized.replace(/^\/es(?=\/|$)/, '') || '/';

  if (locale === 'en') {
    return stripped;
  }

  return stripped === '/' ? '/es/' : `/es${stripped}`;
}

/**
 * Switches the current pathname to the alternate locale while preserving the active page.
 */
export function getAlternatePath(pathname: string, currentLocale: Locale): string {
  const targetLocale: Locale = currentLocale === 'en' ? 'es' : 'en';
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  return localizeRoute(cleanPath, targetLocale);
}

/**
 * Formats YYYY-MM dates into readable localized ranges (e.g., "Mar 2023 – Present").
 */
export function formatYearMonth(dateStr: string | null, locale: Locale, presentLabel: string): string {
  if (!dateStr) return presentLabel;
  const [year, monthStr] = dateStr.split('-');
  const monthIndex = Number(monthStr) - 1;
  if (!year || Number.isNaN(monthIndex) || monthIndex < 0 || monthIndex > 11) {
    return dateStr;
  }
  return `${MONTHS[locale][monthIndex]} ${year}`;
}

export function formatDateRange(
  startDate: string,
  endDate: string | null,
  locale: Locale,
  presentLabel: string,
): string {
  const start = formatYearMonth(startDate, locale, presentLabel);
  const end = formatYearMonth(endDate, locale, presentLabel);
  return `${start} – ${end}`;
}
