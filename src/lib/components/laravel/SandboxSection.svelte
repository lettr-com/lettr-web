<script lang="ts">
	import { capturePosthogEvent } from '$lib/analytics/posthog';

	/*
	 * "Your staging server can't email a customer": sandbox keys for staging and CI (growth brief
	 * docs/growth/pages/sandbox-testing.md, Dec 2026; claim-checked by growth on 16 Dec against lettr-app
	 * d47b3cab). Facts from docs.lettr.com/learn/api-keys/sandbox: every recipient is replaced by the key's
	 * creator, the From domain becomes dev.uselettr.com, sends are free with their own limits, and the key
	 * can't change domains, templates or webhooks. The picture is one switch: the same Mail::to() lands in
	 * your inbox on staging and the customer's on production.
	 */
	type Env = 'staging' | 'production';

	const envs: Record<Env, { label: string; key: string; tone: string; inbox: string; note: string }> = {
		staging: {
			label: 'Staging',
			key: 'lttr_sandbox_…',
			tone: 'text-[#ff8fb0]',
			inbox: 'dev@northwind.io',
			note: 'Your inbox. The customer gets nothing.'
		},
		production: {
			label: 'Production',
			key: 'lttr_…',
			tone: 'text-[#8fd8b0]',
			inbox: 'olivia.hart@gmail.com',
			note: 'The customer, as intended.'
		}
	};
	const envIds: Env[] = ['staging', 'production'];

	let env = $state<Env>('staging');
	const current = $derived(envs[env]);

	function pick(next: Env) {
		if (next === env) return;
		env = next;
		void capturePosthogEvent('laravel_sandbox_switch', { env: next });
	}

	const points = [
		{
			title: 'Only you get it',
			body: 'Every message sent with a lttr_sandbox_ key goes to the person who created the key, from dev.uselettr.com. No domain needed.'
		},
		{
			title: 'Free and separate',
			body: 'Sandbox sends don’t count toward your plan and have their own rate limits, so test runs never slow live sending.'
		},
		{
			title: 'It can’t break anything',
			body: 'A sandbox key sends and reads, but can’t change domains, templates or webhooks.'
		},
		{
			title: 'Your fakes still work',
			body: 'Keep Mail::fake() in your unit tests. The sandbox is for the runs that hit the real API.'
		}
	];
</script>

<section aria-labelledby="sandbox-heading" class="bleed bg-background">
	<div class="mx-auto flex w-full max-w-[1148px] flex-col gap-10 px-6 py-16 md:gap-12 md:py-[136px]">
		<div class="flex flex-col">
			<h2
				id="sandbox-heading"
				class="m-0 pb-5 font-heading text-[1.875rem] leading-[38px] tracking-[-0.02em] text-surface md:pb-6 md:text-[2.625rem] md:leading-[50px]"
			>
				Your staging server
				<em class="block type-accent text-primary">can’t email a customer.</em>
			</h2>
			<p class="m-0 max-w-[640px] type-lead text-pretty text-muted">
				Put a sandbox key in your staging and CI <code class="font-code text-[0.9em] text-surface">.env</code>. Lettr sends every
				email to you instead, whatever the to, cc or bcc says. Production gets a live key. Same code, one variable apart.
			</p>
		</div>

		<!-- One switch: the same send, two environments. -->
		<div data-markdown="skip" class="flex flex-col bg-[#0c111d] text-[#f0f0f0]">
			<p class="sr-only">
				Staging sets LETTR_API_KEY to a sandbox key, so Mail::to('olivia.hart@gmail.com') arrives in the developer's own inbox.
				Production sets it to a live key, so the same call reaches the customer.
			</p>
			<div class="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-8">
				<div class="flex bg-white/[0.06] p-1" role="group" aria-label="Environment">
					{#each envIds as id (id)}
						<button
							type="button"
							aria-pressed={env === id}
							onclick={() => pick(id)}
							class="cursor-pointer px-4 py-2 text-sm transition-colors pointer-coarse:py-3 {env === id
								? 'bg-white text-surface'
								: 'text-[#f0f0f0]/60 hover:text-white'}"
						>
							{envs[id].label}
						</button>
					{/each}
				</div>
				<span class="font-code text-xs text-[#f0f0f0]/50" aria-hidden="true">.env.{env}</span>
			</div>

			<div class="flex flex-col gap-2 px-5 py-10 md:px-8 md:py-16" aria-hidden="true">
				<span class="font-code text-sm text-[#f0f0f0]/50 md:text-base">LETTR_API_KEY=</span>
				<span class="font-code text-[2rem] leading-[1.1] break-all md:text-[4rem] {current.tone}">{current.key}</span>
			</div>

			<div
				class="flex flex-col gap-2 border-t border-white/10 px-5 py-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:px-8"
				aria-hidden="true"
			>
				<span class="font-code text-[#f0f0f0]/70">Mail::to('olivia.hart@gmail.com')->send(…)</span>
				<span class="flex flex-wrap items-center gap-x-2">
					<span class="size-1.5 shrink-0 {env === 'staging' ? 'bg-primary' : 'bg-green'}"></span>
					<span class="text-white">{current.inbox}</span>
					<span class="text-[#f0f0f0]/50">{current.note}</span>
				</span>
			</div>
		</div>

		<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
			{#each points as point (point.title)}
				<li class="flex flex-col gap-2 bg-white p-6">
					<h3 class="m-0 font-heading text-base font-normal text-surface">{point.title}</h3>
					<p class="m-0 text-sm leading-[1.6] text-muted">{point.body}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>
