<script lang="ts">
	import { onMount } from 'svelte';
	import PencilSimpleIcon from 'phosphor-svelte/lib/PencilSimpleIcon';
	import ArrowCounterClockwiseIcon from 'phosphor-svelte/lib/ArrowCounterClockwiseIcon';
	import ArrowClockwiseIcon from 'phosphor-svelte/lib/ArrowClockwiseIcon';
	import EyeIcon from 'phosphor-svelte/lib/EyeIcon';
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import DeviceMobileIcon from 'phosphor-svelte/lib/DeviceMobileIcon';
	import MonitorIcon from 'phosphor-svelte/lib/MonitorIcon';
	import TextAaIcon from 'phosphor-svelte/lib/TextAaIcon';
	import ImageIcon from 'phosphor-svelte/lib/ImageIcon';
	import CursorClickIcon from 'phosphor-svelte/lib/CursorClickIcon';
	import MinusIcon from 'phosphor-svelte/lib/MinusIcon';
	import ArrowsOutLineVerticalIcon from 'phosphor-svelte/lib/ArrowsOutLineVerticalIcon';
	import ShareNetworkIcon from 'phosphor-svelte/lib/ShareNetworkIcon';
	import PlayCircleIcon from 'phosphor-svelte/lib/PlayCircleIcon';
	import CodeIcon from 'phosphor-svelte/lib/CodeIcon';
	import RepeatIcon from 'phosphor-svelte/lib/RepeatIcon';
	import UsersThreeIcon from 'phosphor-svelte/lib/UsersThreeIcon';
	import PaperPlaneTiltIcon from 'phosphor-svelte/lib/PaperPlaneTiltIcon';

	const HEADING = 'Three things we shipped in March';
	const BODY_PREFIX = 'Hi ';
	const BODY_SUFFIX = ", here's what's new in Acme this month, all of it from your feedback.";

	// The email is the customer's own: Acme's indigo, not Lettr's colours (owner, 2 Dec 2026: it should
	// look like a real template, not a mockup).
	const updates = [
		{ title: 'Live dashboards', body: 'Numbers refresh as events arrive, no reload.', tint: 'bg-[#eef2ff] text-[#4f46e5]' },
		{ title: 'Saved filters', body: 'Keep the views your team checks every morning.', tint: 'bg-[#ecfdf5] text-[#059669]' },
		{ title: 'Faster CSV export', body: 'Large reports now download in seconds.', tint: 'bg-[#fff7ed] text-[#ea580c]' }
	];

	interface Props {
		/** Types the email in on large screens. Off for the annotated walkthrough, which needs it all drawn. */
		animate?: boolean;
	}

	let { animate = true }: Props = $props();

	let headingText = $state(HEADING);
	let bodyPrefix = $state(BODY_PREFIX);
	let bodySuffix = $state(BODY_SUFFIX);
	let showVariable = $state(true);
	let cursorTarget: 'heading' | 'body' | null = $state(null);
	let blocksRevealed = $state(true);
	let showButton = $state(true);
	let showImage = $state(true);
	let activeBlock: string | null = $state(null);

	const blocks: { label: string; Icon: typeof TextAaIcon }[] = [
		{ label: 'Text', Icon: TextAaIcon },
		{ label: 'Image', Icon: ImageIcon },
		{ label: 'Button', Icon: CursorClickIcon },
		{ label: 'Divider', Icon: MinusIcon },
		{ label: 'Spacer', Icon: ArrowsOutLineVerticalIcon },
		{ label: 'Social', Icon: ShareNetworkIcon },
		{ label: 'Video', Icon: PlayCircleIcon },
		{ label: 'HTML', Icon: CodeIcon },
		{ label: 'Loop', Icon: RepeatIcon }
	];

	onMount(() => {
		const mq = window.matchMedia('(min-width: 1024px)');
		if (!animate || !mq.matches) return;

		headingText = '';
		bodyPrefix = '';
		bodySuffix = '';
		showVariable = false;
		blocksRevealed = false;
		showButton = false;
		showImage = false;
		cursorTarget = 'heading';

		let alive = true;

		const wait = (ms: number) =>
			new Promise<void>((resolve, reject) => {
				setTimeout(() => (alive ? resolve() : reject()), ms);
			});

		const typeChars = async (setter: (v: string) => void, text: string, speed: number) => {
			for (let i = 1; i <= text.length; i++) {
				setter(text.slice(0, i));
				await wait(speed);
			}
		};

		(async () => {
			try {
				await wait(800);
				blocksRevealed = true;
				await wait(500);

				activeBlock = 'Image';
				await wait(280);
				showImage = true;
				await wait(450);
				activeBlock = null;
				await wait(300);

				await typeChars((v) => (headingText = v), HEADING, 45);
				await wait(350);

				cursorTarget = 'body';
				await typeChars((v) => (bodyPrefix = v), BODY_PREFIX, 40);
				showVariable = true;
				await wait(500);
				await typeChars((v) => (bodySuffix = v), BODY_SUFFIX, 18);

				await wait(700);
				cursorTarget = null;

				activeBlock = 'Button';
				await wait(280);
				showButton = true;
				await wait(450);
				activeBlock = null;

				await wait(800);
			} catch {
				/* component destroyed during animation */
			}
		})();

		return () => {
			alive = false;
		};
	});
</script>

<!-- Campaigns are the green side of the brand, so every primary accent inside resolves to green. -->
<div data-markdown="skip" class="w-full overflow-hidden border border-border/40 bg-white" style="--color-primary: var(--color-green)">
	<!-- Top bar -->
	<div class="flex items-center justify-between border-b border-border/30 bg-white px-3 py-2">
		<div class="flex min-w-0 items-center gap-2">
			<span class="truncate text-sm font-medium text-surface">march-product-update</span>
			<PencilSimpleIcon size={12} class="shrink-0 text-muted" />
			<span class="hidden shrink-0 border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-600 uppercase sm:inline">Campaign</span>
		</div>
		<div class="flex items-center gap-1.5 sm:gap-2">
			<div class="flex items-center gap-0.5 border border-border/30 bg-gray-50">
				<span class="flex h-6 w-6 items-center justify-center text-muted"><ArrowCounterClockwiseIcon size={11} /></span>
				<span class="h-4 w-px bg-border/40"></span>
				<span class="flex h-6 w-6 items-center justify-center text-muted"><ArrowClockwiseIcon size={11} /></span>
			</div>
			<div class="hidden items-center gap-1 border border-border/30 bg-gray-50 px-2 py-1 text-xs font-medium text-surface sm:flex">
				<EyeIcon size={11} />
				<span>Preview</span>
			</div>
			<div data-part="send" class="hidden items-center gap-1 border border-primary/40 bg-primary/5 px-2 py-1 text-xs font-medium text-primary md:flex">
				<PaperPlaneTiltIcon size={11} />
				<span>Schedule send</span>
				<CaretDownIcon size={10} />
			</div>
			<div class="flex items-center gap-0.5 border border-border/30 bg-gray-50">
				<span class="flex h-6 w-6 items-center justify-center text-muted"><DeviceMobileIcon size={11} /></span>
				<span class="flex h-6 w-6 items-center justify-center border border-primary/60 bg-primary/5 text-primary"><MonitorIcon size={11} /></span>
			</div>
		</div>
	</div>

	<!-- Audience bar -->
	<div class="hidden items-center justify-between border-b border-border/30 bg-gray-50/70 px-3 py-1.5 text-xs sm:flex">
		<div data-part="audience" class="flex items-center gap-1.5 text-muted">
			<UsersThreeIcon size={12} class="text-primary" />
			<span class="text-surface">To:</span>
			<span class="border border-border/40 bg-white px-1.5 py-0.5 font-medium text-surface">Segment: Active trials</span>
			<span>8,920 recipients</span>
		</div>
		<div data-part="languages" class="flex items-center gap-1.5 text-muted">
			<span class="text-surface">Languages:</span>
			{#each ['EN', 'DE', 'FR'] as lang, i (lang)}
				<span class="border px-1.5 py-0.5 font-medium {i === 0 ? 'border-primary/50 bg-primary/5 text-surface' : 'border-border/40 bg-white text-muted'}">{lang}</span>
			{/each}
		</div>
	</div>

	<div class="flex">
		<!-- Left sidebar: tabs + block grid -->
		<div class="hidden w-[248px] shrink-0 flex-col border-r border-border/30 bg-white sm:flex">
			<!-- Primary tabs -->
			<div class="flex border-b border-border/30 text-xs font-medium">
				<div class="relative flex-1 px-3 py-2 text-center text-surface">
					Content
					<span class="absolute inset-x-3 -bottom-px h-[2px] bg-primary"></span>
				</div>
				<div class="flex-1 px-3 py-2 text-center text-muted/70">Structure</div>
				<div class="flex-1 px-3 py-2 text-center text-muted/70">Settings</div>
			</div>

			<div class="p-3">
				<!-- Sub tabs -->
				<div class="mb-3 flex gap-0.5 bg-gray-100 p-0.5">
					<div class="flex-1 bg-white py-1 text-center text-xs font-medium text-surface shadow-[0_1px_2px_rgba(0,0,0,0.04)]">Basic</div>
					<div class="flex-1 py-1 text-center text-xs text-muted/70">Premade</div>
					<div class="flex-1 py-1 text-center text-xs text-muted/70">Saved</div>
				</div>

				<!-- Block grid -->
				<div data-part="blocks" class="grid grid-cols-3 gap-1.5 transition-opacity duration-500" style:opacity={blocksRevealed ? 1 : 0}>
					{#each blocks as block (block.label)}
						{@const Icon = block.Icon}
						{@const isActive = activeBlock === block.label}
						<div
							class="flex aspect-square flex-col items-center justify-center gap-1 border border-border/30 bg-gray-50/60 text-muted transition duration-150 hover:border-primary/30 hover:bg-primary/[0.03] hover:text-primary"
							class:block-active={isActive}
						>
							<Icon size={18} />
							<span class="text-[11px] font-medium">{block.label}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>

		<!-- Canvas -->
		<div class="relative flex-1 overflow-hidden bg-gray-50 p-4 sm:p-8">
			<!-- The email itself: a white 600px-style body on the editor's grey canvas, in Acme's brand. -->
			<div class="mx-auto max-w-[540px] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.08)]">
				<!-- Preheader line -->
				<div class="flex items-center justify-between px-6 pt-4 text-[11px] text-muted/60">
					<span>Product update · March</span>
					<span class="underline">View in browser</span>
				</div>

				<!-- Brand header -->
				<div data-part="header" class="flex items-center gap-2 px-6 pt-5 pb-5">
					<span class="grid size-6 place-items-center bg-[#4f46e5]" aria-hidden="true">
						<span class="size-2.5 rotate-45 bg-white"></span>
					</span>
					<span class="text-base font-semibold tracking-tight text-[#1e1b4b]">Acme</span>
				</div>

				<!-- Hero image: a product screenshot (reserves its space to prevent layout shift) -->
				<div class="min-h-[168px] px-6">
					{#if showImage}
						<div class="image-fade-in flex h-[168px] items-end gap-3 bg-[#eef2ff] px-5 pt-5">
							<div class="flex h-full flex-1 flex-col gap-3 bg-white p-3 shadow-[0_1px_2px_rgba(30,27,75,0.08)]">
								<div class="flex items-center justify-between">
									<span class="text-[11px] font-semibold text-[#1e1b4b]">Active users</span>
									<span class="text-[11px] text-[#059669]">+18%</span>
								</div>
								<div class="flex flex-1 items-end gap-1.5">
									{#each [38, 52, 44, 61, 57, 70, 66, 82, 78, 91] as h, i (i)}
										<span class="flex-1 {i === 9 ? 'bg-[#4f46e5]' : 'bg-[#c7d2fe]'}" style:height="{h}%"></span>
									{/each}
								</div>
							</div>
							<div class="hidden h-[72%] w-[30%] flex-col gap-2 bg-white p-3 shadow-[0_1px_2px_rgba(30,27,75,0.08)] sm:flex">
								<span class="text-[11px] font-semibold text-[#1e1b4b]">Live now</span>
								<!-- A trend line, not a number: the hero and the walkthrough crop through this image, and a crop
								     must never cut text (owner, 2 Dec 2026). -->
								<svg viewBox="0 0 100 48" preserveAspectRatio="none" class="min-h-0 w-full flex-1" aria-hidden="true">
									<polyline points="0,40 14,34 28,37 42,26 56,29 70,17 84,20 100,6" fill="none" stroke="#4f46e5" stroke-width="2.5" vector-effect="non-scaling-stroke" />
								</svg>
							</div>
						</div>
					{/if}
				</div>

				<div class="px-6 pt-6 pb-6">
					<!-- Heading -->
					<p class="min-h-[30px] text-[22px] leading-tight font-semibold tracking-tight text-[#1e1b4b]">
						{headingText}{#if cursorTarget === 'heading'}<span class="typing-cursor"></span>{/if}
					</p>

					<!-- Body -->
					<p class="mt-3 min-h-[44px] text-sm leading-relaxed text-[#4b5563]">
						{bodyPrefix}{#if showVariable}<span class="variable-pop inline-flex items-center border border-border/60 bg-gray-50 px-1 font-code text-[12px] text-[#4b5563]">{'{{first_name}}'}</span>{/if}{bodySuffix}{#if cursorTarget === 'body'}<span class="typing-cursor"></span>{/if}
					</p>

					<!-- Feature rows and the button (reserve their space to prevent layout shift) -->
					<div class="mt-5 min-h-[214px]">
						{#if showButton}
							<div class="button-drop-in">
								<ul class="m-0 flex list-none flex-col gap-3 p-0">
									{#each updates as item (item.title)}
										<li class="flex items-start gap-3">
											<span class="grid size-8 shrink-0 place-items-center text-[13px] font-semibold {item.tint}" aria-hidden="true">✓</span>
											<span class="flex flex-col">
												<span class="text-sm font-semibold text-[#1e1b4b]">{item.title}</span>
												<span class="text-[13px] text-[#6b7280]">{item.body}</span>
											</span>
										</li>
									{/each}
								</ul>
								<div data-crop-end class="mt-5 inline-block bg-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white">See what's new</div>
								<p class="mt-5 text-sm text-[#4b5563]">Maya, Product at Acme</p>
							</div>
						{/if}
					</div>
				</div>

				<!-- Footer with address and unsubscribe (campaign requirements) -->
				<div class="border-t border-[#f3f4f6] px-6 py-4 text-center">
					<p class="text-[11px] leading-relaxed text-muted/60">
						Acme Inc., 123 Main Street, Springfield<br />
						<span class="underline">Unsubscribe</span> · <span class="underline">Update preferences</span>
					</p>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	.typing-cursor {
		display: inline-block;
		width: 1.5px;
		height: 0.85em;
		background-color: var(--color-surface);
		vertical-align: text-bottom;
		margin-left: 1px;
		animation: cursor-blink 0.75s steps(1) infinite;
	}

	@keyframes cursor-blink {
		0%, 100% { opacity: 1; }
		50% { opacity: 0; }
	}

	.variable-pop {
		animation: pop-in 0.25s ease-out;
	}

	@keyframes pop-in {
		0% { opacity: 0; transform: scale(0.85); }
		100% { opacity: 1; transform: scale(1); }
	}

	.block-active {
		border-color: color-mix(in oklab, var(--color-primary) 60%, transparent);
		background-color: color-mix(in oklab, var(--color-primary) 8%, transparent);
		color: var(--color-primary);
		animation: block-tap 0.35s ease-out;
	}

	@keyframes block-tap {
		0% { transform: scale(1); }
		40% { transform: scale(0.92); }
		100% { transform: scale(1); }
	}

	.button-drop-in {
		animation: button-drop-in 0.45s cubic-bezier(0.16, 1, 0.3, 1);
		transform-origin: top center;
	}

	@keyframes button-drop-in {
		0% { opacity: 0; transform: translateY(-8px) scaleY(0.85); }
		60% { opacity: 1; }
		100% { opacity: 1; transform: translateY(0) scaleY(1); }
	}

	.image-fade-in {
		animation: image-fade-in 0.45s ease-out;
	}

	@keyframes image-fade-in {
		0% { opacity: 0; transform: scale(0.96); }
		100% { opacity: 1; transform: scale(1); }
	}
</style>
