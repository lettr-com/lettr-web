<script lang="ts">
	import { onMount } from 'svelte';
	import { palettes } from '$lib/blog/art';

	/*
	 * The footer wordmark in the illustration style: the letters inflated and lit like the sprites, in
	 * the plum palette's Bayer dither (rendered by tools/blog-images/footer-wordmark.mjs). The still is
	 * an image, so it shows without JavaScript; on screen, a canvas dithers the same light field live
	 * and sweeps a band of light through it now and then. Reduced motion keeps the still.
	 */

	interface Props {
		/** Width of the art in cells: 384 for desktop, 128 for phones. */
		cols: 384 | 128;
	}

	let { cols }: Props = $props();

	const BAYER = [
		0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30,
		54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
		61, 29, 53, 21
	];
	/** One sweep crosses the letters in this long, then the light rests. */
	const SWEEP_MS = 2600;
	const REST_MS = 5400;
	const BAND = 0.07;
	const GAIN = 0.32;

	let canvas: HTMLCanvasElement | undefined = $state();
	let live = $state(false);

	onMount(() => {
		if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const target = canvas;
		const ctx = target.getContext('2d');
		if (!ctx) return;

		const ramp = palettes.plum.ramp.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
		const steps = ramp.length - 1;
		const spread = 0.9 / steps;
		let field: Float32Array | undefined;
		let mask: Uint8Array | undefined;
		let rows = 0;
		let image: ImageData | undefined;
		let raf = 0;
		let running = false;
		let start = 0;
		let last = -1;

		function draw(now: number) {
			if (!field || !mask || !image) return;
			const t = (now - start) % (SWEEP_MS + REST_MS);
			// The band runs from just off the left edge to just off the right, leaning like the light.
			const pos = t < SWEEP_MS ? -0.25 + (t / SWEEP_MS) * 1.5 : 2;
			const px = image.data;
			for (let y = 0; y < rows; y++) {
				for (let x = 0; x < cols; x++) {
					const i = y * cols + x;
					if (!mask[i]) continue;
					const u = (x + (rows - y) * 0.6) / cols - pos;
					const light = GAIN * Math.exp(-(u * u) / (BAND * BAND));
					const threshold = (BAYER[(y & 7) * 8 + (x & 7)] + 0.5) / 64;
					const level = Math.min(steps, Math.max(0, Math.round((field[i] + light + (threshold - 0.5) * spread) * steps)));
					const c = ramp[level];
					px[i * 4] = c[0];
					px[i * 4 + 1] = c[1];
					px[i * 4 + 2] = c[2];
					px[i * 4 + 3] = 255;
				}
			}
			ctx!.putImageData(image, 0, 0);
		}

		function frame(now: number) {
			if (!running) return;
			// About 20 frames a second is enough for a dither, and the light is off most of the time.
			const t = (now - start) % (SWEEP_MS + REST_MS);
			if (t < SWEEP_MS + 200 && now - last > 48) {
				last = now;
				draw(now);
			}
			raf = requestAnimationFrame(frame);
		}

		const source = new Image();
		source.onload = () => {
			rows = source.height;
			target.width = cols;
			target.height = rows;
			const scratch = document.createElement('canvas');
			scratch.width = cols;
			scratch.height = rows;
			const sctx = scratch.getContext('2d');
			if (!sctx) return;
			sctx.drawImage(source, 0, 0);
			const data = sctx.getImageData(0, 0, cols, rows).data;
			field = new Float32Array(cols * rows);
			mask = new Uint8Array(cols * rows);
			for (let i = 0; i < field.length; i++) {
				mask[i] = data[i * 4 + 3] > 127 ? 1 : 0;
				field[i] = (data[i * 4] / 255) * 1.02;
			}
			image = ctx.createImageData(cols, rows);
			start = performance.now();
			draw(start + SWEEP_MS + 1);
			live = true;
			observer.observe(target);
		};
		source.src = `/home/wordmark/field-${cols}.png`;

		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting && !running) {
				running = true;
				// Start each visit with a sweep, so the light is the first thing that moves.
				start = performance.now();
				raf = requestAnimationFrame(frame);
			} else if (!entry.isIntersecting && running) {
				running = false;
				cancelAnimationFrame(raf);
			}
		});

		return () => {
			observer.disconnect();
			running = false;
			cancelAnimationFrame(raf);
		};
	});
</script>

<img
	src="/home/wordmark/wordmark-{cols}.png"
	alt=""
	width={cols}
	height={cols === 384 ? 73 : 24}
	class="pixelated absolute inset-0 size-full {live ? 'invisible' : ''}"
	draggable="false"
/>
<canvas bind:this={canvas} class="pixelated absolute inset-0 size-full {live ? '' : 'invisible'}"></canvas>

<style>
	.pixelated {
		image-rendering: pixelated;
	}
</style>
