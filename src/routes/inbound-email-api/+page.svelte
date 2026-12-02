<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CodeSwitcher from '$lib/components/home/CodeSwitcher.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import InvoiceSection from '$lib/components/home/InvoiceSection.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { inboundFacts, inboundFaqs, inboundGotchas, inboundSteps, payloadFields } from '$lib/data/inboundEmail';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';
	import type { PageProps } from './$types';

	/*
	 * /inbound-email-api/ on the redesign system (Dec 2026), built like /email-api/ and /smtp-relay/.
	 * Owns "inbound email API", "receive email API" and "email to webhook" (intent map) and answers
	 * what people and AI agents ask first: what it is, how to set it up, the payload, attachments,
	 * verifying requests, replies, spam, testing and plans. Facts: $lib/data/inboundEmail. Signup
	 * clicks keep the inbound_api_hero placement.
	 */
	let { data }: PageProps = $props();

	const metaDescription =
		"Point a subdomain's MX at Lettr and every email is POSTed to your URL as JSON: sender, subject, text, HTML, headers and raw MIME. Send and receive in one place.";

	const docsHref = 'https://docs.lettr.com/learn/inbound/introduction';
	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant, destination_type: external ? 'external' : 'internal' });
		if (variant === 'primary') trackSignupClick(placement, href);
	}

	const useCases = [
		{ art: 'card-mailbox', title: 'Support inboxes', body: 'Turn mail to support@ into tickets, with sender and body already parsed.' },
		{ art: 'card-envelope', title: 'Reply tracking', body: 'Send with a reply+token address and match each reply to its thread.' },
		{ art: 'card-badge', title: 'An address per user', body: 'Every address on the domain works, so give each user or record its own.' },
		{ art: 'card-document', title: 'Data from email', body: 'Read orders, receipts and notifications that other systems send by email.' },
		{ art: 'card-folder', title: 'Attachments', body: 'Pull files out of the raw message and store them where you want.' },
		{ art: 'card-bell', title: 'Email to action', body: 'Start a job, update a record or post to a channel when an email lands.' }
	];

	const related = [
		{ href: '/email-api/', title: 'Email API', body: 'Send the replies, by REST or SDK, on the same account.' },
		{ href: '/smtp-relay/', title: 'SMTP relay', body: 'Send from any app or framework with four settings.' },
		{ href: '/platform/deliverability/', title: 'Deliverability', body: 'Authentication, suppressions and bounce handling.' },
		{ href: '/free-email-api/', title: 'Free email API', body: 'What the free tier includes, and its limits.' },
		{ href: '/platform/mcp/', title: 'MCP server', body: 'Send and check emails from Claude, ChatGPT or Cursor.' },
		{ href: '/compare/mailgun/', title: 'Lettr vs Mailgun', body: 'How the two compare, feature by feature.' }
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

<Seo title="Inbound Email API: Receive and Parse Email as JSON | Lettr" description={metaDescription} ogDescription={metaDescription} />

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: '/inbound-email-api/',
			name: 'Inbound Email API',
			description: metaDescription
		})
	)}
</svelte:head>

<section aria-labelledby="inbound-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<h1 id="inbound-title" class="m-0 flex flex-col items-start type-display text-surface">
			Inbound email API
			<span class="type-accent text-primary">for the email your app receives.</span>
		</h1>
		<p class="-mt-2 max-w-[560px] type-lead text-surface">
			Receive incoming email in your app as parsed JSON. Point a subdomain at Lettr and every message is
			posted to your URL: inbound email to webhook, with no mail server to run.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('inbound_api_hero', 'Try the sandbox inbox', registerHref, 'primary')}>
				Try the sandbox inbox
			</Button>
			<Button
				size="lg"
				variant="secondary"
				href={docsHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('inbound_api_hero', 'Read inbound docs', docsHref, 'secondary')}
			>
				Read inbound docs
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">The sandbox inbox is free and needs no DNS. Inbound domains start on Pro, $15 a month.</p>
	</div>
</section>

<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
	<section aria-labelledby="handler-heading" class="flex min-w-0 flex-col gap-8 bg-surface py-6 pl-6 md:col-span-7 md:py-8 md:pl-8">
		<h2 id="handler-heading" class="type-h3 m-0 text-white">Your handler.</h2>
		<!-- Centred in the space under the heading, like the email API and SMTP cards. -->
		<div class="flex min-w-0 flex-1 items-center">
			<div class="w-full min-w-0">
				<CodeSwitcher tabs={data.handlerTabs} label="Inbound webhook handler" />
			</div>
		</div>
	</section>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each inboundFacts as fact (fact.term)}
					<tr class="border-t border-hairline first:border-t-0">
						<th scope="row" class="w-[104px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
						<td class="py-3 align-top text-surface [overflow-wrap:anywhere]">
							{#if fact.code}<code class="font-code text-[0.8125rem] break-all">{fact.value}</code>{:else}{fact.value}{/if}
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>

<section aria-labelledby="how-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="how-heading" class="type-h2 m-0 text-surface">How do you process inbound emails programmatically with an API?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			Four steps, set up once. After that, every email to the domain is a POST to your app, and your code does the routing.
		</p>
	</div>
	<ol class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
		{#each inboundSteps as step, i (step.title)}
			<li class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary" aria-hidden="true">{i + 1}</span>
				<div class="flex flex-col gap-2">
					<h3 class="type-h5 m-0 text-surface">{step.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{step.body}</p>
				</div>
			</li>
		{/each}
	</ol>
</section>

<section aria-labelledby="payload-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="payload-heading" class="type-h2 m-0 text-surface">What does a parsed email look like?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			A JSON array of events. Each one is an email, with the fields you read most and the raw message for the rest.
		</p>
	</div>
	<div class="grid grid-cols-1 gap-2 lg:grid-cols-12">
		<div class="flex min-w-0 flex-col justify-center bg-surface py-6 pl-6 md:py-8 md:pl-8 lg:col-span-7">
			<CodeSwitcher tabs={data.payloadTabs} label="Inbound payload" />
		</div>
		<div class="flex min-w-0 flex-col gap-6 bg-white p-6 md:p-8 lg:col-span-5">
			<h3 class="type-h5 m-0 text-surface">The fields you'll use.</h3>
			<table class="w-full border-collapse text-left text-sm">
				<tbody>
					{#each payloadFields as field (field.term)}
						<tr class="border-t border-hairline first:border-t-0">
							<th scope="row" class="w-[45%] py-3 pr-4 align-top font-normal">
								<code class="font-code text-[0.8125rem] text-surface [overflow-wrap:anywhere]">{field.term}</code>
							</th>
							<td class="py-3 align-top text-subtle">{field.value}</td>
						</tr>
					{/each}
				</tbody>
			</table>
			<a
				href="https://docs.lettr.com/learn/inbound/parsing"
				target="_blank"
				rel="noopener noreferrer"
				class="mt-auto self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
			>
				Every field in the docs
			</a>
		</div>
	</div>
</section>

<section aria-labelledby="build-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="build-heading" class="type-h2 m-0 text-surface">What can you build with it?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Once an email is JSON, your app can act on it like any other request.</p>
	</div>
	<PointCards cards={useCases} columns={3} label="Inbound email use cases" padded={false} />
</section>

<section aria-labelledby="know-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="know-heading" class="type-h2 m-0 text-surface">What should you know before you start?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Lettr delivers the email. These parts are up to your handler.</p>
	</div>
	{@render factGrid(inboundGotchas, 4)}
</section>

<InvoiceSection heading="How much does it cost?" />

<section aria-labelledby="related-heading" class="section-y flex flex-col gap-10">
	<h2 id="related-heading" class="type-h2 m-0 text-surface">More ways to use Lettr.</h2>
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

<FaqSection items={inboundFaqs} heading="Inbound email questions." placement="inbound_api" />
