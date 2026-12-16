import { getLocale, type Locale } from '#lib/paraglide/runtime.js';
import type { LegalTexts } from './shared.js';
import { en } from './en.js';
import { it } from './it.js';

export { LEGAL_UPDATED } from './shared.js';

// Long legal texts live here instead of messages/*.json. Record<Locale, …> keeps them complete:
// adding a language in project.inlang/settings.json fails `npm run check` until it has its texts.
const texts: Record<Locale, LegalTexts> = { en, it };

const dateLocales: Record<Locale, string> = { en: 'en-GB', it: 'it-IT' };

/** Each key is also the page's URL (/privacy …) and its folder in src/routes/. */
export const legalPages = ['privacy', 'cookies', 'terms', 'legal'] as const;
export type LegalPageKey = (typeof legalPages)[number];

export function legalTexts(): LegalTexts {
	return texts[getLocale()];
}

/** Formats a YYYY-MM-DD date for the current language. UTC, so server and browser print the same day. */
export function formatDate(isoDate: string): string {
	return new Intl.DateTimeFormat(dateLocales[getLocale()], { dateStyle: 'long', timeZone: 'UTC' }).format(
		new Date(isoDate)
	);
}
