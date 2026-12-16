<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Icon from './Icon.svelte';

	/**
	 * Visible pause/play control for anything that moves on its own for more than 5 seconds
	 * next to other content (carousels, marquees, background video), as WCAG 2.2.2 requires.
	 * prefers-reduced-motion doesn't replace it. The parent hides it when its motion is off.
	 */
	let { paused = $bindable(false), class: className = '' }: { paused?: boolean; class?: string } = $props();
</script>

<button
	type="button"
	class="motion-toggle {className}"
	aria-pressed={paused}
	aria-label={paused ? m.common_playMotion() : m.common_pauseMotion()}
	title={paused ? m.common_playMotion() : m.common_pauseMotion()}
	onclick={() => (paused = !paused)}
>
	<Icon name={paused ? 'play' : 'pause'} size={16} stroke={2.2} />
</button>

<style>
	.motion-toggle {
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		border-radius: 50%;
		background: rgba(var(--text-rgb), 0.75);
		color: var(--cream);
		border: 1px solid rgba(var(--cream-rgb), 0.35);
		transition:
			background 0.2s,
			border-color 0.2s;
	}
	.motion-toggle:hover {
		background: var(--ink);
		border-color: var(--cream);
	}
</style>
