import { baseLocale, deLocalizeUrl, locales, localizeUrl } from '#lib/paraglide/runtime.js';
import { isPublished } from '#lib/i18n.js';

export interface Alternate {
	/** A locale code, or `x-default` for visitors whose language isn't one of ours */
	hreflang: string;
	/** Absolute URL of the page in that language */
	href: string;
}

/** The page's own URL in a language (absolute, without query string or hash). */
export function localizedUrl(url: Pick<URL, 'origin' | 'pathname'>, locale: (typeof locales)[number]): string {
	const page = deLocalizeUrl(new URL(url.pathname, url.origin));
	return localizeUrl(page, { locale }).href;
}

/**
 * The language versions of a page, for `<link rel="alternate" hreflang>` tags and the sitemap.
 * Search engines need absolute URLs here, so `url` must carry the site's origin. Query string
 * and hash are dropped: alternates point at the page itself, not one state of it.
 * Draft languages (see LOCALE_STATUS in src/lib/i18n.ts) are left out until they're reviewed.
 */
export function alternates(url: Pick<URL, 'origin' | 'pathname'>): Alternate[] {
	return [
		...locales.filter(isPublished).map((locale) => ({ hreflang: locale, href: localizedUrl(url, locale) })),
		{ hreflang: 'x-default', href: localizedUrl(url, baseLocale) }
	];
}
