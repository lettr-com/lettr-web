<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import ArrowUpRightIcon from 'phosphor-svelte/lib/ArrowUpRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import DomainRecordsPreview from '$lib/components/DomainRecordsPreview.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import {
		alertFacts,
		alertsHref,
		approvalSteps,
		bouncesHref,
		deliverabilityFacts,
		deliverabilityFaqs,
		deliverabilityReads,
		ipOptions,
		recordRoles,
		sendingDomainsHref,
		separationCards,
		suppressionRows,
		watchRates
	} from '$lib/data/deliverability';
	import { salesHref } from '$lib/navigation/menu';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { featurePageJsonLd } from '$lib/utils/pageJsonLd';

	/*
	 * /platform/deliverability/ on the redesign (Dec 2026), in the security page's pattern: one question per
	 * section, answered in the first sentence so AI answers and the Markdown twin can quote it. Facts and
	 * their sources: $lib/data/deliverability. SEO data is unchanged from the old page (title, description,
	 * Open Graph title and JSON-LD); it changes only with the owner's OK.
	 */
	const seoTitle = 'Email Deliverability – Authentication Set Up for You';
	const metaDescription =
		'Email deliverability set up for you: guided SPF, DKIM and DMARC, automatic suppression, dedicated IPs with warm-up on request, and custom tracking domains.';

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
</script>

<Seo title="{seoTitle} | Lettr" description={metaDescription} ogTitle="Lettr — Deliverability" />

<svelte:head>
	{@html jsonLdScript(featurePageJsonLd({ path: '/platform/deliverability/', title: seoTitle, description: metaDescription }))}
</svelte:head>

{#snippet sectionHead(id: string, title: string, lead: string)}
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 {id} class="type-h2 m-0 text-surface">{title}</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">{lead}</p>
	</div>
{/snippet}

<section aria-labelledby="deliverability-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<h1 id="deliverability-title" class="m-0 flex flex-col items-start type-display text-surface">
			How your email gets delivered
			<span class="type-accent text-primary">and how we keep it that way.</span>
		</h1>
		<p class="-mt-2 max-w-[600px] type-lead text-surface">
			Lettr checks every sending domain before it sends, handles bounces for you, and tells you when a DNS record breaks.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('deliverability_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button
				size="lg"
				variant="secondary"
				href={sendingDomainsHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('deliverability_hero', 'Read the setup guide', sendingDomainsHref, 'secondary')}
			>
				Read the setup guide
				<ArrowUpRightIcon aria-hidden="true" />
				<span class="sr-only">(opens in a new tab)</span>
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">Run by the team behind Ecomail (since 2014), Topol and DMARCeye.</p>
	</div>
</section>

<!-- The shield and the facts side by side, like the security page's EU mark and facts. -->
<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
	<div class="relative flex min-h-64 flex-col justify-end overflow-hidden bg-plum-raised p-6 md:col-span-5 md:p-8" aria-hidden="true" data-markdown="skip">
		<img
			src="/home/art/card-shield.png"
			alt=""
			width="72"
			height="72"
			class="absolute inset-0 m-auto size-48 -translate-y-6 [image-rendering:pixelated] lg:size-60"
		/>
		<p class="type-h5 relative m-0 text-white">Checked before the first email goes out.</p>
	</div>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-7 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<!-- A table, not a list, so the Markdown twin keeps each fact on one quotable row. -->
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each deliverabilityFacts as fact (fact.term)}
					<tr class="border-t border-hairline first:border-t-0">
						<th scope="row" class="w-[120px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
						<td class="py-3 align-top text-surface">{fact.value}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>

<section aria-labelledby="dns-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'dns-heading',
		'What do I add to my DNS?',
		'Three records on a root domain: SPF, DKIM and DMARC. A subdomain swaps SPF for a bounce CNAME. On Cloudflare, Domain Connect adds them in one click.'
	)}
	<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
		<div class="flex min-w-0 flex-col justify-center bg-plum p-6 md:col-span-7 md:p-10" data-markdown="skip">
			<DomainRecordsPreview />
		</div>
		<div class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
			<ul class="m-0 flex list-none flex-col gap-5 p-0">
				{#each recordRoles as role (role.type)}
					<li class="flex flex-col gap-1 border-t border-hairline pt-4 first:border-t-0 first:pt-0">
						<h3 class="type-h6 m-0 text-surface">{role.type}</h3>
						<p class="m-0 text-base leading-[1.6] text-subtle">{role.body}</p>
					</li>
				{/each}
			</ul>
			<p class="m-0 text-sm text-subtle">Verification usually takes a few minutes and can take up to 48 hours.</p>
			<a href={sendingDomainsHref} target="_blank" rel="noopener noreferrer" class="{textLink} mt-auto">Sending domains in the docs</a>
		</div>
	</div>
</section>

<section aria-labelledby="approval-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'approval-heading',
		'Who can send through Lettr?',
		'Only domains that pass a check. It keeps spammers off the IPs you share with other senders.'
	)}
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each approvalSteps as step, i (step.title)}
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

<section aria-labelledby="bounces-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'bounces-heading',
		'What happens when an email bounces?',
		'Soft bounces are retried. Hard bounces, complaints and unsubscribes go on your team’s suppression list, so Lettr stops sending to those addresses.'
	)}
	<!-- A real table from md up; on phones each row stacks into a block, so no column hides off-screen. -->
	<div class="bg-white">
		<table class="block w-full border-collapse text-left md:table">
			<thead class="hidden md:table-header-group">
				<tr class="text-sm text-subtle">
					<th scope="col" class="px-8 py-4 font-normal">When</th>
					<th scope="col" class="px-6 py-4 font-normal">Counts as</th>
					<th scope="col" class="py-4 pr-8 pl-6 font-normal">What Lettr does</th>
				</tr>
			</thead>
			<tbody class="block md:table-row-group">
				{#each suppressionRows as row (row.kind)}
					<tr class="block border-t border-hairline px-6 py-5 align-top first:border-t-0 md:table-row md:px-0 md:py-0 md:first:border-t">
						<th scope="row" class="block text-base font-normal text-surface md:table-cell md:px-8 md:py-4">{row.event}</th>
						<td class="block text-sm text-primary md:table-cell md:px-6 md:py-4 md:text-base">{row.kind}</td>
						<td class="mt-2 block text-sm leading-[1.6] text-subtle md:mt-0 md:table-cell md:py-4 md:pr-8 md:pl-6 md:text-base">{row.result}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<p class="m-0 max-w-measure text-sm text-subtle">
		Each team has its own suppression list. Search it by address in the dashboard and filter by reason or email type. A suppressed recipient counts
		toward the API response’s <code class="font-code">rejected</code> total.
	</p>
	<a href={bouncesHref} target="_blank" rel="noopener noreferrer" class={textLink}>Bounce codes in the docs</a>
</section>

<section aria-labelledby="separate-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'separate-heading',
		'How do I keep campaigns from hurting transactional email?',
		'Send each kind from its own subdomain. A complaint about a newsletter then never touches your password resets.'
	)}
	<PointCards cards={separationCards} columns={3} label="Keeping the two kinds apart" padded={false} />
</section>

<section aria-labelledby="ip-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'ip-heading',
		'Do I need a dedicated IP?',
		'Only with steady, high volume: a dedicated IP needs regular sending to keep its reputation. Until then, shared IPs are the safer start.'
	)}
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-2">
		{#each ipOptions as option (option.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<span class="text-sm text-primary">{option.plans}</span>
				<h3 class="type-h4 m-0 text-surface">{option.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{option.body}</p>
			</li>
		{/each}
	</ul>
	<div class="flex flex-wrap gap-x-8 gap-y-3">
		<a href="/blog/how-to-warm-up-a-sending-domain/" class={textLink}>How to warm up a new domain</a>
		<a href="/pricing/" class={textLink}>Compare plans</a>
	</div>
</section>

<section aria-labelledby="alerts-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'alerts-heading',
		'How will I know when something breaks?',
		'Lettr checks every verified domain’s DNS once a day and tells you when a record stops working.'
	)}
	<ul class="m-0 grid list-none gap-x-8 gap-y-6 bg-white p-6 sm:grid-cols-2 md:p-8 lg:grid-cols-3">
		{#each alertFacts as fact (fact.title)}
			<li class="flex flex-col gap-1 border-t border-hairline pt-4">
				<h3 class="type-h6 m-0 text-surface">{fact.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{fact.body}</p>
			</li>
		{/each}
	</ul>
	<a href={alertsHref} target="_blank" rel="noopener noreferrer" class={textLink}>Alerts in the docs</a>
</section>

<section aria-labelledby="watch-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'watch-heading',
		'Which numbers should I watch?',
		'Three rates show when a list or a domain needs attention. Lettr’s docs mark these as the lines to stay under.'
	)}
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each watchRates as rate (rate.label)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary">{rate.value}</span>
				<span class="text-base leading-[1.6] text-subtle">{rate.label}</span>
			</li>
		{/each}
	</ul>
	<a href="/platform/analytics/" class={textLink}>Where to see them: analytics and logs</a>
</section>

<section aria-labelledby="team-heading" class="section-y">
	<div class="flex flex-col gap-8 bg-surface p-6 md:flex-row md:items-end md:justify-between md:p-10">
		<div class="flex flex-col gap-3 md:gap-4">
			<h2 id="team-heading" class="type-h2 m-0 max-w-[640px] text-white">Who looks after it?</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">
				The team behind Ecomail, which has sent email since 2014, and DMARCeye, a DMARC monitoring tool.
			</p>
		</div>
		<div class="flex shrink-0 flex-col gap-3 sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('deliverability_team', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button size="lg" variant="ghost" href={salesHref} onclick={() => trackCta('deliverability_team', 'Talk to the team', salesHref, 'secondary')}>
				Talk to the team
			</Button>
		</div>
	</div>
</section>

<section aria-labelledby="reads-heading" class="section-y flex flex-col gap-10">
	<h2 id="reads-heading" class="type-h2 m-0 text-surface">Read the details.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each deliverabilityReads as link (link.href)}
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

<FaqSection items={deliverabilityFaqs} heading="Deliverability questions." placement="deliverability" />
