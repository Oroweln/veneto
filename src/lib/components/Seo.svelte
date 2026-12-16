<script lang="ts">
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { isPublished } from '#lib/i18n.js';
	import { localizedUrl } from '#lib/seo.js';

	let {
		title,
		description,
		noindex = false
	}: { title: string; description: string; noindex?: boolean } = $props();

	// The language only changes with a full page load (see LangSwitch.svelte).
	const locale = getLocale();
	const brand = m.brand_name();
	const fullTitle = $derived(title.includes(brand) ? title : `${title} · ${brand}`);
	// Absolute URLs come from the request origin: set ORIGIN in production.
	const url = $derived(localizedUrl(page.url, locale));
	// Draft languages stay out of search engines until professionally reviewed.
	const hidden = $derived(noindex || !isPublished(locale));
</script>

<!-- hreflang alternates are added for every page by the root +layout.svelte -->
<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	{#if hidden}<meta name="robots" content="noindex, follow" />{/if}
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={brand} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:locale" content={locale === 'it' ? 'it_IT' : 'en_GB'} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
