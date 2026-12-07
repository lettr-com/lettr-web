<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import ArrowUpRightIcon from 'phosphor-svelte/lib/ArrowUpRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import TemplateEditorPreview from '$lib/components/TemplateEditorPreview.svelte';
	import CodeSwitcher from '$lib/components/home/CodeSwitcher.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { topolCompanies } from '$lib/data/company';
	import {
		editorFeatures,
		mergeTags,
		templateFacts,
		templateFaqs,
		templateLanguageHref,
		templateReads,
		templatesDocsHref,
		versionSteps,
		versionsHref,
		whereCards
	} from '$lib/data/templates';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { featurePageJsonLd } from '$lib/utils/pageJsonLd';
	import type { PageProps } from './$types';

	/*
	 * /platform/templates/ on the redesign (Dec 2026): the email marketing page's hero (the editor rising
	 * from the bottom of a dark band, here plum for the editor both lanes share), then one question per
	 * section, answered first. Facts and sources: $lib/data/templates. SEO data is unchanged from the old
	 * page (title, description, Open Graph title and JSON-LD); it changes only with the owner's OK.
	 */
	let { data }: PageProps = $props();

	const seoTitle = 'Email Template Builder – No-Code, Drag and Drop';
	const metaDescription =
		'Best-in-class drag-and-drop email editor powered by Topol. Your team designs, edits, and manages templates — no dev tickets required.';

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

<Seo title="{seoTitle} | Lettr" description={metaDescription} ogTitle="Lettr — Visual Editor" />

<svelte:head>
	{@html jsonLdScript(featurePageJsonLd({ path: '/platform/templates/', title: seoTitle, description: metaDescription }))}
</svelte:head>

{#snippet sectionHead(id: string, title: string, lead: string)}
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 {id} class="type-h2 m-0 text-surface">{title}</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">{lead}</p>
	</div>
{/snippet}

<section aria-labelledby="templates-title" class="relative overflow-hidden bleed bg-plum pt-page">
	<div class="relative mx-auto flex max-w-page flex-col px-6">
		<div class="flex flex-col items-start gap-6">
			<h1 id="templates-title" class="m-0 flex flex-col items-start type-display text-white">
				Developers wire it once.
				<span class="type-accent text-primary-outline">Your team edits every template.</span>
			</h1>
			<p class="-mt-2 max-w-[600px] type-lead text-white/80">
				Templates live in Lettr, built in Topol’s drag-and-drop editor. Your code sends them by name with merge tags, so copy and
				layout change without a deploy.
			</p>
			<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
				<Button size="lg" href={registerHref} onclick={() => trackCta('templates_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
				<Button
					size="lg"
					variant="ghost"
					href={templatesDocsHref}
					target="_blank"
					rel="noopener noreferrer"
					onclick={() => trackCta('templates_hero', 'Templates in the docs', templatesDocsHref, 'secondary')}
				>
					Templates in the docs
					<ArrowUpRightIcon aria-hidden="true" />
					<span class="sr-only">(opens in a new tab)</span>
				</Button>
			</div>
			<p class="m-0 text-sm text-white/60">The editor from Topol, used by {topolCompanies} companies.</p>
		</div>
		<!-- Cropped through the editor at every width, never through a line of text, like the email marketing hero. -->
		<div class="mt-12 h-[360px] overflow-hidden sm:h-[420px] md:mt-16">
			<div class="w-full select-none" role="img" aria-label="Preview of the Lettr template editor: a welcome email template with a first-name merge tag">
				<TemplateEditorPreview />
			</div>
		</div>
	</div>
</section>

<!-- The request and the facts side by side, like the email API page. -->
<div class="mt-2 grid grid-cols-1 gap-2 md:grid-cols-12">
	<section aria-labelledby="request-heading" class="flex min-w-0 flex-col gap-8 bg-surface py-6 pl-6 md:col-span-7 md:py-8 md:pl-8">
		<h2 id="request-heading" class="type-h3 m-0 text-white">One call sends it.</h2>
		<div class="flex min-w-0 flex-1 items-center">
			<div class="w-full min-w-0">
				<CodeSwitcher tabs={data.sendTabs} label="Send a template" />
			</div>
		</div>
	</section>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<!-- A table, not a list, so the Markdown twin keeps each fact on one quotable row. -->
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each templateFacts as fact (fact.term)}
					<tr class="border-t border-hairline first:border-t-0">
						<th scope="row" class="w-[112px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
						<td class="py-3 align-top text-surface">{fact.value}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>

<section aria-labelledby="team-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'team-heading',
		'What can your team change without a developer?',
		'Copy, images, layout and every shared header or footer. Developers only choose which template a send uses.'
	)}
	<ul class="m-0 grid list-none gap-x-8 gap-y-6 bg-white p-6 sm:grid-cols-2 md:p-8 lg:grid-cols-3">
		{#each editorFeatures as feature (feature.title)}
			<li class="flex flex-col gap-1 border-t border-hairline pt-4">
				<h3 class="type-h6 m-0 text-surface">{feature.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{feature.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="tags-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'tags-heading',
		'How do merge tags work?',
		'Your code passes the data, the template decides where it goes. Double braces fill in a value; a few keywords add defaults, conditions and loops.'
	)}
	<!-- A real table from md up; on phones each row stacks, so the syntax never scrolls off-screen. -->
	<div class="bg-white">
		<table class="block w-full border-collapse text-left md:table">
			<thead class="hidden md:table-header-group">
				<tr class="text-sm text-subtle">
					<th scope="col" class="px-8 py-4 font-normal">In the template</th>
					<th scope="col" class="py-4 pr-8 pl-6 font-normal">What it does</th>
				</tr>
			</thead>
			<tbody class="block md:table-row-group">
				{#each mergeTags as tag (tag.syntax)}
					<tr class="block border-t border-hairline px-6 py-5 align-top first:border-t-0 md:table-row md:px-0 md:py-0 md:first:border-t">
						<th scope="row" class="block font-normal md:table-cell md:px-8 md:py-4 md:whitespace-nowrap">
							<code class="font-code text-sm text-primary">{tag.syntax}</code>
						</th>
						<td class="mt-2 block text-base leading-[1.6] text-subtle md:mt-0 md:table-cell md:py-4 md:pr-8 md:pl-6">{tag.body}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<p class="m-0 max-w-measure text-sm text-subtle">
		Keep <code class="font-code">https://</code> written in the template: a whole URL in one merge tag gets encoded and breaks the link.
	</p>
	<a href={templateLanguageHref} target="_blank" rel="noopener noreferrer" class={textLink}>Template language in the docs</a>
</section>

<section aria-labelledby="versions-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'versions-heading',
		'What happens when someone changes a template?',
		'Nothing goes live until they publish. Every manual save is a version, and your code keeps sending the published one.'
	)}
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each versionSteps as step, i (step.title)}
			<li class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary" aria-hidden="true">{i + 1}</span>
				<div class="flex flex-col gap-2">
					<h3 class="type-h5 m-0 text-surface">{step.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{step.body}</p>
				</div>
			</li>
		{/each}
	</ol>
	<p class="m-0 max-w-measure text-sm text-subtle">Templates created or updated through the API are published right away.</p>
	<a href={versionsHref} target="_blank" rel="noopener noreferrer" class={textLink}>Versions in the docs</a>
</section>

<section aria-labelledby="languages-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'languages-heading',
		'Can one template speak several languages?',
		'Yes. Add languages to a template and translate them with AI. Layout and styling stay shared, and any block you haven’t translated falls back to the primary language.'
	)}
	<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
		<div class="flex flex-col justify-between gap-6 bg-white p-6 md:col-span-7 md:p-8">
			<ul class="m-0 flex list-none flex-col gap-5 p-0">
				<li class="flex flex-col gap-1 border-t border-hairline pt-4 first:border-t-0 first:pt-0">
					<h3 class="type-h6 m-0 text-surface">Campaigns</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">Each contact gets the version in their language.</p>
				</li>
				<li class="flex flex-col gap-1 border-t border-hairline pt-4">
					<h3 class="type-h6 m-0 text-surface">API sends</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">A send by slug uses the primary language.</p>
				</li>
			</ul>
			<a href="/platform/multilingual-campaigns/" class={textLink}>Multilingual campaigns</a>
		</div>
		<div class="flex flex-col justify-between gap-6 bg-surface p-6 md:col-span-5 md:p-8">
			<div class="flex flex-col gap-2">
				<h3 class="type-h5 m-0 text-white">Ask Adamko.</h3>
				<p class="m-0 text-base leading-[1.6] text-white/75">
					The assistant in the app drafts a template from a description, or checks one for broken merge tags before you
					publish.
				</p>
			</div>
			<a href="/blog/meet-adamko/" class="self-start text-sm text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">Meet Adamko</a>
		</div>
	</div>
</section>

<section aria-labelledby="where-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead(
		'where-heading',
		'Where can I send templates from?',
		'From your code and your AI tools. Each template is for transactional email or for campaigns, and you can copy it to the other side.'
	)}
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each whereCards as card (card.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<span class="text-sm {card.status === 'Yes' ? 'text-live' : 'text-subtle'}">{card.status}</span>
				<h3 class="type-h4 m-0 text-surface">{card.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{card.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="start-heading" class="section-y">
	<div class="flex flex-col gap-8 bg-plum p-6 md:flex-row md:items-end md:justify-between md:p-10">
		<div class="flex flex-col gap-3 md:gap-4">
			<h2 id="start-heading" class="type-h2 m-0 max-w-[640px] text-white">Hand the copy to your team.</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">Free up to 3,000 emails a month, no card. The editor is on every plan.</p>
		</div>
		<div class="flex shrink-0 flex-col gap-3 sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('templates_closing', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button size="lg" variant="ghost" href="/pricing/" onclick={() => trackCta('templates_closing', 'See pricing', '/pricing/', 'secondary')}>
				See pricing
			</Button>
		</div>
	</div>
</section>

<section aria-labelledby="reads-heading" class="section-y flex flex-col gap-10">
	<h2 id="reads-heading" class="type-h2 m-0 text-surface">Read the details.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each templateReads as link (link.href)}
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

<FaqSection items={templateFaqs} heading="Template questions." placement="templates" />
