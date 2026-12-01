<script module lang="ts">
	export type GraphicId =
		| 'rest-smtp'
		| 'sdks'
		| 'webhooks'
		| 'synced'
		| 'multilingual'
		| 'placeholders'
		| 'onboarding'
		| 'security'
		| 'trial'
		| 'segments'
		| 'campaigns'
		| 'analytics'
		| 'editor'
		| 'receipts'
		| 'notifications';
</script>

<script lang="ts">
	/*
	 * The open accordion rows' panels (redesign, Dec 2026):
	 * Manrope instead of mono, and one simplified product card per panel, the way the sprout.app
	 * domain card simplifies the domain view (a header, hairline rows, one status), in place of
	 * three outlined boxes and an arrow. The dithered object on the right is the same art
	 * (static/home/accordion/<id>.png). Authored at 490x180 and scaled down to fit, like the
	 * original. Illustrative data; no Ruby SDK (there is none).
	 */
	interface Props {
		id: GraphicId;
	}

	type Tone = 'muted' | 'green' | 'pink' | 'plain';

	interface Row {
		label: string;
		value?: string;
		tone?: Tone;
		/** Draws the row as the selected one. */
		active?: boolean;
		dot?: 'green' | 'pink' | 'grey';
	}

	interface Card {
		title: string;
		meta?: string;
		rows?: Row[];
		chips?: string[];
		activeChip?: number;
	}

	let { id }: Props = $props();

	const WIDTH = 490;
	const HEIGHT = 180;
	let available = $state(WIDTH);
	const scale = $derived(Math.min(1, available / WIDTH));

	const cards: Record<GraphicId, Card> = {
		'rest-smtp': {
			title: 'Sending',
			meta: 'Two ways in',
			rows: [
				{ label: 'REST API', value: 'POST /api/emails', tone: 'muted' },
				{ label: 'SMTP', value: 'smtp.lettr.com:587', tone: 'muted' },
				{ label: 'Status', value: 'Connected', tone: 'green', dot: 'green' }
			]
		},
		sdks: {
			title: 'SDKs',
			meta: 'Pick your stack',
			chips: ['Laravel', 'Node.js', 'PHP', 'Python', 'Go', 'Java'],
			activeChip: 0
		},
		webhooks: {
			title: 'Webhooks',
			meta: 'Password reset',
			rows: [
				{ label: 'Delivered', value: '10:42:05', tone: 'muted', dot: 'green' },
				{ label: 'Opened', value: '10:47:31', tone: 'muted', dot: 'pink' },
				{ label: 'Clicked', value: '10:48:02', tone: 'muted', dot: 'pink' }
			]
		},
		synced: {
			title: 'Synced section',
			meta: 'Footer',
			rows: [
				{ label: 'Welcome email', value: 'Updated', tone: 'green' },
				{ label: 'Receipt', value: 'Updated', tone: 'green' },
				{ label: 'Password reset', value: 'Updated', tone: 'green' }
			]
		},
		multilingual: {
			title: 'Languages',
			meta: 'Welcome email',
			chips: ['English', 'German', 'French', 'Spanish', 'Italian', 'Czech'],
			activeChip: 1
		},
		placeholders: {
			title: 'Preview data',
			meta: 'Trial welcome',
			rows: [
				{ label: '{{first_name}}', value: 'Sarah', tone: 'plain' },
				{ label: '{{plan}}', value: 'Pro', tone: 'plain' },
				{ label: '{{days_left}}', value: '14', tone: 'plain' }
			]
		},
		onboarding: {
			title: 'Onboarding',
			meta: '3 emails',
			rows: [
				{ label: 'Day 0', value: 'Welcome', tone: 'plain' },
				{ label: 'Day 2', value: 'Setup tips', tone: 'plain' },
				{ label: 'Day 7', value: 'Check-in', tone: 'plain' }
			]
		},
		security: {
			title: 'Security emails',
			meta: 'Today',
			rows: [
				{ label: 'Password reset', value: 'Delivered', tone: 'green' },
				{ label: 'New device login', value: 'Delivered', tone: 'green' },
				{ label: 'Two-factor code', value: 'Delivered', tone: 'green' }
			]
		},
		trial: {
			title: 'Trial reminders',
			meta: '14-day trial',
			rows: [
				{ label: 'Day 10', value: '4 days left', tone: 'plain' },
				{ label: 'Day 13', value: 'Ends tomorrow', tone: 'plain' },
				{ label: 'Day 14', value: 'Trial ended', tone: 'pink', active: true }
			]
		},
		segments: {
			title: 'Segments',
			meta: 'Contacts',
			rows: [
				{ label: 'All contacts', value: '12,480', tone: 'plain' },
				{ label: 'Trial users', value: '1,320', tone: 'green', active: true },
				{ label: 'Power users', value: '214', tone: 'plain' }
			]
		},
		campaigns: {
			title: 'Campaigns',
			meta: 'This month',
			rows: [
				{ label: 'Spring launch', value: 'Sent', tone: 'green', dot: 'green' },
				{ label: 'Product update', value: 'Scheduled', tone: 'muted', dot: 'grey' },
				{ label: 'Newsletter', value: 'Draft', tone: 'muted', dot: 'grey' }
			]
		},
		editor: {
			title: 'Blocks',
			meta: 'Drag into the email',
			chips: ['Text', 'Image', 'Button', 'Divider', 'Social', 'Placeholder'],
			activeChip: 2
		},
		// Transactional rows (automations, like onboarding and trial nudges, are not launched).
		receipts: {
			title: 'Receipt',
			meta: 'Order #1042',
			rows: [
				{ label: 'Plan', value: 'Pro', tone: 'plain' },
				{ label: 'Amount', value: '$15.00', tone: 'plain' },
				{ label: 'Status', value: 'Delivered', tone: 'green', dot: 'green' }
			]
		},
		notifications: {
			title: 'Notifications',
			meta: 'Today',
			rows: [
				{ label: 'Team invite', value: 'Delivered', tone: 'green' },
				{ label: 'New comment', value: 'Delivered', tone: 'green' },
				{ label: 'Usage at 80%', value: 'Delivered', tone: 'green' }
			]
		},
		analytics: {
			title: 'Spring launch',
			meta: 'Results',
			rows: [
				{ label: 'Delivered', value: '12,380', tone: 'plain' },
				{ label: 'Opened', value: '5,694', tone: 'plain' },
				{ label: 'Clicked', value: '1,048', tone: 'green' }
			]
		}
	};

	const marketing: GraphicId[] = ['segments', 'campaigns', 'analytics'];
	const onInk: GraphicId[] = ['rest-smtp', 'sdks', 'webhooks', ...marketing];

	// The new rows borrow existing dithered objects; the editor row has its own.
	const art: Partial<Record<GraphicId, string>> = {
		editor: '/home/art/accordion-editor.png',
		receipts: '/home/accordion/placeholders.png',
		notifications: '/home/accordion/security.png'
	};

	const card = $derived(cards[id]);
	const isMarketing = $derived(marketing.includes(id));
	const ground = $derived(onInk.includes(id) ? 'bg-surface' : 'bg-plum');
	const accentText = $derived(isMarketing ? 'text-[#00873d]' : 'text-primary-strong');
	const accentFill = $derived(isMarketing ? 'bg-mint' : 'bg-primary-soft');

	const toneClass: Record<Tone, string> = {
		muted: 'text-subtle',
		green: 'text-[#00873d]',
		pink: 'text-primary-strong',
		plain: 'text-surface'
	};
	const dotClass = { green: 'bg-green', pink: 'bg-primary', grey: 'bg-border' };
</script>

<div bind:clientWidth={available} class="w-full" style="height: {HEIGHT * scale}px" aria-hidden="true">
	<div class="relative h-[180px] w-[490px] origin-top-left overflow-hidden {ground}" style="transform: scale({scale})">
		<div class="absolute top-5 left-5 flex w-[256px] flex-col bg-white font-body">
			<div class="flex h-9 items-center justify-between gap-3 border-b border-hairline px-4">
				<span class="shrink-0 text-[13px] leading-4 font-semibold text-surface">{card.title}</span>
				{#if card.meta}<span class="truncate text-xs leading-4 text-subtle">{card.meta}</span>{/if}
			</div>
			{#if card.rows}
				{#each card.rows as row (row.label)}
					<div
						class="flex h-[34px] items-center justify-between gap-3 border-b border-hairline px-4 text-[13px] leading-4 last:border-b-0 {row.active
							? accentFill
							: ''}"
					>
						<span class="flex min-w-0 items-center gap-2 truncate {row.active ? accentText : 'text-surface'}">
							{#if row.dot}<span class="size-1.5 shrink-0 {dotClass[row.dot]}"></span>{/if}
							{row.label}
						</span>
						<span class="shrink-0 tabular-nums {toneClass[row.tone ?? 'plain']}">{row.value}</span>
					</div>
				{/each}
			{:else if card.chips}
				<div class="grid grid-cols-3 gap-2 p-3">
					{#each card.chips as chip, i (chip)}
						<span
							class="flex h-[34px] items-center justify-center text-xs leading-4 {i === card.activeChip
								? 'bg-primary-soft font-semibold text-primary-strong'
								: 'bg-inset text-surface'}">{chip}</span
						>
					{/each}
				</div>
			{/if}
		</div>

		<!-- the dithered object, one pixel per cell -->
		<img
			src={art[id] ?? `/home/accordion/${id}.png`}
			alt=""
			width="216"
			height="180"
			class="absolute top-0 right-0 [image-rendering:pixelated]"
		/>
	</div>
</div>
