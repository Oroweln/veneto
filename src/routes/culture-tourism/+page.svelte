<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { msg } from '#lib/i18n.js';
	import { reveal, onscreen } from '#lib/actions/reveal.js';
	import { TOURISM_CATEGORIES } from '#lib/data/sectors.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import FloatChip from '#lib/components/FloatChip.svelte';
	import StatementBand from '#lib/components/StatementBand.svelte';
	import ClosingBand from '#lib/components/ClosingBand.svelte';
	import CategoryGrid from '#lib/components/CategoryGrid.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import type { IconName } from '#lib/components/icons.js';
	import { flip } from 'svelte/animate';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion } from 'svelte/motion';
	import TryHint from '#lib/components/TryHint.svelte';
	import { tilt } from '#lib/actions/tilt.js';
	import { createDemo } from '#lib/actions/demo.svelte.js';

	/** Hero mosaic: four landscapes, named from the category list. */
	const POSTCARDS: { id: string; icon: IconName; tone: string }[] = [
		{ id: 'dolomites', icon: 'mountain', tone: 'burgundy' },
		{ id: 'venice', icon: 'ship', tone: 'cream' },
		{ id: 'prosecco', icon: 'wine', tone: 'gold' },
		{ id: 'coast', icon: 'sun', tone: 'ink' }
	];
	// The picked postcard moves into the large tile; it rotates through them until the visitor picks one.
	const mosaic = createDemo(() => POSTCARDS.length, { ms: 3200 });
	const ordered = $derived([POSTCARDS[mosaic.index], ...POSTCARDS.filter((_, i) => i !== mosaic.index)]);
</script>

<Seo title={m.tourismPage_seo_title()} description={m.tourismPage_seo_description()} />

<PageHero crumbs={[{ label: m.sections_cultureTourism_name() }]}>
	{#snippet copy()}
		<p class="eyebrow">{m.tourismPage_hero_eyebrow()}</p>
		<h1 class="hero-title">
			<span>{m.tourismPage_hero_line1()}</span>
			<span>{m.tourismPage_hero_line2()}</span>
			<span class="metal-text">{m.tourismPage_hero_line3()}</span>
		</h1>
		<p class="lede">{m.tourismPage_hero_text()}</p>
		<div class="hero-actions">
			<a class="btn btn--primary btn--big" href={localizeHref('/register')}>{m.tourismPage_cta_button()} <span class="arrow">→</span></a>
			<a class="btn btn--ghost" href="#categories">{m.tourismPage_hero_secondary()}</a>
		</div>
	{/snippet}
	{#snippet stage()}
		<TryHint hint={m.common_try_postcards()} done={mosaic.touched} />
		<div class="stage" use:tilt {...mosaic.hold}>
			<ul class="postcards">
				{#each ordered as p, i (p.id)}
					<li
						class="postcard tone-{p.tone}"
						class:ink-scope={p.tone === 'burgundy' || p.tone === 'ink'}
						animate:flip={{ duration: prefersReducedMotion.current ? 0 : 650, easing: cubicOut }}
					>
						<button
							class="postcard__hit"
							type="button"
							aria-pressed={i === 0}
							onclick={() => (mosaic.index = POSTCARDS.indexOf(p))}
						>
							<span class="sr-only">{msg(`tourismPage.categories.items.${p.id}`)}</span>
						</button>
						<span class="postcard__art"><Icon name={p.icon} size={120} /></span>
						<span class="postcard__icon disc"><Icon name={p.icon} size={18} /></span>
						<span class="postcard__name">{msg(`tourismPage.categories.items.${p.id}`)}</span>
					</li>
				{/each}
			</ul>
			<FloatChip style="top: -18px; right: 8%;"><strong>{TOURISM_CATEGORIES.length}</strong> {m.tourismPage_hero_chip()}</FloatChip>
			<FloatChip tone="apricot" delay={2} hideOnPhone style="bottom: -18px; right: 22%;">{m.tourismPage_hero_chip2()}</FloatChip>
		</div>
	{/snippet}
</PageHero>

<!-- 01 CATEGORIES -->
<section class="section" id="categories" use:onscreen>
	<div class="container">
		<div class="section-head section-head--split">
			<div use:reveal>
				<p class="kicker"><span class="kicker__num">01</span>{m.tourismPage_categories_kicker()}</p>
				<h2 class="h2" style="margin-top: 14px">{m.tourismPage_categories_title()}</h2>
			</div>
			<p class="lede" use:reveal={80}>{m.tourismPage_categories_lede()}</p>
		</div>
		<CategoryGrid
			items={TOURISM_CATEGORIES}
			prefix="tourismPage.categories.items"
			join={{ text: m.tourismPage_cta_title(), cta: m.tourismPage_cta_button(), href: '/register' }}
		/>
	</div>
</section>

<!-- TOURISM BILLBOARD -->
<StatementBand lines={[m.tourismPage_billboard_line1(), m.tourismPage_billboard_line2()]} align="right" />

<ClosingBand title={m.tourismPage_cta_title()} cta={m.tourismPage_cta_button()} href="/register" />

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
	.postcards {
		display: grid;
		grid-template-columns: 1.15fr 1fr;
		/* Minimum heights: the rows grow if the names need more room at larger text sizes */
		grid-template-rows: minmax(170px, auto) minmax(150px, auto) minmax(110px, auto);
		gap: 12px;
	}
	.postcard {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 18px;
		border-radius: 20px;
		overflow: hidden;
		box-shadow: var(--shadow-dark);
		isolation: isolate;
	}
	.postcard:first-child {
		grid-row: span 2;
	}
	.postcard__hit {
		position: absolute;
		inset: 0;
		z-index: 2;
		border: 0;
		border-radius: inherit;
		background: none;
		cursor: pointer;
	}
	.postcard__hit:focus-visible {
		outline: 3px solid var(--apricot);
		outline-offset: -3px;
	}
	.postcard {
		transition: box-shadow 0.3s;
		@media (prefers-reduced-motion: no-preference) {
			transition:
				box-shadow 0.3s,
				translate 0.3s var(--ease);
		}
	}
	.postcard:not(:first-child):hover {
		box-shadow:
			0 0 0 2px var(--apricot),
			var(--shadow-dark);
		@media (prefers-reduced-motion: no-preference) {
			translate: 0 -5px;
		}
	}
	/* Under reduced motion the art only brightens; the turn and zoom are opt-in */
	.postcard__art {
		transition: opacity 0.4s;
		@media (prefers-reduced-motion: no-preference) {
			transition:
				rotate 0.6s var(--ease),
				scale 0.6s var(--ease),
				opacity 0.4s;
		}
	}
	.postcard:hover .postcard__art {
		opacity: 0.26;
		@media (prefers-reduced-motion: no-preference) {
			rotate: -8deg;
			scale: 1.08;
		}
	}
	.postcard:last-child {
		grid-column: span 2;
	}
	.postcard:first-child .postcard__art {
		top: 40px;
		bottom: auto;
	}
	.postcard__art {
		position: absolute;
		right: -14px;
		bottom: -18px;
		z-index: -1;
		opacity: 0.16;
	}
	.postcard__name {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.2rem;
		line-height: 1.12;
	}
	.postcard:first-child .postcard__name {
		font-size: clamp(1.5rem, 1.315rem + 0.822vw, 2rem);
	}
	.tone-burgundy {
		background: linear-gradient(160deg, var(--ink-3), var(--burgundy));
		color: var(--cream);
	}
	.tone-cream {
		background: var(--cream);
		color: var(--text);
	}
	.tone-gold {
		background: var(--metal-gold);
		color: var(--text);
	}
	.tone-ink {
		background: var(--ink);
		color: var(--cream);
	}
	@media (max-width: 32.5em) {
		.stage {
			transform: none;
		}
		.postcards {
			grid-template-rows: minmax(150px, auto) minmax(130px, auto) minmax(100px, auto);
		}
	}
</style>
