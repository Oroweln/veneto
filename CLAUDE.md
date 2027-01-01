# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Veneto.app is an independent business and territorial platform for the Veneto region, operated by ZOE MILANO d.o.o. It was built from the StandardWebTemplateZoe base template and follows its setup.

## Commands

```sh
npm run dev          # Start development server
npm run build        # Build for production (outputs to build/; browser sourcemaps moved to build/debug/)
npm run preview      # Preview production build locally
npm run check        # Compile Paraglide messages, then type-check with svelte-check
npm run check:i18n   # Check translation keys built at runtime and that Italian mirrors English
npm run i18n:compile # Compile Paraglide messages only (same strategy as vite.config.ts; keep them in sync)
npm run skill:update # Update the modern-web-guidance skill in .claude/skills/ from Google's repo
npm run check:watch  # Type-check in watch mode
node scripts/optimize-images.js   # Compress/resize images in static/ and its subfolders (uses sharp)
```

No test runner or linter is configured. `npm run check` and `npm run check:i18n` are the verification steps.

## Architecture

**SvelteKit 3 + Svelte 5** (runes) app using `@sveltejs/adapter-node` 6 for Node.js deployment.

**Config lives in `vite.config.ts`**: Kit 3 does not read `svelte.config.js`, and the build fails if one exists. All Kit options (adapter, `csp`, `version`…) are passed flat to `sveltekit({ ... })` in `vite.config.ts`. The Paraglide Vite plugin is registered there too.

**`#lib` instead of `$lib`**: Kit 3 removed `$lib`. `src/lib` is imported through the Node subpath import `#lib`, defined under `"imports"` in `package.json`. Import `.js`/`.ts` modules with the `.js` extension (`#lib/data/nav.js`, `#lib/actions/demo.svelte.js`), because the mapping is a plain path.

**Hook and matcher types**: `Handle`, `Reroute` and `sequence` come from `@sveltejs/kit/hooks`, not `@sveltejs/kit`. `event.request` is read-only. Param matchers live in one file, `src/params.ts`, built with `defineParams` from `@sveltejs/kit/params`; a matcher returns the value (or `undefined` for no match), not a boolean.

**TypeScript is pinned to 6**: TypeScript 7 doesn't ship the JS compiler API that Kit 3 uses to read `tsconfig.json`, so `svelte-kit sync` crashes. Don't upgrade to 7 until Kit supports it. `tsconfig.json` extends `$app/tsconfig`, its `types` include `$app/types`, and it excludes `build`, `node_modules` and `server.cjs`. It also type-checks `scripts/` (`// @ts-check` + JSDoc there).

**Production deployment**: The build outputs `build/index.js`. Plain Node, PM2 and Docker run it directly: `node --enable-source-maps build/index.js`. `server.cjs` is the startup file for cPanel/Passenger/LiteSpeed hosts, which load it with `require()` and can't reliably load the ES module `index.js`. It imports `./index.js`, so it has to be copied next to it. Don't delete it or rename it to `.mjs`/`.js`. Runtime `dependencies` (nodemailer, paraglide, qrcode) must be installed on the server. Node must be `>=24`. Set `ORIGIN=https://<domain>` on the server: the sitemap, `robots.txt`, canonical and hreflang links build absolute URLs from the request origin, and SvelteKit rejects form posts (the contact form) from any other origin.

**Sourcemaps**: `build: { sourcemap: true }` in `vite.config.ts`. Browser maps must never be in `build/client/` (public). The `stashClientSourcemaps()` Vite plugin in `scripts/stash-sourcemaps.js` moves them out during the client build, and the same script, run as the last step of `npm run build`, moves them to `build/debug/client/` and fails the build if any `.map` is left in `build/client/`. Don't switch to `sourcemap: 'hidden'` or move maps in a post-build step only.

**Email / contact form**: `src/routes/contact/+page.server.ts` validates the form (hidden `website` honeypot field, consent checkbox) and sends it through nodemailer with `src/lib/config.server.ts` (`emailConfig`, typed `EmailConfig`, and `validateEmailConfig()`). The email is always written in English (`msg(key, {}, 'en')`). Without SMTP settings, `validateEmailConfig()` throws and the form answers 503, telling the visitor to write directly. `example.config.server.ts` is the blank reference copy. `config.server.ts` stays tracked in git. **Do not add it to `.gitignore`**, and never commit it with real credentials. nodemailer 11 ships its own types, so there is no `@types/nodemailer`; don't add it back.

**Security headers**: `src/hooks.server.ts` sets HSTS (`includeSubDomains`), X-Frame-Options, X-Content-Type-Options, Referrer-Policy and Permissions-Policy. The **CSP is not in the hook**: SvelteKit generates it from the `csp` option in `vite.config.ts` (`mode: 'auto'`, a per-request nonce on its hydration script). `script-src` has no `'unsafe-inline'`; `style-src` keeps it for Svelte's `style=""` attributes. All directives are `'self'` (images also `data:`). Any external domain must be added there. Never add a second CSP header in the hook.

**Request pipeline** (`src/hooks.server.ts`, `sequence`): (1) security headers, first so they wrap the rest; (2) a permanent 308 for trailing slashes; (3) old `/en` and `/en/…` URLs get a 301 to the same page without the prefix (English used to be prefixed); (4) `paraglideMiddleware` detects the locale and fills `%paraglide.lang%` in `src/app.html`. `src/hooks.ts` has the `reroute` that de-localizes URLs, so `/it/territories` resolves to `src/routes/territories/`.

**i18n (Paraglide JS 3)**: `@inlang/paraglide-js`. Locales `en` (base) and `it` are set in `project.inlang/settings.json`; text lives in `messages/en.json` and `messages/it.json` (flat keys, `{name}` placeholders, strings only, no arrays). Messages compile into `src/lib/paraglide/` (generated, gitignored, don't edit). The message-format plugin is installed locally and referenced from `node_modules`, so builds don't need a CDN.
- **Write English first**, then add the same key to `it.json`. Keys are the old dotted paths with `_`: `home_hero_title`, `content_industries_eyewear_name` (hyphens in ids also become `_`).
- **Static text**: `import { m } from '#lib/paraglide/messages.js'`, then `m.home_hero_title()` / `m.company_since({ year })`. Paraglide's types make a missing key or parameter fail `npm run check`.
- **Keys built from data ids** (industries, provinces, companies, billboards, nav sections…): `msg(\`content.industries.${id}.name\`)` from `#lib/i18n.js`. Data files (`src/lib/data/*.ts`) hold only ids, icons and numbers, never text. When you add a data entry, add its keys; `npm run check:i18n` verifies every key derived from the data files, every `m.*()` and `msg('literal')` in the code, and that Italian has exactly the English keys with no empty strings.
- **Internal links must use `localizeHref('/path')`** from `#lib/paraglide/runtime.js` (also for `goto`), or Italian visitors drop back to English. Components that take an `href` prop (`ClosingBand`, `PageHero` crumbs, `NextSteps`) localize it themselves. `getLocale()` returns the current language; `formatNumber(value)` in `#lib/i18n.js` formats for it.
- **Language switch** (`src/lib/components/LangSwitch.svelte`, in the Navbar): plain links with `hreflang` and `data-sveltekit-reload`, because already rendered `m.*()` text doesn't re-render after a client-side navigation. The language only changes with a full page load, so read it once (`const locale = getLocale()`), no `$derived` needed.
- **Italian is a draft** pending professional review: `LOCALE_STATUS` in `src/lib/i18n.ts`. A draft locale shows a notice (root layout), gets `noindex` (Seo.svelte) and is left out of the hreflang alternates and the sitemap (`src/lib/seo.ts`). Set `it: 'reviewed'` once it's reviewed.

**SEO**:
- Every page renders `<Seo title description />` (`src/lib/components/Seo.svelte`): title, description, canonical, Open Graph, and `noindex` for draft locales or when passed `noindex`.
- **Alternates**: `alternates()` in `src/lib/seo.ts` returns the page's absolute URL in every published locale plus `x-default`. The root `+layout.svelte` renders them on every page except errors.
- **Sitemap**: `src/routes/sitemap.xml/+server.ts` finds every page route without parameters with `import.meta.glob`; the territory pages are listed in its `extra` array (from `PROVINCES`). Add other dynamic routes there.
- **robots.txt**: `src/routes/robots.txt/+server.ts`. There is deliberately no `static/robots.txt`.
- **Error page**: `src/routes/+error.svelte`, translated, `noindex`.

**Legal pages**: `/privacy`, `/cookies`, `/terms` and `/legal`, each a one-line route rendering `src/lib/components/LegalPage.svelte` with `doc="…"`, linked from the Footer's legal column. `/legal` combines the company details with Veneto.app's independence statement (not an official public-body site, no guaranteed results…). Company details (ZOE MILANO d.o.o., MB, PIB, office, emails) live only in `src/lib/company.ts`; **never hard-code them elsewhere**. The texts are TS modules in `src/lib/legal/` (`en.ts`, `it.ts`), not `messages/*.json`, typed `Record<Locale, LegalTexts>`. The texts say: no analytics, no tracking, one cookie (Paraglide's language cookie), messages only through the contact form. Any change that adds cookies, analytics, embeds or new data collection must update the privacy and cookie texts in both languages plus `LEGAL_UPDATED` in `src/lib/legal/shared.ts`. The texts are a standard starting point and need a lawyer's check.

**Routes and sections**: `src/routes/+layout.svelte` loads `app.css`, adds favicons and hreflang alternates, the draft-language notice, Navbar and Footer, and turns the next click into a full page load once a new version is deployed (`version.pollInterval` in `vite.config.ts` + `updated.current`). `src/lib/data/nav.ts` is the single site map (menus, footer columns, legal, account). Items with `live: true` have a real route; the others are matched by the `planned` matcher in `src/params.ts` and served by `src/routes/[section=planned]/[...rest]`, a noindex "being built" page. To launch a section, create its route folder and set `live: true` in `nav.ts`. All server-only code uses the `.server.ts` suffix.

**Styles, fonts and motion**: `src/app.css` (imported in the root layout) holds the `@font-face` rules, all colour tokens, the type scale and shared building blocks (`.btn`, `.pill`, `.card-hover`, `.reveal`…).
- **Light-only**: `color-scheme: light` on `:root` and in `src/app.html`. Components use only the tokens in `app.css` (`--ink`, `--paper`, `--vermilion`, `--cream-rgb`…), never raw colour values; for transparency use `rgba(var(--…-rgb), alpha)`. Inside dark areas (`.on-ink`, `.section--ink`) the accent tokens switch to gold, and `--glow-rgb` changes too.
- **Text scales with the visitor**: never set `font-size` on `:root`/`html`; sizes in `rem`, media queries in `em`, fluid sizes as `clamp(min, Arem + Bvw, max)`; `min-height`, not `height`, on anything with text.
- **Motion is opt-in per animation**: there's no global reduced-motion rule. Movement goes inside a nested `@media (prefers-reduced-motion: no-preference)`, so the static final state is the default; colour and opacity fades stay. JS-driven motion checks reduced motion itself: `prefersReducedMotion` from `svelte/motion` (reactive) for long-lived effects (`createDemo`, Billboard), or the one-shot helper in `#lib/actions/reveal.js` (`reveal`, `tilt`, `CountUp`). Anything that moves on its own for more than 5 seconds (Ticker, Billboard, the hero video) has a visible pause button: `src/lib/components/MotionToggle.svelte`. The hero video keeps its native `autoplay muted loop playsinline` attributes; `bgVideo` only pauses/resumes on top.
- **Fonts** (Bodoni Moda 700/800, Barlow Condensed 800 italic, Manrope variable; latin + latin-ext) are self-hosted from `static/fonts/`, and `src/app.html` preloads the Manrope and Bodoni 800 latin files (update those tags when fonts change). **Font files must live in `static/` and never be imported from `src/` or a package like `@fontsource`**: Vite inlines files under 4 KB as `data:` URLs, which `font-src 'self'` blocks. Never load Google Fonts.

## Rules

- **Run the checks yourself** (`npm run check`, `npm run check:i18n`) after changes. Before running any command, say what it does and why.
- **Check npm package names before installing.** Squatted packages sit on guessed names (`paraglide` and the unscoped `paraglide-js` are fake; the real one is `@inlang/paraglide-js`). Run `npm view <name> repository.url` first.
- **Builds must work offline.** No CDN-hosted build plugins.
- **Modern web guidance skill**: `.claude/skills/modern-web-guidance/` (Google Chrome's, copied from `github.com/GoogleChrome/modern-web-guidance`, no installer). Use it for HTML/CSS/client-side JS work. Its `search` and `retrieve` steps run `npx -y modern-web-guidance@latest`, which needs internet and sends Google usage telemetry unless `DISABLE_TELEMETRY=1` is set; say what you're running before running it. To update it, run `npm run skill:update` and restart Claude Code. Never use the `skills` installer.
- **Never copy `KnowledgeBase.txt` or `guidelines.md`** from StandardWebTemplateZoe into this repo, and don't paste their contents into files here. They belong to the template only.
- **Keep docs in sync.** When the setup changes, update `README.md` and this file.

## Docs in the repo

- `README.md`: setup, deployment and how things work
- `SEOguide.txt`, `WebPerformanceCheatSheet.txt`: reference notes
