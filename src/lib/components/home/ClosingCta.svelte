<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '$lib/components/Button.svelte';
	import Art from './Art.svelte';
	import CodeSwitcher from './CodeSwitcher.svelte';
	import type { SwitcherTab } from '$lib/home/codeSamples';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import type { HighlightedTab } from '$lib/utils/shiki';

	/*
	 * The homepage's last call to action, right above the footer (redesign, Dec 2026): copy and the
	 * sealed envelope at scale on plum, beside the first send in the same code switcher, ink card
	 * and syntax colours as the "Devs integrate." card. The link carries UTM and first-touch params
	 * like every other sign-up button.
	 */
	interface Props {
		/** Highlighted with `lettr-mint`, like the "Devs integrate." card's sample. */
		tabs: (SwitcherTab & HighlightedTab)[];
	}

	let { tabs }: Props = $props();

	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function track() {
		void capturePosthogEvent('cta_clicked', { placement: 'home_closing', label: 'Start free', href: registerHref, variant: 'primary' });
		trackSignupClick('home_closing', registerHref);
	}
</script>

<section aria-labelledby="closing-heading" class="section-y">
	<div class="grid gap-2 md:grid-cols-12">
		<!-- Phones only (owner, 2 Dec 2026: the card filled the screen and the envelope looked cropped and
		     awkward): the whole envelope, uncropped, as a large background behind the copy and button at low
		     opacity, and the card only as tall as its content. From sm up the card and the cropped corner
		     envelope are exactly as before. -->
		<div class="relative flex flex-col overflow-hidden bg-plum p-6 sm:min-h-[480px] md:col-span-7 md:min-h-[520px] md:p-10">
			<Art
				name="closing-full"
				ground="transparent"
				ratio="120 / 96"
				class="pointer-events-none absolute! right-0 bottom-0 w-full opacity-40 sm:hidden"
			/>
			<Art name="closing" ground="transparent" ratio="120 / 96" mode="scale" class="absolute right-0 bottom-0 hidden aspect-[120/96] w-[56%] sm:block" />
			<div class="relative flex max-w-[320px] flex-col gap-3 md:gap-4">
				<h2 id="closing-heading" class="type-h2 m-0 text-white">Your first email<br /> is one API call away.</h2>
				<p class="type-lead m-0 text-pretty text-white/75">
					Connect your domain, call the API, and see the record. Free up to 3,000 emails a month, no card.
				</p>
			</div>
			<Button size="lg" href={registerHref} onclick={track} class="relative mt-32 self-start sm:mt-auto">Start free</Button>
		</div>
		<!-- Flush with the card's right edge, like the dev card, which also gives the switcher room for tabs. -->
		<div class="flex min-w-0 items-center bg-surface py-6 pl-6 md:col-span-5 md:py-10 md:pl-10">
			<div class="w-full min-w-0">
				<CodeSwitcher {tabs} label="Send your first email" />
			</div>
		</div>
	</div>
</section>
