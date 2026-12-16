<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import ArrowUpRightIcon from 'phosphor-svelte/lib/ArrowUpRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import SandboxFlowPreview from '$lib/components/sandbox/SandboxFlowPreview.svelte';
	import {
		inboundSandboxHref,
		safeguards,
		sandboxDocsHref,
		sandboxFacts,
		sandboxFaqs,
		sandboxLimits,
		sandboxReads,
		sandboxSteps,
		testEmailsHref,
		testMatrix,
		whereToLook
	} from '$lib/data/sandbox';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { featurePageJsonLd } from '$lib/utils/pageJsonLd';

	/*
	 * /platform/sandbox/ (new, Dec 2026), from growth's brief docs/growth/pages/sandbox-testing.md: sandbox keys
	 * as the way staging and CI can never email a customer. Layout as /platform/multilingual-campaigns/: copy on
	 * the page background, the picture alone in a plum band, then one question per section. Facts and sources:
	 * $lib/data/sandbox. Title, description and OG title: growth's proposal, approved by the owner on 16 Dec 2026.
	 */
	const path = '/platform/sandbox/';
	const seoTitle = 'Email sandbox for dev and staging';
	const metaDescription =
		'Sandbox API keys send every test email to you, never to a customer. Free, no domain needed, works over API, SMTP and MCP.';

	// FaqSection adds the FAQPage JSON-LD itself.
	const structuredData = featurePageJsonLd({ path, title: seoTitle, description: metaDescription });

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
	const stepArt = ['card-padlock', 'card-document', 'card-envelope'];
</script>

<Seo title="{seoTitle} | Lettr" description={metaDescription} ogTitle="Lettr · Sandbox keys" />

<svelte:head>
	{@html jsonLdScript(structuredData)}
</svelte:head>

{#snippet sectionHead(id: string, title: string, lead: string)}
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 {id} class="type-h2 m-0 text-surface">{title}</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">{lead}</p>
	</div>
{/snippet}

<section aria-labelledby="sandbox-title" class="pt-page pb-16 md:pb-24">
	<div class="flex flex-col items-start gap-6">
		<h1 id="sandbox-title" class="m-0 flex flex-col items-start type-display text-surface">
			Test real email
			<span class="type-accent text-primary">without emailing real people.</span>
		</h1>
		<p class="-mt-2 max-w-[640px] type-lead text-surface">
			Sandbox keys send every email to you, from a ready-made domain, for free. Use them in development, staging and CI, so a
			test run can never reach a customer.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
			<Button size="lg" href={registerHref} onclick={() => trackCta('sandbox_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button
				size="lg"
				variant="secondary"
				href={sandboxDocsHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('sandbox_hero', 'Sandbox docs', sandboxDocsHref, 'secondary')}
			>
				Sandbox docs
				<ArrowUpRightIcon aria-hidden="true" />
				<span class="sr-only">(opens in a new tab)</span>
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">Sandbox sends are free and don’t count toward your plan.</p>
	</div>
</section>

<div
	class="-mx-6 flex justify-center bg-plum px-4 py-12 select-none sm:px-10 sm:py-16 md:py-24"
	role="img"
	aria-label="A request made with a sandbox key, addressed to olivia.hart@gmail.com with finance@hartstudio.co in cc, arrives once in the developer's own inbox from noreply@dev.uselettr.com. Both customer inboxes stay empty."
	data-markdown="skip"
>
	<div class="w-full max-w-[920px]" aria-hidden="true"><SandboxFlowPreview /></div>
</div>

<section aria-labelledby="facts-heading" class="mt-16 grid grid-cols-1 gap-6 bg-white p-6 md:mt-24 md:grid-cols-12 md:gap-10 md:p-10">
	<h2 id="facts-heading" class="type-h3 m-0 text-surface md:col-span-4">At a glance.</h2>
	<!-- A table, not a list, so the Markdown twin keeps each fact on one quotable row. -->
	<table class="w-full border-collapse text-left text-sm md:col-span-8">
		<tbody>
			{#each sandboxFacts as fact (fact.term)}
				<tr class="border-t border-hairline first:border-t-0">
					<th scope="row" class="w-[112px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
					<td class="py-3 align-top text-surface">{fact.value}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>

<section aria-labelledby="setup-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'setup-heading',
		'How do I use it?',
		'Give every environment except production a sandbox key. Staging and production then differ by one variable, not by a flag in your code.'
	)}
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each sandboxSteps as step, i (step.title)}
			<li class="flex flex-col bg-white">
				<div class="relative h-44 bg-plum-raised md:h-52" aria-hidden="true" data-markdown="skip">
					<img src="/home/art/{stepArt[i]}.png" alt="" width="72" height="72" loading="lazy" class="absolute inset-0 m-auto size-36 [image-rendering:pixelated] md:size-40" />
				</div>
				<div class="flex flex-col gap-2 p-6 md:p-8">
					<span class="text-sm text-primary">{`Step ${i + 1}`}</span>
					<h3 class="type-h4 m-0 text-surface">{step.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{step.body}</p>
				</div>
			</li>
		{/each}
	</ol>
	<pre class="m-0 overflow-x-auto bg-surface px-6 py-5 font-code text-sm leading-[1.7] text-white md:px-8"><code><span class="text-white/50"># .env.staging</span>
LETTR_API_KEY=lttr_sandbox_…

<span class="text-white/50"># .env.production</span>
LETTR_API_KEY=lttr_…</code></pre>
</section>

<section aria-labelledby="safe-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'safe-heading',
		'Can it reach a customer by mistake?',
		'No. The redirect happens inside Lettr, not in your code, so a wrong address in a test can’t get through.'
	)}
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each safeguards as item (item.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">{item.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{item.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="look-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('look-heading', 'Where do I see what was sent?', 'In your own inbox first. The dashboard keeps the rest.')}
	<ul class="m-0 grid list-none gap-x-8 gap-y-6 bg-white p-6 md:grid-cols-3 md:p-8">
		{#each whereToLook as item (item.title)}
			<li class="flex flex-col gap-1 border-t border-hairline pt-4">
				<h3 class="type-h6 m-0 text-surface">{item.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{item.body}</p>
			</li>
		{/each}
	</ul>
	<a href={inboundSandboxHref} target="_blank" rel="noopener noreferrer" class={textLink}>The inbound sandbox in the docs</a>
</section>

<section aria-labelledby="which-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'which-heading',
		'Which tool for which test?',
		'A sandbox key is for the runs that hit the real API. Keep your fakes and local tools for the rest.'
	)}
	<!-- A real table from md up; on phones each row stacks. -->
	<div class="bg-white">
		<table class="block w-full border-collapse text-left md:table">
			<thead class="hidden md:table-header-group">
				<tr class="text-sm text-subtle">
					<th scope="col" class="px-8 py-4 font-normal">When you’re testing</th>
					<th scope="col" class="py-4 pr-6 pl-6 font-normal">Use</th>
					<th scope="col" class="py-4 pr-8 pl-6 font-normal">Why</th>
				</tr>
			</thead>
			<tbody class="block md:table-row-group">
				{#each testMatrix as row (row.when)}
					<tr class="block border-t border-hairline px-6 py-5 align-top first:border-t-0 md:table-row md:px-0 md:py-0 md:first:border-t">
						<th scope="row" class="block text-base font-normal text-surface md:table-cell md:px-8 md:py-4">{row.when}</th>
						<td class="mt-1 block text-base md:mt-0 md:table-cell md:px-6 md:py-4 {row.use.startsWith('A Lettr') ? 'text-primary' : 'text-surface'}">{row.use}</td>
						<td class="mt-1 block text-base leading-[1.6] text-subtle md:mt-0 md:table-cell md:py-4 md:pr-8 md:pl-6">{row.why}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<a href={testEmailsHref} target="_blank" rel="noopener noreferrer" class={textLink}>Test emails in the docs</a>
</section>

<section aria-labelledby="limits-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('limits-heading', 'What doesn’t it do?', 'Three limits worth knowing before you build on it.')}
	<div class="grid grid-cols-1 gap-8 bg-surface p-6 md:grid-cols-3 md:p-8">
		{#each sandboxLimits as limit (limit.title)}
			<div class="flex flex-col gap-2 border-t border-white/10 pt-4 first:border-t-0 first:pt-0 md:border-t-0 md:pt-0">
				<h3 class="type-h5 m-0 text-white">{limit.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-white/75">{limit.body}</p>
			</div>
		{/each}
	</div>
</section>

<section aria-labelledby="start-heading" class="section-y">
	<div class="flex flex-col gap-8 bg-plum p-6 md:flex-row md:items-end md:justify-between md:p-10">
		<div class="flex flex-col gap-3 md:gap-4">
			<h2 id="start-heading" class="type-h2 m-0 max-w-[640px] text-white">Point staging at a sandbox key.</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">Free up to 3,000 emails a month, no card. Sandbox sends don’t count.</p>
		</div>
		<div class="flex shrink-0 flex-col gap-3 sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('sandbox_closing', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button size="lg" variant="ghost" href="/pricing/" onclick={() => trackCta('sandbox_closing', 'See pricing', '/pricing/', 'secondary')}>
				See pricing
			</Button>
		</div>
	</div>
</section>

<section aria-labelledby="reads-heading" class="section-y flex flex-col gap-10">
	<h2 id="reads-heading" class="type-h2 m-0 text-surface">Read the details.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each sandboxReads as link (link.href)}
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

<FaqSection items={sandboxFaqs} heading="Sandbox questions." placement="sandbox" />
