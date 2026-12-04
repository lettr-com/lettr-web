<script lang="ts">
	import { onMount } from 'svelte';
	import XCircleIcon from 'phosphor-svelte/lib/XCircleIcon';
	import CheckCircleIcon from 'phosphor-svelte/lib/CheckCircleIcon';

	/*
	 * Hero art for /smtp-relay/microsoft-365/: a printer's own scan-to-email settings, the screen an
	 * admin opens when scanning stops. No Microsoft or printer-brand logos (trademarks): the familiar
	 * parts are smtp.office365.com and the 550 5.7.30 error people search for. The loop shows the
	 * failure, the fields retyped to Lettr, and the test email going through. Reduced motion, or no
	 * JavaScript after the first frame, shows the finished state.
	 */
	const before = { server: 'smtp.office365.com', user: 'scanner@yourcompany.com', password: '••••••••••' };
	const after = { server: 'smtp.lettr.com', user: 'lettr', password: '••••••••••••••••' };

	interface Props {
		/** Plays the failure-then-fix loop. Off shows the finished state. */
		animate?: boolean;
	}

	let { animate = true }: Props = $props();

	type Phase = 'failed' | 'editing' | 'sending' | 'sent';
	type Field = 'server' | 'user' | 'password' | null;

	let phase = $state<Phase>('failed');
	let server = $state(before.server);
	let user = $state(before.user);
	let password = $state(before.password);
	let focused = $state<Field>(null);
	let root: HTMLDivElement | undefined = $state();

	function showFinished() {
		server = after.server;
		user = after.user;
		password = after.password;
		focused = null;
		phase = 'sent';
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
				if (field === 'server') server = value;
				else if (field === 'user') user = value;
				else password = value;
			};
			set('');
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
				server = before.server;
				user = before.user;
				password = before.password;
				focused = null;
				phase = 'failed';
				await wait(3600);
				if (!running) return;
				phase = 'editing';
				await type('server', after.server);
				await type('user', after.user, 70);
				await type('password', after.password, 90, 4);
				if (!running) return;
				focused = null;
				phase = 'sending';
				await wait(900);
				if (!running) return;
				phase = 'sent';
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
		`flex h-10 min-w-0 items-center border bg-white px-3 font-code text-[0.8125rem] text-surface transition-colors ${
			focused === field ? 'border-surface' : 'border-border'
		}`;
</script>

<div bind:this={root} class="w-full bg-white text-left">
	<!-- The printer's own settings page: device name, its scan to email status. -->
	<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-hairline px-5 py-4 sm:px-8 sm:py-5">
		<span class="min-w-0 text-base text-surface"><span class="text-subtle">Scan to email:</span> Reception printer</span>
		<span class="flex shrink-0 items-center gap-2 text-sm transition-colors {phase === 'failed' ? 'text-warning' : phase === 'sent' ? 'text-live' : 'text-subtle'}">
			<span class="size-2 transition-colors {phase === 'failed' ? 'bg-warning' : phase === 'sent' ? 'bg-live' : 'bg-border'}"></span>
			{phase === 'failed' ? 'Sending failed' : phase === 'sent' ? 'Ready' : 'Editing'}
		</span>
	</div>

	<div class="grid grid-cols-1 gap-x-4 gap-y-1.5 px-5 py-6 text-sm sm:grid-cols-[104px_minmax(0,1fr)] sm:items-center sm:gap-y-3 sm:px-8 sm:py-8">
		<span class="pt-2 text-caption text-subtle first:pt-0 sm:pt-0 sm:text-sm">SMTP server</span>
		<span class={fieldClass('server')}>
			<span class="truncate">{server}</span>{#if focused === 'server'}<span class="caret ml-px h-4 w-px shrink-0 bg-surface"></span>{/if}
		</span>
		<span class="pt-2 text-caption text-subtle first:pt-0 sm:pt-0 sm:text-sm">Port</span>
		<div class="flex items-center gap-2">
			<span class="flex h-10 w-20 items-center border border-border bg-white px-3 font-code text-[0.8125rem] text-surface">587</span>
			<span class="flex h-10 items-center border border-border bg-inset px-3 text-[0.8125rem] text-surface">STARTTLS</span>
		</div>
		<span class="pt-2 text-caption text-subtle first:pt-0 sm:pt-0 sm:text-sm">Username</span>
		<span class={fieldClass('user')}>
			<span class="truncate">{user}</span>{#if focused === 'user'}<span class="caret ml-px h-4 w-px shrink-0 bg-surface"></span>{/if}
		</span>
		<span class="pt-2 text-caption text-subtle first:pt-0 sm:pt-0 sm:text-sm">Password</span>
		<span class={fieldClass('password')}>
			<span class="truncate tracking-[0.08em]">{password}</span>{#if focused === 'password'}<span class="caret ml-px h-4 w-px shrink-0 bg-surface"></span>{/if}
		</span>
		<span class="hidden sm:block"></span>
		<!-- One button that reports its own result, so no message row has to wait below. -->
		<span
			class="mt-2 flex h-10 items-center gap-2 justify-self-start border px-4 transition-colors {phase === 'sent'
				? 'border-live/30 bg-live-soft text-live'
				: phase === 'sending'
					? 'border-border bg-inset text-subtle'
					: 'border-surface bg-surface text-white'}"
		>
			{#if phase === 'sent'}<CheckCircleIcon size={16} weight="fill" class="shrink-0" />{/if}
			{phase === 'sent' ? 'Test email sent' : phase === 'sending' ? 'Sending…' : 'Send test email'}
		</span>
	</div>

	<!-- The last attempt: the Microsoft 365 failure, then the Lettr success in the same place. Both share one
	     cell, so the card keeps the height of the longer one. -->
	<div class="flex items-start gap-3 border-t border-hairline bg-inset px-5 py-5 text-sm sm:px-8 sm:py-6">
		<span class="mt-px grid shrink-0 [&>*]:[grid-area:1/1]">
			<CheckCircleIcon size={18} weight="fill" class="text-live transition-opacity {phase === 'sent' ? 'opacity-100' : 'opacity-0'}" />
			<XCircleIcon size={18} weight="fill" class="text-warning transition-opacity {phase === 'sent' ? 'opacity-0' : 'opacity-100'}" />
		</span>
		<span class="grid min-w-0 [&>*]:[grid-area:1/1]">
			<span class="flex flex-col gap-0.5 transition-opacity {phase === 'sent' ? 'opacity-0' : 'opacity-100'}">
				<span class="text-surface">Last attempt: smtp.office365.com</span>
				<span class="font-code text-[0.8125rem] leading-[1.5] text-warning">550 5.7.30 Basic authentication is not supported for Client Submission</span>
			</span>
			<span class="flex flex-col gap-0.5 transition-opacity {phase === 'sent' ? 'opacity-100' : 'opacity-0'}">
				<span class="text-surface">Last attempt: smtp.lettr.com</span>
				<span class="text-live">Test email sent. Delivered.</span>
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
