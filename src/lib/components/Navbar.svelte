<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { deLocalizeHref, localizeHref } from '#lib/paraglide/runtime.js';
	import { msg } from '#lib/i18n.js';
	import { COMPANY, ECOSYSTEM_MENU, LEGAL, MAIN_NAV, PLATFORM_KEY, PLATFORM_MENU, RESOURCES } from '#lib/data/nav.js';
	import logoMark from '#lib/assets/logo-mark.svg';
	import logoWordmark from '#lib/assets/logo-wordmark.svg';
	import Icon from './Icon.svelte';
	import LangSwitch from './LangSwitch.svelte';

	let progress = $state(0);
	let scrolled = $state(false);
	let dialog: HTMLDialogElement | undefined = $state();
	/** Open dropdown in the main bar (ecosystem or platform), if any. */
	let openMenu = $state<string | null>(null);
	let menuItems: Record<string, HTMLElement> = $state({});

	/** Dropdowns in the main bar. Labels: nav.items.{key}, nav.{key}Menu, nav.{key}Intro. */
	const DROPDOWNS = [
		{ key: 'ecosystem', items: ECOSYSTEM_MENU, overview: null },
		{ key: PLATFORM_KEY, items: PLATFORM_MENU, overview: '/platform' }
	];

	function onScroll() {
		const max = document.documentElement.scrollHeight - window.innerHeight;
		progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
		// Big logo at the top of the page, compact once scrolling.
		if (!scrolled && window.scrollY > 80) scrolled = true;
		else if (scrolled && window.scrollY < 10) scrolled = false;
	}

	function onKey(e: KeyboardEvent) {
		if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			goto(localizeHref('/search'));
		}
		if (e.key === 'Escape' && openMenu) {
			menuItems[openMenu]?.querySelector('button')?.focus();
			openMenu = null;
		}
	}

	function onPointerDown(e: PointerEvent) {
		if (openMenu && !menuItems[openMenu]?.contains(e.target as Node)) openMenu = null;
	}

	afterNavigate(() => {
		dialog?.close();
		openMenu = null;
		onScroll();
	});

	const current = $derived(deLocalizeHref(page.url.pathname));
	const isActive = (href: string) => current === href || current.startsWith(href + '/');
	// Drawer extras: everything not already in the main list.
	const drawerGroups = [
		{ key: 'resources', items: RESOURCES },
		{ key: 'company', items: COMPANY.filter((item) => !MAIN_NAV.some((menu) => menu.href === item.href)) }
	];
	const menuActive = (menu: (typeof DROPDOWNS)[number]) =>
		(menu.overview !== null && isActive(menu.overview)) || menu.items.some((item) => isActive(item.href));
</script>

<svelte:window onscroll={onScroll} onkeydown={onKey} onpointerdown={onPointerDown} />

<header class="nav on-ink" class:scrolled>
	<div class="container top">
		<a class="brand" href={localizeHref('/')} aria-label={m.nav_homeLabel()}>
			<img class="mark" src={logoMark} alt="" width="88" height="88" />
			<span class="brand__text">
				<img class="wordmark" src={logoWordmark} alt="" width="360" height="31" />
				<span class="tagline">{m.brand_tagline()}</span>
			</span>
		</a>

		<div class="actions">
			<span class="lang-wrap"><LangSwitch /></span>
			<a class="search-pill" href={localizeHref('/search')} aria-label={m.nav_search()}>
				<Icon name="search" size={17} />
				<span class="search-pill__text">{m.sections_search_name()}</span>
				<kbd>{m.nav_shortcut()}</kbd>
			</a>
			<a class="login" href={localizeHref('/login')}>{m.nav_login()}</a>
			<a class="btn btn--primary btn--sm join" href={localizeHref('/register')}>
				<span class="join__long">{m.nav_joinNetwork()}</span>
				<span class="join__short">{m.nav_join()}</span>
			</a>
			<button class="menu-pill" type="button" aria-haspopup="dialog" onclick={() => dialog?.showModal()}>
				<Icon name="menu" size={18} />
				<span>{m.nav_menu()}</span>
			</button>
		</div>
	</div>

	<nav class="main" aria-label={m.nav_main()}>
		<ul class="container main__list">
			{#each DROPDOWNS as menu (menu.key)}
				<li
					class="has-menu"
					bind:this={menuItems[menu.key]}
					onmouseenter={() => (openMenu = menu.key)}
					onmouseleave={() => (openMenu = null)}
					onfocusout={(e) => {
						if (!menuItems[menu.key]?.contains(e.relatedTarget as Node) && openMenu === menu.key) openMenu = null;
					}}
				>
					<button
						type="button"
						class="main__link"
						class:active={menuActive(menu)}
						aria-expanded={openMenu === menu.key}
						aria-controls="{menu.key}-menu"
						onclick={() => (openMenu = openMenu === menu.key ? null : menu.key)}
					>
						{msg(`nav.items.${menu.key}`)}
						<span class="chev" class:open={openMenu === menu.key}><Icon name="chevronDown" size={20} stroke={2} /></span>
					</button>
					<div id="{menu.key}-menu" class="panel panel--{menu.key}" class:open={openMenu === menu.key}>
						<div class="panel__inner">
							<p class="panel__intro">
								<span class="eyebrow">{msg(`nav.${menu.key}Menu`)}</span>
								<span class="panel__lede">{msg(`nav.${menu.key}Intro`)}</span>
							</p>
							<ul class="panel__grid">
								{#each menu.items as tool (tool.key)}
									<li>
										<a class="tool disc-host" href={localizeHref(tool.href)} aria-current={isActive(tool.href) ? 'page' : undefined}>
											<span class="disc disc--sm"><Icon name={tool.icon ?? 'star'} size={16} /></span>
											<span>
												<span class="tool__name">{msg(`nav.items.${tool.key}`)}</span>
												<span class="tool__text">{msg(`sections.${tool.key}.short`)}</span>
											</span>
										</a>
									</li>
								{/each}
							</ul>
							{#if menu.overview}
								<a class="panel__all" href={localizeHref(menu.overview)}>{msg(`nav.${menu.key}Overview`)} <span aria-hidden="true">→</span></a>
							{/if}
						</div>
					</div>
				</li>
			{/each}
			{#each MAIN_NAV.filter((item) => item.key !== PLATFORM_KEY) as item (item.key)}
				<li>
					<a class="main__link" class:active={isActive(item.href)} href={localizeHref(item.href)} aria-current={isActive(item.href) ? 'page' : undefined}>
						{msg(`nav.items.${item.key}`)}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
	<span class="progress" style="transform: scaleX({progress})" aria-hidden="true"></span>
</header>

<dialog class="drawer on-ink" bind:this={dialog} aria-label={m.nav_menu()} onclick={(e) => e.target === dialog && dialog?.close()}>
	<div class="drawer__panel">
		<div class="drawer__head">
			<a class="drawer__brand" href={localizeHref('/')} aria-label={m.nav_homeLabel()}>
				<img src={logoMark} alt="" width="48" height="48" />
				<img src={logoWordmark} alt="" width="190" height="16" />
			</a>
			<button class="close" type="button" onclick={() => dialog?.close()} aria-label={m.nav_close()}>
				<Icon name="close" size={22} />
			</button>
		</div>
		<div class="drawer__tools">
			<LangSwitch />
			<a class="drawer__search" href={localizeHref('/search')}><Icon name="search" size={16} />{m.sections_search_name()}</a>
		</div>
		<nav class="drawer__nav" aria-label={m.nav_main()}>
			<p class="eyebrow">{m.nav_groups_explore()}</p>
			<ul class="drawer__main">
				<li>
					<a href={localizeHref('/')} aria-current={current === '/' ? 'page' : undefined}>{m.nav_home()}</a>
				</li>
				{#each [...ECOSYSTEM_MENU, ...MAIN_NAV.filter((item) => item.key !== PLATFORM_KEY)] as item (item.key)}
					<li>
						<a href={localizeHref(item.href)} aria-current={isActive(item.href) ? 'page' : undefined}>
							{msg(`nav.items.${item.key}`)}
							{#if !item.live}<span class="soon">{m.common_soon()}</span>{/if}
						</a>
					</li>
				{/each}
			</ul>
			<div class="drawer__platform">
				<p class="eyebrow">{m.nav_items_platform()}</p>
				<ul>
					{#each PLATFORM_MENU as tool (tool.key)}
						<li>
							<a class="drawer__tool" href={localizeHref(tool.href)}>
								<span class="disc disc--sm"><Icon name={tool.icon ?? 'star'} size={15} /></span>
								{msg(`nav.items.${tool.key}`)}
							</a>
						</li>
					{/each}
				</ul>
				<a class="panel__all" href={localizeHref('/platform')}>{m.nav_platformOverview()} <span aria-hidden="true">→</span></a>
			</div>
			<div class="drawer__groups">
				{#each drawerGroups as g (g.key)}
					<div>
						<p class="eyebrow">{msg(`nav.groups.${g.key}`)}</p>
						<ul>
							{#each g.items as item (item.href)}
								<li><a href={localizeHref(item.href)}>{msg(`sections.${item.key}.name`)}</a></li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</nav>
		<div class="drawer__foot">
			<a class="btn btn--primary btn--big" href={localizeHref('/register')}>{m.nav_joinNetwork()} <span class="arrow">→</span></a>
			<a class="btn btn--ghost" href={localizeHref('/login')}>{m.nav_login()}</a>
			<p class="drawer__legal">
				{#each LEGAL as item (item.href)}<a href={localizeHref(item.href)}>{msg(`sections.${item.key}.name`)}</a>{/each}
			</p>
		</div>
	</div>
</dialog>

<style>
	.nav {
		position: sticky;
		top: 0;
		z-index: 50;
		background: rgba(var(--text-rgb), 0.97);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		color: var(--cream);
		border-bottom: 1px solid rgba(var(--cream-rgb), 0.08);
		text-transform: uppercase;
	}
	.nav button {
		text-transform: inherit;
	}

	/* Top row: brand + actions */
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		/* min-height, not height: the row grows if visitors scale up text */
		min-height: 104px;
		/* Under reduced motion the header switches size instantly; the shrink is opt-in */
		@media (prefers-reduced-motion: no-preference) {
			transition: min-height 0.4s var(--ease);
		}
	}
	.scrolled .top {
		min-height: 68px;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 16px;
		text-decoration: none;
		min-width: 0;
	}
	.brand__text {
		display: grid;
		gap: 2px;
		min-width: 0;
	}
	.mark,
	.wordmark,
	.tagline {
		@media (prefers-reduced-motion: no-preference) {
			transition:
				width 0.4s var(--ease),
				height 0.4s var(--ease),
				font-size 0.4s var(--ease);
		}
	}
	.mark {
		flex: none;
		width: 84px;
		height: 84px;
	}
	.wordmark {
		display: block;
		width: 360px;
		height: auto;
	}
	.scrolled .mark {
		width: 52px;
		height: 52px;
	}
	.scrolled .wordmark {
		width: 230px;
	}
	.scrolled .tagline {
		font-size: 0.6rem;
	}
	.tagline {
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-on-ink-muted);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.actions {
		display: flex;
		align-items: center;
		gap: 10px;
		flex: none;
	}
	.lang-wrap :global(.lang a) {
		min-width: 34px;
		height: auto;
		min-height: 28px;
		font-size: 0.72rem;
	}
	.search-pill,
	.menu-pill {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 40px;
		padding: 0 14px;
		border-radius: 999px;
		border: 1px solid var(--line-on-ink);
		background: rgba(var(--cream-rgb), 0.05);
		color: var(--cream);
		font-size: 0.85rem;
		font-weight: 700;
		text-decoration: none;
		transition: border-color 0.2s;
	}
	.search-pill:hover,
	.menu-pill:hover {
		border-color: var(--apricot);
	}
	.search-pill__text {
		color: var(--text-on-ink-muted);
	}
	kbd {
		font-family: var(--font-sans);
		font-size: 0.66rem;
		font-weight: 700;
		padding: 2px 7px;
		border-radius: 6px;
		background: rgba(var(--cream-rgb), 0.1);
		color: var(--text-on-ink-muted);
	}
	.login {
		padding: 0 6px;
		font-size: 0.86rem;
		font-weight: 800;
		text-decoration: none;
		color: var(--cream);
		white-space: nowrap;
	}
	.login:hover {
		color: var(--apricot);
	}
	.join {
		text-transform: uppercase;
		letter-spacing: 0.08em;
		min-height: 42px;
	}
	.join__short {
		display: none;
	}

	/* Second row: main navigation */
	.main {
		border-top: 1px solid rgba(var(--cream-rgb), 0.07);
	}
	.main__list {
		display: flex;
		flex-wrap: wrap;
		align-items: stretch;
		justify-content: center;
		column-gap: 34px;
		padding-block: 4px;
	}
	.main__list > li {
		position: relative;
		display: flex;
	}
	.main__link {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 4px;
		min-height: 52px;
		padding: 0 4px;
		font-size: 1.438rem;
		font-weight: 700;
		letter-spacing: 0.02em;
		color: var(--text-on-ink-muted);
		text-decoration: none;
		white-space: nowrap;
		transition: color 0.2s;
	}
	.main__link::after {
		content: '';
		position: absolute;
		left: 4px;
		right: 4px;
		bottom: -1px;
		height: 3px;
		border-radius: 3px 3px 0 0;
		background: var(--vermilion);
		scale: 0 1;
		/* Under reduced motion the underline simply appears; the grow is opt-in */
		@media (prefers-reduced-motion: no-preference) {
			transition: scale 0.3s var(--ease);
		}
	}
	.main__link:hover,
	.main__link.active,
	.main__link[aria-expanded='true'] {
		color: var(--cream);
	}
	.main__link.active::after,
	.main__link:hover::after {
		scale: none;
	}
	.chev {
		display: inline-grid;
		@media (prefers-reduced-motion: no-preference) {
			transition: rotate 0.3s var(--ease);
		}
	}
	.chev.open {
		rotate: 180deg;
	}

	/* Platform dropdown */
	.panel {
		position: absolute;
		top: 100%;
		left: 50%;
		width: min(640px, 90vw);
		padding-top: 10px;
		visibility: hidden;
		opacity: 0;
		translate: -50% 0;
		/* Under reduced motion the panel only fades; the small drop is opt-in */
		transition:
			opacity 0.25s var(--ease),
			visibility 0s 0.25s;
		@media (prefers-reduced-motion: no-preference) {
			translate: -50% -6px;
			transition:
				opacity 0.25s var(--ease),
				translate 0.25s var(--ease),
				visibility 0s 0.25s;
		}
	}
	.panel.open {
		visibility: visible;
		opacity: 1;
		translate: -50% 0;
		transition: opacity 0.25s var(--ease);
		@media (prefers-reduced-motion: no-preference) {
			transition:
				opacity 0.25s var(--ease),
				translate 0.25s var(--ease);
		}
	}
	.panel__inner {
		position: relative;
		display: grid;
		gap: 16px;
		padding: 22px;
		border-radius: 22px;
		background:
			radial-gradient(70% 60% at 100% 0%, rgba(var(--glow-rgb), 0.22), transparent 70%),
			var(--ink-2);
		border: 1px solid var(--line-on-ink);
		box-shadow: var(--shadow-dark);
		overflow: hidden;
	}
	.panel__inner::before {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		top: 0;
		height: 4px;
		background: var(--metal-champagne);
	}
	.panel__intro {
		display: grid;
		gap: 4px;
	}
	.panel__lede {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.25rem;
		line-height: 1.15;
	}
	.panel__grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 6px;
	}
	.tool {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 12px;
		align-items: start;
		padding: 12px;
		border-radius: 14px;
		text-decoration: none;
		transition: background 0.2s;
	}
	.tool:hover,
	.tool[aria-current='page'] {
		background: rgba(var(--cream-rgb), 0.06);
	}
	.tool__name {
		display: block;
		font-weight: 800;
		font-size: 0.92rem;
	}
	.tool__text {
		display: block;
		font-size: 0.78rem;
		line-height: 1.4;
		color: var(--text-on-ink-muted);
	}
	.panel__all {
		justify-self: start;
		font-size: 0.85rem;
		font-weight: 800;
		color: var(--apricot);
		text-decoration: none;
	}
	.panel__all:hover {
		color: var(--cream);
	}

	.progress {
		position: absolute;
		left: 0;
		right: 0;
		bottom: -1px;
		height: 2px;
		background: linear-gradient(90deg, var(--vermilion), var(--apricot));
		transform-origin: left;
	}

	/* Below desktop width the main row moves into the drawer */
	@media (max-width: 73.75em) {
		.main {
			display: none;
		}
		.top {
			min-height: 84px;
		}
		.scrolled .top {
			min-height: 68px;
		}
		.mark {
			width: 64px;
			height: 64px;
		}
		.wordmark {
			width: 270px;
		}
		.scrolled .mark {
			width: 48px;
			height: 48px;
		}
		.scrolled .wordmark {
			width: 200px;
		}
	}
	@media (max-width: 63.75em) {
		.search-pill__text,
		kbd,
		.tagline {
			display: none;
		}
		.search-pill {
			width: 40px;
			padding: 0;
			justify-content: center;
		}
	}
	@media (max-width: 47.5em) {
		.lang-wrap,
		.login {
			display: none;
		}
		.join__long {
			display: none;
		}
		.join__short {
			display: inline;
		}
	}
	@media (max-width: 35em) {
		.top {
			min-height: 72px;
		}
		.scrolled .top {
			min-height: 62px;
		}
		.brand {
			gap: 10px;
		}
		.mark {
			width: 50px;
			height: 50px;
		}
		.wordmark {
			width: 170px;
		}
		.scrolled .mark {
			width: 40px;
			height: 40px;
		}
		.scrolled .wordmark {
			width: 140px;
		}
		.menu-pill span {
			display: none;
		}
		.menu-pill {
			width: 40px;
			padding: 0;
			justify-content: center;
		}
		.actions {
			gap: 6px;
		}
	}
	@media (max-width: 23.75em) {
		.search-pill {
			display: none;
		}
	}

	/* Drawer */
	.drawer {
		margin: 0 0 0 auto;
		height: 100dvh;
		max-height: none;
		width: min(560px, 100vw);
		overflow-y: auto;
		max-width: 100vw;
		padding: 0;
		border: 0;
		background: var(--ink);
		color: var(--cream);
		text-transform: uppercase;
	}
	.drawer::backdrop {
		background: rgba(var(--night-rgb), 0.6);
		backdrop-filter: blur(4px);
	}
	/* Under reduced motion the drawer only fades in; the slide is opt-in */
	.drawer[open] {
		animation: fade-in 0.45s var(--ease);
		@media (prefers-reduced-motion: no-preference) {
			animation: slide-in 0.45s var(--ease);
		}
	}
	@keyframes fade-in {
		from {
			opacity: 0;
		}
	}
	@keyframes slide-in {
		from {
			translate: 40px 0;
			opacity: 0;
		}
	}
	.drawer__panel {
		display: flex;
		flex-direction: column;
		gap: 28px;
		min-height: 100%;
		padding: 20px clamp(1.25rem, 0.227rem + 4.545vw, 2.5rem) 32px;
		background:
			radial-gradient(70% 40% at 100% 0%, rgba(var(--glow-rgb), 0.18), transparent 70%),
			var(--ink);
	}
	.drawer__head {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.drawer__brand {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	.drawer__brand img:last-child {
		width: 190px;
		height: auto;
	}
	.drawer__tools {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px;
	}
	.drawer__search {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 40px;
		padding: 0 16px;
		border-radius: 999px;
		border: 1px solid var(--line-on-ink);
		font-size: 0.86rem;
		font-weight: 700;
		text-decoration: none;
	}
	.drawer__search:hover {
		border-color: var(--apricot);
	}
	.drawer__nav > .eyebrow {
		margin-bottom: -18px;
	}
	.drawer__groups {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 20px;
	}
	.drawer__groups ul {
		display: grid;
		gap: 2px;
		margin-top: 10px;
	}
	.drawer__groups a {
		display: block;
		padding: 5px 0;
		font-size: 0.92rem;
		font-weight: 600;
		color: var(--text-on-ink-muted);
		text-decoration: none;
	}
	.drawer__groups a:hover {
		color: var(--apricot);
	}
	.drawer__legal {
		flex-basis: 100%;
		display: flex;
		flex-wrap: wrap;
		gap: 6px 16px;
		margin-top: 6px;
		font-size: 0.78rem;
	}
	.drawer__legal a {
		color: var(--text-on-ink-muted);
		text-decoration: none;
	}
	.drawer__legal a:hover {
		color: var(--cream);
	}
	.close {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 1px solid var(--line-on-ink);
		color: var(--cream);
	}
	.close:hover {
		border-color: var(--apricot);
	}
	.drawer__nav {
		display: grid;
		gap: 28px;
	}
	.drawer__main a {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 7px 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.45rem;
		line-height: 1.15;
		text-decoration: none;
		color: var(--cream);
	}
	.drawer__main a:hover,
	.drawer__main a[aria-current='page'] {
		color: var(--vermilion);
	}
	.soon {
		font-family: var(--font-sans);
		font-size: 0.58rem;
		font-weight: 800;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-on-ink-muted);
		border: 1px solid var(--line-on-ink);
		border-radius: 999px;
		padding: 2px 7px;
	}
	.drawer__platform {
		display: grid;
		gap: 12px;
		padding: 18px;
		border-radius: 18px;
		background: var(--ink-2);
		border: 1px solid var(--line-on-ink);
	}
	.drawer__platform ul {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 4px 12px;
	}
	.drawer__tool {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 6px 0;
		font-size: 0.9rem;
		font-weight: 700;
		text-decoration: none;
	}
	.drawer__tool:hover {
		color: var(--apricot);
	}
	@media (max-width: 26.25em) {
		.drawer__platform ul {
			grid-template-columns: 1fr;
		}
	}
	.drawer__foot {
		margin-top: auto;
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		align-items: center;
	}
</style>
