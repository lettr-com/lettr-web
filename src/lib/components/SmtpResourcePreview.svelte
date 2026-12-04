<script lang="ts">
	import { onMount } from 'svelte';
	import CheckCircleIcon from 'phosphor-svelte/lib/CheckCircleIcon';
	import WarningCircleIcon from 'phosphor-svelte/lib/WarningCircleIcon';

	/*
	 * Art for /smtp-relay/retool/: a generic SMTP resource form with the four fields Retool's own form asks
	 * for (host, port, username, password) and a connection test. No Retool logo or screen copy (no official
	 * mark, and Lettr isn't a Retool partner): the fields and the "Retool Email" query do the recognising.
	 * The loop types the fields, tests the connection, and the query below swaps from Retool Email to
	 * Lettr. Every row is laid out from the first frame, so nothing jumps and no empty row waits for a
	 * message. Reduced motion, or no JavaScript after the first frame, shows the finished state.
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
				await wait(5200);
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
		`flex h-10 min-w-0 items-center border bg-white px-3 font-code text-[0.8125rem] text-surface transition-colors ${
			focused === field ? 'border-surface' : 'border-border'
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

<div bind:this={root} class="w-full bg-white text-left">
	<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-hairline px-5 py-4 sm:px-8 sm:py-5">
		<span class="min-w-0 text-base text-surface"><span class="text-subtle">SMTP resource:</span> Lettr</span>
		<span class="flex shrink-0 items-center gap-2 text-sm transition-colors {isConnected ? 'text-live' : 'text-subtle'}">
			<span class="size-2 transition-colors {isConnected ? 'bg-live' : 'bg-border'}"></span>
			{isConnected ? 'Connected' : 'Not connected'}
		</span>
	</div>

	<div class="grid grid-cols-1 gap-x-4 gap-y-1.5 px-5 py-6 text-sm sm:grid-cols-[96px_minmax(0,1fr)] sm:items-center sm:gap-y-3 sm:px-8 sm:py-8">
		<span class="pt-2 text-caption text-subtle first:pt-0 sm:pt-0 sm:text-sm">Host</span>
		<span class={fieldClass('host')}>{@render value(host, 'smtp.example.com', 'host')}</span>
		<span class="pt-2 text-caption text-subtle first:pt-0 sm:pt-0 sm:text-sm">Port</span>
		<span class="flex h-10 w-20 items-center border border-border bg-white px-3 font-code text-[0.8125rem] text-surface">587</span>
		<span class="pt-2 text-caption text-subtle first:pt-0 sm:pt-0 sm:text-sm">Username</span>
		<span class={fieldClass('user')}>{@render value(user, 'username', 'user')}</span>
		<span class="pt-2 text-caption text-subtle first:pt-0 sm:pt-0 sm:text-sm">Password</span>
		<span class={fieldClass('password')}>{@render value(password, 'password', 'password', true)}</span>
		<span class="hidden sm:block"></span>
		<!-- One button that reports its own result, so no message row has to wait below. -->
		<span
			class="mt-2 flex h-10 items-center gap-2 justify-self-start border px-4 transition-colors {isConnected
				? 'border-live/30 bg-live-soft text-live'
				: phase === 'testing'
					? 'border-border bg-inset text-subtle'
					: 'border-surface bg-surface text-white'}"
		>
			{#if isConnected}<CheckCircleIcon size={16} weight="fill" class="shrink-0" />{/if}
			{isConnected ? 'Connection successful' : phase === 'testing' ? 'Testing…' : 'Test connection'}
		</span>
	</div>

	<!-- The query that used Retool Email: the same two lines before and after, so the card never changes height. -->
	<div class="flex items-start gap-3 border-t border-hairline bg-inset px-5 py-5 text-sm sm:px-8 sm:py-6">
		<span class="mt-px grid shrink-0 [&>*]:[grid-area:1/1]">
			<CheckCircleIcon size={18} weight="fill" class="text-live transition-opacity {phase === 'switched' ? 'opacity-100' : 'opacity-0'}" />
			<WarningCircleIcon size={18} weight="fill" class="text-warning transition-opacity {phase === 'switched' ? 'opacity-0' : 'opacity-100'}" />
		</span>
		<span class="flex min-w-0 flex-col gap-0.5">
			<span class="text-surface">Query: send approval email</span>
			<!-- Both lines share one cell, so the row is as tall as the longer one. -->
			<span class="grid [&>*]:[grid-area:1/1]">
				<span class="text-warning transition-opacity {phase === 'switched' ? 'opacity-0' : 'opacity-100'}">Through Retool Email. Not on the Free plan from 1 January 2027.</span>
				<span class="text-live transition-opacity {phase === 'switched' ? 'opacity-100' : 'opacity-0'}">Through Lettr. Delivered to dana@yourcompany.com.</span>
			</span>
		</span>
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
