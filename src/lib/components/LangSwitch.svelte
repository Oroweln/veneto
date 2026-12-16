<script lang="ts">
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { locales, getLocale, localizeHref, deLocalizeHref, type Locale } from '#lib/paraglide/runtime.js';
	import { msg } from '#lib/i18n.js';

	const current = getLocale();

	// The same page in another language: strip the current prefix, add the target one.
	// /territories/treviso ↔ /it/territories/treviso
	const hrefFor = (locale: Locale) =>
		localizeHref(deLocalizeHref(page.url.pathname + page.url.search + page.url.hash), { locale });
</script>

<!--
	Plain links, not buttons: they work without JS and crawlers can follow every language.
	data-sveltekit-reload forces a full page load, so every m.*() text renders in the new
	language (a client-side navigation would keep the already-rendered text).
-->
<nav class="lang" aria-label={m.common_language()}>
	{#each locales as code (code)}
		<a
			href={hrefFor(code)}
			data-sveltekit-reload
			hreflang={code}
			lang={code}
			aria-current={current === code ? 'true' : undefined}
			title={msg(`common.languageNames.${code}`)}
		>
			{code.toUpperCase()}
		</a>
	{/each}
</nav>

<style>
	.lang {
		display: inline-flex;
		padding: 3px;
		border-radius: 999px;
		border: 1px solid var(--line-on-ink);
	}
	a {
		display: grid;
		place-items: center;
		min-width: 40px;
		min-height: 32px;
		padding: 0 10px;
		border-radius: 999px;
		font-size: 0.78rem;
		font-weight: 800;
		letter-spacing: 0.08em;
		text-decoration: none;
		color: var(--text-on-ink-muted);
	}
	a:hover {
		color: var(--cream);
	}
	a[aria-current='true'] {
		background: var(--cream);
		color: var(--ink);
	}
</style>
