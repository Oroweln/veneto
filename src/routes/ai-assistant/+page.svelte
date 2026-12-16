<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { msg } from '#lib/i18n.js';
	import { reveal, onscreen } from '#lib/actions/reveal.js';
	import type { IconName } from '#lib/components/icons.js';
	import { toLines } from '#lib/billboards.js';
	import Seo from '#lib/components/Seo.svelte';
	import StatementBand from '#lib/components/StatementBand.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import BrowserFrame from '#lib/components/BrowserFrame.svelte';
	import CategoryGrid from '#lib/components/CategoryGrid.svelte';
	import ClosingBand from '#lib/components/ClosingBand.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import TryHint from '#lib/components/TryHint.svelte';
	import { tilt } from '#lib/actions/tilt.js';
	import { createDemo } from '#lib/actions/demo.svelte.js';
	import { prefersReducedMotion } from 'svelte/motion';


	/** What the future assistant may help with. Names: aiPage.help.items.{id}. */
	const HELP: { id: string; icon: IconName }[] = [
		{ id: 'funding', icon: 'euro' },
		{ id: 'filters', icon: 'search' },
		{ id: 'partners', icon: 'link' },
		{ id: 'navigate', icon: 'compass' },
		{ id: 'project', icon: 'news' },
		{ id: 'advisors', icon: 'briefcase' },
		{ id: 'services', icon: 'target' }
	];
	/** Transparency commitments. Text: aiPage.principles.{key}. */
	const PRINCIPLES: { key: string; icon: IconName }[] = [
		{ key: 'disclosure', icon: 'chip' },
		{ key: 'advice', icon: 'shield' }
	];

	/** Sample questions in the hero. Text: aiPage.stage (first) and aiPage.stage.q2 / q3. */
	const QA: { base: string; refs: [IconName, IconName] }[] = [
		{ base: 'aiPage.stage', refs: ['euro', 'link'] },
		{ base: 'aiPage.stage.q2', refs: ['link', 'calendar'] },
		{ base: 'aiPage.stage.q3', refs: ['news', 'lock'] }
	];
	const chat = createDemo(() => QA.length, { ms: 7000 });
	const qa = $derived(QA[chat.index]);
	const answer = $derived(msg(`${qa.base}.answer`));

	// The answer types itself out; the references appear once it is complete. Under reduced
	// motion the full answer shows at once (prefersReducedMotion is reactive, so this re-runs
	// if the visitor changes the setting while the page is open).
	let typed = $state(0);
	$effect(() => {
		const full = answer.length;
		if (prefersReducedMotion.current) {
			typed = full;
			return;
		}
		typed = 0;
		const id = setInterval(() => {
			typed = Math.min(full, typed + 2);
			if (typed >= full) clearInterval(id);
		}, 16);
		return () => clearInterval(id);
	});
</script>

<Seo title={m.aiPage_seo_title()} description={m.aiPage_seo_description()} />

<PageHero crumbs={[{ label: m.sections_platform_name(), href: '/platform' }, { label: m.sections_aiAssistant_name() }]}>
	{#snippet copy()}
		<p class="eyebrow">{m.aiPage_hero_eyebrow()}</p>
		<h1 class="hero-title">
			<span>{m.aiPage_hero_line1()}</span>
			<span class="metal-text">{m.aiPage_hero_line2()}</span>
		</h1>
		<p class="lede">{m.aiPage_hero_text()}</p>
		<span class="status"><Icon name="bulb" size={15} />{m.aiPage_status()}</span>
	{/snippet}
	{#snippet stage()}
		<TryHint hint={m.common_try_ai()} done={chat.touched} />
		<div class="stage" use:tilt {...chat.hold}>
			<BrowserFrame url="veneto.app/assistant">
				<div class="ai">
					<p class="ai__notice"><Icon name="chip" size={14} />{m.aiPage_stage_notice()}</p>
					{#key chat.index}
						<p class="ai__q">{msg(`${qa.base}.question`)}</p>
					{/key}
					<div class="ai__a" aria-live="polite">
						<span class="ai__tag">{m.aiPage_stage_tag()}</span>
						<!-- Full answer reserves the height; the typed part is drawn over it -->
						<p class="ai__text">
							<span class="ai__ghost" aria-hidden="true">{answer}</span>
							<span class="ai__typed">{answer.slice(0, typed)}{#if typed < answer.length}<i class="ai__caret"></i>{/if}</span>
						</p>
						<ul class:shown={typed >= answer.length}>
							<li><Icon name={qa.refs[0]} size={13} />{msg(`${qa.base}.r1`)}</li>
							<li><Icon name={qa.refs[1]} size={13} />{msg(`${qa.base}.r2`)}</li>
						</ul>
					</div>
					<div class="ai__ask">
						{#each QA as item, i (item.base)}
							<button class="ai__chip" class:on={i === chat.index} type="button" aria-pressed={i === chat.index} onclick={() => (chat.index = i)}>
								{msg(`${item.base}.question`)}
							</button>
						{/each}
					</div>
					<p class="ai__disclaimer"><Icon name="shield" size={13} />{m.aiPage_stage_disclaimer()}</p>
					<span class="badge badge--demo ai__badge">{m.aiPage_stage_badge()}</span>
				</div>
			</BrowserFrame>
		</div>
	{/snippet}
</PageHero>

<!-- 01 WHAT IT MAY HELP WITH -->
<section class="section" use:onscreen>
	<div class="container">
		<div class="section-head section-head--split">
			<div use:reveal>
				<p class="kicker"><span class="kicker__num">01</span>{m.aiPage_help_kicker()}</p>
				<h2 class="h2" style="margin-top: 14px">{m.aiPage_help_title()}</h2>
			</div>
			<p class="lede" use:reveal={80}>{m.aiPage_help_lede()}</p>
		</div>
		<CategoryGrid
			items={HELP}
			prefix="aiPage.help.items"
			join={{ text: m.aiPage_help_join(), cta: m.nav_joinNetwork(), href: '/register' }}
		/>
	</div>
</section>

<!-- BILLBOARD -->
<StatementBand lines={toLines(m.content_bank_matchmaking_ideasNeedExpertise())} size="lg" />

<!-- 02 TRANSPARENCY -->
<section class="section section--surface" use:onscreen>
	<div class="container">
		<div class="section-head">
			<p class="kicker" use:reveal><span class="kicker__num">02</span>{m.aiPage_principles_kicker()}</p>
			<h2 class="h2" use:reveal={60}>{m.aiPage_principles_title()}</h2>
		</div>
		<div class="principles">
			{#each PRINCIPLES as p, i (p.key)}
				<div class="principle" use:reveal={i * 80}>
					<span class="disc"><Icon name={p.icon} size={20} /></span>
					<h3>{msg(`aiPage.principles.${p.key}.title`)}</h3>
					<p>{msg(`aiPage.principles.${p.key}.text`)}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<ClosingBand
	title={m.aiPage_closing_title()}
	text={m.aiPage_closing_text()}
	cta={m.nav_joinNetwork()}
	href="/register"
	secondary={{ label: m.sections_contact_name(), href: '/contact' }}
/>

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
	.status {
		justify-self: start;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		margin-top: 6px;
		padding: 7px 14px;
		border-radius: 999px;
		border: 1px dashed rgba(var(--glow-2-rgb), 0.6);
		font-size: 0.7rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--gold);
	}
	.stage {
		position: relative;
		/* Resting angle; the tilt action leans it toward the pointer */
		transform: perspective(1400px) rotateY(var(--ry, -8deg)) rotateX(var(--rx, 4deg));
		transition: transform 0.6s var(--ease);
	}

	/* Sample assistant */
	.ai {
		display: grid;
		gap: 12px;
	}
	.ai__notice,
	.ai__disclaimer {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 12px;
		border-radius: 10px;
		font-size: 0.72rem;
		font-weight: 700;
	}
	.ai__notice {
		background: var(--burgundy);
		color: var(--cream);
	}
	.ai__disclaimer {
		background: var(--surface);
		color: var(--text-muted);
		font-weight: 600;
	}
	.ai__q {
		justify-self: end;
		max-width: 80%;
		padding: 10px 14px;
		border-radius: 14px 14px 4px 14px;
		background: var(--ink-2);
		color: var(--cream);
		font-size: 0.82rem;
	}
	.ai__a {
		display: grid;
		gap: 8px;
		max-width: 92%;
		padding: 12px 14px;
		border-radius: 14px 14px 14px 4px;
		background: var(--surface);
		border: 1px solid var(--line);
		font-size: 0.8rem;
		line-height: 1.45;
	}
	.ai__tag {
		justify-self: start;
		padding: 2px 8px;
		border-radius: 999px;
		background: var(--metal-champagne);
		font-size: 0.58rem;
		font-weight: 800;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}
	/* Hidden only while the answer is still typing (never under reduced motion, where the
	   answer is complete at once); the rise is opt-in, the fade stays */
	.ai__a ul {
		display: grid;
		gap: 5px;
		opacity: 0;
		transition: opacity 0.35s;
		@media (prefers-reduced-motion: no-preference) {
			translate: 0 4px;
			transition:
				opacity 0.35s,
				translate 0.35s var(--ease);
		}
	}
	.ai__a ul.shown {
		opacity: 1;
		translate: none;
	}
	.ai__q {
		animation: ask-fade 0.4s var(--ease);
		@media (prefers-reduced-motion: no-preference) {
			animation-name: ask;
		}
	}
	@keyframes ask {
		from {
			opacity: 0;
			translate: 0 8px;
		}
	}
	@keyframes ask-fade {
		from {
			opacity: 0;
		}
	}
	.ai__text {
		display: grid;
	}
	.ai__ghost,
	.ai__typed {
		grid-area: 1 / 1;
	}
	.ai__ghost {
		visibility: hidden;
	}
	.ai__caret {
		display: inline-block;
		width: 2px;
		height: 1em;
		margin-left: 2px;
		vertical-align: -2px;
		background: var(--burgundy);
		animation: blink 0.8s steps(2) infinite;
	}
	@keyframes blink {
		to {
			opacity: 0;
		}
	}
	/* Sample questions */
	.ai__ask {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.ai__chip {
		padding: 6px 11px;
		border-radius: 999px;
		border: 1px solid var(--line);
		background: var(--paper);
		color: var(--text);
		font: inherit;
		font-size: 0.7rem;
		font-weight: 700;
		text-align: left;
		cursor: pointer;
		transition:
			background 0.2s,
			border-color 0.2s,
			color 0.2s;
		@media (prefers-reduced-motion: no-preference) {
			transition:
				background 0.2s,
				border-color 0.2s,
				color 0.2s,
				translate 0.2s var(--ease);
		}
	}
	.ai__chip:hover {
		border-color: var(--ink-2);
		@media (prefers-reduced-motion: no-preference) {
			translate: 0 -2px;
		}
	}
	.ai__chip:focus-visible {
		outline: 2px solid var(--vermilion);
		outline-offset: 2px;
	}
	.ai__chip.on {
		background: var(--ink-2);
		border-color: var(--ink-2);
		color: var(--cream);
	}
	.ai__a li {
		display: flex;
		align-items: center;
		gap: 7px;
		font-weight: 700;
		color: var(--burgundy);
	}
	.ai__badge {
		justify-self: center;
	}

	.principles {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
	}
	.principle {
		display: grid;
		gap: 14px;
		justify-items: start;
		align-content: start;
		padding: clamp(1.5rem, 1.179rem + 1.429vw, 2.25rem);
		border-radius: var(--radius-card);
		border: 1px solid var(--line);
		background: var(--paper);
	}
	.principle h3 {
		font-size: clamp(1.3rem, 1.136rem + 0.73vw, 1.7rem);
	}
	.principle p {
		color: var(--text-muted);
	}
	@media (max-width: 50em) {
		.principles {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 32.5em) {
		.stage {
			transform: none;
		}
	}
</style>
