<script lang="ts">
	import { onMount } from 'svelte';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';
	import CreditCard from 'phosphor-svelte/lib/CreditCard';
	import GlobeHemisphereWest from 'phosphor-svelte/lib/GlobeHemisphereWest';
	import ShieldCheck from 'phosphor-svelte/lib/ShieldCheck';
	import Button from '$lib/components/Button.svelte';
	import HeroTooltip, { heroHoverQuery } from '$lib/components/HeroTooltip.svelte';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import SetupPromptForAgents from '$lib/components/SetupPromptForAgents.svelte';
	import { setupPrompt, setupPromptPath } from '$lib/data/setupPrompt';
	import { createOrbit, orbitBodies as bodies, poseAt, type OrbitBody } from './heroOrbit';

	const maxFrameSeconds = 0.1;
	const tooltipMargin = 16;
	const navHeight = 72;

	let registerHref: string = $state(registerUrl);
	let stage: HTMLElement | undefined = $state();
	let stageFrame: HTMLElement | undefined = $state();
	const tooltips: HTMLDivElement[] = $state([]);
	let activeIndex: number | null = $state(null);
	let isTooltipBelow = false;
	let isPromptCopied = $state(false);
	let promptCopiedTimer: ReturnType<typeof setTimeout> | undefined;

	// The button is a link to the plain-text prompt: a modified click opens it, and if the
	// clipboard is refused the page opens instead, so the prompt is never out of reach.
	async function copySetupPrompt(event: MouseEvent) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
		event.preventDefault();
		try {
			await navigator.clipboard.writeText(setupPrompt);
		} catch {
			window.location.href = setupPromptPath;
			return;
		}
		isPromptCopied = true;
		clearTimeout(promptCopiedTimer);
		promptCopiedTimer = setTimeout(() => (isPromptCopied = false), 2000);
		void capturePosthogEvent('setup_prompt_copied', { placement: 'home_hero' });
	}

	function trackHeroCta(label: string, href: string, variant: 'primary' | 'secondary') {
		void capturePosthogEvent('cta_clicked', {
			placement: 'home_hero',
			label,
			href,
			variant,
			destination_type: /^https?:\/\//.test(href) ? 'external' : 'internal'
		});
		if (label === 'Get started') {
			trackSignupClick('home_hero', href);
		}
	}

	// Sprites are placed in % of their own box, so the same pose holds at any stage size,
	// in the prerendered markup as well as in the animation.
	function transformFor(body: OrbitBody, angle: number) {
		const pose = poseAt(body, angle);
		const x = (pose.x / body.size) * 100 - 50;
		const y = (pose.y / body.size) * 100 - 50;
		return `translate(${x.toFixed(2)}%, ${y.toFixed(2)}%) scale(${pose.scale.toFixed(4)}) rotate(${pose.rotation.toFixed(2)}deg)`;
	}

	// Behind the globe (z-index 2) or in front of it, nearest on top.
	function layerFor(body: OrbitBody, angle: number) {
		const pose = poseAt(body, angle);
		return pose.isBehind ? 1 : 3 + Math.round(pose.scale * 10);
	}

	// Only what is verified (redesign, Dec 2026): CCPA went, the free tier carries the price, and the EU
	// line is "Hosted in the EU, sent from the EU" (16 Dec, TPL-4621 and TPL-4622).
	const badges = [
		{ label: 'Hosted in the EU, sent from the EU', icon: GlobeHemisphereWest },
		{ label: 'GDPR compliant', icon: ShieldCheck },
		{ label: 'Free up to 3,000 emails a month, no card. Then from $15.', icon: CreditCard }
	];

	const initial = createOrbit(bodies).states;

	function openTooltip(index: number) {
		if (window.matchMedia(heroHoverQuery).matches) activeIndex = index;
	}

	function closeTooltip(index: number) {
		if (activeIndex === index) activeIndex = null;
	}

	function handleWindowPointerDown(event: PointerEvent) {
		if (!(event.target instanceof Element) || !event.target.closest('[data-orbit-body]')) activeIndex = null;
	}

	// The tooltip rides along with its icon, keeping its side until that side runs off the window.
	function placeTooltip() {
		const tooltip = activeIndex === null ? undefined : tooltips[activeIndex];
		if (activeIndex === null || !tooltip || !stage || !stageFrame) return;
		const sprite = stage.querySelectorAll('[data-orbit-body]')[activeIndex].getBoundingClientRect();
		const frame = stageFrame.getBoundingClientRect();
		const { offsetWidth: width, offsetHeight: height } = tooltip;

		const above = sprite.top - height;
		const below = sprite.bottom;
		const fitsAbove = above >= navHeight;
		const fitsBelow = below + height <= window.innerHeight;
		if (isTooltipBelow ? !fitsBelow && fitsAbove : !fitsAbove && fitsBelow) isTooltipBelow = !isTooltipBelow;

		const centred = sprite.left + sprite.width / 2 - width / 2;
		const left = Math.max(tooltipMargin, Math.min(centred, document.documentElement.clientWidth - width - tooltipMargin));
		const top = isTooltipBelow ? below : above;
		tooltip.style.transform = `translate(${left - frame.left}px, ${top - frame.top}px)`;
	}

	$effect(() => {
		if (activeIndex === null || !stage) return;
		const sprite = stage.querySelectorAll('[data-orbit-body]')[activeIndex].getBoundingClientRect();
		const square = stage.getBoundingClientRect();
		// Left of the globe, the space above an icon belongs to the copy.
		isTooltipBelow = sprite.left + sprite.width / 2 < square.left + square.width / 2;
		placeTooltip();
	});

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);

		const sprites = stage ? Array.from(stage.querySelectorAll<HTMLElement>('[data-orbit-body]')) : [];
		if (!sprites.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const orbit = createOrbit(bodies);
		let frame = 0;
		let last = 0;

		function tick(now: number) {
			orbit.advance(Math.min((now - last) / 1000, maxFrameSeconds));
			last = now;
			orbit.states.forEach((state, i) => {
				const sprite = sprites[i];
				sprite.style.visibility = state.isParked ? 'hidden' : 'visible';
				if (state.isParked) {
					closeTooltip(i);
					return;
				}
				sprite.style.transform = transformFor(bodies[i], state.angle);
				sprite.style.zIndex = String(layerFor(bodies[i], state.angle));
			});
			placeTooltip();
			frame = requestAnimationFrame(tick);
		}

		const observer = new IntersectionObserver(([entry]) => {
			cancelAnimationFrame(frame);
			if (!entry.isIntersecting) return;
			last = performance.now();
			frame = requestAnimationFrame(tick);
		});
		observer.observe(stage!);

		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	});
</script>

<style>
	@keyframes hero-enter {
		from {
			opacity: 0;
			transform: translateY(20px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	[data-animate] {
		animation: hero-enter 0.55s cubic-bezier(0.16, 1, 0.3, 1) backwards;
	}

	/* Orbits run past the 1200px page frame; only the window may clip them. */
	:global(html:has(.orbit-hero)) {
		overflow-x: clip;
	}

	/* --stage is the orbit's square. Everything inside it scales from this one length. */
	.orbit-hero {
		--stage: min(100vw, 640px);
	}

	/* Above the copy and the next section so a tooltip is never cut off; only the icons take the pointer. */
	.orbit-stage {
		position: relative;
		z-index: 30;
		height: calc(var(--stage) * 0.8);
	}

	.orbit-square {
		position: absolute;
		top: 50%;
		left: 50%;
		width: var(--stage);
		height: var(--stage);
		transform: translate(-50%, -50%);
		pointer-events: none;
	}

	/* The art fills 83% of the 384px file, so 81.6% of the stage makes a disc 68% wide. */
	.orbit-globe {
		position: absolute;
		top: 9.2%;
		left: 9.2%;
		z-index: 2;
		width: 81.6%;
		height: 81.6%;
		max-width: none;
		rotate: 5.81deg;
		image-rendering: pixelated;
		/* Round hit area: blocks an icon behind the disc, but not one showing past its edge. */
		clip-path: circle(44%);
		pointer-events: auto;
	}

	.orbit-body {
		position: absolute;
		top: 50%;
		left: 50%;
		aspect-ratio: 1;
		max-width: none;
		cursor: pointer;
		pointer-events: auto;
		will-change: transform;
	}

	/* Same lift as the integrations board: the sprite grows a touch under the pointer. */
	.orbit-body img {
		transition: scale 200ms ease-out;
	}

	/* Desktop with a mouse only, like the tooltip (heroHoverQuery). */
	@media (min-width: 1024px) and (hover: hover) {
		.orbit-body:hover img,
		.orbit-body:focus-visible img {
			scale: 1.05;
		}
	}

	.orbit-body:focus-visible {
		outline: 2px solid var(--color-primary);
	}

	.orbit-stage :global(.orbit-tooltip) {
		position: absolute;
		top: 0;
		left: 0;
		pointer-events: none;
		visibility: hidden;
	}

	/* All six stay in the prerendered markup so crawlers and the markdown twin can read them. */
	.orbit-stage :global(.orbit-tooltip.is-active) {
		visibility: visible;
		animation: tooltip-enter 0.14s ease-out;
	}

	@keyframes tooltip-enter {
		from {
			opacity: 0;
		}
	}

	/*
	 * Too narrow to sit beside the copy: grow, keep to the right and rise into the space
	 * beside it. The wider the window, the further right the globe sits and the higher it
	 * can rise, slowly until it clears the buttons and quickly after; each line follows one
	 * of those stretches, keeping the disc about 40px clear of the copy at every width.
	 */
	@media (min-width: 768px) and (max-width: 1199.98px) {
		.orbit-hero {
			--stage: min(92vw, 880px);
		}

		.orbit-stage {
			height: calc(var(--stage) * 0.76);
			margin-top: min(-7px - 4.3vw, 618px - 68.4vw);
		}

		.orbit-square {
			left: calc(100% - var(--stage) * 0.36);
		}
	}

	@media (min-width: 1200px) {
		/*
		 * Capped at 760px so the globe stays 30px or more inside the page frame on tall screens.
		 * The next section has no top padding here, so on short windows, where the copy outgrows
		 * the min-height, the bottom padding keeps a section's 64px under the badges.
		 */
		.orbit-hero {
			--stage: clamp(560px, min(48vw, 84vh), 760px);
			min-height: calc(var(--stage) * 0.9 + 60px);
			padding-bottom: 64px;
		}

		/* Stays off the right edge on small laptops, and near the content on wide screens. */
		.orbit-stage {
			position: absolute;
			top: calc(60px + var(--stage) * 0.47);
			left: calc(50% + min(50vw - var(--stage) * 0.5, 300px));
			height: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.orbit-body img {
			transition: none;
		}

		[data-animate],
		.orbit-stage :global(.orbit-tooltip.is-active) {
			animation: none;
		}
	}
</style>

<svelte:window
	onpointerdown={handleWindowPointerDown}
	onkeydown={(event) => {
		if (event.key === 'Escape') activeIndex = null;
	}}
/>

<section id="hero" class="orbit-hero relative pt-page">
	<div class="relative z-20 flex flex-col items-start gap-6">
		<h1 data-animate class="flex flex-col items-start type-display text-surface">
			<span>Transactional and<br />marketing email</span>
			<span class="type-accent leading-[1.15] text-primary">built for SaaS</span>
		</h1>

		<!-- 16px under the heading (the column's 24px gap less 8). -->
		<p data-animate style="animation-delay:0.06s" class="-mt-2 max-w-[489px] type-lead text-pretty text-surface">
			Transactional and marketing email for whatever you're building. Send by API, SMTP or SDK, design in the editor,
			or let your coding agent <span class="whitespace-nowrap">set it up.</span>
			<span class="font-semibold whitespace-nowrap">One platform, one bill.</span>
		</p>

		<div data-animate style="animation-delay:0.12s" class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button
				variant="primary"
				size="lg"
				href={registerHref}
				onclick={() => trackHeroCta('Get started', registerHref, 'primary')}
			>Get started</Button>
			<!-- Both labels share one grid cell, so the button keeps its width when it says Copied. -->
			<Button
				variant="secondary"
				size="lg"
				href={setupPromptPath}
				onclick={copySetupPrompt}
				aria-label="Copy setup prompt for an AI coding tool"
				title="Copy a prompt for Claude Code, Cursor or ChatGPT that sets Lettr up in your app"
				data-markdown="skip"
			>
				<span class="grid">
					<span class="col-start-1 row-start-1 inline-flex items-center justify-center gap-2 {isPromptCopied ? 'invisible' : ''}">
						<CopyIcon aria-hidden="true" />Copy setup prompt
					</span>
					<span class="col-start-1 row-start-1 inline-flex items-center justify-center gap-2 {isPromptCopied ? '' : 'invisible'}" aria-hidden="true">
						<CheckIcon weight="bold" />Copied
					</span>
				</span>
			</Button>
			<span class="sr-only" aria-live="polite">
				{isPromptCopied ? 'Setup prompt copied' : ''}
			</span>
		</div>

		<SetupPromptForAgents />

		<ul data-animate style="animation-delay:0.18s" class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
			{#each badges as badge (badge.label)}
				<li class="inline-flex items-center gap-1.5 last:basis-full">
					<badge.icon size={18} weight="fill" class="shrink-0 text-primary" aria-hidden="true" />
					{badge.label}
				</li>
			{/each}
		</ul>
	</div>

	<div class="orbit-stage mt-4 min-[1200px]:mt-0" bind:this={stageFrame}>
		<div class="orbit-square" data-markdown="skip" bind:this={stage}>
			<img class="orbit-globe" src="/home/orbit/globe.png" alt="" width="384" height="384" fetchpriority="high" />
			{#each bodies as body, i (body.id)}
				<button
					type="button"
					data-orbit-body
					class="orbit-body"
					aria-label={body.title}
					aria-describedby="orbit-tooltip-{body.id}"
					style:width="{body.size * 100}%"
					style:transform={transformFor(body, initial[i].angle)}
					style:z-index={layerFor(body, initial[i].angle)}
					style:visibility={initial[i].isParked ? 'hidden' : 'visible'}
					onmouseenter={() => openTooltip(i)}
					onmouseleave={() => closeTooltip(i)}
					onfocus={() => openTooltip(i)}
					onblur={() => closeTooltip(i)}
					onclick={() => openTooltip(i)}
				>
					<img class="block w-full" src={body.src} alt="" width="384" height="384" draggable="false" />
				</button>
			{/each}
		</div>

		{#each bodies as body, i (body.id)}
			<HeroTooltip
				bind:ref={tooltips[i]}
				id="orbit-tooltip-{body.id}"
				role="tooltip"
				class="orbit-tooltip {activeIndex === i ? 'is-active' : ''}"
				title={body.title}
				story={body.story}
			/>
		{/each}
	</div>
</section>
