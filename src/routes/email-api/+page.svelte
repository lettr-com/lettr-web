<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CodeSwitcher from '$lib/components/home/CodeSwitcher.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import InvoiceSection from '$lib/components/home/InvoiceSection.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { apiFacts, deliverabilityItems, emailApiFaqs, idempotencyFacts, useCases, webhookEvents } from '$lib/data/emailApi';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';
	import SetupPromptForAgents from '$lib/components/SetupPromptForAgents.svelte';
	import type { PageProps } from './$types';

	/*
	 * /email-api/ on the redesign system (Dec 2026). Built to own "email API" and "transactional
	 * email API" (docs/design/redesign/strategy/07a, intent map) and to answer what people and AI
	 * agents ask first, with the growth session's ranked questions and search phrasings (1 Dec): the
	 * lead says what it is, how you send and what it costs; the at-a-glance table lists the facts an
	 * agent quotes; section heads are the questions, word for word where Lettr already shows up in
	 * search ("idempotency keys", bounce tracking, deliverability); the FAQ answers stand on their own,
	 * link to the docs that back them, and feed the FAQPage JSON-LD. Facts: $lib/data/emailApi.
	 * Signup clicks keep the placement transactional_hero, which growth reports on.
	 */
	let { data }: PageProps = $props();

	const metaDescription =
		'Send resets, receipts and alerts with one API call or SMTP. SDKs for Node, Python, PHP, Go, Rust and Java. Idempotency keys, webhooks and logs. Start free.';

	const docsHref = 'https://docs.lettr.com/introduction';
	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant, destination_type: external ? 'external' : 'internal' });
		if (variant === 'primary') trackSignupClick(placement, href);
	}

	const features = [
		{ art: 'card-plug', title: 'REST API and SMTP', body: 'One POST request, or point your SMTP settings at Lettr. Same logs either way.' },
		{ art: 'card-document', title: 'Official SDKs', body: 'Node.js, PHP and Laravel, Python, Go, Rust and Java, typed and documented.' },
		{ art: 'card-clock', title: 'No double sends', body: 'Retry with the same Idempotency-Key within 24 hours and get the first result back.' },
		{ art: 'card-bell', title: 'Webhooks', body: '22 event types, from delivery to bounce, posted to your endpoint as they happen.' },
		{ art: 'card-inbox', title: 'Searchable logs', body: 'Every send and event on one timeline, kept for 30 days.' },
		{ art: 'card-cursor', title: 'Templates your team edits', body: 'Built in a drag-and-drop editor and sent by template ID, so copy changes need no deploy.', href: '/platform/templates/' }
	];

	const steps = [
		{ title: 'Create a sandbox key', body: 'Every send goes to your own inbox from a pre-verified domain. No DNS, no cost.' },
		{ title: 'Send a request', body: 'POST to /api/emails with an SDK, cURL or SMTP. You get a request ID back.' },
		{ title: 'Verify your domain', body: 'Add the DNS records Lettr shows you, swap in a live key, and send to real users.' }
	];

	const related = [
		{ href: '/smtp-relay/', title: 'SMTP relay', body: 'Send from any app or framework without code changes.' },
		{ href: '/inbound-email-api/', title: 'Inbound email API', body: 'Receive email as JSON on your own endpoint.' },
		{ href: '/free-email-api/', title: 'Free email API', body: 'What the free tier includes, and its limits.' },
		{ href: '/platform/deliverability/', title: 'Deliverability', body: 'Authentication, suppressions and bounce handling.' },
		{ href: '/platform/mcp/', title: 'MCP server', body: 'Send and check emails from Claude, ChatGPT or Cursor.' },
		{ href: '/compare/resend/', title: 'Lettr vs Resend', body: 'How the two compare, feature by feature.' }
	];
</script>

{#snippet factGrid(items: { title: string; body: string }[], columns: 3 | 4)}
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 {columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}">
		{#each items as item (item.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<h3 class="type-h6 m-0 text-surface">{item.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{item.body}</p>
			</li>
		{/each}
	</ul>
{/snippet}

<Seo
	title="Transactional Email API: REST, SMTP and 6 SDKs | Lettr"
	description={metaDescription}
	ogDescription={metaDescription}
/>

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: '/email-api/',
			name: 'Transactional Email API',
			description: metaDescription
		})
	)}
</svelte:head>

<!-- The hero answers the three first questions: what it is, how you send, what it costs. -->
<section aria-labelledby="email-api-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<h1 id="email-api-title" class="m-0 flex flex-col items-start type-display text-surface">
			Transactional email API
			<span class="type-accent text-primary">your product can rely on.</span>
		</h1>
		<p class="-mt-2 max-w-[560px] type-lead text-surface">
			Lettr is the email sending API for developers: password resets, receipts and alerts go out by REST,
			an SDK or SMTP, and every send shows up in the logs. Free for 3,000 emails a month.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('transactional_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button
				size="lg"
				variant="secondary"
				href={docsHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('transactional_hero', 'Read the docs', docsHref, 'secondary')}
			>
				Read the docs
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">Test with a sandbox key before you touch DNS.</p>
	</div>
</section>

<!-- The request and the facts side by side, on 8px gutters like the homepage cards. -->
<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
	<section aria-labelledby="request-heading" class="flex min-w-0 flex-col gap-8 bg-surface py-6 pl-6 md:col-span-7 md:py-8 md:pl-8">
		<h2 id="request-heading" class="type-h3 m-0 text-white">One request.</h2>
		<!-- Centred in the space under the heading, so it reads as the middle of the card. -->
		<div class="flex min-w-0 flex-1 items-center">
			<div class="w-full min-w-0">
				<CodeSwitcher tabs={data.sendTabs} label="Send an email" />
			</div>
		</div>
	</section>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<!-- A table, not a list, so the Markdown twin keeps each fact on one quotable row. -->
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each apiFacts as fact (fact.term)}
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

<section aria-labelledby="features-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="features-heading" class="type-h2 m-0 text-surface">What does the email API do?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">What every transactional email needs, from the first request to the last bounce.</p>
	</div>
	<PointCards cards={features} columns={3} label="Email API features" padded={false} />
</section>

<section aria-labelledby="start-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="start-heading" class="type-h2 m-0 text-surface">How do you get started?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Three steps from an empty account to production.</p>
	</div>
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each steps as step, i (step.title)}
			<li class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary" aria-hidden="true">{i + 1}</span>
				<div class="flex flex-col gap-2">
					<h3 class="type-h5 m-0 text-surface">{step.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{step.body}</p>
				</div>
			</li>
		{/each}
	</ol>
	<!-- Growth brief 16 Dec 2026: the sandbox as a staging safeguard, not only a first step. -->
	<div class="flex flex-col gap-6 bg-surface p-6 md:flex-row md:items-end md:justify-between md:gap-10 md:p-8">
		<div class="flex flex-col gap-2">
			<h3 class="type-h4 m-0 text-white">Test with a key that can’t reach customers.</h3>
			<p class="m-0 max-w-measure text-base leading-[1.6] text-white/75">
				A sandbox key sends every email to you, from a ready-made test domain, for free. Use it in development, staging and CI,
				and switch to a live key for production.
			</p>
		</div>
		<a href="/platform/sandbox/" class="shrink-0 self-start text-sm text-white underline decoration-white/40 underline-offset-4 hover:decoration-white md:self-end">
			How sandbox keys work
		</a>
	</div>
</section>

<section aria-labelledby="idempotency-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="idempotency-heading" class="type-h2 m-0 text-surface">Does Lettr support idempotency keys?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			Yes. Send an Idempotency-Key header, and a retried request never sends the same password reset or 2FA code twice.
		</p>
	</div>
	{@render factGrid(idempotencyFacts, 4)}
	<a
		href="https://docs.lettr.com/learn/sending/idempotency"
		target="_blank"
		rel="noopener noreferrer"
		class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
	>
		Idempotency in the docs
	</a>
</section>

<section aria-labelledby="events-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="events-heading" class="type-h2 m-0 text-surface">How do you track delivery and bounces?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			With webhooks. Lettr posts each delivery, bounce and complaint to your endpoint, so your app knows without polling. Failed posts are retried 7 times over about 35 hours.
		</p>
	</div>
	<div class="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
		{#each webhookEvents as group (group.group)}
			<div class="flex flex-col gap-4 bg-white p-6 md:p-8">
				<h3 class="type-h6 m-0 flex items-baseline justify-between gap-4 text-surface">
					{group.group}
					<span class="text-sm text-subtle">{group.events.length} events</span>
				</h3>
				<ul class="m-0 flex list-none flex-wrap gap-2 p-0">
					{#each group.events as event (event)}
						<li><code class="block bg-background px-2 py-1 font-code text-xs text-surface">{event}</code></li>
					{/each}
				</ul>
			</div>
		{/each}
		<div class="flex flex-col justify-between gap-6 bg-surface p-6 md:p-8">
			<p class="type-h5 m-0 text-white">22 event types, each one in your logs too.</p>
			<a
				href="https://docs.lettr.com/learn/webhooks/event-types"
				target="_blank"
				rel="noopener noreferrer"
				class="self-start text-sm text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
			>
				Event payloads in the docs
			</a>
		</div>
	</div>
</section>

<section aria-labelledby="deliverability-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="deliverability-heading" class="type-h2 m-0 text-surface">How does Lettr protect deliverability?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Authentication, clean lists and early warnings, set up for every sending domain.</p>
	</div>
	{@render factGrid(deliverabilityItems, 3)}
	<a href="/platform/deliverability/" class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">
		More on deliverability
	</a>
</section>

<section aria-labelledby="use-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="use-heading" class="type-h2 m-0 text-surface">Which emails is it for?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			The ones your product sends on its own, the moment a user does something. Campaigns go through their own queue, so password resets don't line up behind them.
		</p>
	</div>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each useCases as useCase (useCase)}
			<li class="flex items-center gap-3 bg-white px-6 py-5 text-base text-surface md:px-8">
				<span class="size-2 shrink-0 bg-primary" aria-hidden="true"></span>
				{useCase}
			</li>
		{/each}
	</ul>
</section>

<SetupPromptForAgents />

<InvoiceSection heading="How much does it cost?" />

<section aria-labelledby="related-heading" class="section-y flex flex-col gap-10">
	<h2 id="related-heading" class="type-h2 m-0 text-surface">More ways to send.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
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

<FaqSection items={emailApiFaqs} heading="Email API questions." placement="email_api" />
