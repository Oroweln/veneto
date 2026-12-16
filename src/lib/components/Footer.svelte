<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { msg } from '#lib/i18n.js';
	import { FOOTER_COLUMNS } from '#lib/data/nav.js';
	import logoMark from '#lib/assets/logo-mark.svg';
	import logoWordmark from '#lib/assets/logo-wordmark.svg';
	import LangSwitch from './LangSwitch.svelte';
	import AppBadges from './AppBadges.svelte';
	import Icon from './Icon.svelte';

	const year = new Date().getFullYear();
	const ZOE = 'https://zoemilano.rs/';

	const socials = [
		{ name: 'LinkedIn', short: 'in' },
		{ name: 'Instagram', short: 'ig' },
		{ name: 'YouTube', short: 'yt' }
	];
</script>

<footer class="footer on-ink">
	<div class="metal-edge"></div>
	<div class="container footer__inner">
		<div class="brand-col">
			<div class="brand-main">
			<img class="mark" src={logoMark} alt="" width="110" height="110" />
			<img class="wordmark" src={logoWordmark} alt={m.brand_name()} width="420" height="36" />
			<p class="claim statement">{m.footer_statement()}</p>
			<p class="about">{m.footer_about()}</p>
			<p class="provided">
				{m.footer_provided()}
				<a class="owner-link" href={ZOE} target="_blank" rel="noopener">
					ZOE MILANO d.o.o.<Icon name="arrowUpRight" size={13} /><span class="sr-only">({m.common_newTab()})</span>
				</a>
			</p>
			</div>
			<div class="brand-side">
			<p class="independence">
				{m.footer_independence()}
				<a href={localizeHref('/legal')}>{m.footer_readStatement()}</a>
			</p>
			<div class="socials">
				{#each socials as s (s.name)}
					<span class="social" title="{s.name} · {m.common_soon()}">
						<span aria-hidden="true">{s.short}</span>
						<span class="sr-only">{s.name} · {m.common_soon()}</span>
					</span>
				{/each}
			</div>
			<AppBadges />
			<LangSwitch />
			</div>
		</div>

		{#each FOOTER_COLUMNS as col (col.key)}
			<nav class="col" aria-label={msg(`nav.groups.${col.key}`)}>
				<p class="col__title">{msg(`nav.groups.${col.key}`)}</p>
				<ul>
					{#each col.items as item (item.href + item.key)}
						<li><a href={localizeHref(item.href)}>{msg(`footer.links.${item.key}`)}</a></li>
					{/each}
				</ul>
			</nav>
		{/each}
	</div>
	<div class="container bottom">
		<p>{m.brand_name()} · {m.footer_bottomLine()}</p>
		<p>
			© {year}
			<a class="owner-link" href={ZOE} target="_blank" rel="noopener">
				{m.brand_owner()}<Icon name="arrowUpRight" size={13} /><span class="sr-only">({m.common_newTab()})</span>
			</a>
			· {m.footer_owner()}
		</p>
	</div>
</footer>

<style>
	.footer {
		background: var(--ink);
		color: var(--cream);
		position: relative;
		overflow: hidden;
	}
	.footer::before {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(50% 60% at 10% 0%, rgba(var(--glow-rgb), 0.14), transparent 70%);
		pointer-events: none;
	}
	.footer__inner {
		position: relative;
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 40px 28px;
		padding-block: clamp(3.5rem, 2.697rem + 3.567vw, 5.5rem) 40px;
	}
	/* Brand row above the link columns */
	.brand-col {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
		gap: 32px clamp(2rem, 0.839rem + 5.161vw, 6rem);
		align-items: end;
		padding-bottom: 40px;
		border-bottom: 1px solid var(--line-on-ink);
	}
	.brand-main,
	.brand-side {
		display: grid;
		gap: 18px;
		justify-items: start;
		align-content: start;
	}
	.mark {
		width: 110px;
		height: 110px;
	}
	.wordmark {
		display: block;
		width: min(420px, 100%);
		height: auto;
	}
	.claim {
		font-size: 1.35rem;
		line-height: 1.2;
	}
	.about {
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--cream);
		max-width: 40ch;
	}
	.provided {
		font-size: 0.86rem;
		color: var(--text-on-ink-muted);
	}
	.independence a {
		color: var(--gold);
		font-weight: 800;
		text-underline-offset: 3px;
	}
	.independence {
		font-size: 0.86rem;
		color: var(--text-on-ink-muted);
		max-width: 44ch;
	}
	.socials {
		display: flex;
		gap: 8px;
	}
	.social {
		display: grid;
		place-items: center;
		/* rem, so the circle grows with the text inside it */
		width: 2.375rem;
		height: 2.375rem;
		border-radius: 50%;
		border: 1px solid var(--line-on-ink);
		font-size: 0.72rem;
		font-weight: 800;
		color: var(--text-on-ink-muted);
	}
	.col__title {
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--apricot);
		margin-bottom: 14px;
	}
	.col li + li {
		margin-top: 8px;
	}
	.col a {
		font-size: 0.88rem;
		line-height: 1.35;
		text-decoration: none;
		color: var(--text-on-ink-muted);
	}
	.col a:hover {
		color: var(--cream);
	}
	.bottom {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 8px 24px;
		padding-block: 22px 28px;
		border-top: 1px solid var(--line-on-ink);
		font-size: 0.78rem;
		color: var(--text-on-ink-muted);
	}
	.owner-link {
		display: inline-flex;
		align-items: center;
		gap: 3px;
		font-weight: 800;
		color: var(--gold);
		text-decoration: underline;
		text-decoration-color: rgba(var(--glow-2-rgb), 0.5);
		text-underline-offset: 3px;
		transition: color 0.2s, text-decoration-color 0.2s;
	}
	.owner-link:hover {
		color: var(--cream);
		text-decoration-color: var(--cream);
	}
	@media (max-width: 56.25em) {
		.brand-col {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 47.5em) {
		.footer__inner {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
