<script lang="ts">
	// A dithered illustration on a solid ground (rendered by tools/blog-images/home-art.mjs).
	// "frame": one object centred with space around it; hovering the card lifts it (blog cards).
	// "scale": one object cropped by the block's edges (Topol "Try Lettr" CTA).
	interface Props {
		name: string;
		ground: string;
		/** Width / height of the art, as written by the script (cols / rows). */
		ratio: string;
		mode?: 'frame' | 'scale';
		class?: string;
	}

	let { name, ground, ratio, mode = 'frame', class: className = '' }: Props = $props();
</script>

<span
	class="block overflow-hidden {mode === 'frame' ? 'relative' : ''} {className}"
	style:background-color={ground}
	style:aspect-ratio={mode === 'frame' ? ratio : undefined}
	aria-hidden="true"
>
	<img
		src="/home/art/{name}.png"
		alt=""
		loading="lazy"
		decoding="async"
		class="art-lift-img absolute inset-0 h-full w-full [image-rendering:pixelated] {mode === 'scale'
			? 'object-cover object-right-bottom'
			: 'object-contain'}"
	/>
</span>

<style>
	.art-lift-img {
		transition: translate 400ms cubic-bezier(0.2, 0.7, 0.2, 1);
	}
	:global(.group:hover) .art-lift-img {
		translate: 0 -6px;
	}
	@media (prefers-reduced-motion: reduce) {
		.art-lift-img {
			transition: none;
		}
		:global(.group:hover) .art-lift-img {
			translate: none;
		}
	}
</style>
