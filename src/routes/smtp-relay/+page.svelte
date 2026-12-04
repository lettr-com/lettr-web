<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CodeSwitcher from '$lib/components/home/CodeSwitcher.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import InvoiceSection from '$lib/components/home/InvoiceSection.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { relayHops, smtpApps, smtpFacts, smtpFaqs, smtpGotchas, smtpOrApi } from '$lib/data/smtpRelay';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';
	import type { PageProps } from './$types';

	/*
	 * /smtp-relay/ on the redesign system (Dec 2026), built like /email-api/. Owns "SMTP relay
	 * service" for apps that send email (page matrix; not the Office 365 or printer intent) and
	 * answers what people and AI agents ask first: what an SMTP relay is, the settings, which port,
	 * the free tier, which apps work, SMTP or API, and the honest limits (BCC, From, lockout).
	 * Facts and sources: $lib/data/smtpRelay. Signup clicks keep the smtp_relay_hero placement.
	 */
	let { data }: PageProps = $props();

	const metaDescription =
		'Point your app at smtp.lettr.com: port 465 or 587 with TLS, your API key as the password. Same logs, webhooks and suppression as the API. Start free, no card.';

	const docsHref = 'https://docs.lettr.com/quickstart/smtp/introduction';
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
		{ art: 'card-plug', title: 'Drop-in setup', body: 'Change the host, port and credentials in your app. No code to rewrite.' },
		{ art: 'card-padlock', title: 'Encrypted on every port', body: 'TLS on 465 and 2465, STARTTLS on 587 and 2587. Your API key is the password.' },
		{ art: 'card-inbox', title: 'Every message logged', body: 'Each SMTP send gets a timeline in the logs, kept for about 10 days.' },
		{ art: 'card-bell', title: 'Webhooks', body: 'Deliveries, bounces and complaints posted to your endpoint, like API sends.' },
		{ art: 'card-shield', title: 'Deliverability built in', body: 'SPF, DKIM and DMARC set up with guided DNS, with bounces suppressed for you.', href: '/platform/deliverability/' },
		{ art: 'card-chart', title: 'Opens and clicks', body: 'Tracked by default, and switched off per message with a header.' }
	];

	const steps = [
		{ title: 'Create an API key', body: 'It doubles as your SMTP password. A sandbox key lets you test before any DNS.' },
		{ title: 'Verify your domain', body: 'Add the DNS records Lettr shows you, so your From address can send.' },
		{ title: 'Enter four settings', body: 'Host, port, username and password, in your app or its mail settings.' }
	];

	const related = [
		{ href: '/email-api/', title: 'Email API', body: 'REST and SDKs for new code, on the same account.' },
		{ href: '/inbound-email-api/', title: 'Inbound email API', body: 'Receive email as JSON on your own endpoint.' },
		{ href: '/free-email-api/', title: 'Free email API', body: 'What the free tier includes, and its limits.' },
		{ href: '/platform/deliverability/', title: 'Deliverability', body: 'Authentication, suppressions and bounce handling.' },
		{ href: '/blog/smtp-relay/', title: 'What is an SMTP relay?', body: 'The longer guide: how relays work and when you need one.' },
		{ href: '/compare/sendgrid/', title: 'Lettr vs SendGrid', body: 'How the two compare, feature by feature.' }
	];
</script>

{#snippet factGrid(items: { title: string; body: string; href?: string }[], columns: 3 | 4)}
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 {columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}">
		{#each items as item (item.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<h3 class="type-h6 m-0 text-surface">
					{#if item.href}
						<a href={item.href} class="underline decoration-border underline-offset-4 hover:decoration-surface">{item.title}</a>
					{:else}
						{item.title}
					{/if}
				</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{item.body}</p>
			</li>
		{/each}
	</ul>
{/snippet}

<Seo title="SMTP Relay Service: Drop-in SMTP for Your App | Lettr" description={metaDescription} ogDescription={metaDescription} />

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: '/smtp-relay/',
			name: 'SMTP Relay Service',
			description: metaDescription
		})
	)}
</svelte:head>

<section aria-labelledby="smtp-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<h1 id="smtp-title" class="m-0 flex flex-col items-start type-display text-surface">
			SMTP relay service
			<span class="type-accent text-primary">your app can rely on.</span>
		</h1>
		<p class="-mt-2 max-w-[560px] type-lead text-surface">
			Point any app, framework or plugin at smtp.lettr.com and keep your code as it is. Same logs and
			webhooks as the API. Free for 3,000 emails a month.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('smtp_relay_hero', 'Get SMTP credentials', registerHref, 'primary')}>
				Get SMTP credentials
			</Button>
			<Button
				size="lg"
				variant="secondary"
				href={docsHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('smtp_relay_hero', 'See SMTP docs', docsHref, 'secondary')}
			>
				See SMTP docs
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">Test with a sandbox key before you verify a domain.</p>
	</div>
</section>

<!-- The settings and the facts side by side, on 8px gutters like the email API page. -->
<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
	<section aria-labelledby="settings-heading" class="flex min-w-0 flex-col gap-8 bg-surface py-6 pl-6 md:col-span-7 md:py-8 md:pl-8">
		<h2 id="settings-heading" class="type-h3 m-0 text-white">Point your app at Lettr.</h2>
		<div class="flex min-w-0 flex-1 items-center">
			<div class="w-full min-w-0">
				<CodeSwitcher tabs={data.smtpTabs} label="SMTP settings" />
			</div>
		</div>
	</section>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each smtpFacts as fact (fact.term)}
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

<section aria-labelledby="what-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="what-heading" class="type-h2 m-0 text-surface">How does Lettr's SMTP relay work?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			An SMTP relay takes email from your app and delivers it, so you don't run a mail server of your own.
			Here is what happens to each message.
		</p>
	</div>
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each relayHops as hop, i (hop.title)}
			<li class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary" aria-hidden="true">{i + 1}</span>
				<div class="flex flex-col gap-2">
					<h3 class="type-h5 m-0 text-surface">{hop.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{hop.body}</p>
				</div>
			</li>
		{/each}
	</ol>
</section>

<section aria-labelledby="features-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="features-heading" class="type-h2 m-0 text-surface">What do you get with Lettr's relay?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">The protocol your app already speaks, with the parts a mail server of your own doesn't have.</p>
	</div>
	<PointCards cards={features} columns={3} label="SMTP relay features" padded={false} />
</section>

<section aria-labelledby="setup-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="setup-heading" class="type-h2 m-0 text-surface">How do you set it up?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Three steps, and the last one takes a minute.</p>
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
</section>

<section aria-labelledby="apps-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="apps-heading" class="type-h2 m-0 text-surface">Which apps can use it?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Anything that sends email over SMTP, for your app rather than your inbox.</p>
	</div>
	{@render factGrid(smtpApps, 3)}
	<div class="flex flex-col items-start gap-3 sm:flex-row sm:gap-8">
		<a href="/smtp-relay/microsoft-365/" class="text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">
			Moving printers and scanners off Microsoft 365 SMTP?
		</a>
		<a href="/smtp-relay/retool/" class="text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">
			Sending from Retool apps and workflows?
		</a>
	</div>
</section>

<section aria-labelledby="choose-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="choose-heading" class="type-h2 m-0 text-surface">Should you use SMTP or the API?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Either, or both. They share one account, one quota and one set of logs.</p>
	</div>
	<div class="grid gap-2 md:grid-cols-2">
		{#each [{ title: 'SMTP relay, for', items: smtpOrApi.smtp, tone: 'bg-primary' }, { title: 'REST API, for', items: smtpOrApi.api, tone: 'bg-surface' }] as side (side.title)}
			<div class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">{side.title}</h3>
				<ul class="m-0 flex list-none flex-col gap-3 p-0">
					{#each side.items as item (item)}
						<li class="flex items-center gap-3 text-base text-surface">
							<span class="size-2 shrink-0 {side.tone}" aria-hidden="true"></span>
							{item}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
	<a
		href="/blog/smtp-vs-rest-api-how-to-choose/"
		class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
	>
		SMTP vs REST API, in depth
	</a>
</section>

<section aria-labelledby="know-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="know-heading" class="type-h2 m-0 text-surface">What should you know before switching?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Four details from the docs that save a support ticket.</p>
	</div>
	{@render factGrid(smtpGotchas, 4)}
</section>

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

<FaqSection items={smtpFaqs} heading="SMTP relay questions." placement="smtp_relay" />
