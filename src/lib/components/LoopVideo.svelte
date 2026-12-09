<script lang="ts">
	import { onMount } from 'svelte';

	/*
	 * A short, silent UI animation that loops while it is on screen. The poster is the finished
	 * state: it shows before the video loads, without JavaScript, and to visitors who prefer reduced
	 * motion, who never get the video. Decorative: the text beside it says the same thing.
	 */
	interface Props {
		src: string;
		poster: string;
		width: number;
		height: number;
		class?: string;
	}

	let { src, poster, width, height, class: className = '' }: Props = $props();

	let video: HTMLVideoElement | undefined = $state();

	onMount(() => {
		const element = video;
		if (!element) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					element.play().catch(() => {});
				} else {
					element.pause();
				}
			},
			{ threshold: 0.3 }
		);
		observer.observe(element);
		return () => observer.disconnect();
	});
</script>

<video
	bind:this={video}
	{src}
	{poster}
	{width}
	{height}
	muted
	loop
	playsinline
	preload="none"
	disablepictureinpicture
	disableremoteplayback
	aria-hidden="true"
	tabindex="-1"
	class={className}
></video>
