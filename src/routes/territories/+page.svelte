<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { msg, formatNumber } from '#lib/i18n.js';
	import { reveal, onscreen } from '#lib/actions/reveal.js';
	import { PROVINCES, REGION_FIGURES, type ProvinceCode } from '#lib/data/provinces.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import BrowserFrame from '#lib/components/BrowserFrame.svelte';
	import FloatChip from '#lib/components/FloatChip.svelte';
	import CountUp from '#lib/components/CountUp.svelte';
	import VenetoMap from '#lib/components/VenetoMap.svelte';
	import TerritoryCard from '#lib/components/TerritoryCard.svelte';
	import ClosingBand from '#lib/components/ClosingBand.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import StatementBand from '#lib/components/StatementBand.svelte';
	import { AREAS } from '#lib/data/areas.js';
	import TryHint from '#lib/components/TryHint.svelte';
	import { tilt } from '#lib/actions/tilt.js';
	import { createDemo } from '#lib/actions/demo.svelte.js';

	const compact = { notation: 'compact', maximumFractionDigits: 2 } as const;
	let lit = $state<ProvinceCode | null>(null);

	const maxRegistered = Math.max(...PROVINCES.map((p) => p.registered));
	const byRegistered = [...PROVINCES].sort((a, b) => b.registered - a.registered);
	const provinceName = (id: string) => PROVINCES.find((p) => p.id === id)?.name ?? id;
	const density = (p: (typeof PROVINCES)[number]) => Math.round((p.registered / p.population) * 1000);

	// Hero chart: a province is always selected; it steps through them until the visitor picks one.
	const chart = createDemo(() => byRegistered.length);
	const picked = $derived(byRegistered[chart.index]);
</script>

<Seo title={m.territories_seo_title()} description={m.territories_seo_description()} />

<PageHero crumbs={[{ label: m.sections_territories_name() }]}>
	{#snippet copy()}
		<p class="eyebrow">{m.territories_hero_eyebrow()}</p>
		<h1 class="hero-title">
			<span>{m.territories_hero_titleA()}</span>
			<span class="metal-text">{m.territories_hero_titleB()}</span>
		</h1>
		<p class="lede">{m.territories_hero_text()}</p>
		<div class="pill-row pill-row--scroll">
			{#each PROVINCES as p (p.id)}
				<a class="pill" href={localizeHref(`/territories/${p.id}`)}>{p.name}</a>
			{/each}
		</div>
	{/snippet}
	{#snippet stage()}
		<TryHint hint={m.common_try_provinces()} done={chart.touched} />
		<div class="stage" use:tilt {...chart.hold}>
			<BrowserFrame url="veneto.app/territories">
				<p class="w-title">{m.territories_chart_title()}</p>
				<ul class="bars">
					{#each byRegistered as p, i (p.code)}
						<li>
							<button class="bar" class:on={i === chart.index} type="button" aria-pressed={i === chart.index} onclick={() => (chart.index = i)}>
								<span class="bars__code">{p.code}</span>
								<span class="bars__track">
									<span class="bars__fill" style="width: {(p.registered / maxRegistered) * 100}%"></span>
								</span>
								<span class="bars__val">{formatNumber(p.registered, compact)}*</span>
							</button>
						</li>
					{/each}
				</ul>
				{#key picked.code}
					<div class="pick" aria-live="polite">
						<p class="pick__name">{picked.name}</p>
						<p class="pick__figs">
							<span><strong>{formatNumber(picked.registered)}</strong> {m.common_try_businesses()}</span>
							<span><strong>{density(picked)}</strong> {m.territories_table_density().toLowerCase()}</span>
						</p>
						<a class="pick__link" href={localizeHref(`/territories/${picked.id}`)}>
							{m.common_try_explore({ name: picked.name })} <span aria-hidden="true">→</span>
						</a>
					</div>
				{/key}
				<p class="w-note">{m.common_indicativeShort()}</p>
			</BrowserFrame>
			<FloatChip style="top: -18px; right: 8%;"><strong>7</strong> {m.home_chips_provinces()}</FloatChip>
			<FloatChip tone="apricot" delay={2} style="bottom: -16px; left: 6%;">{m.territories_hero_chip()}</FloatChip>
		</div>
	{/snippet}
</PageHero>

<!-- 01 PROVINCES -->
<section class="section section--ink" use:onscreen>
	<div class="container">
		<div class="section-head">
			<p class="kicker" use:reveal><span class="kicker__num">01</span>{m.territories_map_kicker()}</p>
			<h2 class="h2" use:reveal={60}>{m.territories_map_title()}</h2>
			<p class="lede" use:reveal={120}>{m.territories_map_lede()}</p>
		</div>
		<div class="explore">
			<div class="explore__map">
				<VenetoMap links labels highlight={lit} onhover={(c) => (lit = c)} title={m.home_explore_mapTitle()} />
				<p class="note">{m.home_explore_mapHint()}</p>
			</div>
			<ul class="cards">
				{#each PROVINCES as p, i (p.id)}
					<li use:reveal={i * 40}>
						<TerritoryCard province={p} active={lit === p.code} onhover={(on) => (lit = on ? p.code : null)} />
					</li>
				{/each}
			</ul>
		</div>
		<p class="note" style="margin-top: 20px">{m.common_demoCounts()}</p>
	</div>
</section>

<!-- 02 DESTINATION AREAS -->
<section class="section" use:onscreen>
	<div class="container">
		<div class="section-head">
			<p class="kicker" use:reveal><span class="kicker__num">02</span>{m.territories_areas_kicker()}</p>
			<h2 class="h2" use:reveal={60}>{m.territories_areas_title()}</h2>
			<p class="lede" use:reveal={120}>{m.territories_areas_lede()}</p>
		</div>
		<ul class="areas">
			{#each AREAS as a, i (a.id)}
				<li use:reveal={(i % 4) * 40}>
					<a class="area card-hover" href={localizeHref(`/territories/${a.provinces[0]}`)}>
						<span class="area__icon disc"><Icon name={a.icon} size={20} /></span>
						<span class="area__num">{String(i + 1).padStart(2, '0')}</span>
						<span class="area__name">{msg(`territories.areas.items.${a.id}`)}</span>
						<span class="area__prov">{a.provinces.map(provinceName).join(' · ')}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- TERRITORY BILLBOARD -->
<StatementBand
	lines={[m.territories_billboard_line1(), m.territories_billboard_line2(), m.territories_billboard_line3()]}
	align="right"
/>

<!-- 03 FIGURES -->
<section class="section">
	<div class="container">
		<div class="section-head">
			<p class="kicker" use:reveal><span class="kicker__num">03</span>{m.territories_figures_kicker()}</p>
			<h2 class="h2" use:reveal={60}>{m.territories_figures_title()}</h2>
		</div>
		<dl class="figures">
			<div use:reveal>
				<dd class="figure"><CountUp value={7} /></dd>
				<dt>{m.territories_figures_provinces()}</dt>
			</div>
			<div use:reveal={40}>
				<dd class="figure">{formatNumber(REGION_FIGURES.population, compact)}*</dd>
				<dt>{m.territories_figures_population()}</dt>
			</div>
			<div use:reveal={80}>
				<dd class="figure"><CountUp value={REGION_FIGURES.registered} />*</dd>
				<dt>{m.home_stats_registered()}</dt>
			</div>
			<div use:reveal={120}>
				<dd class="figure">€<CountUp value={REGION_FIGURES.exportsBn} />{m.home_stats_bn()}*</dd>
				<dt>{m.home_stats_exports()}</dt>
			</div>
		</dl>
		<p class="note" style="margin-top: 20px">{m.common_indicative()}</p>
	</div>
</section>

<!-- 04 COMPARISON -->
<section class="section section--surface">
	<div class="container">
		<div class="section-head">
			<p class="kicker" use:reveal><span class="kicker__num">04</span>{m.territories_table_kicker()}</p>
			<h2 class="h2" use:reveal={60}>{m.territories_table_title()}</h2>
		</div>
		<div class="window" use:reveal={100}>
			<div class="window__bar">
				<span class="window__dots"><i></i><i></i><i></i></span>
				{m.territories_table_window()}
				<span class="badge badge--demo" style="margin-left: auto">{m.common_indicativeShort()}</span>
			</div>
			<div class="table-wrap">
				<table>
					<caption class="sr-only">{m.territories_table_title()}</caption>
					<thead>
						<tr>
							<th scope="col">{m.territories_table_territory()}</th>
							<th scope="col">{m.territories_table_role()}</th>
							<th scope="col" class="num">{m.territories_table_registered()}</th>
							<th scope="col" class="num">{m.territories_table_population()}</th>
							<th scope="col" class="num">{m.territories_table_density()}</th>
							<th scope="col">{m.territories_table_sectors()}</th>
						</tr>
					</thead>
					<tbody>
						{#each PROVINCES as p (p.id)}
							<tr>
								<th scope="row">
									<a href={localizeHref(`/territories/${p.id}`)} class="t-name"><span class="disc disc--sm">{p.code}</span>{p.name}</a>
								</th>
								<td>{msg(`content.provinces.${p.id}.role`)}</td>
								<td class="num">{formatNumber(p.registered)}*</td>
								<td class="num">{formatNumber(p.population)}*</td>
								<td class="num">{density(p)}</td>
								<td class="sectors">{p.sectors.slice(0, 3).map((s) => msg(`content.industries.${s}.name`)).join(' · ')}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		<p class="note" style="margin-top: 16px">{m.common_indicative()}</p>
		<p class="independence"><Icon name="shield" size={16} /> {m.common_independence()}</p>
	</div>
</section>

<ClosingBand
	title={m.territories_closing_title()}
	text={m.territories_closing_text()}
	cta={m.territories_closing_cta()}
	secondary={{ label: m.home_featured_cta(), href: '/business' }}
/>

<style>
	:global(.phero__copy) .hero-title {
		text-transform: uppercase;
		letter-spacing: 0;
		line-height: 1.02;
		font-size: clamp(2.2rem, 1.586rem + 2.729vw, 3.9rem);
	}
	.hero-title span {
		display: block;
	}
	.stage {
		position: relative;
		/* Resting angle; the tilt action leans it toward the pointer */
		transform: perspective(1400px) rotateY(var(--ry, -8deg)) rotateX(var(--rx, 4deg));
		transition: transform 0.6s var(--ease);
	}
	.w-title {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.15rem;
		margin-bottom: 14px;
	}
	.w-note {
		margin-top: 12px;
		font-size: 0.7rem;
		color: var(--text-muted);
	}
	.bars {
		display: grid;
		gap: 9px;
	}
	.bar {
		display: grid;
		/* rem, so the code and value columns widen when text grows */
		grid-template-columns: 1.875rem 1fr 3.25rem;
		align-items: center;
		gap: 10px;
		width: 100%;
		margin: -3px 0;
		padding: 3px 6px;
		border: 0;
		border-radius: 8px;
		background: none;
		color: inherit;
		font: inherit;
		font-size: 0.78rem;
		font-weight: 800;
		text-align: left;
		cursor: pointer;
		transition: background 0.2s;
	}
	.bar:hover {
		background: rgba(var(--rust-rgb), 0.08);
	}
	.bar:focus-visible {
		outline: 2px solid var(--vermilion);
	}
	.bar.on {
		background: rgba(var(--rust-rgb), 0.1);
		color: var(--vermilion-deep);
	}
	.bars__track {
		height: 12px;
		border-radius: 6px;
		background: var(--surface);
		overflow: hidden;
	}
	.bars__fill {
		display: block;
		height: 100%;
		border-radius: 6px;
		background: var(--metal-champagne);
		transform-origin: left;
		transition: filter 0.3s;
	}
	.bar:hover .bars__fill {
		filter: brightness(1.06);
	}
	.bar.on .bars__fill {
		background: var(--metal-copper);
		/* The selected bar regrows; under reduced motion it stays at full width */
		@media (prefers-reduced-motion: no-preference) {
			animation: bar-grow 0.6s var(--ease);
		}
	}
	@keyframes bar-grow {
		from {
			scale: 0.4 1;
		}
	}
	/* Selected province */
	.pick {
		display: grid;
		gap: 4px;
		margin-top: 14px;
		padding: 12px 14px;
		border-radius: 12px;
		background: var(--surface);
		border-left: 3px solid var(--vermilion);
		/* Under reduced motion the new province only fades in; the rise is opt-in */
		animation: pick-fade 0.45s var(--ease);
		@media (prefers-reduced-motion: no-preference) {
			animation-name: pick-in;
		}
	}
	.pick__name {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.1rem;
	}
	.pick__figs {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 14px;
		font-size: 0.76rem;
		color: var(--text-muted);
	}
	.pick__figs strong {
		color: var(--text);
		font-variant-numeric: tabular-nums;
	}
	.pick__link {
		justify-self: start;
		margin-top: 2px;
		font-size: 0.78rem;
		font-weight: 800;
		color: var(--vermilion-deep);
		text-decoration: none;
	}
	.pick__link:hover {
		text-decoration: underline;
	}
	@keyframes pick-in {
		from {
			opacity: 0;
			translate: 0 6px;
		}
	}
	@keyframes pick-fade {
		from {
			opacity: 0;
		}
	}
	.bars__val {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}

	.figures {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 24px;
		margin: 0;
	}
	.figures div {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding-top: 18px;
		border-top: 2px solid var(--ink);
	}
	.figures dd {
		margin: 0;
	}
	.figures dt {
		color: var(--text-muted);
		font-weight: 600;
		font-size: 0.92rem;
	}
	@media (max-width: 53.75em) {
		.figures {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.explore {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		gap: clamp(2rem, 1.217rem + 3.478vw, 4rem);
		align-items: start;
	}
	.explore__map {
		position: sticky;
		top: calc(var(--header-h) + 24px);
		display: grid;
		gap: 12px;
	}
	.cards {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
	}
	.cards li {
		display: grid;
	}
	@media (max-width: 61.25em) {
		.explore {
			grid-template-columns: 1fr;
		}
		.explore__map {
			position: static;
			max-width: 440px;
			margin-inline: auto;
		}
	}
	@media (max-width: 35em) {
		.cards {
			grid-template-columns: 1fr;
		}
	}

	.areas {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 14px;
	}
	.areas li {
		display: grid;
	}
	.area {
		position: relative;
		display: grid;
		grid-template-columns: auto 1fr;
		grid-template-areas: 'icon num' 'name name' 'prov prov';
		align-content: start;
		gap: 12px;
		padding: 20px;
		border-radius: var(--radius-card);
		border: 1px solid var(--line);
		background: var(--surface);
		text-decoration: none;
	}
	.area:hover {
		border-color: rgba(var(--glow-rgb), 0.55);
	}
	.area__icon {
		grid-area: icon;
	}
	.area__num {
		grid-area: num;
		justify-self: end;
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		color: var(--text-muted);
	}
	.area__name {
		grid-area: name;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.22rem;
		line-height: 1.15;
	}
	.area__prov {
		grid-area: prov;
		font-size: 0.68rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--vermilion-deep);
	}
	@media (max-width: 61.25em) {
		.areas {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 30em) {
		.areas {
			grid-template-columns: 1fr;
		}
	}

	.table-wrap {
		overflow-x: auto;
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.9rem;
		min-width: 760px;
	}
	th,
	td {
		padding: 14px 18px;
		text-align: left;
		border-bottom: 1px solid var(--line);
		vertical-align: middle;
	}
	thead th {
		font-size: 0.68rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-muted);
		background: var(--surface);
	}
	.num {
		text-align: right;
		font-variant-numeric: tabular-nums;
		font-weight: 700;
	}
	.t-name {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.1rem;
		text-decoration: none;
	}
	.t-name:hover {
		color: var(--vermilion-deep);
	}
	.t-name .disc {
		font-family: var(--font-sans);
		font-size: 0.66rem;
		font-weight: 800;
	}
	.sectors {
		color: var(--text-muted);
		font-size: 0.82rem;
	}
	.independence {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 28px;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--text-muted);
	}
</style>
