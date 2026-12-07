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
	import ShoppingBagIcon from 'phosphor-svelte/lib/ShoppingBagIcon';
	import PaperPlaneTiltIcon from 'phosphor-svelte/lib/PaperPlaneTiltIcon';
	import RocketLaunchIcon from 'phosphor-svelte/lib/RocketLaunchIcon';
	import TagIcon from 'phosphor-svelte/lib/TagIcon';

	/*
	 * The templates page's editor: a transactional "welcome" template, the same slug the page's send
	 * example calls. Built beside CampaignEditorPreview (same editor chrome), with a different email:
	 * Kestrel's teal instead of Acme's indigo, no audience or unsubscribe (code sends it to one person),
	 * and the merge tag up top where the hero crop shows it.
	 */
	const HEADING = 'Your workspace is ready';
	const BODY_PREFIX = 'Hi ';
	const BODY_SUFFIX = ', welcome to Kestrel. Three quick steps and your team is up and running.';

	const steps = [
		{ title: 'Invite your team', body: 'Everyone you add gets their own login.' },
		{ title: 'Create your first board', body: 'Start blank or from a ready-made layout.' },
		{ title: 'Connect your calendar', body: 'Due dates show up where you plan your week.' }
	];

	interface Props {
		/** Types the email in on large screens. */
		animate?: boolean;
	}

	let { animate = true }: Props = $props();

	let headingText = $state(HEADING);
	let bodyPrefix = $state(BODY_PREFIX);
	let bodySuffix = $state(BODY_SUFFIX);
	let showVariable = $state(true);
	let cursorTarget: 'heading' | 'body' | null = $state(null);
	let blocksRevealed = $state(true);
	let showImage = $state(true);
	let showRest = $state(true);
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
		{ label: 'Product', Icon: ShoppingBagIcon }
	];

	// Shapes only: the hero crops through this board, and a crop must never cut text (owner, 2 Dec 2026).
	const boardColumns = [
		{ dot: 'bg-[#f59e0b]', cards: [64, 82] },
		{ dot: 'bg-[#0d9488]', cards: [76, 52, 70] },
		{ dot: 'bg-[#6366f1]', cards: [58] }
	];

	onMount(() => {
		const mq = window.matchMedia('(min-width: 1024px)');
		if (!animate || !mq.matches) return;

		headingText = '';
		bodyPrefix = '';
		bodySuffix = '';
		showVariable = false;
		blocksRevealed = false;
		showImage = false;
		showRest = false;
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
				await wait(700);
				blocksRevealed = true;
				await wait(400);

				await typeChars((v) => (headingText = v), HEADING, 50);
				await wait(350);

				cursorTarget = 'body';
				await typeChars((v) => (bodyPrefix = v), BODY_PREFIX, 40);
				showVariable = true;
				await wait(500);
				await typeChars((v) => (bodySuffix = v), BODY_SUFFIX, 18);
				await wait(500);
				cursorTarget = null;

				activeBlock = 'Image';
				await wait(280);
				showImage = true;
				await wait(450);
				activeBlock = null;
				await wait(300);

				activeBlock = 'Button';
				await wait(280);
				showRest = true;
				await wait(450);
				activeBlock = null;
			} catch {
				/* component destroyed during animation */
			}
		})();

		return () => {
			alive = false;
		};
	});
</script>

<!-- Transactional is the pink side of the brand, so the editor keeps Lettr's own primary. -->
<div data-markdown="skip" class="w-full overflow-hidden border border-border/40 bg-white">
	<!-- Top bar -->
	<div class="flex items-center justify-between border-b border-border/30 bg-white px-3 py-2">
		<div class="flex min-w-0 items-center gap-2">
			<span class="truncate text-sm font-medium text-surface">welcome</span>
			<PencilSimpleIcon size={12} class="shrink-0 text-muted" />
			<span class="hidden shrink-0 border border-primary/30 bg-primary/5 px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-primary uppercase sm:inline">Transactional</span>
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
			<div class="hidden items-center gap-1 border border-border/30 bg-gray-50 px-2 py-1 text-xs font-medium text-surface lg:flex">
				<PaperPlaneTiltIcon size={11} />
				<span>Test send</span>
			</div>
			<div data-part="publish" class="hidden items-center gap-1 border border-primary/40 bg-primary/5 px-2 py-1 text-xs font-medium text-primary md:flex">
				<RocketLaunchIcon size={11} />
				<span>Publish</span>
				<CaretDownIcon size={10} />
			</div>
			<div class="flex items-center gap-0.5 border border-border/30 bg-gray-50">
				<span class="flex h-6 w-6 items-center justify-center text-muted"><DeviceMobileIcon size={11} /></span>
				<span class="flex h-6 w-6 items-center justify-center border border-primary/60 bg-primary/5 text-primary"><MonitorIcon size={11} /></span>
			</div>
		</div>
	</div>

	<!-- Template bar: what the code calls and which version it gets -->
	<div class="hidden items-center justify-between border-b border-border/30 bg-gray-50/70 px-3 py-1.5 text-xs sm:flex">
		<div data-part="slug" class="flex items-center gap-1.5 text-muted">
			<TagIcon size={12} class="text-primary" />
			<span class="text-surface">Slug:</span>
			<span class="border border-border/40 bg-white px-1.5 py-0.5 font-code text-[11px] text-surface">welcome</span>
			<span class="flex items-center gap-1"><span class="size-1.5 bg-[#16a34a]" aria-hidden="true"></span>Version 4 live</span>
		</div>
		<div data-part="languages" class="flex items-center gap-1.5 text-muted">
			<span class="text-surface">Languages:</span>
			{#each ['EN', 'DE'] as lang, i (lang)}
				<span class="border px-1.5 py-0.5 font-medium {i === 0 ? 'border-primary/50 bg-primary/5 text-surface' : 'border-border/40 bg-white text-muted'}">{lang}</span>
			{/each}
		</div>
	</div>

	<div class="flex">
		<!-- Left sidebar: tabs + block grid -->
		<div class="hidden w-[248px] shrink-0 flex-col border-r border-border/30 bg-white sm:flex">
			<div class="flex border-b border-border/30 text-xs font-medium">
				<div class="relative flex-1 px-3 py-2 text-center text-surface">
					Content
					<span class="absolute inset-x-3 -bottom-px h-[2px] bg-primary"></span>
				</div>
				<div class="flex-1 px-3 py-2 text-center text-muted/70">Structure</div>
				<div class="flex-1 px-3 py-2 text-center text-muted/70">Settings</div>
			</div>

			<div class="p-3">
				<div class="mb-3 flex gap-0.5 bg-gray-100 p-0.5">
					<div class="flex-1 bg-white py-1 text-center text-xs font-medium text-surface shadow-[0_1px_2px_rgba(0,0,0,0.04)]">Blocks</div>
					<div class="flex-1 py-1 text-center text-xs text-muted/70">Synced</div>
					<div class="flex-1 py-1 text-center text-xs text-muted/70">Saved</div>
				</div>

				<div data-part="blocks" class="grid grid-cols-3 gap-1.5 transition-opacity duration-500" style:opacity={blocksRevealed ? 1 : 0}>
					{#each blocks as block (block.label)}
						{@const Icon = block.Icon}
						<div
							class="flex aspect-square flex-col items-center justify-center gap-1 border border-border/30 bg-gray-50/60 text-muted transition duration-150"
							class:block-active={activeBlock === block.label}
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
			<!-- The email itself: a white body on the editor's grey canvas, in the customer's brand (Kestrel). -->
			<div class="mx-auto max-w-[540px] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.08)]">
				<div class="flex items-center justify-between px-6 pt-4 text-[11px] text-muted/60">
					<span>Welcome to Kestrel</span>
					<span class="underline">View in browser</span>
				</div>

				<!-- Brand header -->
				<div data-part="header" class="flex items-center gap-2 px-6 pt-5 pb-4">
					<span class="grid size-6 place-items-center bg-[#0f766e]" aria-hidden="true">
						<span class="h-2.5 w-3 bg-white [clip-path:polygon(0_100%,50%_0,100%_100%)]"></span>
					</span>
					<span class="text-base font-semibold tracking-tight text-[#0b2f2c]">Kestrel</span>
				</div>

				<div class="px-6">
					<p class="min-h-[28px] text-[22px] leading-tight font-semibold tracking-tight text-[#0b2f2c]">
						{headingText}{#if cursorTarget === 'heading'}<span class="typing-cursor"></span>{/if}
					</p>
					<p class="mt-3 min-h-[44px] text-sm leading-relaxed text-[#4b5563]">
						{bodyPrefix}{#if showVariable}<span class="variable-pop inline-flex items-center border border-primary/40 bg-primary/5 px-1 font-code text-[12px] text-primary">{'{{first_name}}'}</span>{/if}{bodySuffix}{#if cursorTarget === 'body'}<span class="typing-cursor"></span>{/if}
					</p>
				</div>

				<!-- Product picture: a Kestrel board drawn in shapes (reserves its space to prevent layout shift) -->
				<div data-part="image" class="mt-5 min-h-[168px] px-6">
					{#if showImage}
						<div class="image-fade-in grid h-[168px] grid-cols-3 gap-2.5 bg-[#f0fdfa] px-4 pt-4">
							{#each boardColumns as column, c (c)}
								<div class="flex flex-col gap-2 bg-[#ccfbf1]/60 p-2">
									<div class="flex items-center gap-1.5">
										<span class="size-2 {column.dot}" aria-hidden="true"></span>
										<span class="h-1.5 w-10 bg-[#0f766e]/25"></span>
									</div>
									{#each column.cards as width, i (i)}
										<div class="flex flex-col gap-1.5 bg-white p-2 shadow-[0_1px_2px_rgba(11,47,44,0.08)]">
											<span class="h-1.5 bg-[#0b2f2c]/70" style:width="{width}%"></span>
											<span class="h-1.5 w-1/2 bg-[#0b2f2c]/15"></span>
											<span class="mt-0.5 flex gap-1" aria-hidden="true">
												<span class="size-3 bg-[#99f6e4]"></span>
												{#if i === 0}<span class="size-3 bg-[#fde68a]"></span>{/if}
											</span>
										</div>
									{/each}
								</div>
							{/each}
						</div>
					{/if}
				</div>

				<!-- Steps, button and sign-off (reserve their space to prevent layout shift) -->
				<div class="min-h-[262px] px-6 pt-6 pb-6">
					{#if showRest}
						<div class="button-drop-in">
							<ol class="m-0 flex list-none flex-col gap-3 p-0">
								{#each steps as step, i (step.title)}
									<li class="flex items-start gap-3">
										<span class="grid size-7 shrink-0 place-items-center bg-[#0f766e] text-[12px] font-semibold text-white" aria-hidden="true">{i + 1}</span>
										<span class="flex flex-col">
											<span class="text-sm font-semibold text-[#0b2f2c]">{step.title}</span>
											<span class="text-[13px] text-[#6b7280]">{step.body}</span>
										</span>
									</li>
								{/each}
							</ol>
							<div class="mt-6 inline-block bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white">Open your workspace</div>
							<p class="mt-5 text-sm text-[#4b5563]">The Kestrel team</p>
						</div>
					{/if}
				</div>

				<!-- Footer: a transactional email, so a reason and an address, no unsubscribe -->
				<div class="border-t border-[#f3f4f6] px-6 py-4 text-center">
					<p class="text-[11px] leading-relaxed text-muted/60">
						You're getting this because you signed up for Kestrel.<br />
						Kestrel Labs, 48 Harbour Road, Bristol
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

	@media (prefers-reduced-motion: reduce) {
		.typing-cursor,
		.variable-pop,
		.block-active,
		.button-drop-in,
		.image-fade-in {
			animation: none;
		}
	}
</style>
