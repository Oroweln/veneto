import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { sequence } from '@sveltejs/kit/hooks';
import { paraglideMiddleware } from '#lib/paraglide/server.js';

// English used to live under /en/…; it's the base locale at / now. Old links and indexed
// pages get a permanent redirect to the same page without the prefix.
const handleOldEnglishUrls: Handle = ({ event, resolve }) => {
	const { pathname, search } = event.url;
	if (pathname === '/en' || pathname.startsWith('/en/')) {
		redirect(301, (pathname.slice(3) || '/') + search);
	}
	return resolve(event);
};

const handleParaglide: Handle = ({ event, resolve }) =>
	paraglideMiddleware(event.request, ({ locale }) =>
		resolve(event, {
			transformPageChunk: ({ html }) => html.replace('%paraglide.lang%', locale)
		})
	);

const handleSecurityHeaders: Handle = async function handle({ event, resolve }) {
	const response = await resolve(event);

	// HTTP Strict Transport Security
	// Tells browsers to always use HTTPS for 1 year, including subdomains
	response.headers.set(
		'Strict-Transport-Security',
		'max-age=31536000; includeSubDomains'
	);

	// X-Frame-Options — prevents clickjacking by disallowing framing from other origins
	response.headers.set('X-Frame-Options', 'SAMEORIGIN');

	// X-Content-Type-Options — prevents MIME-type sniffing
	response.headers.set('X-Content-Type-Options', 'nosniff');

	// Referrer-Policy — controls how much referrer info is sent with requests
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

	// Permissions-Policy — restricts browser features not needed by this site
	response.headers.set(
		'Permissions-Policy',
		'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
	);

	// Content-Security-Policy is NOT set here — SvelteKit generates it (with a nonce for
	// its inline hydration script) from the `csp` option in vite.config.ts.

	return response;
};

// Only reached by URLs that match no page or endpoint: for one that does (/privacy/), SvelteKit
// sends its own 308 before any hook runs. For the others, Paraglide (trailingSlash: 'never',
// vite.config.ts) would answer /about/ with a temporary 307, so this sends a permanent 308
// before Paraglide runs. `//host/` paths are left alone (open redirect otherwise).
// See "Trailing slash" in /home/milan/Projects/StandardWebTemplateZoe/KnowledgeBase.txt.
const handleTrailingSlash: Handle = ({ event, resolve }) => {
	const { pathname, search } = event.url;
	if (pathname.length > 1 && pathname.endsWith('/') && !pathname.startsWith('//')) {
		return new Response(null, {
			status: 308,
			headers: { location: pathname.replace(/\/+$/, '') + search }
		});
	}
	return resolve(event);
};

// handleSecurityHeaders goes first, so it wraps the others and the redirects they return get its
// headers too (one thrown with redirect() doesn't). handleTrailingSlash must stay before handleParaglide.
export const handle: Handle = sequence(
	handleSecurityHeaders,
	handleTrailingSlash,
	handleOldEnglishUrls,
	handleParaglide
);
