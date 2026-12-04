<script lang="ts">
	import { onMount } from 'svelte';
	import PlugsConnectedIcon from 'phosphor-svelte/lib/PlugsConnectedIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import CheckCircleIcon from 'phosphor-svelte/lib/CheckCircleIcon';
	import WarningCircleIcon from 'phosphor-svelte/lib/WarningCircleIcon';

	/*
	 * Hero art for /smtp-relay/retool/: a generic SMTP resource form, the four fields Retool's own form asks
	 * for (host, port, username, password) plus a connection test. No Retool logo or screen copy (no
	 * official mark, and Lettr isn't a Retool partner): the recognising comes from the fields and the
	 * "Retool Email" query that moves over. The loop types the fields, tests the connection, and switches
	 * the query to the new resource. Reduced motion, or no JavaScript after the first frame, shows the
	 * finished state.
	 */
	const filled = { host: 'smtp.lettr.com', user: 'lettr', password: '••••••••••••••••' };

	interface Props {
		/** Plays the fill-test-switch loop. Off shows the finished state. */
		animate?: boolean;
	}

	let { animate = true }: Props = $props();

	type Phase = 'empty' | 'editing' | 'testing' | 'connected' | 'switched';
	type Field = 'host' | 'user' | 'password' | null;

	let phase = $state<Phase>('empty');
	let host = $state('');
	let user = $state('');
	let password = $state('');
	let focused = $state<Field>(null);
	let root: HTMLDivElement | undefined = $state();

	const isConnected = $derived(phase === 'connected' || phase === 'switched');

	function showFinished() {
		host = filled.host;
		user = filled.user;
		password = filled.password;
		focused = null;
		phase = 'switched';
	}

	onMount(() => {
		if (!root) return;
		if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			showFinished();
			return;
		}

		let timers: ReturnType<typeof setTimeout>[] = [];
		let running = false;
		const wait = (ms: number) => new Promise<void>((resolve) => timers.push(setTimeout(resolve, ms)));

		async function type(field: Exclude<Field, null>, text: string, step = 55, chunk = 1) {
			focused = field;
			const set = (value: string) => {
				if (field === 'host') host = value;
				else if (field === 'user') user = value;
				else password = value;
			};
			await wait(220);
			for (let i = chunk; i < text.length + chunk; i += chunk) {
				if (!running) return;
				set(text.slice(0, i));
				await wait(step);
			}
			await wait(260);
		}

		async function loop() {
			while (running) {
				host = '';
				user = '';
				password = '';
				focused = null;
				phase = 'empty';
				await wait(2400);
				if (!running) return;
				phase = 'editing';
				await type('host', filled.host);
				await type('user', filled.user, 70);
				await type('password', filled.password, 90, 4);
				if (!running) return;
				focused = null;
				phase = 'testing';
				await wait(1000);
				if (!running) return;
				phase = 'connected';
				await wait(1400);
				if (!running) return;
				phase = 'switched';
				await wait(4800);
			}
		}

		function stop() {
			running = false;
			timers.forEach(clearTimeout);
			timers = [];
		}

		// Only runs while on screen; leaving it holds the finished state.
		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting && !running) {
				running = true;
				void loop();
			} else if (!entry.isIntersecting && running) {
				stop();
				showFinished();
			}
		});
		observer.observe(root);

		return () => {
			observer.disconnect();
			stop();
		};
	});

	const fieldClass = (field: Field) =>
		`flex h-9 min-w-0 items-center border bg-white px-3 font-code text-[0.8125rem] text-surface ${
			focused === field ? 'border-surface shadow-[0_0_0_2px_rgba(17,24,39,0.12)]' : 'border-border'
		}`;
</script>

{#snippet value(text: string, placeholder: string, field: Field, spaced = false)}
	{#if text}
		<span class="truncate {spaced ? 'tracking-[0.08em]' : ''}">{text}</span>
	{:else if focused !== field}
		<span class="truncate text-muted-ink">{placeholder}</span>
	{/if}
	{#if focused === field}<span class="caret ml-px h-4 w-px shrink-0 bg-surface"></span>{/if}
{/snippet}

<div bind:this={root} class="w-full border border-border/70 bg-white text-left shadow-[0_24px_60px_-28px_rgba(17,24,39,0.35)]">
	<!-- The resource header: a new SMTP resource, connected once the test passes. -->
	<div class="flex items-center justify-between gap-3 bg-surface px-4 py-3 text-white">
		<div class="flex min-w-0 items-center gap-2.5">
			<PlugsConnectedIcon size={20} weight="regular" class="shrink-0" />
			<span class="truncate text-sm">Lettr SMTP</span>
		</div>
		<span class="flex shrink-0 items-center gap-1.5 text-xs text-white/70">
			<span class="size-1.5 {isConnected ? 'bg-green' : 'bg-white/40'}"></span>
			{isConnected ? 'Connected' : 'Not connected'}
		</span>
	</div>
	<div class="flex items-center gap-1 border-b border-hairline px-4 py-2.5 text-xs text-subtle">
		Resources <CaretRightIcon size={10} /> New resource <CaretRightIcon size={10} /> <span class="text-surface">SMTP</span>
	</div>

	<div class="grid grid-cols-[80px_minmax(0,1fr)] items-center gap-x-3 gap-y-2.5 px-4 py-4 text-sm sm:grid-cols-[96px_minmax(0,1fr)]">
		<span class="text-subtle">Host</span>
		<span class={fieldClass('host')}>{@render value(host, 'smtp.example.com', 'host')}</span>
		<span class="text-subtle">Port</span>
		<span class="flex h-9 w-16 items-center border border-border bg-white px-3 font-code text-[0.8125rem] text-surface">587</span>
		<span class="text-subtle">Username</span>
		<span class={fieldClass('user')}>{@render value(user, 'username', 'user')}</span>
		<span class="text-subtle">Password</span>
		<span class={fieldClass('password')}>{@render value(password, 'password', 'password', true)}</span>
		<span></span>
		<div class="flex flex-wrap items-center gap-2">
			<span
				class="flex h-9 items-center border px-3 text-[0.8125rem] sm:px-4 transition-colors {phase === 'testing'
					? 'border-surface bg-inset text-surface'
					: 'border-border bg-white text-surface'}"
			>
				{phase === 'testing' ? 'Testing…' : 'Test connection'}
			</span>
			<span class="flex h-9 items-center bg-surface px-3 sm:px-4 text-[0.8125rem] text-white">Save</span>
		</div>
	</div>

	<!-- The test result and the query that moves over. Both rows are always laid out, so the card keeps its height. -->
	<div class="flex flex-col gap-2 border-t border-hairline bg-inset px-4 py-3.5">
		<div
			class="flex items-center gap-2 text-[0.8125rem] leading-[1.45] text-live transition-opacity duration-300 {isConnected
				? 'opacity-100'
				: 'opacity-0'}"
		>
			<CheckCircleIcon size={16} weight="fill" class="shrink-0" />
			Connection successful
		</div>
		<span class="mt-1 text-xs text-subtle">Query: send approval email</span>
		<div class="flex items-start gap-2 text-[0.8125rem] leading-[1.45] text-surface">
			{#if phase === 'switched'}
				<CheckCircleIcon size={16} weight="fill" class="mt-0.5 shrink-0 text-live" />
				<span class="min-w-0">
					Resource: <span class="font-code">Lettr SMTP</span>
					<span class="block text-live">Sent to dana@yourcompany.com. Delivered.</span>
				</span>
			{:else}
				<WarningCircleIcon size={16} weight="fill" class="mt-0.5 shrink-0 text-warning" />
				<span class="min-w-0">
					Resource: <span class="font-code">Retool Email</span>
					<span class="block text-warning">Not on the Free plan from 1 January 2027</span>
				</span>
			{/if}
		</div>
	</div>
</div>

<style>
	.caret {
		animation: blink 1s steps(1) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
</style>
