<script lang="ts">
	import { onMount } from 'svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CodeSwitcher from '$lib/components/home/CodeSwitcher.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import SmtpResourcePreview from '$lib/components/SmtpResourcePreview.svelte';
	import Art from '$lib/components/home/Art.svelte';
	import {
		lastChecked,
		retoolBenefits,
		retoolEmailHref,
		retoolFacts,
		retoolFaqs,
		retoolGotchas,
		retoolOptions,
		retoolSmtpHref,
		retoolSteps,
		retoolTimeline,
		smtpGuideHref
	} from '$lib/data/smtpRetool';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';
	import type { PageProps } from './$types';

	/*
	 * /smtp-relay/retool/, a new page (Dec 2026) for Retool builders: Retool Email stops on Retool's Free
	 * plan on 1 January 2027 and Retool's docs send those organisations to SMTP. Built on the
	 * /smtp-relay/microsoft-365/ layout from growth's copy; a landing page, not an integration (owner,
	 * 4 Dec 2026). Facts and sources: $lib/data/smtpRetool. SEO data: title and description are growth's
	 * drafts, built in for the owner to OK before merge. No Retool logo: the settings form does the recognising.
	 */
	let { data }: PageProps = $props();

	const metaDescription =
		"Retool Email stops on Retool's Free plan on 1 January 2027. Point Retool at Lettr's SMTP relay and keep apps and workflows sending. Free plan.";

	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant, destination_type: external ? 'external' : 'internal' });
		if (variant === 'primary') trackSignupClick(placement, href);
	}

	const linkClass = 'text-surface underline decoration-border underline-offset-4 hover:decoration-surface';
</script>

{#snippet factGrid(items: { title: string; body: string }[])}
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-2">
		{#each items as item (item.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<h3 class="type-h6 m-0 text-surface">{item.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{item.body}</p>
			</li>
		{/each}
	</ul>
{/snippet}

<Seo title="Retool SMTP: Send Email After Retool Email Ends | Lettr" description={metaDescription} ogDescription={metaDescription} />

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: '/smtp-relay/retool/',
			name: 'SMTP Relay for Retool',
			description: metaDescription,
			parent: { name: 'SMTP Relay Service', path: '/smtp-relay/' }
		})
	)}
</svelte:head>

<!-- The hero is copy only; the art gets its own plum band below, so neither has to squeeze. -->
<section aria-labelledby="retool-title" class="pt-page pb-16 md:pb-24">
	<div class="flex flex-col items-start gap-6">
		<h1 id="retool-title" class="m-0 flex flex-col items-start type-display text-surface">
			Keep your Retool apps sending
			<span class="type-accent text-primary">after Retool Email leaves the Free plan.</span>
		</h1>
		<p class="-mt-2 max-w-[640px] type-lead text-surface">
			From 1 January 2027, Retool Email no longer works on Retool's Free plan. Apps and workflows that send approvals,
			alerts and reports with it stop sending. Add Lettr as an SMTP resource instead: four fields, a test button, and a log
			of every message.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
			<Button size="lg" href={registerHref} onclick={() => trackCta('smtp_retool_hero', 'Create a free SMTP login', registerHref, 'primary')}>
				Create a free SMTP login
			</Button>
			<Button
				size="lg"
				variant="secondary"
				href={smtpGuideHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('smtp_retool_hero', 'Read the SMTP guide', smtpGuideHref, 'secondary')}
			>
				Read the SMTP guide
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">3,000 emails a month free. No credit card.</p>
	</div>
</section>

<!-- The art alone on plum, full width of the page, centred with room around it. -->
<div class="flex justify-center bg-plum px-4 py-12 select-none sm:px-10 sm:py-16 md:py-24" role="img" aria-label="An SMTP resource form filled in with host smtp.lettr.com, port 587 and username lettr: the connection test succeeds, and a query that sent with Retool Email switches to the Lettr resource and sends" data-markdown="skip">
	<div class="w-full max-w-[560px]" aria-hidden="true"><SmtpResourcePreview /></div>
</div>

<!-- The settings and the facts side by side, like /smtp-relay/microsoft-365/. -->
<div class="mt-16 grid grid-cols-1 gap-2 md:mt-24 md:grid-cols-12">
	<section aria-labelledby="settings-heading" class="flex min-w-0 flex-col gap-8 bg-surface py-6 pl-6 md:col-span-7 md:py-8 md:pl-8">
		<h2 id="settings-heading" class="type-h3 m-0 text-white">Add Lettr as an SMTP resource.</h2>
		<div class="flex min-w-0 flex-1 items-center">
			<div class="w-full min-w-0">
				<CodeSwitcher tabs={data.retoolTabs} label="Retool SMTP settings" />
			</div>
		</div>
		<p class="m-0 pr-6 text-sm text-white/60 md:pr-8">
			Retool's SMTP form has no TLS switch. Use port 587 and click Test connection before you save.
		</p>
	</section>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each retoolFacts as fact (fact.term)}
					<tr class="border-t border-hairline first:border-t-0">
						<th scope="row" class="w-[120px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
						<td class="py-3 align-top text-surface">{fact.value}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>

<!-- Three dated cards in a row from xl (stacked below, where a third of the width can't hold the dates), built like the Microsoft 365 timeline: the date leads every card at the same
     height, the change is the main line, and what it means sits at the bottom edge. 1 January is plum. -->
<section aria-labelledby="timeline-heading" class="section-y flex flex-col gap-10">
	<h2 id="timeline-heading" class="type-h2 m-0 text-surface">What is Retool changing, and when?</h2>
	<ol class="m-0 grid list-none gap-2 p-0 xl:grid-cols-3">
		{#each retoolTimeline as step (step.when)}
			<li class="flex flex-col gap-4 p-6 md:p-8 xl:min-h-[280px] xl:p-10 {step.now ? 'bg-plum' : 'bg-white'}">
				<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
					<h3 class="type-h3 m-0 {step.now ? 'text-white' : 'text-primary'}">{step.when}</h3>
					{#if step.now}
						<span class="bg-primary px-2 py-0.5 text-xs text-white">The big change</span>
					{/if}
				</div>
				<p class="m-0 max-w-[30ch] text-body {step.now ? 'text-white' : 'text-surface'}">{step.change}</p>
				<p class="m-0 mt-auto max-w-[44ch] pt-6 text-base leading-[1.6] {step.now ? 'text-white/70' : 'text-subtle'}">
					{step.meaning}
				</p>
			</li>
		{/each}
	</ol>
	<p class="m-0 text-sm text-subtle">
		Source: <a href={retoolEmailHref} target="_blank" rel="noopener noreferrer" class={linkClass}>Retool docs, Retool Email</a>.
		Last checked: {lastChecked}.
	</p>
</section>

<section aria-labelledby="options-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="options-heading" class="type-h2 m-0 text-surface">What are your options?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			Retool's docs suggest three replacements, and you can also stay on Retool Email by upgrading.
		</p>
	</div>
	<!-- A real table from md up; on phones each option stacks into a block with labelled values. -->
	<div class="bg-white">
		<table class="block w-full border-collapse text-left md:table">
			<thead class="hidden md:table-header-group">
				<tr class="text-sm text-subtle">
					<th scope="col" class="px-6 py-4 font-normal">Option</th>
					<th scope="col" class="px-4 py-4 font-normal">Sends from</th>
					<th scope="col" class="px-4 py-4 font-normal">What you need</th>
					<th scope="col" class="px-6 py-4 pl-4 font-normal">Good for</th>
				</tr>
			</thead>
			<tbody class="block md:table-row-group">
				{#each retoolOptions as row (row.option)}
					<tr class="block border-t border-hairline px-6 py-5 align-top first:border-t-0 md:table-row md:px-0 md:py-0 md:first:border-t {row.lettr ? 'bg-primary-soft' : ''}">
						<th scope="row" class="block pb-3 text-base font-normal text-surface md:table-cell md:px-6 md:py-4">{row.option}</th>
						{#each [{ label: 'Sends from', value: row.sendsFrom }, { label: 'What you need', value: row.need }, { label: 'Good for', value: row.goodFor }] as cell, i (cell.label)}
							<td class="block py-1 text-sm leading-[1.5] text-subtle md:table-cell md:px-4 md:py-4 {i === 2 ? 'md:pr-6' : ''}">
								<span class="text-surface md:hidden">{cell.label}: </span>{cell.value}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<p class="m-0 text-sm text-subtle">
		Setting up an SMTP resource: <a href={retoolSmtpHref} target="_blank" rel="noopener noreferrer" class={linkClass}>Retool docs</a>.
	</p>
</section>

<section aria-labelledby="setup-heading" class="section-y flex flex-col gap-10">
	<h2 id="setup-heading" class="type-h2 m-0 text-surface">How do you set up Lettr in Retool?</h2>
	<ol class="m-0 flex list-none flex-col bg-white p-0">
		{#each retoolSteps as step, i (step.title)}
			<li class="flex gap-4 border-t border-hairline p-6 first:border-t-0 sm:gap-6 md:gap-8 md:p-8">
				<span class="type-h3 w-8 shrink-0 text-primary" aria-hidden="true">{i + 1}</span>
				<p class="m-0 max-w-measure text-base leading-[1.6] text-subtle"><strong class="font-normal text-surface">{step.title}</strong> {step.body}</p>
			</li>
		{/each}
	</ol>
</section>

<section aria-labelledby="get-heading" class="section-y flex flex-col gap-10">
	<h2 id="get-heading" class="type-h2 m-0 text-surface">What do you get with Lettr?</h2>
	{@render factGrid(retoolBenefits)}
</section>

<section aria-labelledby="know-heading" class="section-y flex flex-col gap-10">
	<h2 id="know-heading" class="type-h2 m-0 text-surface">What should you know before you switch?</h2>
	{@render factGrid(retoolGotchas)}
</section>

<!-- The closing call on plum with the dithered plug, as on the Microsoft 365 page. -->
<section aria-labelledby="closing-heading" class="section-y">
	<div class="relative flex flex-col gap-10 overflow-hidden bg-plum p-6 pb-56 sm:min-h-[420px] sm:pb-6 md:p-10">
		<Art
			name="closing-plug"
			ground="transparent"
			ratio="120 / 96"
			mode="scale"
			class="pointer-events-none absolute right-0 bottom-0 aspect-[120/96] w-[80%] sm:w-[52%] lg:w-[44%]"
		/>
		<div class="relative flex max-w-[520px] flex-col gap-3 md:gap-4">
			<h2 id="closing-heading" class="type-h2 m-0 text-white">Switch before 1 January.</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">
				Create a free account, verify your domain, and add Lettr as an SMTP resource in Retool.
			</p>
		</div>
		<div class="relative flex flex-col gap-3 sm:mt-auto sm:flex-row sm:self-start">
			<Button size="lg" href={registerHref} onclick={() => trackCta('smtp_retool_closing', 'Create a free SMTP login', registerHref, 'primary')}>
				Create a free SMTP login
			</Button>
			<Button
				size="lg"
				variant="ghost"
				href={smtpGuideHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('smtp_retool_closing', 'Read the SMTP guide', smtpGuideHref, 'secondary')}
			>
				Read the SMTP guide
			</Button>
		</div>
	</div>
</section>

<FaqSection items={retoolFaqs} heading="Retool SMTP questions." placement="smtp_retool" />
