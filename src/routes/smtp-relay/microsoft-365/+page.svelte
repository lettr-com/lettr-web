<script lang="ts">
	import { onMount } from 'svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CodeSwitcher from '$lib/components/home/CodeSwitcher.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import PrinterSmtpPreview from '$lib/components/PrinterSmtpPreview.svelte';
	import Art from '$lib/components/home/Art.svelte';
	import {
		affectedDevices,
		exampleErrors,
		lastChecked,
		m365Benefits,
		m365Facts,
		m365Faqs,
		m365Gotchas,
		m365Options,
		m365Steps,
		m365Timeline,
		microsoftOptionsHref,
		microsoftTimelineHref
	} from '$lib/data/smtpM365';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';
	import type { PageProps } from './$types';

	/*
	 * /smtp-relay/microsoft-365/, a new page (Dec 2026) for the Office 365 and printer intent that
	 * /smtp-relay/ leaves out: Microsoft turns off Basic auth for SMTP AUTH by default at the end of
	 * December 2026. Built on the /smtp-relay/ layout plus a dated timeline and an options table,
	 * from growth's copy (owner approved the page on 4 Dec 2026). Facts and sources: $lib/data/smtpM365.
	 * SEO data: title and description are growth's, built in for the owner to OK before merge.
	 * The closing call sits before the FAQ, so it doesn't stack with the site-wide one above the footer.
	 */
	let { data }: PageProps = $props();

	const metaDescription =
		"Microsoft turns off Basic auth for SMTP AUTH at the end of December 2026. Keep printers, scanners and apps sending through Lettr's SMTP relay. Free plan.";

	const talkHref = '/book/';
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

{#snippet factGrid(items: { title: string; body: string }[], columns: 3 | 4)}
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 {columns === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'}">
		{#each items as item (item.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<h3 class="type-h6 m-0 text-surface">{item.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{item.body}</p>
			</li>
		{/each}
	</ul>
{/snippet}

<Seo title="SMTP Relay for Microsoft 365 After Basic Auth Ends | Lettr" description={metaDescription} ogDescription={metaDescription} />

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: '/smtp-relay/microsoft-365/',
			name: 'SMTP Relay for Microsoft 365',
			description: metaDescription,
			parent: { name: 'SMTP Relay Service', path: '/smtp-relay/' }
		})
	)}
</svelte:head>

<!-- The hero is copy only; the art gets its own plum band below, so neither has to squeeze. -->
<section aria-labelledby="m365-title" class="pt-page pb-16 md:pb-24">
	<div class="flex flex-col items-start gap-6">
		<h1 id="m365-title" class="m-0 flex flex-col items-start type-display text-surface">
			Keep your printers and apps sending
			<span class="type-accent text-primary">after Microsoft turns off password SMTP.</span>
		</h1>
		<p class="-mt-2 max-w-[640px] type-lead text-surface">
			At the end of December 2026, Exchange Online switches off Basic authentication for SMTP AUTH by default. Devices and
			apps that log in to smtp.office365.com with a username and password start failing. Point them at Lettr instead: one
			SMTP login per device, port 587 or 465, and a log of every message.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
			<Button size="lg" href={registerHref} onclick={() => trackCta('smtp_m365_hero', 'Create a free SMTP login', registerHref, 'primary')}>
				Create a free SMTP login
			</Button>
			<Button size="lg" variant="secondary" href={talkHref} onclick={() => trackCta('smtp_m365_hero', 'Moving many devices? Talk to us', talkHref, 'secondary')}>
				Moving many devices? Talk to us
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">3,000 emails a month free. No credit card.</p>
	</div>
</section>

<!-- The art alone on plum, full width of the page, centred with room around it. -->
<div class="flex justify-center bg-plum px-4 py-12 select-none sm:px-10 sm:py-16 md:py-24" role="img" aria-label="A printer's scan to email settings: sending through smtp.office365.com fails with error 550 5.7.30, and the same test email goes through after switching the server to smtp.lettr.com" data-markdown="skip">
	<div class="w-full max-w-[560px]" aria-hidden="true"><PrinterSmtpPreview /></div>
</div>

<!-- The settings and the facts side by side, like /smtp-relay/. -->
<div class="mt-16 grid grid-cols-1 gap-2 md:mt-24 md:grid-cols-12">
	<section aria-labelledby="settings-heading" class="flex min-w-0 flex-col gap-8 bg-surface py-6 pl-6 md:col-span-7 md:py-8 md:pl-8">
		<h2 id="settings-heading" class="type-h3 m-0 text-white">Point your devices at Lettr.</h2>
		<div class="flex min-w-0 flex-1 items-center">
			<div class="w-full min-w-0">
				<CodeSwitcher tabs={data.m365Tabs} label="SMTP settings" />
			</div>
		</div>
		<p class="m-0 pr-6 text-sm text-white/60 md:pr-8">
			The username is always lettr. The password is an API key you create for that device, so you can revoke one device
			without touching the others.
		</p>
	</section>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each m365Facts as fact (fact.term)}
					<tr class="border-t border-hairline first:border-t-0">
						<th scope="row" class="w-[120px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
						<td class="py-3 align-top text-surface">{fact.value}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>

<!-- The dated timeline as a 2x2 grid: the date leads every card at the same height (the tag sits beside it,
     not above), the change reads as the main line, and what it means sits at the card's bottom edge, so the
     cards line up however long each text is. The end-of-December card is plum, the brand's dark red: the page is written for it. -->
<section aria-labelledby="timeline-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="timeline-heading" class="type-h2 m-0 text-surface">What is Microsoft changing, and when?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Microsoft is retiring password logins for SMTP AUTH in Exchange Online in steps.</p>
	</div>
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-2">
		{#each m365Timeline as step (step.when)}
			<li class="flex flex-col gap-4 p-6 sm:min-h-[280px] md:p-10 {step.now ? 'bg-plum' : 'bg-white'}">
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
	<div class="flex flex-col gap-2">
		<p class="m-0 max-w-measure text-base text-surface">
			Turning Basic auth back on buys time, not a fix.<br />Plan the move before Microsoft sets the final date.
		</p>
		<p class="m-0 text-sm text-subtle">
			Source: <a href={microsoftTimelineHref} target="_blank" rel="noopener noreferrer" class={linkClass}>Microsoft Exchange Team blog</a>,
			updated 29 January 2026. Last checked: {lastChecked}.
		</p>
	</div>
</section>

<section aria-labelledby="devices-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="devices-heading" class="type-h2 m-0 text-surface">Which devices and apps break?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			Anything that sends email by logging in to smtp.office365.com with a mailbox username and password.
		</p>
	</div>
	<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
		<ul class="m-0 flex list-none flex-col gap-3 bg-white p-6 md:col-span-7 md:p-8">
			{#each affectedDevices as device (device)}
				<li class="flex items-baseline gap-3 text-base leading-[1.6] text-surface">
					<span class="size-2 shrink-0 translate-y-[-1px] bg-primary" aria-hidden="true"></span>
					{device}
				</li>
			{/each}
		</ul>
		<div class="flex min-w-0 flex-col gap-4 bg-surface p-6 md:col-span-5 md:p-8">
			<p class="m-0 text-base text-white">Devices usually report an authentication error, for example:</p>
			{#each exampleErrors as error (error)}
				<code class="block bg-white/10 px-3 py-2 font-code text-[0.8125rem] leading-[1.5] break-words text-white">{error}</code>
			{/each}
		</div>
	</div>
</section>

<section aria-labelledby="options-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="options-heading" class="type-h2 m-0 text-surface">What are your options?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Lettr is one of several fixes. Pick the one that fits where your mail goes.</p>
	</div>
	<!-- A real table from md up; on phones each option stacks into a block with labelled values. -->
	<div class="bg-white">
		<table class="block w-full border-collapse text-left md:table">
			<thead class="hidden md:table-header-group">
				<tr class="text-sm text-subtle">
					<th scope="col" class="px-6 py-4 font-normal">Option</th>
					<th scope="col" class="px-4 py-4 font-normal">Outside recipients</th>
					<th scope="col" class="px-4 py-4 font-normal">Device change</th>
					<th scope="col" class="px-4 py-4 font-normal">What you need</th>
					<th scope="col" class="px-6 py-4 pl-4 font-normal">Good for</th>
				</tr>
			</thead>
			<tbody class="block md:table-row-group">
				{#each m365Options as row (row.option)}
					<tr class="block border-t border-hairline px-6 py-5 align-top first:border-t-0 md:table-row md:px-0 md:py-0 md:first:border-t {row.lettr ? 'bg-primary-soft' : ''}">
						<th scope="row" class="block pb-3 text-base font-normal text-surface md:table-cell md:px-6 md:py-4">{row.option}</th>
						{#each [{ label: 'Outside recipients', value: row.outside }, { label: 'Device change', value: row.change }, { label: 'What you need', value: row.need }, { label: 'Good for', value: row.goodFor }] as cell, i (cell.label)}
							<td class="block py-1 text-sm leading-[1.5] text-subtle md:table-cell md:px-4 md:py-4 {i === 3 ? 'md:pr-6' : ''}">
								<span class="text-surface md:hidden">{cell.label}: </span>{cell.value}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<div class="flex flex-col gap-2">
		<p class="m-0 max-w-measure text-base text-surface">
			If your mail only goes to colleagues, Microsoft’s Direct Send or HVE may be all you need. Lettr makes sense when devices
			and apps email customers, suppliers or anyone outside your company.
		</p>
		<p class="m-0 text-sm text-subtle">
			Microsoft’s options: <a href={microsoftOptionsHref} target="_blank" rel="noopener noreferrer" class={linkClass}>Microsoft Learn</a>.
		</p>
	</div>
</section>

<section aria-labelledby="setup-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="setup-heading" class="type-h2 m-0 text-surface">How do you set up Lettr for your devices?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Five steps. Your Microsoft 365 mailboxes stay as they are.</p>
	</div>
	<ol class="m-0 flex list-none flex-col bg-white p-0">
		{#each m365Steps as step, i (step.title)}
			<li class="flex gap-6 border-t border-hairline p-6 first:border-t-0 md:gap-8 md:p-8">
				<span class="type-h3 w-8 shrink-0 text-primary" aria-hidden="true">{i + 1}</span>
				<p class="m-0 max-w-measure text-base leading-[1.6] text-subtle"><strong class="font-normal text-surface">{step.title}</strong> {step.body}</p>
			</li>
		{/each}
	</ol>
</section>

<section aria-labelledby="get-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="get-heading" class="type-h2 m-0 text-surface">What do you get with Lettr?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">More control than a shared mailbox password ever gave you.</p>
	</div>
	{@render factGrid(m365Benefits, 4)}
</section>

<section aria-labelledby="know-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="know-heading" class="type-h2 m-0 text-surface">What should you know before you switch?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Five details that save a support ticket.</p>
	</div>
	{@render factGrid(m365Gotchas, 3)}
</section>

<!-- The closing call on plum like the homepage's, with the dithered plug cropped by the corner (the envelope's
     treatment). On phones it gets its own room under the buttons. -->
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
			<h2 id="closing-heading" class="type-h2 m-0 text-white">Move your devices before Microsoft does it for you.</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">Create a free account, verify your domain, and give each device its own login.</p>
		</div>
		<div class="relative flex flex-col gap-3 sm:mt-auto sm:flex-row sm:self-start">
			<Button size="lg" href={registerHref} onclick={() => trackCta('smtp_m365_closing', 'Create a free SMTP login', registerHref, 'primary')}>
				Create a free SMTP login
			</Button>
			<Button size="lg" variant="ghost" href={talkHref} onclick={() => trackCta('smtp_m365_closing', 'Talk to us about many devices', talkHref, 'secondary')}>
				Talk to us about many devices
			</Button>
		</div>
	</div>
</section>

<FaqSection items={m365Faqs} heading="Microsoft 365 SMTP questions." placement="smtp_m365" />
