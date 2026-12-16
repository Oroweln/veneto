<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { msg } from '#lib/i18n.js';
	import { reveal, onscreen } from '#lib/actions/reveal.js';
	import { AGRI_CATEGORIES } from '#lib/data/sectors.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import ListingsPreview from '#lib/components/ListingsPreview.svelte';
	import { tilt } from '#lib/actions/tilt.js';
	import TryHint from '#lib/components/TryHint.svelte';
	import FloatChip from '#lib/components/FloatChip.svelte';
	import StatementBand from '#lib/components/StatementBand.svelte';
	import ClosingBand from '#lib/components/ClosingBand.svelte';
	import CategoryGrid from '#lib/components/CategoryGrid.svelte';
	import type { IconName } from '#lib/components/icons.js';

	let listingsUsed = $state(false);
	/** Invented sample listings for the hero preview (labelled "Sample"). */
	const LISTINGS: { key: string; icon: IconName }[] = [
		{ key: 'winery', icon: 'grapes' },
		{ key: 'dairy', icon: 'cheese' },
		{ key: 'oil', icon: 'drop' }
	];
</script>

<Seo title={m.agriPage_seo_title()} description={m.agriPage_seo_description()} />

<PageHero crumbs={[{ label: m.sections_agrifoodWine_name() }]}>
	{#snippet copy()}
		<p class="eyebrow">{m.agriPage_hero_eyebrow()}</p>
		<h1 class="hero-title">
			<span>{m.agriPage_hero_line1()}</span>
			<span class="metal-text">{m.agriPage_hero_line2()}</span>
		</h1>
		<p class="lede">{m.agriPage_hero_text()}</p>
		<div class="hero-actions">
			<a class="btn btn--primary btn--big" href={localizeHref('/register')}>{m.agriPage_cta_button()} <span class="arrow">→</span></a>
			<a class="btn btn--ghost" href="#categories">{m.agriPage_hero_secondary()}</a>
		</div>
	{/snippet}
	{#snippet stage()}
		<TryHint hint={m.common_try_listings()} done={listingsUsed} />
		<div class="stage" use:tilt>
			<ListingsPreview
				interactive
				bind:touched={listingsUsed}
				url="veneto.app/agrifood-wine"
				title={m.agriPage_stage_title()}
				items={LISTINGS.map((l) => ({
					icon: l.icon,
					type: msg(`agriPage.stage.items.${l.key}.type`),
					name: msg(`agriPage.stage.items.${l.key}.name`),
					place: msg(`agriPage.stage.items.${l.key}.place`)
				}))}
			/>
			<FloatChip style="top: -18px; right: 6%;"><strong>{AGRI_CATEGORIES.length}</strong> {m.agriPage_hero_chip()}</FloatChip>
			<FloatChip tone="apricot" delay={2} hideOnPhone style="bottom: -16px; left: 6%;"><strong>7</strong> {m.home_chips_provinces()}</FloatChip>
		</div>
	{/snippet}
</PageHero>

<!-- 01 CATEGORIES -->
<section class="section" id="categories" use:onscreen>
	<div class="container">
		<div class="section-head section-head--split">
			<div use:reveal>
				<p class="kicker"><span class="kicker__num">01</span>{m.agriPage_categories_kicker()}</p>
				<h2 class="h2" style="margin-top: 14px">{m.agriPage_categories_title()}</h2>
			</div>
			<p class="lede" use:reveal={80}>{m.agriPage_categories_lede()}</p>
		</div>
		<CategoryGrid
			items={AGRI_CATEGORIES}
			prefix="agriPage.categories.items"
			join={{ text: m.agriPage_cta_title(), cta: m.agriPage_cta_button(), href: '/register' }}
		/>
	</div>
</section>

<!-- AGRIFOOD BILLBOARD -->
<StatementBand
	lines={[m.agriPage_billboard_line1(), m.agriPage_billboard_line2()]}
/>

<ClosingBand title={m.agriPage_cta_title()} cta={m.agriPage_cta_button()} href="/register" />

<style>
	:global(.phero__copy) .hero-title {
		text-transform: uppercase;
		letter-spacing: 0;
		line-height: 1.02;
		font-size: clamp(2rem, 1.593rem + 1.808vw, 3.2rem);
	}
	.hero-title span {
		display: block;
	}
	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 8px;
	}
	.stage {
		position: relative;
		/* Resting angle; the tilt action leans it toward the pointer */
		transform: perspective(1400px) rotateY(var(--ry, -8deg)) rotateX(var(--rx, 4deg));
		transition: transform 0.6s var(--ease);
	}
	@media (max-width: 32.5em) {
		.stage {
			transform: none;
		}
	}
</style>
