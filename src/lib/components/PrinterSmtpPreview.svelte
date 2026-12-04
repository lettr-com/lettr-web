<script lang="ts">
	import { onMount } from 'svelte';
	import PrinterIcon from 'phosphor-svelte/lib/PrinterIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import XCircleIcon from 'phosphor-svelte/lib/XCircleIcon';
	import CheckCircleIcon from 'phosphor-svelte/lib/CheckCircleIcon';

	/*
	 * Hero art for /smtp-relay/microsoft-365/: a printer's own scan-to-email settings, the screen an
	 * admin opens when scanning stops. No Microsoft or printer-brand logos (trademarks): the familiar
	 * parts are smtp.office365.com and the 550 5.7.30 error people search for. The loop shows the
	 * failure, the fields retyped to Lettr, and the test email going through. Reduced motion, or no
	 * JavaScript after the first frame, shows the finished state with both attempts in the log.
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
		`flex h-9 min-w-0 items-center border bg-white px-3 font-code text-[0.8125rem] text-surface ${
			focused === field ? 'border-surface shadow-[0_0_0_2px_rgba(17,24,39,0.12)]' : 'border-border'
		}`;
</script>

<div bind:this={root} class="w-full border border-border/70 bg-white text-left shadow-[0_24px_60px_-28px_rgba(17,24,39,0.35)]">
	<!-- The device header, as on a printer's web settings page. -->
	<div class="flex items-center justify-between gap-3 bg-surface px-4 py-3 text-white">
		<div class="flex min-w-0 items-center gap-2.5">
			<PrinterIcon size={20} weight="regular" class="shrink-0" />
			<span class="truncate text-sm">Reception printer</span>
		</div>
		<span class="flex shrink-0 items-center gap-1.5 text-xs text-white/70">
			<span class="size-1.5 {phase === 'failed' ? 'bg-warning' : 'bg-green'}"></span>
			{phase === 'failed' ? 'Scan to email failed' : 'Ready'}
		</span>
	</div>
	<div class="flex items-center gap-1 border-b border-hairline px-4 py-2.5 text-xs text-subtle">
		Settings <CaretRightIcon size={10} /> Scan to email <CaretRightIcon size={10} /> <span class="text-surface">SMTP server</span>
	</div>

	<div class="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-x-3 gap-y-2.5 px-4 py-4 text-sm sm:grid-cols-[104px_minmax(0,1fr)]">
		<span class="text-subtle">SMTP server</span>
		<span class={fieldClass('server')}>
			<span class="truncate">{server}</span>{#if focused === 'server'}<span class="caret ml-px h-4 w-px bg-surface"></span>{/if}
		</span>
		<span class="text-subtle">Port</span>
		<div class="flex items-center gap-2">
			<span class="flex h-9 w-16 items-center border border-border bg-white px-3 font-code text-[0.8125rem] text-surface">587</span>
			<span class="flex h-9 items-center border border-border bg-inset px-3 text-[0.8125rem] text-surface">STARTTLS</span>
		</div>
		<span class="text-subtle">Username</span>
		<span class={fieldClass('user')}>
			<span class="truncate">{user}</span>{#if focused === 'user'}<span class="caret ml-px h-4 w-px bg-surface"></span>{/if}
		</span>
		<span class="text-subtle">Password</span>
		<span class={fieldClass('password')}>
			<span class="truncate tracking-[0.08em]">{password}</span>{#if focused === 'password'}<span class="caret ml-px h-4 w-px bg-surface"></span>{/if}
		</span>
		<span></span>
		<span
			class="flex h-9 items-center justify-self-start px-4 text-[0.8125rem] text-white transition-colors {phase === 'sending'
				? 'bg-surface/70'
				: 'bg-surface'}"
		>
			{phase === 'sending' ? 'Sending test email…' : 'Send test email'}
		</span>
	</div>

	<!-- The attempt log: the failure stays listed once the Lettr attempt succeeds. -->
	<div class="flex flex-col gap-2 border-t border-hairline bg-inset px-4 py-3.5">
		<span class="text-xs text-subtle">Last attempts</span>
		<div class="flex items-start gap-2 text-[0.8125rem] leading-[1.45] {phase === 'failed' ? 'text-surface' : 'text-subtle'}">
			<XCircleIcon size={16} weight="fill" class="mt-0.5 shrink-0 text-warning" />
			<span class="min-w-0">
				<span class="font-code">smtp.office365.com</span>
				<span class="block font-code text-warning">550 5.7.30 Basic authentication is not supported for Client Submission</span>
			</span>
		</div>
		<!-- Always laid out, so the card keeps its height through the loop. -->
		<div
			class="flex items-start gap-2 text-[0.8125rem] leading-[1.45] text-surface transition-opacity duration-300 {phase === 'sent'
				? 'opacity-100'
				: 'opacity-0'}"
		>
			<CheckCircleIcon size={16} weight="fill" class="mt-0.5 shrink-0 text-live" />
			<span class="min-w-0">
				<span class="font-code">smtp.lettr.com</span>
				<span class="block text-live">Test email sent. Delivered.</span>
			</span>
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
