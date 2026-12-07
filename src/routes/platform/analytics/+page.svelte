<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import ArrowUpRightIcon from 'phosphor-svelte/lib/ArrowUpRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import EmailEventsPreview from '$lib/components/EmailEventsPreview.svelte';
	import CodeSwitcher from '$lib/components/home/CodeSwitcher.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import {
		alertCards,
		alertsDocsHref,
		analyticsDocsHref,
		analyticsFacts,
		analyticsFaqs,
		analyticsReads,
		eventRows,
		eventsDocsHref,
		messageDetails,
		metricGroups,
		tagsDocsHref,
		webhookGroups,
		webhookSteps,
		webhooksDocsHref
	} from '$lib/data/analytics';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { featurePageJsonLd } from '$lib/utils/pageJsonLd';
	import type { PageProps } from './$types';

	/*
	 * /platform/analytics/ on the redesign (Dec 2026): the templates page's hero (product UI rising from the
	 * bottom of a plum band), then one question per section, answered first. Facts and sources:
	 * $lib/data/analytics. SEO data is unchanged from the old page (title, description, Open Graph title and
	 * JSON-LD); it changes only with the owner's OK.
	 */
	let { data }: PageProps = $props();

	const seoTitle = 'Email Analytics and Logs – Every Event, Searchable';
	const metaDescription =
		'Real-time delivery metrics, searchable logs, and webhooks for every email event. Know exactly what your SaaS emails are doing.';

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

	const tone: Record<string, string> = {
		neutral: 'border-border/60 bg-background text-subtle',
		good: 'border-live/30 bg-live-soft text-live',
		info: 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]',
		warn: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
		bad: 'border-primary/30 bg-primary/5 text-primary'
	};

	const breakdowns = ['Tag', 'Sending domain', 'Recipient domain', 'Mailbox provider', 'Provider region', 'Sending IP'];
</script>

<Seo title="{seoTitle} | Lettr" description={metaDescription} ogTitle="Lettr — Analytics & Logs" />

<svelte:head>
	{@html jsonLdScript(featurePageJsonLd({ path: '/platform/analytics/', title: seoTitle, description: metaDescription }))}
</svelte:head>

{#snippet sectionHead(id: string, title: string, lead: string)}
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 {id} class="type-h2 m-0 text-surface">{title}</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">{lead}</p>
	</div>
{/snippet}

<section aria-labelledby="analytics-title" class="relative overflow-hidden bleed bg-plum pt-page">
	<div class="relative mx-auto flex max-w-page flex-col px-6">
		<div class="flex flex-col items-start gap-6">
			<h1 id="analytics-title" class="m-0 flex flex-col items-start type-display text-white">
				See what happened
				<span class="type-accent text-primary-outline">to every email.</span>
			</h1>
			<p class="-mt-2 max-w-[600px] type-lead text-white/80">
				Lettr records each email from the moment your code sends it: delivered, bounced, opened, clicked. Search it in the
				dashboard, read it from the API, or have it posted to your app.
			</p>
			<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
				<Button size="lg" href={registerHref} onclick={() => trackCta('analytics_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
				<Button
					size="lg"
					variant="ghost"
					href={eventsDocsHref}
					target="_blank"
					rel="noopener noreferrer"
					onclick={() => trackCta('analytics_hero', 'Events in the docs', eventsDocsHref, 'secondary')}
				>
					Events in the docs
					<ArrowUpRightIcon aria-hidden="true" />
					<span class="sr-only">(opens in a new tab)</span>
				</Button>
			</div>
		</div>
		<div class="mt-12 md:mt-16">
			<div class="w-full select-none" role="img" aria-label="Preview of the Lettr Events dashboard: one receipt email with its timeline, injected, delivered, opened and clicked, and the delivery details">
				<EmailEventsPreview />
			</div>
		</div>
	</div>
</section>

<!-- The API and the facts side by side, like the templates page. -->
<div class="mt-2 grid grid-cols-1 gap-2 md:grid-cols-12">
	<section aria-labelledby="request-heading" class="flex min-w-0 flex-col gap-8 bg-surface py-6 pl-6 md:col-span-7 md:py-8 md:pl-8">
		<h2 id="request-heading" class="type-h3 m-0 text-white">Or ask from your code.</h2>
		<div class="flex min-w-0 flex-1 items-center">
			<div class="w-full min-w-0">
				<CodeSwitcher tabs={data.historyTabs} label="Read email history" />
			</div>
		</div>
	</section>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<!-- A table, not a list, so the Markdown twin keeps each fact on one quotable row. -->
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each analyticsFacts as fact (fact.term)}
					<tr class="border-t border-hairline first:border-t-0">
						<th scope="row" class="w-[112px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
						<td class="py-3 align-top text-surface">{fact.value}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>

<section aria-labelledby="events-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'events-heading',
		'What happened to this email?',
		'Search the last 10 days by recipient address, event type and date. Open any email to see everything that happened to it.'
	)}
	<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
		<div class="bg-white md:col-span-7">
			<table class="w-full border-collapse text-left">
				<thead>
					<tr class="text-sm text-subtle">
						<th scope="col" class="px-6 py-4 font-normal md:px-8">Event</th>
						<th scope="col" class="py-4 pr-6 font-normal md:pr-8">What it means</th>
					</tr>
				</thead>
				<tbody>
					{#each eventRows as row (row.name)}
						<tr class="border-t border-hairline align-top">
							<th scope="row" class="px-6 py-4 font-normal md:px-8">
								<span class="inline-block border px-2 py-0.5 text-sm whitespace-nowrap {tone[row.tone]}">{row.name}</span>
							</th>
							<td class="py-4 pr-6 text-base leading-[1.6] text-subtle md:pr-8">{row.body}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<div class="flex flex-col justify-between gap-8 bg-white p-6 md:col-span-5 md:p-8">
			<div class="flex flex-col gap-6">
				<h3 class="type-h4 m-0 text-surface">Open one email.</h3>
				<ul class="m-0 flex list-none flex-col gap-5 p-0">
					{#each messageDetails as item (item.title)}
						<li class="flex flex-col gap-1 border-t border-hairline pt-4 first:border-t-0 first:pt-0">
							<h4 class="type-h6 m-0 text-surface">{item.title}</h4>
							<p class="m-0 text-base leading-[1.6] text-subtle">{item.body}</p>
						</li>
					{/each}
				</ul>
			</div>
			<a href={eventsDocsHref} target="_blank" rel="noopener noreferrer" class={textLink}>Events in the docs</a>
		</div>
	</div>
	<p class="m-0 max-w-measure text-sm text-subtle">
		Opens and clicks need tracking, which is on by default. Turn it off for any email with open_tracking or click_tracking in the
		API call.
	</p>
</section>

<section aria-labelledby="overall-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'overall-heading',
		'How is our sending doing overall?',
		'Analytics charts delivery and engagement over any range, in steps from one minute to one day, and keeps about six months.'
	)}
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each metricGroups as group (group.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">{group.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{group.metrics}</p>
			</li>
		{/each}
	</ul>
	<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
		<div class="flex flex-col gap-5 bg-white p-6 md:col-span-7 md:p-8">
			<h3 class="type-h5 m-0 text-surface">Filter it, or break it down by</h3>
			<ul class="m-0 flex list-none flex-wrap gap-2 p-0">
				{#each breakdowns as item (item)}
					<li class="border border-hairline bg-background px-3 py-1.5 text-sm text-surface">{item}</li>
				{/each}
			</ul>
			<a href={analyticsDocsHref} target="_blank" rel="noopener noreferrer" class={textLink}>Analytics in the docs</a>
		</div>
		<div class="flex flex-col justify-between gap-6 bg-surface p-6 md:col-span-5 md:p-8">
			<div class="flex flex-col gap-2">
				<h3 class="type-h5 m-0 text-white">Each template on its own.</h3>
				<p class="m-0 text-base leading-[1.6] text-white/75">
					A send by template slug is tagged with that slug, so every template gets its own numbers without extra code.
				</p>
			</div>
			<a href={tagsDocsHref} target="_blank" rel="noopener noreferrer" class="self-start text-sm text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">Tags in the docs</a>
		</div>
	</div>
</section>

<section aria-labelledby="webhooks-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'webhooks-heading',
		'Can my app react to what happens?',
		'Yes. Webhooks post events to your endpoint as they happen, so your app can flag a bounced address or keep its own history.'
	)}
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each webhookSteps as step, i (step.title)}
			<li class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary" aria-hidden="true">{i + 1}</span>
				<div class="flex flex-col gap-2">
					<h3 class="type-h5 m-0 text-surface">{step.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{step.body}</p>
				</div>
			</li>
		{/each}
	</ol>
	<!-- A real table from md up; on phones each row stacks. -->
	<div class="bg-white">
		<table class="block w-full border-collapse text-left md:table">
			<caption class="block px-6 pt-6 text-left text-sm text-subtle md:table-caption md:px-8">22 event types in five groups</caption>
			<tbody class="block md:table-row-group">
				{#each webhookGroups as group (group.title)}
					<tr class="block border-t border-hairline px-6 py-5 align-top first:border-t-0 md:table-row md:px-0 md:py-0 md:first:border-t-0">
						<th scope="row" class="block font-normal md:table-cell md:w-[200px] md:px-8 md:py-4">
							<span class="type-h6 text-surface">{group.title}</span>
						</th>
						<td class="mt-1 block text-base leading-[1.6] text-subtle md:mt-0 md:table-cell md:py-4 md:pr-8">{group.body}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<a href={webhooksDocsHref} target="_blank" rel="noopener noreferrer" class={textLink}>Webhooks in the docs</a>
</section>

<section aria-labelledby="alerts-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'alerts-heading',
		'Will Lettr tell me when something breaks?',
		'For two things today: your API requests failing, and a domain whose DNS stopped pointing where it should.'
	)}
	<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
		{#each alertCards as card (card.title)}
			<div class="flex flex-col gap-2 bg-white p-6 md:col-span-4 md:p-8">
				<h3 class="type-h5 m-0 text-surface">{card.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{card.body}</p>
			</div>
		{/each}
		<div class="flex flex-col justify-between gap-6 bg-surface p-6 md:col-span-4 md:p-8">
			<div class="flex flex-col gap-2">
				<h3 class="type-h5 m-0 text-white">Where alerts go.</h3>
				<p class="m-0 text-base leading-[1.6] text-white/75">In the app, by email to the team owner, and to a webhook if you add one.</p>
			</div>
			<a href={alertsDocsHref} target="_blank" rel="noopener noreferrer" class="self-start text-sm text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">Alerts in the docs</a>
		</div>
	</div>
</section>

<section aria-labelledby="records-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'records-heading',
		'What else does Lettr keep a record of?',
		'Two more places to look when something went wrong: what your code asked for, and who Lettr no longer sends to.'
	)}
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-2">
		<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
			<h3 class="type-h4 m-0 text-surface">API logs</h3>
			<p class="m-0 text-base leading-[1.6] text-subtle">
				Every request to the API for 30 days, with its status, API key and the request and response (long bodies shortened). Filter by key, SDK or
				status code.
			</p>
		</li>
		<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
			<h3 class="type-h4 m-0 text-surface">Suppressions</h3>
			<p class="m-0 text-base leading-[1.6] text-subtle">
				Addresses Lettr stopped sending to after a hard bounce, a spam complaint or an unsubscribe from an API email, with the reason and the date. A campaign unsubscribe updates the contact instead.
			</p>
			<a href="/platform/deliverability/" class="{textLink} mt-2">How suppression works</a>
		</li>
	</ul>
</section>

<section aria-labelledby="start-heading" class="section-y">
	<div class="flex flex-col gap-8 bg-plum p-6 md:flex-row md:items-end md:justify-between md:p-10">
		<div class="flex flex-col gap-3 md:gap-4">
			<h2 id="start-heading" class="type-h2 m-0 max-w-[640px] text-white">Stop guessing where your email went.</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">Free up to 3,000 emails a month, no card.</p>
		</div>
		<div class="flex shrink-0 flex-col gap-3 sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('analytics_closing', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button size="lg" variant="ghost" href="/pricing/" onclick={() => trackCta('analytics_closing', 'See pricing', '/pricing/', 'secondary')}>
				See pricing
			</Button>
		</div>
	</div>
</section>

<section aria-labelledby="reads-heading" class="section-y flex flex-col gap-10">
	<h2 id="reads-heading" class="type-h2 m-0 text-surface">Read the details.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each analyticsReads as link (link.href)}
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

<FaqSection items={analyticsFaqs} heading="Analytics questions." placement="analytics" />
