<script lang="ts">
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import NextSteps from '#lib/components/NextSteps.svelte';
	import Icon from '#lib/components/Icon.svelte';

	const notFound = $derived(page.status === 404);
</script>

<Seo title={notFound ? m.error_notFound() : m.error_generic()} description={m.error_text()} noindex />

<PageHero>
	{#snippet copy()}
		<p class="code" aria-hidden="true">{page.status}</p>
		<h1>{notFound ? m.error_notFound() : m.error_generic()}</h1>
		<p class="lede">{notFound ? m.error_text() : m.error_textGeneric()}</p>
		<form class="search" action={localizeHref('/search')} method="get" role="search">
			<label class="sr-only" for="err-q">{m.nav_search()}</label>
			<Icon name="search" size={18} />
			<input id="err-q" name="q" type="search" placeholder={m.home_search_placeholder()} />
		</form>
		<a class="btn btn--primary btn--big" href={localizeHref('/')}>{m.soon_home()} <span class="arrow">→</span></a>
	{/snippet}
</PageHero>

<NextSteps />

<style>
	.code {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(5rem, 2.701rem + 10.219vw, 10rem);
		line-height: 0.9;
		color: transparent;
		-webkit-text-stroke: 2px var(--vermilion);
	}
	.search {
		display: flex;
		align-items: center;
		gap: 10px;
		width: min(100%, 480px);
		min-height: 54px;
		padding: 0 18px;
		border-radius: 999px;
		background: var(--cream);
		color: var(--vermilion-deep);
	}
	.search input {
		flex: 1;
		min-width: 0;
		border: 0;
		background: transparent;
		color: var(--ink);
		font-weight: 600;
	}
	.search input:focus {
		outline: none;
	}
	.search:focus-within {
		outline: 3px solid var(--apricot);
		outline-offset: 3px;
	}
</style>
