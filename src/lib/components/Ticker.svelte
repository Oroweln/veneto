<script lang="ts">
	import { onscreen } from '#lib/actions/reveal.js';
	import MotionToggle from './MotionToggle.svelte';

	let { items, label }: { items: string[]; label: string } = $props();
	let paused = $state(false);
</script>

<!-- Horizontal moving text. The visible copy is decorative; the list is read once by screen readers. -->
<div class="ticker" class:paused use:onscreen>
	<p class="sr-only">{label}: {items.join(', ')}</p>
	<div class="track" aria-hidden="true">
		{#each [0, 1] as copy (copy)}
			<div class="run">
				{#each items as item, i (i)}
					<span class="item">{item}</span>
					<span class="sep">✦</span>
				{/each}
			</div>
		{/each}
	</div>
	<!-- It moves for longer than 5 seconds, so it needs a visible pause control (WCAG 2.2.2) -->
	<MotionToggle bind:paused class="ticker__toggle" />
</div>

<style>
	.ticker {
		position: relative;
		overflow: hidden;
		background: var(--metal-copper);
		background-size: 200% 100%;
		color: var(--on-accent);
		border-block: 1px solid rgba(var(--text-rgb), 0.25);
	}
	.track {
		display: flex;
		width: max-content;
		/* Static under reduced motion: the scroll is opt-in */
		@media (prefers-reduced-motion: no-preference) {
			animation: run 38s linear infinite;
		}
	}
	.run {
		display: flex;
		align-items: center;
		gap: 28px;
		padding: 16px 14px;
	}
	.item {
		font-family: var(--font-billboard);
		font-weight: 800;
		font-style: italic;
		font-size: clamp(1.3rem, 1.059rem + 1.07vw, 1.8rem);
		letter-spacing: 0.02em;
		text-transform: uppercase;
		white-space: nowrap;
	}
	.sep {
		font-size: 0.8rem;
		opacity: 0.6;
	}
	@keyframes run {
		to {
			translate: -50% 0;
		}
	}
	.ticker:global(.is-offscreen) .track,
	.ticker:hover .track,
	.ticker.paused .track {
		animation-play-state: paused;
	}
	.ticker :global(.ticker__toggle) {
		position: absolute;
		right: var(--gutter);
		top: 50%;
		translate: 0 -50%;
		/* Nothing moves under reduced motion, so there's nothing to pause */
		@media (prefers-reduced-motion: reduce) {
			display: none;
		}
	}
</style>
