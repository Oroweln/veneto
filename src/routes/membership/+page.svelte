<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { msg } from '#lib/i18n.js';
	import { reveal, onscreen } from '#lib/actions/reveal.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import ClosingBand from '#lib/components/ClosingBand.svelte';
	import Icon from '#lib/components/Icon.svelte';


	/** Plans in order. `features` = number of items in membershipPage.plans.{key}.features (f1…fn). */
	const PLANS = [
		{ key: 'free', features: 7 },
		{ key: 'region', features: 10 },
		{ key: 'business', features: 11 },
		{ key: 'ecosystem', features: 8, dark: true }
	];
	/** Payment, in order. Text: membershipPage.payment.steps.{key}. */
	const PAYMENT = [
		{ key: 'transfer', icon: 'euro' },
		{ key: 'receipt', icon: 'news' },
		{ key: 'activation', icon: 'check' }
	] as const;
	const PLATFORMS = ['Veneto.app', 'Lombardia.app', 'LazioItalia.app', 'Liguria.app', 'Montalcino.app', 'Sannio.app'];
	const signup = (plan: string) => `${localizeHref('/register')}?plan=${plan}`;
</script>

<Seo title={m.membershipPage_seo_title()} description={m.membershipPage_seo_description()} />

<PageHero crumbs={[{ label: m.sections_platform_name(), href: '/platform' }, { label: m.sections_membership_name() }]}>
	{#snippet copy()}
		<p class="eyebrow">{m.membershipPage_hero_eyebrow()}</p>
		<h1 class="hero-title">
			<span>{m.membershipPage_hero_line1()}</span>
			<span class="metal-text">{m.membershipPage_hero_line2()}</span>
		</h1>
		<p class="lede">{m.membershipPage_hero_text()}</p>
	{/snippet}
</PageHero>

<section class="section" id="plans" use:onscreen>
	<div class="container">
		<ul class="plans">
			{#each PLANS as p, i (p.key)}
				<li class="plan" class:plan--dark={p.dark} class:on-ink={p.dark} use:reveal={i * 60}>
					<div class="plan__head">
						<p class="plan__name"><span class="plan__z">Z</span>{msg(`membershipPage.plans.${p.key}.name`)}</p>
						<p class="plan__price">
							<strong>{msg(`membershipPage.plans.${p.key}.price`)}</strong>
							{#if p.key !== 'free'}<span>{m.membershipPage_perYear()}</span>{/if}
						</p>
						<p class="plan__for">{msg(`membershipPage.plans.${p.key}.for`)}</p>
					</div>
					<a class="btn {p.key === 'free' ? 'btn--outline' : 'btn--primary'} plan__cta" href={signup(p.key)}>
						{msg(`membershipPage.plans.${p.key}.cta`)} <span class="arrow">→</span>
					</a>
					<p class="plan__includes">{m.membershipPage_includes()}</p>
					<ul class="plan__features">
						{#each Array.from({ length: p.features }, (_, n) => `f${n + 1}`) as f (f)}
							<li><Icon name="check" size={15} />{msg(`membershipPage.plans.${p.key}.features.${f}`)}</li>
						{/each}
					</ul>
					{#if p.key === 'ecosystem'}
						<div class="plan__platforms">
							<p class="plan__includes">{m.membershipPage_platformsTitle()}</p>
							<ul>
								{#each PLATFORMS as name (name)}<li>{name}</li>{/each}
								<li class="future">{m.membershipPage_futurePlatforms()}</li>
							</ul>
						</div>
					{/if}
				</li>
			{/each}
		</ul>
		<p class="note" style="margin-top: 20px">{m.membershipPage_note()}</p>
	</div>
</section>

<!-- PAYMENT INFORMATION -->
<section class="section section--surface" use:onscreen>
	<div class="container">
		<div class="section-head section-head--split">
			<div use:reveal>
				<p class="kicker">{m.membershipPage_payment_kicker()}</p>
				<h2 class="h2" style="margin-top: 14px">{m.membershipPage_payment_title()}</h2>
			</div>
			<p class="lede" use:reveal={80}>{m.membershipPage_payment_lede()}</p>
		</div>
		<ol class="pay">
			{#each PAYMENT as s, i (s.key)}
				<li class="pay__step" use:reveal={i * 60}>
					<span class="pay__num">{i + 1}</span>
					<span class="disc"><Icon name={s.icon} size={20} /></span>
					<h3>{msg(`membershipPage.payment.steps.${s.key}.title`)}</h3>
					<p>{msg(`membershipPage.payment.steps.${s.key}.text`)}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<ClosingBand
	title={m.membershipPage_closing_title()}
	text={m.membershipPage_closing_text()}
	cta={m.membershipPage_plans_free_cta()}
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

	.plans {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 14px;
		align-items: start;
	}
	.plan {
		display: grid;
		gap: 18px;
		padding: 26px 22px;
		border-radius: 26px;
		border: 1px solid var(--line);
		background: var(--surface);
	}
	.plan--dark {
		background:
			radial-gradient(70% 40% at 100% 0%, rgba(var(--glow-2-rgb), 0.18), transparent 70%),
			var(--ink-2);
		border-color: transparent;
		color: var(--cream);
		box-shadow: var(--shadow-light);
	}
	.plan__head {
		display: grid;
		gap: 10px;
	}
	.plan__name {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 0.8rem;
		font-weight: 800;
		letter-spacing: 0.16em;
		text-transform: uppercase;
	}
	.plan__z {
		display: grid;
		place-items: center;
		/* rem, so the square grows with the letter inside it */
		width: 1.875rem;
		height: 1.875rem;
		border-radius: 8px;
		background: var(--burgundy);
		color: var(--gold);
		font-family: var(--font-display);
		font-size: 1.1rem;
		letter-spacing: 0;
	}
	.plan--dark .plan__z {
		background: var(--metal-gold);
		color: var(--ink);
	}
	.plan__price {
		display: flex;
		align-items: baseline;
		gap: 8px;
	}
	.plan__price strong {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(2.2rem, 1.949rem + 1.115vw, 2.9rem);
		line-height: 1;
	}
	.plan__price span {
		font-size: 0.85rem;
		font-weight: 700;
		color: var(--text-muted);
	}
	.plan--dark .plan__price span,
	.plan--dark .plan__for {
		color: var(--text-on-ink-muted);
	}
	.plan__for {
		min-height: 4.8em;
		font-size: 0.9rem;
		color: var(--text-muted);
	}
	.plan__cta {
		justify-content: center;
		min-height: 48px;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		font-size: 0.82rem;
	}
	.plan__includes {
		padding-top: 16px;
		border-top: 1px solid var(--line);
		font-size: 0.66rem;
		font-weight: 800;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.plan--dark .plan__includes {
		border-color: var(--line-on-ink);
		color: var(--gold);
	}
	.plan__features {
		display: grid;
		gap: 9px;
		margin-top: -6px;
	}
	.plan__features li {
		display: flex;
		gap: 9px;
		align-items: flex-start;
		font-size: 0.88rem;
		font-weight: 600;
		line-height: 1.4;
	}
	.plan__features :global(svg) {
		flex: none;
		margin-top: 2px;
		color: var(--vermilion);
	}
	.plan__platforms {
		display: grid;
		gap: 10px;
	}
	.plan__platforms ul {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.plan__platforms li {
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--line-on-ink);
		font-size: 0.74rem;
		font-weight: 700;
	}
	.plan__platforms li.future {
		border-style: dashed;
		color: var(--text-on-ink-muted);
	}
	.pay {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	.pay__step {
		position: relative;
		display: grid;
		gap: 12px;
		justify-items: start;
		align-content: start;
		padding: 26px 24px;
		border-radius: var(--radius-card);
		border: 1px solid var(--line);
		background: var(--paper);
	}
	.pay__num {
		position: absolute;
		top: 18px;
		right: 22px;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 2.4rem;
		line-height: 1;
		color: var(--line);
	}
	.pay__step h3 {
		font-size: 1.3rem;
	}
	.pay__step p {
		color: var(--text-muted);
	}
	@media (max-width: 56.25em) {
		.pay {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 68.75em) {
		.plans {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 40em) {
		.plans {
			grid-template-columns: 1fr;
		}
		.plan__for {
			min-height: 0;
		}
	}
</style>
