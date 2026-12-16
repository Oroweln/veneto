<script lang="ts">
	import '../app.css';
	import { page, updated } from '$app/state';
	import { beforeNavigate } from '$app/navigation';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { isPublished } from '#lib/i18n.js';
	import { alternates } from '#lib/seo.js';
	import Navbar from '#lib/components/Navbar.svelte';
	import Footer from '#lib/components/Footer.svelte';

	let { children } = $props();

	// After a deploy, an open tab still runs the old build. Once SvelteKit has seen the new
	// version (poll in vite.config.ts, tab refocus, or a server response), load the next page
	// in full instead of fetching the old build's files, which no longer exist.
	beforeNavigate(({ willUnload, to }) => {
		if (updated.current && !willUnload && to?.url) {
			location.href = to.url.href;
		}
	});
</script>

<svelte:head>
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
	<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />

	<!-- Tells search engines which URL is this page in each language. Skipped on error pages. -->
	{#if page.status < 400}
		{#each alternates(page.url) as alternate (alternate.hreflang)}
			<link rel="alternate" hreflang={alternate.hreflang} href={alternate.href} />
		{/each}
	{/if}
</svelte:head>

<a class="skip-link" href="#main">{m.common_skip()}</a>
{#if !isPublished(getLocale())}
	<p class="draft-notice" role="note">{m.common_draftNotice()}</p>
{/if}
<Navbar />
<main id="main">
	{@render children()}
</main>
<Footer />

<style>
	.draft-notice {
		padding: 0.5rem var(--gutter);
		background: var(--apricot);
		color: var(--ink);
		font-size: 0.8rem;
		font-weight: 700;
		text-align: center;
	}
</style>
