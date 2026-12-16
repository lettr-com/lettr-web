<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import ArrowUpRightIcon from 'phosphor-svelte/lib/ArrowUpRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import LanguageMatcher from '$lib/components/multilingual/LanguageMatcher.svelte';
	import ReviewPanelPreview from '$lib/components/multilingual/ReviewPanelPreview.svelte';
	import RoutingPreview from '$lib/components/multilingual/RoutingPreview.svelte';
	import SenderPreview from '$lib/components/multilingual/SenderPreview.svelte';
	import {
		mlcContactHref,
		mlcDocsHref,
		mlcFacts,
		mlcFaqs,
		mlcLimits,
		mlcReads,
		mlcResultsHref,
		mlcSetupHref,
		mlcSteps,
		recipientParts
	} from '$lib/data/multilingual';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { featurePageJsonLd } from '$lib/utils/pageJsonLd';

	/*
	 * /platform/multilingual-campaigns/ on the redesign (Dec 2026). The hero follows /smtp-relay/microsoft-365/:
	 * copy on the page background, then the routing diagram alone in a plum band. Then one question per
	 * section, answered first. Facts and sources: $lib/data/multilingual. Mockups are data-markdown="skip".
	 * SEO data is unchanged from the old page (FeaturePageLayout gave it the "Lettr — Multilingual Campaigns"
	 * OG title); it changes only with the owner's OK.
	 */
	const seoTitle = 'Multilingual Email Campaigns';
	const metaDescription =
		'Send one email campaign in several languages. Each contact gets the version in their language, with a per-language subject, sender, and footer.';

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

	const stepArt = ['card-document', 'card-badge', 'card-megaphone'];
	const lookupOrder = ['communication_language', 'communication_lang', 'language', 'lang', 'locale'];
</script>

<Seo title="{seoTitle} | Lettr" description={metaDescription} ogTitle="Lettr — Multilingual Campaigns" />

<svelte:head>
	{@html jsonLdScript(featurePageJsonLd({ path: '/platform/multilingual-campaigns/', title: seoTitle, description: metaDescription }))}
</svelte:head>

{#snippet sectionHead(id: string, title: string, lead: string)}
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 {id} class="type-h2 m-0 text-surface">{title}</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">{lead}</p>
	</div>
{/snippet}

<!-- The hero is copy only; the diagram gets its own plum band below, as on the Microsoft 365 page. -->
<section aria-labelledby="mlc-title" class="pt-page pb-16 md:pb-24">
	<div class="flex flex-col items-start gap-6">
		<h1 id="mlc-title" class="m-0 flex flex-col items-start type-display text-surface">
			One campaign.
			<span class="type-accent text-primary">Every contact's language.</span>
		</h1>
		<p class="-mt-2 max-w-[640px] type-lead text-surface">
			Add languages to one template and send one campaign. Each contact gets the version in their language, with its own
			subject, sender, unsubscribe footer and preference page. No copied campaigns, no segment per language.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
			<Button size="lg" href={registerHref} onclick={() => trackCta('mlc_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button
				size="lg"
				variant="secondary"
				href={mlcDocsHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('mlc_hero', 'Setup in the docs', mlcDocsHref, 'secondary')}
			>
				Setup in the docs
				<ArrowUpRightIcon aria-hidden="true" />
				<span class="sr-only">(opens in a new tab)</span>
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">Free up to 500 contacts, multilingual included. No card.</p>
	</div>
</section>

<!-- The diagram alone on plum, edge to edge of the page frame. -->
<div
	class="-mx-6 flex justify-center bg-plum px-4 py-12 select-none sm:px-10 sm:py-16 md:py-24"
	role="img"
	aria-label="One scheduled campaign in English, German and French routed to three contacts: Tom gets the English email, Lena the German one with a German subject and sender, Camille the French one"
	data-markdown="skip"
>
	<div class="w-full max-w-[880px]" aria-hidden="true"><RoutingPreview /></div>
</div>

<section aria-labelledby="facts-heading" class="mt-16 grid grid-cols-1 gap-6 bg-white p-6 md:mt-24 md:grid-cols-12 md:gap-10 md:p-10">
	<h2 id="facts-heading" class="type-h3 m-0 text-surface md:col-span-4">At a glance.</h2>
	<!-- A table, not a list, so the Markdown twin keeps each fact on one quotable row. -->
	<table class="w-full border-collapse text-left text-sm md:col-span-8">
		<tbody>
			{#each mlcFacts as fact (fact.term)}
				<tr class="border-t border-hairline first:border-t-0">
					<th scope="row" class="w-[136px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
					<td class="py-3 align-top text-surface">{fact.value}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>

<section aria-labelledby="setup-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'setup-heading',
		'How do I set it up?',
		'Add languages to a template, tell Lettr where each contact’s language lives, and send once. A campaign is multilingual as soon as its template is.'
	)}
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each mlcSteps as step, i (step.title)}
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
	<a href={mlcSetupHref} target="_blank" rel="noopener noreferrer" class={textLink}>Campaign setup in the docs</a>
</section>

<section aria-labelledby="match-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'match-heading',
		'Which language does each contact get?',
		'The one in their language property. de_AT, Deutsch and German all get the German version, and anything Lettr can’t match gets the primary language.'
	)}
	<div class="grid grid-cols-1 gap-2 lg:grid-cols-12">
		<div class="flex flex-col gap-8 bg-white p-6 md:p-8 lg:col-span-5">
			<div class="flex flex-col gap-2">
				<h3 class="type-h5 m-0 text-surface">Where Lettr looks</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">
					The property you mark as the communication language. Without one, the first of these names that holds a value:
				</p>
				<ol class="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0">
					{#each lookupOrder as name (name)}
						<li><code class="inline-block bg-background px-2 py-1 font-code text-sm text-surface">{name}</code></li>
					{/each}
				</ol>
			</div>
			<div class="flex flex-col gap-2 border-t border-hairline pt-6">
				<h3 class="type-h5 m-0 text-surface">When nothing matches</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">
					An empty value, a typo like germn, or a language the template doesn’t have: the contact gets the primary language. Nobody
					is skipped.
				</p>
			</div>
			<a href={mlcContactHref} target="_blank" rel="noopener noreferrer" class={textLink}>Every accepted spelling in the docs</a>
		</div>
		<div class="flex items-center bg-plum-raised p-4 sm:p-8 lg:col-span-7" data-markdown="skip">
			<div class="w-full">
				<LanguageMatcher />
			</div>
		</div>
	</div>
</section>

<section aria-labelledby="review-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'review-heading',
		'Can I check who gets what before it goes out?',
		'Yes. Review & Send shows how many people get each language, the subject and sender each uses, and why anyone falls back.'
	)}
	<div class="grid grid-cols-1 gap-2 lg:grid-cols-12">
		<div class="flex min-w-0 items-center bg-plum-raised p-4 sm:p-8 lg:col-span-8" data-markdown="skip">
			<div
				class="w-full min-w-0 select-none"
				role="img"
				aria-label="The Multi-language send panel: 2,418 recipients get English, 1,906 German and 731 French, each with its subject and sender, and 312 fall back to English because they have no value or an unmatched one"
			>
				<ReviewPanelPreview />
			</div>
		</div>
		<div class="flex flex-col bg-white lg:col-span-4">
			<div class="flex flex-col gap-2 p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">A test in each language</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">
					The test email box has a language picker. Each test uses that language’s content, subject and sender, footer included.
				</p>
			</div>
			<div class="flex flex-col gap-2 border-t border-hairline p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">Locked when you schedule</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">
					Lettr saves a copy of every language when the campaign is scheduled or started. Editing the template later doesn’t change
					what goes out.
				</p>
			</div>
		</div>
	</div>
	<a href={mlcResultsHref} target="_blank" rel="noopener noreferrer" class={textLink}>Sending and results in the docs</a>
</section>

<section aria-labelledby="sender-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'sender-heading',
		'Can the subject and sender change per language?',
		'Yes. Each language can have its own subject, from name, from email and reply-to. Leave a field empty and it uses the primary value.'
	)}
	<div class="grid grid-cols-1 gap-2 lg:grid-cols-12">
		<div class="flex min-w-0 items-center bg-plum-raised p-4 sm:p-8 lg:col-span-7" data-markdown="skip">
			<div
				class="w-full min-w-0 select-none"
				role="img"
				aria-label="Per-language subject and sender in Compose: German has its own subject and from email, and inherits the from name and reply-to"
			>
				<SenderPreview />
			</div>
		</div>
		<div class="flex flex-col justify-between gap-6 bg-white p-6 md:p-8 lg:col-span-5">
			<ul class="m-0 flex list-none flex-col gap-5 p-0">
				<li class="flex flex-col gap-1">
					<h3 class="type-h6 m-0 text-surface">Your own domains only</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">A language’s from email uses one of your verified sending domains, like the primary one.</p>
				</li>
				<li class="flex flex-col gap-1 border-t border-hairline pt-4">
					<h3 class="type-h6 m-0 text-surface">Translated with AI, if you like</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">
						The editor translates one block, one language or every language at once, and keeps styling and merge tags.
					</p>
				</li>
			</ul>
			<a href="/platform/templates/" class={textLink}>The visual editor</a>
		</div>
	</div>
</section>

<section aria-labelledby="gets-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'gets-heading',
		'What does the recipient see in their language?',
		'Everything Lettr adds to the email, not just your content. It’s recorded per recipient when the email is sent.'
	)}
	<ul class="m-0 grid list-none gap-x-8 gap-y-6 bg-white p-6 sm:grid-cols-2 md:p-8 lg:grid-cols-3">
		{#each recipientParts as part (part.title)}
			<li class="flex flex-col gap-1 border-t border-hairline pt-4">
				<h3 class="type-h6 m-0 text-surface">{part.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{part.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="limits-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('limits-heading', 'What should I know before relying on it?', 'Three things it doesn’t do, so they don’t surprise you.')}
	<div class="grid grid-cols-1 gap-8 bg-surface p-6 md:grid-cols-3 md:p-8">
		{#each mlcLimits as limit (limit.title)}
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
			<h2 id="start-heading" class="type-h2 m-0 max-w-[640px] text-white">Send it once, in every language.</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">Free up to 500 contacts, multilingual included. No card.</p>
		</div>
		<div class="flex shrink-0 flex-col gap-3 sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('mlc_closing', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button size="lg" variant="ghost" href="/pricing/" onclick={() => trackCta('mlc_closing', 'See pricing', '/pricing/', 'secondary')}>
				See pricing
			</Button>
		</div>
	</div>
</section>

<section aria-labelledby="reads-heading" class="section-y flex flex-col gap-10">
	<h2 id="reads-heading" class="type-h2 m-0 text-surface">Read the details.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each mlcReads as link (link.href)}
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

<FaqSection items={mlcFaqs} heading="Multilingual questions." placement="multilingual" />
