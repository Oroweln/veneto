<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { msg } from '#lib/i18n.js';
	import { reveal, onscreen } from '#lib/actions/reveal.js';
	import { INVEST_CATEGORIES } from '#lib/data/sectors.js';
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
		{ key: 'site', icon: 'cube' },
		{ key: 'hotel', icon: 'suitcase' },
		{ key: 'winery', icon: 'wine' }
	];
</script>

<Seo title={m.investPage_seo_title()} description={m.investPage_seo_description()} />

<PageHero crumbs={[{ label: m.sections_invest_name() }]}>
	{#snippet copy()}
		<p class="eyebrow">{m.investPage_hero_eyebrow()}</p>
		<h1 class="hero-title">
			<span>{m.investPage_hero_line1()}</span>
			<span>{m.investPage_hero_line2()}</span>
			<span class="metal-text">{m.investPage_hero_line3()}</span>
		</h1>
		<p class="lede">{m.investPage_hero_text()}</p>
		<div class="hero-actions">
			<a class="btn btn--primary btn--big" href={localizeHref('/contact?reason=investment')}>{m.investPage_cta_button()} <span class="arrow">→</span></a>
			<a class="btn btn--ghost" href="#categories">{m.investPage_hero_secondary()}</a>
		</div>
	{/snippet}
	{#snippet stage()}
		<TryHint hint={m.common_try_listings()} done={listingsUsed} />
		<div class="stage" use:tilt>
			<ListingsPreview
				interactive
				bind:touched={listingsUsed}
				url="veneto.app/invest"
				title={m.investPage_stage_title()}
				items={LISTINGS.map((l) => ({
					icon: l.icon,
					type: msg(`investPage.stage.items.${l.key}.type`),
					name: msg(`investPage.stage.items.${l.key}.name`),
					place: msg(`investPage.stage.items.${l.key}.place`)
				}))}
			/>
			<FloatChip style="top: -18px; right: 6%;"><strong>{INVEST_CATEGORIES.length}</strong> {m.investPage_hero_chip()}</FloatChip>
			<FloatChip tone="apricot" delay={2} hideOnPhone style="bottom: -16px; left: 6%;"><strong>7</strong> {m.home_chips_provinces()}</FloatChip>
		</div>
	{/snippet}
</PageHero>

<!-- 01 INVESTMENT CATEGORIES -->
<section class="section" id="categories" use:onscreen>
	<div class="container">
		<div class="section-head section-head--split">
			<div use:reveal>
				<p class="kicker"><span class="kicker__num">01</span>{m.investPage_categories_kicker()}</p>
				<h2 class="h2" style="margin-top: 14px">{m.investPage_categories_title()}</h2>
			</div>
			<p class="lede" use:reveal={80}>{m.investPage_categories_lede()}</p>
		</div>
		<CategoryGrid
			items={INVEST_CATEGORIES}
			prefix="investPage.categories.items"
			join={{ text: m.investPage_cta_title(), cta: m.investPage_cta_button(), href: '/contact?reason=investment' }}
		/>
	</div>
</section>

<!-- INVESTMENT BILLBOARD -->
<StatementBand
	lines={[m.investPage_billboard_line1(), m.investPage_billboard_line2(), m.investPage_billboard_line3()]}
	align="right"
/>

<ClosingBand title={m.investPage_cta_title()} cta={m.investPage_cta_button()} href="/contact?reason=investment" />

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
