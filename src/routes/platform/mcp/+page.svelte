<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import ArrowUpRightIcon from 'phosphor-svelte/lib/ArrowUpRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import ChatPreview, { type Turn } from '$lib/components/mcp/ChatPreview.svelte';
	import CopyButton from '$lib/components/mcp/CopyButton.svelte';
	import CodeSwitcher from '$lib/components/home/CodeSwitcher.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import SetupPromptForAgents from '$lib/components/SetupPromptForAgents.svelte';
	import {
		clients,
		connectSteps,
		mcpFacts,
		mcpFaqs,
		mcpKeyHref,
		mcpReads,
		mcpServerUrl,
		mcpSetupHref,
		mcpToolsHref,
		safetyCards,
		toolAreas
	} from '$lib/data/mcp';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { featurePageJsonLd } from '$lib/utils/pageJsonLd';
	import type { PageProps } from './$types';

	/*
	 * /platform/mcp/ on the redesign (Dec 2026). The hero follows /smtp-relay/microsoft-365/: copy on the page
	 * background, then one plum band with the real thing to copy (the server URL and the connect commands),
	 * then one question per section. The example asks copy as prompts, as on Resend's MCP page.
	 * Facts and sources: $lib/data/mcp.
	 * Every mockup is data-markdown="skip". SEO data is unchanged from the old page (FeaturePageLayout gave it
	 * the "Lettr — MCP Server" OG title); it changes only with the owner's OK.
	 */
	let { data }: PageProps = $props();

	const seoTitle = 'Email MCP Server – Use Lettr from Claude and Cursor';
	const metaDescription =
		'Control your SaaS email infrastructure from any AI assistant — send emails, debug delivery, and monitor domains in natural language via MCP.';

	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant, destination_type: external ? 'external' : 'internal' });
		if (href === registerHref) trackSignupClick(placement, href);
	}

	const textLink = 'self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface';
	const darkLink = 'self-start text-sm text-white underline decoration-white/40 underline-offset-4 hover:decoration-white';

	const campaignChat: Turn[] = [
		{ kind: 'user', text: 'Send the March newsletter to the Beta testers list.' },
		{ kind: 'tool', name: 'get_campaign' },
		{
			kind: 'assistant',
			text: 'The March newsletter is ready. Before I send it:',
			items: ['412 contacts in Beta testers', 'From news@acme.com, subject "What\'s new in March"']
		},
		{ kind: 'approval', name: 'send_campaign', summary: 'Sends to all 412 contacts. This can\'t be undone.' }
	];

	const keyLevels = [
		{ name: 'Full access', body: 'Every tool except API keys and API logs, which only a signed-in person can read.' },
		{ name: 'Sending only', body: 'Send and schedule emails, or cancel a scheduled one. Nothing else.' },
		{ name: 'Sandbox', body: "A test key: it can send and, with full access, read, but it can't change anything. Every email goes to your own inbox." }
	];

	const stepArt = ['card-plug', 'card-padlock', 'card-cursor'];
	const safetyArt = ['card-bell', 'card-shield', 'card-badge'];
</script>

<Seo title="{seoTitle} | Lettr" description={metaDescription} ogTitle="Lettr — MCP Server" />

<svelte:head>
	{@html jsonLdScript(featurePageJsonLd({ path: '/platform/mcp/', title: seoTitle, description: metaDescription }))}
</svelte:head>

{#snippet sectionHead(id: string, title: string, lead: string)}
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 {id} class="type-h2 m-0 text-surface">{title}</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">{lead}</p>
	</div>
{/snippet}

<!-- One pink pixel sprite on a raised plum panel, as on the analytics and security pages. -->
{#snippet art(name: string)}
	<div class="relative h-44 bg-plum-raised md:h-52" aria-hidden="true" data-markdown="skip">
		<img src="/home/art/{name}.png" alt="" width="72" height="72" loading="lazy" class="absolute inset-0 m-auto size-36 [image-rendering:pixelated] md:size-40" />
	</div>
{/snippet}

<!-- The hero is copy only; the connect code gets its own plum band below, as on the Microsoft 365 page. -->
<section aria-labelledby="mcp-title" class="pt-page pb-16 md:pb-24">
	<div class="flex flex-col items-start gap-6">
		<h1 id="mcp-title" class="m-0 flex flex-col items-start type-display text-surface">
			Run Lettr from
			<span class="type-accent text-primary">your AI assistant.</span>
		</h1>
		<p class="-mt-2 max-w-[640px] type-lead text-surface">
			Connect Claude, ChatGPT, Cursor or Copilot to Lettr's MCP server, then ask in plain words: send a test, find out why an
			email bounced, add a domain, schedule a campaign.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
			<Button size="lg" href={registerHref} onclick={() => trackCta('mcp_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button
				size="lg"
				variant="secondary"
				href={mcpSetupHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('mcp_hero', 'Setup in the docs', mcpSetupHref, 'secondary')}
			>
				Setup in the docs
				<ArrowUpRightIcon aria-hidden="true" />
				<span class="sr-only">(opens in a new tab)</span>
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">Included on every plan, Free too.</p>
	</div>
</section>

<!-- The real connect details on plum, edge to edge of the page frame: the URL every client takes, then the commands. -->
<section aria-labelledby="connect-code-heading" class="-mx-6 flex justify-center bg-plum px-4 py-12 sm:px-10 sm:py-16 md:py-24">
	<div class="flex w-full max-w-[800px] min-w-0 flex-col gap-4">
		<h2 id="connect-code-heading" class="sr-only">Connect to the Lettr MCP server</h2>
		<div class="flex min-w-0 items-center gap-3 bg-[#151c2a] py-2 pr-1 pl-4 sm:gap-4 sm:pr-2">
			<span class="hidden shrink-0 text-xs text-white/60 sm:inline">Server URL</span>
			<code class="min-w-0 flex-1 truncate font-code text-[13px] text-white">{mcpServerUrl}</code>
			<CopyButton text={mcpServerUrl} label="Copy the server URL" tone="dark" showText placement="mcp_hero_url" />
		</div>
		<div class="min-w-0">
			<CodeSwitcher tabs={data.connectTabs} label="Connect to the Lettr MCP server" />
		</div>
		<p class="m-0 text-sm text-white/70">
			In Claude, ChatGPT or Copilot, add the URL as a custom MCP server and sign in to Lettr.
			<a href={mcpSetupHref} target="_blank" rel="noopener noreferrer" class="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
				Steps for each tool
				<span class="sr-only">(opens in a new tab)</span>
			</a>
		</p>
	</div>
</section>

<section aria-labelledby="facts-heading" class="mt-16 grid grid-cols-1 gap-6 bg-white p-6 md:mt-24 md:grid-cols-12 md:gap-10 md:p-10">
	<h2 id="facts-heading" class="type-h3 m-0 text-surface md:col-span-4">At a glance.</h2>
	<!-- A table, not a list, so the Markdown twin keeps each fact on one quotable row. -->
	<table class="w-full border-collapse text-left text-sm md:col-span-8">
		<tbody>
			{#each mcpFacts as fact (fact.term)}
				<tr class="border-t border-hairline first:border-t-0">
					<th scope="row" class="w-[112px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
					<td class="py-3 align-top text-surface">{fact.value}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>

<section aria-labelledby="ask-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'ask-heading',
		'What can I ask it to do?',
		"Most of what you'd do in the dashboard or the API. Each tool does exactly what its API endpoint does, so nothing works differently."
	)}
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each toolAreas as area (area.title)}
			<li class="flex flex-col justify-between gap-6 bg-white p-6 md:p-8">
				<div class="flex flex-col gap-2">
					<h3 class="type-h4 m-0 text-surface">{area.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{area.body}</p>
				</div>
				<div class="flex items-start gap-2 border-l-2 border-primary bg-background py-1 pr-1 pl-4">
					<p class="m-0 flex-1 py-2 text-sm leading-[1.5] text-surface">“{area.ask}”</p>
					<CopyButton text={area.ask} label="Copy the prompt: {area.ask}" placement="mcp_prompts" />
				</div>
			</li>
		{/each}
	</ul>
	<a href={mcpToolsHref} target="_blank" rel="noopener noreferrer" class={textLink}>Every tool in the docs</a>
</section>

<section aria-labelledby="safety-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'safety-heading',
		"Can it do something I didn't want?",
		'It can only do what you, or its API key, can do. And your AI tool can ask you before anything that sends, overwrites or deletes.'
	)}
	<div class="flex flex-col gap-2">
		<div class="grid grid-cols-1 gap-2 lg:grid-cols-12">
			<div class="flex items-center bg-plum-raised p-4 sm:p-8 lg:col-span-7" data-markdown="skip">
				<div
					class="w-full select-none"
					role="img"
					aria-label="Asked to send a newsletter, the assistant checks the campaign, lists its 412 contacts and sender, and waits for approval before sending"
				>
					<ChatPreview turns={campaignChat} bare />
				</div>
			</div>
			<div class="flex flex-col bg-white lg:col-span-5">
				{#each safetyCards as card, i (card.title)}
					<div class="flex gap-4 border-t border-hairline p-6 first:border-t-0 md:p-8">
						<img src="/home/art/{safetyArt[i]}.png" alt="" width="72" height="72" loading="lazy" class="size-12 shrink-0 [image-rendering:pixelated]" aria-hidden="true" data-markdown="skip" />
						<div class="flex flex-col gap-2">
							<h3 class="type-h5 m-0 text-surface">{card.title}</h3>
							<p class="m-0 text-base leading-[1.6] text-subtle">{card.body}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
		<div class="grid grid-cols-1 gap-8 bg-surface p-6 md:p-8 lg:grid-cols-12">
			<div class="flex flex-col justify-between gap-6 lg:col-span-5">
				<div class="flex flex-col gap-2">
					<h3 class="type-h4 m-0 text-white">No browser? Use an API key.</h3>
					<p class="m-0 text-base leading-[1.6] text-white/75">
						For CI, cron jobs and headless agents, pass a key instead of signing in. The assistant only sees the tools that key is
						allowed to use, and its calls show up in your API logs.
					</p>
				</div>
				<a href={mcpKeyHref} target="_blank" rel="noopener noreferrer" class={darkLink}>Connect with an API key</a>
			</div>
			<dl class="m-0 flex flex-col lg:col-span-7">
				{#each keyLevels as level (level.name)}
					<div class="flex flex-col gap-1 border-t border-white/10 py-4 first:border-t-0 first:pt-0 sm:flex-row sm:items-baseline sm:gap-6">
						<dt class="type-h6 shrink-0 text-white sm:w-[140px]">{level.name}</dt>
						<dd class="m-0 text-base leading-[1.6] text-white/75">{level.body}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>
</section>

<section aria-labelledby="connect-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'connect-heading',
		'How do I connect?',
		'Add one address to your AI tool and sign in. It takes about a minute, and the same address works in every tool.'
	)}
	<div class="flex flex-col gap-2">
		<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
			{#each connectSteps as step, i (step.title)}
				<li class="flex flex-col bg-white">
					{@render art(stepArt[i])}
					<div class="flex flex-col gap-2 p-6 md:p-8">
						<span class="text-sm text-primary">{`Step ${i + 1}`}</span>
						<h3 class="type-h4 m-0 text-surface">{step.title}</h3>
						<p class="m-0 text-base leading-[1.6] text-subtle">{step.body}</p>
					</div>
				</li>
			{/each}
		</ol>
		<div class="flex flex-col gap-6 bg-white p-6 md:flex-row md:items-center md:justify-between md:p-8">
			<div class="flex flex-col gap-2">
				<h3 class="type-h5 m-0 text-surface">Step by step for your tool</h3>
				<p class="m-0 text-sm text-subtle">Custom MCP plugins aren't available on every ChatGPT plan.</p>
			</div>
			<ul class="m-0 flex list-none flex-wrap gap-2 p-0">
				{#each clients as client (client.name)}
					<li>
						<a
							href={mcpSetupHref}
							target="_blank"
							rel="noopener noreferrer"
							class="flex items-center gap-2 border border-hairline bg-background px-3 py-2 text-sm text-surface transition-colors hover:border-surface/30"
						>
							<img src={client.icon} alt="" width="16" height="16" class="size-4" aria-hidden="true" />
							{client.name}
							<span class="sr-only">(opens in a new tab)</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<SetupPromptForAgents />

<section aria-labelledby="start-heading" class="section-y">
	<div class="flex flex-col gap-8 bg-plum p-6 md:flex-row md:items-end md:justify-between md:p-10">
		<div class="flex flex-col gap-3 md:gap-4">
			<h2 id="start-heading" class="type-h2 m-0 max-w-[640px] text-white">Ask instead of clicking around.</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">Free up to 3,000 emails a month, no card. The MCP server is included.</p>
		</div>
		<div class="flex shrink-0 flex-col gap-3 sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('mcp_closing', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button
				size="lg"
				variant="ghost"
				href={mcpSetupHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('mcp_closing', 'Setup in the docs', mcpSetupHref, 'secondary')}
			>
				Setup in the docs
				<ArrowUpRightIcon aria-hidden="true" />
				<span class="sr-only">(opens in a new tab)</span>
			</Button>
		</div>
	</div>
</section>

<section aria-labelledby="reads-heading" class="section-y flex flex-col gap-10">
	<h2 id="reads-heading" class="type-h2 m-0 text-surface">Read the details.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each mcpReads as link (link.href)}
			<li class="flex">
				<a
					href={link.href}
					target={link.external ? '_blank' : undefined}
					rel={link.external ? 'noopener noreferrer' : undefined}
					class="group flex w-full flex-col gap-2 bg-white p-6 transition-colors hover:bg-white/70 md:p-8"
				>
					<span class="type-h6 flex items-center justify-between gap-4 text-surface">
						{link.title}
						{#if link.external}
							<ArrowUpRightIcon size={18} class="shrink-0 text-primary" aria-hidden="true" />
							<span class="sr-only">(opens in a new tab)</span>
						{:else}
							<ArrowRightIcon size={18} class="shrink-0 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
						{/if}
					</span>
					<span class="text-base leading-[1.6] text-subtle">{link.body}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<FaqSection items={mcpFaqs} heading="MCP questions." placement="mcp" />
