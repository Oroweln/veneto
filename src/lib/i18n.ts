import { m } from '#lib/paraglide/messages.js';
import { getLocale, type Locale } from '#lib/paraglide/runtime.js';

/**
 * Review status per language. A 'draft' language is fully usable but shows a notice, gets
 * noindex and is left out of the hreflang alternates and the sitemap until a professional
 * review is done. Set Italian to 'reviewed' then.
 */
export const LOCALE_STATUS: Record<Locale, 'source' | 'draft' | 'reviewed'> = {
	en: 'source',
	it: 'draft'
};

export const isPublished = (locale: Locale) => LOCALE_STATUS[locale] !== 'draft';

type Params = Record<string, string | number>;
type Message = (params?: Params, options?: { locale?: Locale }) => string;

/**
 * A message whose key is built at runtime from a data id, e.g.
 * msg(`content.industries.${industry.id}.name`). Dots and hyphens become underscores, the
 * same rule that names the keys in messages/*.json. Static text calls the generated m functions, so a
 * missing key fails `npm run check`; keys built here are covered by `npm run check:i18n`.
 * Pass `locale` to force a language (e.g. English for emails sent to the team).
 */
export function msg(key: string, params?: Params, locale?: Locale): string {
	const fn = (m as unknown as Record<string, Message | undefined>)[key.replace(/[.-]/g, '_')];
	if (!fn) {
		if (import.meta.env.DEV) console.warn(`[i18n] missing message: ${key}`);
		return key;
	}
	return fn(params ?? {}, locale ? { locale } : undefined);
}

export function formatNumber(value: number, options?: Intl.NumberFormatOptions): string {
	return new Intl.NumberFormat(getLocale() === 'it' ? 'it-IT' : 'en-GB', options).format(value);
}
