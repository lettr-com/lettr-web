<script lang="ts">
	import CodeSwitcher from './CodeSwitcher.svelte';
	import FeatureAccordion, { type AccordionItem } from './FeatureAccordion.svelte';
	import EditorPreview from '$lib/components/EditorPreview.svelte';
	import TooltipWord from '$lib/components/TooltipWord.svelte';
	import GetStartedButton from './GetStartedButton.svelte';
	import type { SwitcherTab } from '$lib/home/codeSamples';
	import type { HighlightedTab } from '$lib/utils/shiki';

	/*
	 * Developers and teams, side by side (redesign, Dec 2026): left-aligned head, the heading's
	 * intro 16px below it in the muted light tone, two 592px cards on the 8px gutter with the code
	 * and the simpler editor centred between each card's title and line, and the accordions below.
	 */
	interface Props {
		codeTabs: (SwitcherTab & HighlightedTab)[];
	}

	let { codeTabs }: Props = $props();

	const devItems: AccordionItem[] = [
		{
			id: 'rest-smtp',
			title: 'REST API and SMTP',
			description: 'Send with one API call, or point your existing SMTP settings at Lettr.'
		},
		{
			id: 'sdks',
			title: 'SDKs for your stack',
			description: 'Node.js, PHP and Laravel, Python, Go, Rust and Java. Laravel gets typed templates.'
		},
		{
			id: 'webhooks',
			title: 'Webhooks for every event',
			description: 'Accepted, delivered, bounced or complained, sent to your app as it happens, with Basic or OAuth 2.0 auth on your endpoint.'
		}
	];
	const teamItems: AccordionItem[] = [
		{
			id: 'editor',
			title: 'Drag-and-drop editor',
			description: 'Build every template from blocks: text, images, buttons and placeholders. No HTML, no developer.'
		},
		{
			id: 'synced',
			title: 'Synced sections',
			description: 'Update a header or footer once and every email follows. No more hunting through templates.'
		},
		{
			id: 'multilingual',
			title: 'Multilingual templates',
			description: 'One template, every language. Fix a typo once, not in five copies.'
		}
	];
</script>

<section id="features" aria-labelledby="dev-teams-heading" class="section-y min-[1200px]:pt-0">
	<div class="dev-head mb-10 flex flex-col items-start gap-3 md:gap-4">
		<h2 id="dev-teams-heading" class="type-h2 m-0 text-surface">
			Make all your emails<br class="hidden md:block" />
			<TooltipWord tip="Everyone on your team can edit, send, and track all emails.">accessible</TooltipWord> to everyone.
		</h2>
		<p class="type-lead m-0 max-w-[364px] text-muted-light">
			Your devs connect sending once. After that, your team owns the emails.
		</p>
	</div>

	<div class="grid items-start gap-2 lg:grid-cols-2">
		<!-- Developers -->
		<div class="flex min-w-0 flex-col gap-2">
			<div class="relative flex flex-col gap-6 overflow-hidden bg-surface p-6 md:p-8 lg:block lg:h-[592px]">
				<h3 class="type-h3 relative m-0 text-white">Devs integrate.</h3>
				<!-- Centred between the title and the line; the switcher holds its tallest sample's height. -->
				<div class="w-full lg:absolute lg:top-[calc(50%-0.75rem)] lg:right-0 lg:left-[72px] lg:w-auto lg:-translate-y-1/2">
					<CodeSwitcher tabs={codeTabs} label="Send an email" />
				</div>
				<p class="type-lead m-0 text-white lg:absolute lg:bottom-8 lg:left-8">
					Hook it up once,<br />
					then get back to your product.
				</p>
			</div>
			<FeatureAccordion items={devItems} name="dev" />
		</div>

		<!-- Teams -->
		<div class="flex min-w-0 flex-col gap-2">
			<div class="relative flex flex-col gap-6 overflow-hidden bg-primary p-6 md:p-8 lg:block lg:h-[592px]">
				<h3 class="type-h3 relative m-0 text-white">Teams create.</h3>
				<div class="w-full max-w-[560px] select-none lg:absolute lg:top-[calc(50%-0.75rem)] lg:left-[91px] lg:w-[529px] lg:max-w-none lg:-translate-y-1/2">
					<div role="img" aria-label="Preview of the Lettr visual email editor">
						<EditorPreview simple />
					</div>
				</div>
				<p class="type-lead m-0 text-white lg:absolute lg:bottom-8 lg:left-8">
					One drag-and-drop editor for every email.<br />
					No developer needed.
				</p>
			</div>
			<FeatureAccordion items={teamItems} name="teams" />
		</div>
	</div>

	<div class="mt-10 flex justify-start">
		<GetStartedButton placement="home_dev_teams" />
	</div>
</section>

<style>
	/* The tooltip word keeps its dotted underline so the tooltip stays discoverable, in a neutral tone. */
	.dev-head :global([class*='decoration-dotted']) {
		text-decoration-color: color-mix(in oklab, currentColor 35%, transparent);
	}
</style>
