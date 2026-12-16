<script lang="ts">
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import ArrowUpRightIcon from 'phosphor-svelte/lib/ArrowUpRightIcon';
	import Button from '$lib/components/Button.svelte';
	import CopySetupPromptButton from '$lib/components/CopySetupPromptButton.svelte';
	import LoopVideo from '$lib/components/LoopVideo.svelte';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { docsLinks } from '$lib/data/agentSetup';
	import { setupPromptPath } from '$lib/data/setupPrompt';

	/*
	 * Handing setup to a coding agent, in three cards (Dec 2026, /builders/): paste the setup prompt,
	 * or connect over MCP, then check the agent's sends in the dashboard. Each card has a looping UI
	 * animation rendered with Remotion from tools/videos (`npm run render` there writes
	 * static/builders/). The animations only show steps Lettr really has: the setup prompt's install
	 * and sandbox test send, the MCP server's own tool names, and the app's event labels.
	 */
	interface Props {
		/** Signup URL with the visitor's UTM parameters. */
		registerHref: string;
		/** Analytics placement, e.g. `builders_agent_cards`. */
		placement: string;
	}

	let { registerHref, placement }: Props = $props();

	const uid = $props.id();

	function track(label: string, href: string, destination: 'internal' | 'external') {
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant: 'secondary', destination_type: destination });
	}
</script>

{#snippet frame(name: string)}
	<div class="relative aspect-[4/3] overflow-hidden bg-plum-raised" aria-hidden="true" data-markdown="skip">
		<LoopVideo
			src="/builders/{name}.mp4"
			poster="/builders/{name}.webp"
			width={800}
			height={600}
			class="absolute inset-0 size-full object-cover"
		/>
	</div>
{/snippet}

{#snippet textLink(label: string, href: string, external: boolean)}
	<a
		{href}
		target={external ? '_blank' : undefined}
		rel={external ? 'noopener noreferrer' : undefined}
		class="inline-flex items-center gap-1 text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
		onclick={() => track(label, href, external ? 'external' : 'internal')}
	>
		{label}
		{#if external}
			<ArrowUpRightIcon size={14} aria-hidden="true" />
		{:else}
			<ArrowRightIcon size={14} aria-hidden="true" />
		{/if}
	</a>
{/snippet}

<section aria-labelledby="{uid}-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="{uid}-heading" class="type-h2 m-0 text-surface">Let your coding agent set it up.</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			Paste one prompt or connect over MCP, then check every send it makes in your dashboard.
		</p>
	</div>

	<ul class="m-0 grid list-none gap-x-2 gap-y-12 p-0 md:grid-cols-3">
		<li class="flex flex-col gap-5">
			{@render frame('agent-prompt')}
			<div class="flex flex-col gap-1">
				<h3 class="type-h6 m-0 text-surface">Paste one prompt.</h3>
				<p class="m-0 max-w-[34ch] text-base leading-[1.6] text-muted-light">
					Your coding agent reads the setup prompt, installs the SDK and sends you a test email.
				</p>
			</div>
			<div class="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
				<CopySetupPromptButton placement={placement} variant="ink" size="sm" />
				{@render textLink('Read the prompt', setupPromptPath, false)}
			</div>
		</li>

		<li class="flex flex-col gap-5">
			{@render frame('agent-mcp')}
			<div class="flex flex-col gap-1">
				<h3 class="type-h6 m-0 text-surface">Or connect over MCP.</h3>
				<p class="m-0 max-w-[34ch] text-base leading-[1.6] text-muted-light">
					Your agent adds the domain, builds the template and sends. Sends are flagged, so your client can ask you first.
				</p>
			</div>
			<div class="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
				<Button variant="ink" size="sm" href="/ai/#connect" onclick={() => track('Connect your agent', '/ai/#connect', 'internal')}>
					Connect your agent
				</Button>
				{@render textLink('All MCP tools', docsLinks.mcpTools, true)}
			</div>
		</li>

		<li class="flex flex-col gap-5">
			{@render frame('agent-logs')}
			<div class="flex flex-col gap-1">
				<h3 class="type-h6 m-0 text-surface">Check its work.</h3>
				<p class="m-0 max-w-[34ch] text-base leading-[1.6] text-muted-light">
					Every send lands in your logs with its delivery events, so you see exactly what the agent did.
				</p>
			</div>
			<div class="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
				<Button
					variant="ink"
					size="sm"
					href={registerHref}
					onclick={() => {
						track('Start free', registerHref, 'external');
						trackSignupClick(placement, registerHref);
					}}
				>
					Start free
				</Button>
				{@render textLink('Or set it up by hand', docsLinks.quickstart, true)}
			</div>
		</li>
	</ul>
</section>
