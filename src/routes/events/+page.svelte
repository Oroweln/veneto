<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref, getLocale } from '#lib/paraglide/runtime.js';
	import { msg } from '#lib/i18n.js';
	import { reveal, onscreen } from '#lib/actions/reveal.js';
	import { CATEGORY_ICON, EVENT_FILTERS, SAMPLE_EVENTS, type EventFilter } from '#lib/data/events.js';
	import { toLines } from '#lib/billboards.js';
	import Seo from '#lib/components/Seo.svelte';
	import StatementBand from '#lib/components/StatementBand.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import ListingsPreview from '#lib/components/ListingsPreview.svelte';
	import { tilt } from '#lib/actions/tilt.js';
	import TryHint from '#lib/components/TryHint.svelte';
	import FloatChip from '#lib/components/FloatChip.svelte';
	import ClosingBand from '#lib/components/ClosingBand.svelte';
	import Icon from '#lib/components/Icon.svelte';

	let listingsUsed = $state(false);
	let filter = $state<EventFilter | null>(null);

	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const DAY = 86_400_000;

	const events = $derived(
		SAMPLE_EVENTS.map((e) => {
			const date = new Date(today.getTime() + e.day * DAY);
			return {
				...e,
				icon: CATEGORY_ICON[e.categories[0]],
				dayNum: new Intl.DateTimeFormat(getLocale(), { day: 'numeric' }).format(date),
				month: new Intl.DateTimeFormat(getLocale(), { month: 'short' }).format(date).replace('.', ''),
				weekday: new Intl.DateTimeFormat(getLocale(), { weekday: 'long' }).format(date),
				label: new Intl.DateTimeFormat(getLocale(), { weekday: 'short', day: 'numeric', month: 'short' }).format(date)
			};
		})
	);

	const matches = (e: (typeof SAMPLE_EVENTS)[number], f: EventFilter | null) =>
		f === null ? true : f === 'today' ? e.day === 0 : f === 'week' ? e.day < 7 : e.categories.includes(f);

	const shown = $derived(events.filter((e) => matches(e, filter)));
	const count = (f: EventFilter) => SAMPLE_EVENTS.filter((e) => matches(e, f)).length;
</script>

<Seo title={m.eventsPage_seo_title()} description={m.eventsPage_seo_description()} />

<PageHero crumbs={[{ label: m.sections_events_name() }]}>
	{#snippet copy()}
		<p class="eyebrow">{m.eventsPage_hero_eyebrow()}</p>
		<h1 class="hero-title">
			<span>{m.eventsPage_hero_line1()}</span>
			<span class="metal-text">{m.eventsPage_hero_line2()}</span>
		</h1>
		<p class="lede">{m.eventsPage_hero_text()}</p>
		<div class="hero-actions">
			<a class="btn btn--primary btn--big" href="#calendar">{m.eventsPage_hero_cta()} <span class="arrow">→</span></a>
			<a class="btn btn--ghost" href={localizeHref('/advertise')}>{m.eventsPage_cta_button()}</a>
		</div>
	{/snippet}
	{#snippet stage()}
		<TryHint hint={m.common_try_listings()} done={listingsUsed} />
		<div class="stage" use:tilt>
			<ListingsPreview
				interactive
				bind:touched={listingsUsed}
				url="veneto.app/events"
				title={m.eventsPage_stage_title()}
				items={events.slice(0, 3).map((e) => ({
					icon: e.icon,
					type: `${e.label} · ${e.time}`,
					name: msg(`eventsPage.items.${e.key}.title`),
					place: msg(`eventsPage.items.${e.key}.place`)
				}))}
			/>
			<FloatChip style="top: -18px; right: 8%;"><strong>{count('week')}</strong> {m.eventsPage_hero_chip()}</FloatChip>
			<FloatChip tone="apricot" delay={2} hideOnPhone style="bottom: -16px; left: 6%;"><strong>7</strong> {m.home_chips_provinces()}</FloatChip>
		</div>
	{/snippet}
</PageHero>

<!-- 01 CALENDAR -->
<section class="section" id="calendar" use:onscreen>
	<div class="container">
		<div class="section-head section-head--split">
			<div use:reveal>
				<p class="kicker"><span class="kicker__num">01</span>{m.eventsPage_list_kicker()}</p>
				<h2 class="h2" style="margin-top: 14px">{m.eventsPage_list_title()}</h2>
			</div>
			<p class="lede" use:reveal={80}>{m.eventsPage_list_lede()}</p>
		</div>

		<div class="filters" role="group" aria-label={m.eventsPage_filters_label()}>
			<button class="filter" aria-pressed={filter === null} onclick={() => (filter = null)}>
				{m.eventsPage_filters_all()} <span class="filter__count">{SAMPLE_EVENTS.length}</span>
			</button>
			{#each EVENT_FILTERS as f (f)}
				<button class="filter" class:filter--time={f === 'today' || f === 'week'} aria-pressed={filter === f} onclick={() => (filter = filter === f ? null : f)}>
					{msg(`eventsPage.filters.${f}`)} <span class="filter__count">{count(f)}</span>
				</button>
			{/each}
		</div>

		<p class="results" aria-live="polite">
			{m.eventsPage_list_results({ count: shown.length })}
			<span class="badge badge--demo">{m.common_sample()}</span>
		</p>

		{#if shown.length}
			<ul class="events">
				{#each shown as e (e.key)}
					<li class="event card-hover">
						<div class="event__date">
							<span class="event__day">{e.dayNum}</span>
							<span class="event__month">{e.month}</span>
						</div>
						<div class="event__body">
							<p class="event__tags">
								{#each e.categories as c (c)}<span>{msg(`eventsPage.filters.${c}`)}</span>{/each}
							</p>
							<h3 class="event__title">{msg(`eventsPage.items.${e.key}.title`)}</h3>
							<p class="event__meta">
								<span><Icon name="calendar" size={14} />{e.weekday} · {e.time}</span>
								<span><Icon name="pin" size={14} />{msg(`eventsPage.items.${e.key}.place`)}</span>
							</p>
						</div>
						<span class="event__icon disc"><Icon name={e.icon} size={18} /></span>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="empty">{m.eventsPage_list_empty()}</p>
		{/if}
		<p class="note" style="margin-top: 20px">{m.eventsPage_list_note()}</p>
	</div>
</section>

<!-- BILLBOARD -->
<StatementBand lines={toLines(m.content_bank_matchmaking_oneIntroduction())} size="lg" />

<ClosingBand title={m.eventsPage_cta_title()} cta={m.eventsPage_cta_button()} href="/advertise" />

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

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-bottom: 22px;
	}
	.filter {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 40px;
		padding: 0 16px;
		border-radius: 999px;
		border: 1px solid var(--line);
		background: var(--surface);
		color: var(--text);
		font: inherit;
		font-size: 0.86rem;
		font-weight: 700;
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s,
			border-color 0.2s;
	}
	.filter:hover {
		border-color: var(--burgundy);
	}
	.filter--time {
		border-style: dashed;
	}
	.filter[aria-pressed='true'] {
		background: var(--burgundy);
		border-color: var(--burgundy);
		color: var(--cream);
	}
	.filter__count {
		min-width: 22px;
		padding: 1px 6px;
		border-radius: 999px;
		background: rgba(var(--text-rgb), 0.08);
		font-size: 0.72rem;
		text-align: center;
	}
	.filter[aria-pressed='true'] .filter__count {
		background: rgba(var(--cream-rgb), 0.2);
	}
	.results {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 16px;
		font-weight: 700;
		color: var(--text-muted);
	}

	.events {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
	}
	.event {
		position: relative;
		display: grid;
		grid-template-columns: auto 1fr auto;
		gap: 18px;
		align-items: start;
		padding: 20px;
		border-radius: var(--radius-card);
		border: 1px solid var(--line);
		background: var(--surface);
	}
	.event__date {
		display: grid;
		justify-items: center;
		min-width: 64px;
		padding: 10px 8px;
		border-radius: 14px;
		background: var(--burgundy);
		color: var(--cream);
	}
	.event__day {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1.9rem;
		line-height: 1;
	}
	.event__month {
		font-size: 0.68rem;
		font-weight: 800;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--gold);
	}
	.event__body {
		display: grid;
		gap: 6px;
		min-width: 0;
	}
	.event__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 12px;
		font-size: 0.66rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--burgundy);
	}
	.event__title {
		font-size: 1.25rem;
		line-height: 1.2;
	}
	.event__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 16px;
		font-size: 0.84rem;
		color: var(--text-muted);
	}
	.event__meta span {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}
	.event__meta span:first-child {
		text-transform: capitalize;
	}
	.empty {
		padding: 40px;
		border-radius: var(--radius-card);
		border: 1px dashed var(--line);
		text-align: center;
		color: var(--text-muted);
	}
	@media (max-width: 56.25em) {
		.events {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 32.5em) {
		.stage {
			transform: none;
		}
		.event {
			grid-template-columns: auto 1fr;
		}
		.event__icon {
			display: none;
		}
	}
</style>
