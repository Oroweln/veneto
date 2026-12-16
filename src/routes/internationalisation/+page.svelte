<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { msg } from '#lib/i18n.js';
	import { reveal, onscreen } from '#lib/actions/reveal.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import WorldRoutes from '#lib/components/WorldRoutes.svelte';
	import FloatChip from '#lib/components/FloatChip.svelte';
	import StatementBand from '#lib/components/StatementBand.svelte';
	import ClosingBand from '#lib/components/ClosingBand.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import type { IconName } from '#lib/components/icons.js';
	import TryHint from '#lib/components/TryHint.svelte';
	import { tilt } from '#lib/actions/tilt.js';
	import { createDemo } from '#lib/actions/demo.svelte.js';
	import MotionToggle from '#lib/components/MotionToggle.svelte';
	import { prefersReducedMotion } from 'svelte/motion';

	/** Set by the pause button on the routes card: stops the map's looping dashes and packets. */
	let routesPaused = $state(false);

	/** Map hubs, west → east; Belgrade is highlighted (Serbia and Balkans service). */
	const HUBS = ['saoPaulo', 'newYork', 'london', 'paris', 'munich', 'vienna', 'belgrade', 'dubai', 'shanghai'];
	// Hero map: the picked hub gets the solid route; it tours the hubs until the visitor picks one.
	const route = createDemo(() => HUBS.length, { start: HUBS.indexOf('belgrade') });
	const hub = $derived(HUBS[route.index]);
	/** Main services. `feature` marks the wide, dark card. */
	const SERVICES: { key: string; icon: IconName; feature?: boolean }[] = [
		{ key: 'markets', icon: 'link' },
		{ key: 'export', icon: 'ship' },
		{ key: 'exchange', icon: 'users' },
		{ key: 'partners', icon: 'globe' },
		{ key: 'crossBorder', icon: 'compass' },
		{ key: 'balkans', icon: 'map', feature: true },
		{ key: 'events', icon: 'calendar' }
	];
</script>

<Seo title={m.internationalPage_seo_title()} description={m.internationalPage_seo_description()} />

<PageHero crumbs={[{ label: m.sections_internationalisation_name() }]}>
	{#snippet copy()}
		<p class="eyebrow">{m.internationalPage_hero_eyebrow()}</p>
		<h1 class="hero-title">
			<span>{m.internationalPage_hero_line1()}</span>
			<span>{m.internationalPage_hero_line2()}</span>
			<span class="metal-text">{m.internationalPage_hero_line3()}</span>
		</h1>
		<p class="lede">{m.internationalPage_hero_text()}</p>
		<div class="hero-actions">
			<a class="btn btn--primary btn--big" href={localizeHref('/matchmaking')}>{m.internationalPage_cta_button()} <span class="arrow">→</span></a>
			<a class="btn btn--ghost" href="#services">{m.internationalPage_hero_secondary()}</a>
		</div>
	{/snippet}
	{#snippet stage()}
		<TryHint hint={m.common_try_routes()} done={route.touched} />
		<div class="stage" use:tilt={4} {...route.hold}>
			<div class="routes-card grid-texture ink-scope">
				{#if !prefersReducedMotion.current}
					<MotionToggle bind:paused={routesPaused} class="routes-card__toggle" />
				{/if}
				<WorldRoutes
					paused={routesPaused}
					hubs={HUBS}
					featured={hub}
					featuredNote={hub === 'belgrade' ? m.internationalPage_hero_featured() : undefined}
					onpick={(key) => (route.index = HUBS.indexOf(key))}
				/>
				{#key hub}
					<p class="route-line" aria-live="polite">
						<strong>{m.common_try_route({ hub: msg(`home.international.hubs.${hub}`) })}</strong>
						<span>{m.common_try_routeNote()}</span>
					</p>
				{/key}
			</div>
			<FloatChip style="top: -18px; left: 6%;"><strong>{HUBS.length}</strong> {m.internationalPage_hero_chip()}</FloatChip>
			<FloatChip tone="apricot" delay={2} hideOnPhone style="bottom: -16px; right: 6%;">{m.internationalPage_hero_chip2()}</FloatChip>
		</div>
	{/snippet}
</PageHero>

<!-- 01 MAIN SERVICES -->
<section class="section" id="services" use:onscreen>
	<div class="container">
		<div class="section-head section-head--split">
			<div use:reveal>
				<p class="kicker"><span class="kicker__num">01</span>{m.internationalPage_services_kicker()}</p>
				<h2 class="h2" style="margin-top: 14px">{m.internationalPage_services_title()}</h2>
			</div>
			<p class="lede" use:reveal={80}>{m.internationalPage_services_lede()}</p>
		</div>
		<ul class="services">
			{#each SERVICES as s, i (s.key)}
				<li class="service" class:feature={s.feature} class:on-ink={s.feature} use:reveal={(i % 4) * 40}>
					<span class="service__icon disc"><Icon name={s.icon} size={20} /></span>
					<span class="service__num">{String(i + 1).padStart(2, '0')}</span>
					<h3 class="service__title">{msg(`internationalPage.services.items.${s.key}.title`)}</h3>
					<p class="service__text">{msg(`internationalPage.services.items.${s.key}.text`)}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- INTERNATIONALISATION BILLBOARD -->
<StatementBand lines={[m.internationalPage_billboard_line1(), m.internationalPage_billboard_line2()]} />

<ClosingBand title={m.internationalPage_cta_title()} cta={m.internationalPage_cta_button()} href="/matchmaking" />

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
		transform: perspective(1400px) rotateY(var(--ry, 0deg)) rotateX(var(--rx, 0deg));
		transition: transform 0.6s var(--ease);
	}
	.route-line {
		display: grid;
		gap: 2px;
		margin-top: 6px;
		padding-top: 12px;
		border-top: 1px solid var(--line-on-ink);
		font-size: 0.8rem;
		color: var(--text-on-ink-muted);
		/* Under reduced motion the new route only fades in; the rise is opt-in */
		animation: route-fade 0.5s var(--ease);
		@media (prefers-reduced-motion: no-preference) {
			animation-name: route-in;
		}
	}
	.route-line strong {
		font-family: var(--font-display);
		font-size: 1.1rem;
		color: var(--apricot);
	}
	@keyframes route-in {
		from {
			opacity: 0;
			translate: 0 6px;
		}
	}
	@keyframes route-fade {
		from {
			opacity: 0;
		}
	}
	.routes-card :global(.routes-card__toggle) {
		position: absolute;
		top: 0.75rem;
		right: 0.75rem;
		z-index: 1;
	}
	.routes-card {
		position: relative;
		padding: clamp(1.125rem, 0.785rem + 1.512vw, 1.875rem);
		border-radius: 26px;
		background-color: var(--ink);
		border: 1px solid var(--line-on-ink);
		box-shadow: var(--shadow-dark);
		overflow: hidden;
	}

	.services {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 14px;
	}
	.service {
		display: grid;
		grid-template-columns: auto 1fr;
		grid-template-areas: 'icon num' 'title title' 'text text';
		align-content: start;
		gap: 12px 14px;
		padding: 22px;
		border-radius: var(--radius-card);
		border: 1px solid var(--line);
		background: var(--surface);
	}
	.service__icon {
		grid-area: icon;
	}
	.service__num {
		grid-area: num;
		justify-self: end;
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		color: var(--text-muted);
	}
	.service__title {
		grid-area: title;
		margin-top: 6px;
		font-size: 1.05rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		line-height: 1.2;
	}
	.service__text {
		grid-area: text;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--text-muted);
	}
	.feature {
		grid-column: span 2;
		background: var(--ink-2);
		border-color: transparent;
		color: var(--cream);
		box-shadow: var(--shadow-light);
	}
	.feature .service__num,
	.feature .service__text {
		color: var(--text-on-ink-muted);
	}
	.feature .service__title {
		font-size: clamp(1.2rem, 1.071rem + 0.571vw, 1.5rem);
	}
	@media (max-width: 62.5em) {
		.services {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			grid-auto-flow: dense;
		}
	}
	@media (max-width: 35em) {
		.services {
			grid-template-columns: 1fr;
		}
		.feature {
			grid-column: auto;
		}
	}
</style>
