<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { company } from '#lib/company.js';
	import { legalTexts, formatDate, LEGAL_UPDATED, type LegalPageKey } from '#lib/legal/index.js';
	import Seo from './Seo.svelte';
	import PageHero from './PageHero.svelte';

	let { doc }: { doc: LegalPageKey } = $props();

	// The language only changes with a full page load (see LangSwitch.svelte),
	// so the texts for it are read once.
	const t = legalTexts();
	const content = $derived(t[doc]);
</script>

<Seo title={content.title} description={content.description} />

{#snippet companyDetails()}
	<section class="company" aria-labelledby="company-details">
		<h2 id="company-details">{t.ui.companyHeading}</h2>
		<dl>
			<div><dt>{t.ui.name}</dt><dd>{company.name}</dd></div>
			<div><dt>{t.ui.office}</dt><dd>{t.officeAddress}</dd></div>
			<div><dt>{t.ui.register}</dt><dd>{t.registerName}</dd></div>
			<div><dt>{t.ui.regNumber}</dt><dd>{company.registrationNumber}</dd></div>
			<div><dt>{t.ui.taxId}</dt><dd>{company.taxId}</dd></div>
			<div>
				<dt>{t.ui.established}</dt>
				<dd><time datetime={company.established}>{formatDate(company.established)}</time></dd>
			</div>
			<div><dt>{t.ui.email}</dt><dd><a href="mailto:{company.email}">{company.email}</a></dd></div>
			<div>
				<dt>{t.ui.privacyEmail}</dt>
				<dd><a href="mailto:{company.privacyEmail}">{company.privacyEmail}</a></dd>
			</div>
		</dl>
	</section>
{/snippet}

<PageHero crumbs={[{ label: content.title }]}>
	{#snippet copy()}
		<p class="eyebrow">{m.brand_name()}</p>
		<h1>{content.title}</h1>
		<p class="updated">
			{t.ui.lastUpdated} <time datetime={LEGAL_UPDATED}>{formatDate(LEGAL_UPDATED)}</time>
		</p>
	{/snippet}
</PageHero>

<div class="section">
	<div class="container legal">
		<p class="intro">{content.intro}</p>

		<!-- On /legal the company details are the content, so they come first -->
		{#if doc === 'legal'}
			{@render companyDetails()}
		{/if}

		{#each content.sections as section (section.heading)}
			<section class="block">
				<h2>{section.heading}</h2>
				{#each section.body as block, i (i)}
					{#if typeof block === 'string'}
						<p>{block}</p>
					{:else}
						<ul>
							{#each block.list as item (item)}
								<li>{item}</li>
							{/each}
						</ul>
					{/if}
				{/each}
			</section>
		{/each}

		{#if doc !== 'legal'}
			{@render companyDetails()}
		{/if}

		<p class="contact">
			<a href={localizeHref('/contact?reason=general')}>{m.sections_contact_name()} →</a>
		</p>
	</div>
</div>

<style>
	.updated {
		color: var(--text-on-ink-muted);
		font-size: 0.9rem;
	}

	.legal {
		max-width: 48rem;
	}

	.intro {
		font-size: 1.15rem;
		margin-bottom: 1.5rem;
	}

	.block {
		border-top: 1px solid var(--line);
		padding-block: 1.5rem;
	}

	h2 {
		font-size: 1.25rem;
		line-height: 1.2;
		margin-bottom: 0.75rem;
	}

	.block p,
	li {
		color: var(--text-muted);
		line-height: 1.65;
	}

	p + p,
	p + ul,
	ul + p {
		margin-top: 0.75rem;
	}

	ul {
		padding-left: 1.5rem;
	}

	li + li {
		margin-top: 0.25rem;
	}

	.company {
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: var(--radius-card);
		padding: 1.5rem;
		margin-block: 1.5rem;
	}

	dl > div {
		display: grid;
		grid-template-columns: minmax(0, 14rem) 1fr;
		gap: 1rem;
		padding-block: 0.5rem;
	}

	dl > div + div {
		border-top: 1px solid var(--line);
	}

	dt {
		font-weight: 700;
	}

	/* Long email addresses mustn't overflow on narrow screens */
	dd {
		overflow-wrap: anywhere;
	}

	dd a,
	.contact a {
		font-weight: 800;
		color: var(--burgundy);
	}

	.contact {
		margin-top: 2rem;
	}

	/* em, not px, so the layout also switches when visitors scale up text */
	@media (max-width: 40em) {
		dl > div {
			grid-template-columns: 1fr;
			gap: 0;
		}
	}
</style>
