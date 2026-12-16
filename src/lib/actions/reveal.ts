/** Fade-up once when the element scrolls into view. Stagger with `delay` (ms). */
export function reveal(node: HTMLElement, delay = 0) {
	node.classList.add('reveal');
	if (delay) node.style.setProperty('--delay', `${delay}ms`);

	if (!('IntersectionObserver' in window)) {
		node.classList.add('is-in');
		return;
	}
	const io = new IntersectionObserver(
		(entries) => {
			if (entries.some((e) => e.isIntersecting)) {
				node.classList.add('is-in');
				io.disconnect();
			}
		},
		{ rootMargin: '0px 0px -6% 0px' }
	);
	io.observe(node);
	return {
		destroy: () => io.disconnect()
	};
}

/** Toggles `is-offscreen` so looping CSS animations can pause while not visible. */
export function onscreen(node: HTMLElement, callback?: (visible: boolean) => void) {
	if (!('IntersectionObserver' in window)) return;
	const io = new IntersectionObserver((entries) => {
		const visible = entries.some((e) => e.isIntersecting);
		node.classList.toggle('is-offscreen', !visible);
		callback?.(visible);
	});
	io.observe(node);
	return {
		destroy: () => io.disconnect()
	};
}

export function prefersReducedMotion(): boolean {
	return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Background video: plays only while on screen and never with reduced motion (the poster
 * stays). Keep the native `autoplay muted loop playsinline` attributes in the markup: they're
 * the path browsers reliably autoplay. This only pauses and resumes on top, and reacts if the
 * visitor changes the motion setting or presses the pause button (`paused`) while the page is open.
 */
export function bgVideo(video: HTMLVideoElement, paused = false) {
	const query = window.matchMedia('(prefers-reduced-motion: reduce)');
	let onScreen = true;

	const update = () => {
		if (query.matches || paused || !onScreen) {
			video.pause();
		} else {
			// Don't swallow the reason: data saver or power saving can block autoplay.
			video.play().catch((err) => console.warn('Background video did not start:', err?.name ?? err));
		}
	};

	query.addEventListener('change', update);
	const io =
		'IntersectionObserver' in window
			? new IntersectionObserver((entries) => {
					onScreen = entries.some((e) => e.isIntersecting);
					update();
				})
			: null;
	io?.observe(video);
	update();

	return {
		update(next: boolean) {
			paused = next;
			update();
		},
		destroy() {
			query.removeEventListener('change', update);
			io?.disconnect();
		}
	};
}
