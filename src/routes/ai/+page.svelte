<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import ArrowUpRightIcon from 'phosphor-svelte/lib/ArrowUpRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CopySetupPromptButton from '$lib/components/CopySetupPromptButton.svelte';
	import SetupPromptForAgents from '$lib/components/SetupPromptForAgents.svelte';
	import CodeSwitcher from '$lib/components/home/CodeSwitcher.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { docsLinks, mcpUrl } from '$lib/data/agentSetup';
	import { setupPromptUrl } from '$lib/data/setupPrompt';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';
	import type { PageProps } from './$types';

	/*
	 * /ai/ (Dec 2026, docs/design/ai-positioning.md): how Lettr works with AI agents. Technical and
	 * factual: the hosted MCP server, headless access, what an agent can do, and the limits that keep
	 * it inside one team. Facts checked against lettr-app (routes/ai.php, app/Mcp/) and docs.lettr.com
	 * on 9 Dec 2026. /builders/ is the who-and-what page; /platform/mcp/ keeps the tool reference.
	 * Nothing here is about agents receiving mail: inbound is set up in the dashboard, not over MCP.
	 */
	let { data }: PageProps = $props();

	const metaDescription =
		'Connect Claude Code, Cursor or any MCP client to Lettr. A hosted MCP server, REST API, SMTP and SDKs, so your agent can set up domains, templates and sends.';

	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant, destination_type: external ? 'external' : 'internal' });
		if (variant === 'primary') trackSignupClick(placement, href);
	}

	const surfaces = [
		{ title: 'REST API', body: 'Emails, domains, templates, campaigns, contacts and webhooks, described in an OpenAPI 3.1 spec.' },
		{ title: 'SMTP', body: 'smtp.lettr.com on 587 or 465, for anything that already speaks SMTP.' },
		{ title: 'SDKs', body: 'Node.js, Python, PHP and Laravel, Go, Rust and Java.' },
		{ title: 'MCP', body: 'A hosted server at app.lettr.com/mcp that any MCP client can connect to.' }
	];

	const facts = [
		{ term: 'Endpoint', value: mcpUrl, code: true },
		{ term: 'Transport', value: 'Streamable HTTP, hosted by Lettr. Nothing to run locally.' },
		{ term: 'Sign-in', value: 'OAuth in the browser, no key needed.' },
		{ term: 'Headless', value: 'Authorization: Bearer lttr_… for CI, scripts and agents with no browser.', code: false },
		{ term: 'Team', value: 'One team per connection. Pin it with ?team= or a Lettr-Team-Id header.' },
		{ term: 'Rate limit', value: '10 requests a second per team, shared with the REST API.' },
		{ term: 'Documented', value: 'Claude Code, Claude.ai and Desktop, ChatGPT, Cursor, GitHub Copilot.' }
	];

	const abilities = [
		{ art: 'card-shield', title: 'Domains', body: 'Add a sending domain, read its DNS records, find what is missing and verify it.' },
		{ art: 'card-cursor', title: 'Templates', body: 'Create and update templates, and read their HTML and merge tags.' },
		{ art: 'card-envelope', title: 'Sending', body: 'Send, schedule or cancel an email, from HTML or from a template.' },
		{ art: 'card-folder', title: 'Contacts and campaigns', body: 'Manage contacts, lists, segments and topics, and schedule a campaign.' },
		{ art: 'card-bell', title: 'Webhooks', body: 'Point delivery, bounce and open events at your app.' },
		{ art: 'card-chart', title: 'Logs and analytics', body: 'Read email events, API logs and stats to answer why something bounced.' }
	];

	const prompts = [
		'Add mail.acme.com as a sending domain and tell me which DNS records to create.',
		'Create a password reset template with a reset button, then send me a test.',
		'Why did the email to clara@example.com bounce yesterday?',
		'Which of my templates had the most clicks last month?'
	];

	const safety = [
		{ title: 'One team at a time', body: 'An agent only sees the team you connect it to. A key belongs to one team; with OAuth you pin the team in the URL.' },
		{ title: 'Two key levels', body: 'Full access, or Sending only. Tools a key cannot use are hidden from the agent, not just refused.' },
		{ title: 'Sandbox keys for testing', body: "They read and send but can't change anything, and every send lands in your own inbox." },
		{ title: 'Risky tools are flagged', body: 'Deletes and sends carry MCP’s destructive hint, so clients like Claude can ask you first.' }
	];

	const resources = [
		{ href: setupPromptUrl, title: 'setup-prompt.md', body: 'The prompt that adds Lettr to an app: package, sandbox test, then your domain.' },
		{ href: docsLinks.llmsTxt, title: 'Docs llms.txt', body: 'An index of every docs page, with a Markdown version of each.' },
		{ href: docsLinks.llmsFullTxt, title: 'Docs llms-full.txt', body: 'The whole documentation as one file.' },
		{ href: docsLinks.openApi, title: 'OpenAPI spec', body: 'The REST API, machine-readable, for code generation and tool definitions.' },
		{ href: docsLinks.mcpTools, title: 'MCP tools reference', body: 'Every tool the server exposes, with its arguments.' },
		{ href: 'https://lettr.com/llms.txt', title: 'lettr.com/llms.txt', body: 'What Lettr is, what it costs and what it does not do yet.' }
	];

	const aiFaqs = [
		{
			question: 'Which AI agents work with Lettr?',
			answer:
				'Any MCP client that supports remote HTTP servers. The docs have setup steps for Claude Code, Claude.ai and Claude Desktop, ChatGPT, Cursor and GitHub Copilot. Agents without MCP can follow the setup prompt and use the REST API or an SDK.',
			links: [{ label: 'MCP setup', href: docsLinks.mcpSetup }]
		},
		{
			question: 'Do I need an API key to use the MCP server?',
			answer:
				'Not for clients that sign in through the browser: they use OAuth and act as you, in the team you pick. For CI jobs, scripts and agents without a browser, send an API key as a Bearer token instead.',
			links: [{ label: 'API key auth', href: docsLinks.mcpKeyAuth }]
		},
		{
			question: 'Can I limit what an agent can do?',
			answer:
				"Yes, within two levels. A Sending only key lets an agent send and schedule email and nothing else. A sandbox key can read and send, but can't change anything, and its sends go to your own inbox. There are no read-only keys or custom per-tool scopes yet.",
			links: [{ label: 'Key permissions', href: docsLinks.keyPermissions }]
		},
		{
			question: 'Does the MCP server cost extra?',
			answer:
				'No. It comes with every account, the free plan included. Emails an agent sends count like any other send: 3,000 a month free, then paid plans from $15 a month.',
			links: [{ label: 'Pricing', href: '/pricing/' }]
		},
		{
			question: 'Is there a local MCP server?',
			answer:
				'The old lettr-mcp npm package is deprecated and no longer updated. Use the hosted server at app.lettr.com/mcp, which has every tool and needs nothing installed.'
		},
		{
			question: 'Is Lettr an inbox for AI agents?',
			answer:
				"No. Lettr is email infrastructure for your app: it sends your product email and campaigns, and agents can set it up and run it. Receiving email works through inbound domains you set up in the dashboard, which post each message to your app; it isn't managed over MCP.",
			links: [{ label: 'Inbound email', href: '/inbound-email-api/' }]
		}
	];

	const related = [
		{ href: '/platform/mcp/', title: 'MCP server', body: 'The tools in detail, and example conversations.' },
		{ href: '/builders/', title: 'For builders', body: 'What you can build with Lettr, by hand or with an agent.' },
		{ href: '/email-api/', title: 'Email API', body: 'The REST API, SDKs, idempotency keys and webhooks.' },
		{ href: '/security/', title: 'Security', body: 'Where data is stored, subprocessors and key controls.' }
	];
</script>

{#snippet factGrid(items: { title: string; body: string }[])}
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
		{#each items as item (item.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<h3 class="type-h6 m-0 text-surface">{item.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{item.body}</p>
			</li>
		{/each}
	</ul>
{/snippet}

{#snippet sectionHead(id: string, title: string, lead: string)}
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 {id} class="type-h2 m-0 text-surface">{title}</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">{lead}</p>
	</div>
{/snippet}

<Seo title="Lettr for AI agents: hosted MCP server and email API" description={metaDescription} ogDescription={metaDescription} />

<svelte:head>
	{@html jsonLdScript(productPageJsonLd({ path: '/ai/', name: 'Lettr for AI agents', description: metaDescription }))}
</svelte:head>

<section aria-labelledby="ai-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<h1 id="ai-title" class="m-0 flex flex-col items-start type-display text-surface">
			Email infrastructure
			<span class="type-accent text-primary">your agent can run.</span>
		</h1>
		<p class="-mt-2 max-w-[560px] type-lead text-surface">
			Lettr is headless: sending, domains, templates and campaigns all work through the REST API, SMTP, SDKs and a hosted
			MCP server. Connect your coding agent and set up email together.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('ai_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
			<CopySetupPromptButton placement="ai_hero" />
		</div>
		<p class="m-0 text-sm text-muted">MCP server: <code class="font-code">{mcpUrl}</code></p>
	</div>
</section>

<section aria-labelledby="surfaces-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('surfaces-heading', 'Headless by design.', 'Four ways in, one team behind them: the same domains, templates and logs, whether a person, your code or an agent is asking. The dashboard is there when you want it.')}
	{@render factGrid(surfaces)}
</section>

<div id="connect" class="grid scroll-mt-24 grid-cols-1 gap-2 md:grid-cols-12">
	<section aria-labelledby="connect-heading" class="flex min-w-0 flex-col gap-8 bg-surface py-6 pl-6 md:col-span-7 md:py-8 md:pl-8">
		<div class="flex flex-col gap-2 pr-6 md:pr-8">
			<h2 id="connect-heading" class="type-h3 m-0 text-white">Connect your agent.</h2>
			<p class="m-0 text-base leading-[1.6] text-white/75">Sign in with OAuth, or pass an API key where there's no browser.</p>
		</div>
		<div class="flex min-w-0 flex-1 items-center">
			<div class="w-full min-w-0">
				<CodeSwitcher tabs={data.agentTabs} label="Connect your agent" />
			</div>
		</div>
		<a
			href={docsLinks.mcpSetup}
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-1 self-start text-sm text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
		>
			Setup for ChatGPT, Copilot and other clients
			<ArrowUpRightIcon size={14} aria-hidden="true" />
		</a>
	</section>
	<section aria-labelledby="mcp-facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
		<h2 id="mcp-facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each facts as fact (fact.term)}
					<tr class="border-t border-hairline first:border-t-0">
						<th scope="row" class="w-[104px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
						<td class="py-3 align-top text-surface">
							{#if fact.code}<code class="font-code text-[0.8125rem] break-all">{fact.value}</code>{:else}{fact.value}{/if}
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>

<section aria-labelledby="abilities-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('abilities-heading', 'What can an agent do?', 'About 80 tools over the same API your code uses, from adding a domain to reading a bounce.')}
	<PointCards cards={abilities} columns={3} label="What an agent can do with Lettr" padded={false} />
</section>

<section aria-labelledby="prompts-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('prompts-heading', 'Things to ask.', 'Once your agent is connected, plain requests like these turn into tool calls.')}
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-2">
		{#each prompts as prompt (prompt)}
			<li class="flex items-start gap-4 bg-white p-6 md:p-8">
				<span class="mt-1 font-code text-sm text-primary" aria-hidden="true">&gt;</span>
				<p class="m-0 font-code text-sm leading-[1.7] text-surface">{prompt}</p>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="safety-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('safety-heading', 'Stays inside the lines.', 'An agent gets the access you give it, and nothing more.')}
	{@render factGrid(safety)}
	<a
		href={docsLinks.keyPermissions}
		target="_blank"
		rel="noopener noreferrer"
		class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
	>
		Key permissions in the docs
	</a>
</section>

<section aria-labelledby="resources-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('resources-heading', 'Written for agents to read.', 'Plain-text docs, a machine-readable API and a setup prompt, so an agent gets the details right the first time.')}
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each resources as link (link.href)}
			<li class="flex">
				<a href={link.href} target="_blank" rel="noopener noreferrer" class="group flex w-full flex-col gap-2 bg-white p-6 transition-colors hover:bg-white/70 md:p-8">
					<span class="type-h6 flex items-center justify-between gap-4 font-code text-surface">
						{link.title}
						<ArrowUpRightIcon size={18} class="shrink-0 text-primary" aria-hidden="true" />
					</span>
					<span class="text-base leading-[1.6] text-subtle">{link.body}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<SetupPromptForAgents />

<FaqSection items={aiFaqs} heading="Agent questions." placement="ai" />

<section aria-labelledby="related-heading" class="section-y flex flex-col gap-10">
	<h2 id="related-heading" class="type-h2 m-0 text-surface">Keep going.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
		{#each related as link (link.href)}
			<li class="flex">
				<a href={link.href} class="group flex w-full flex-col gap-2 bg-white p-6 transition-colors hover:bg-white/70 md:p-8">
					<span class="type-h6 flex items-center justify-between gap-4 text-surface">
						{link.title}
						<ArrowRightIcon size={18} class="shrink-0 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
					</span>
					<span class="text-base leading-[1.6] text-subtle">{link.body}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>
