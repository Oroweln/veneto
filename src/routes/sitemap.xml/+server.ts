import type { RequestHandler } from './$types';
import { alternates } from '#lib/seo.js';
import { PROVINCES } from '#lib/data/provinces.js';

/**
 * Every page route without parameters, found at build time: /src/routes/about/+page.svelte
 * becomes /about. (group) folders are left out of the URL, like SvelteKit does.
 * The "being built" pages ([section=planned]) have parameters, so they're skipped (they're noindex).
 */
const routes = Object.keys(import.meta.glob('/src/routes/**/+page.svelte'))
	.map((file) =>
		file
			.replace(/^\/src\/routes/, '')
			.replace(/\/\+page\.svelte$/, '')
			.replace(/\/\([^)]+\)/g, '')
	)
	.filter((path) => !path.includes('['))
	.map((path) => path || '/');

/** Dynamic routes can't be found automatically: their real URLs, without a language prefix. */
const extra: string[] = PROVINCES.map((p) => `/territories/${p.id}`);

const escape = (value: string) =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: RequestHandler = ({ url }) => {
	const entries = [...new Set([...routes, ...extra])].flatMap((path) => {
		// Published languages only: draft languages are noindex (see LOCALE_STATUS in src/lib/i18n.ts)
		const versions = alternates(new URL(path, url.origin));
		const links = versions
			.map((v) => `\t\t<xhtml:link rel="alternate" hreflang="${v.hreflang}" href="${escape(v.href)}" />`)
			.join('\n');

		// One <url> per language version, each listing all versions (the format Google expects)
		return versions
			.filter((v) => v.hreflang !== 'x-default')
			.map((v) => `\t<url>\n\t\t<loc>${escape(v.href)}</loc>\n${links}\n\t</url>`);
	});

	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		...entries,
		'</urlset>'
	].join('\n');

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
