<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { msg } from '#lib/i18n.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import MapCard from '#lib/components/MapCard.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import NextSteps from '#lib/components/NextSteps.svelte';

	let { data } = $props();
	const name = $derived(msg(`sections.${data.key}.name`));
</script>

<Seo title={name} description={msg(`sections.${data.key}.short`)} noindex />

<PageHero crumbs={[{ label: name }]}>
	{#snippet copy()}
		<p class="eyebrow">{m.brand_name()}</p>
		<h1>{name}</h1>
		<p class="lede">{msg(`sections.${data.key}.short`)}</p>
		<p class="status"><span class="live-dot"></span>{m.soon_status()}</p>
		<div class="actions">
			<a class="btn btn--primary btn--big" href={localizeHref('/register')}>{m.soon_register()} <span class="arrow">→</span></a>
			<a class="btn btn--ghost" href={localizeHref('/')}>{m.soon_home()}</a>
		</div>
	{/snippet}
	{#snippet stage()}
		<MapCard label={m.brand_name()} caption={m.brand_altStatement()} icon="star">
			<div class="mark"><Logo size={200} /></div>
		</MapCard>
	{/snippet}
</PageHero>

<NextSteps />

<style>
	.status {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		padding: 10px 16px;
		border-radius: 999px;
		background: rgba(var(--glow-rgb), 0.12);
		border: 1px solid rgba(var(--glow-rgb), 0.4);
		font-weight: 700;
		font-size: 0.9rem;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}
	.mark {
		display: grid;
		place-items: center;
		padding: 20px;
	}
</style>
