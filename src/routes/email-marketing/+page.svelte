<script lang="ts">
	import { onMount } from 'svelte';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CampaignEditorPreview from '$lib/components/CampaignEditorPreview.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { contactPaths, editorParts, languagePoints, marketingFacts, marketingFaqs, notYet, priceTiers } from '$lib/data/emailMarketing';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';

	/*
	 * /email-marketing/ on the redesign system (Dec 2026), from the page matrix ("Change the copy, pick
	 * a segment, send. No ticket needed", honest scope) and the growth review of 2 Dec: pricing high,
	 * because "See pricing" is the most clicked button and /pricing/ the most common next page; the
	 * questions people search for (multilingual campaigns, campaigns from Claude or ChatGPT, both email
	 * types on one account) as sections and FAQ; automations, forms and A/B tests named as not there yet.
	 * Growth's section plan (2 Dec, approved by the owner): multilingual and Claude/ChatGPT as their own
 * questions near the top, an annotated editor instead of steps, a price strip instead of the
 * calculator, the six feature cards folded into the facts, no Topol banner.
 * Facts: $lib/data/emailMarketing. Both hero buttons keep the campaigns_hero placement.
	 * Owner review (2 Dec): green throughout, the hero on forest with the larger campaign editor peeking
 * from its bottom edge, and the facts as a horizontal card under it.
 * SEO data: the description is growth's wording, approved by the owner on 2 Dec 2026 (drops the
 * unbuilt "automations"); the title swaps its long dash for "|" (owner OK, same day); the JSON-LD name is unchanged.
	 */
	const metaDescription =
		'Run marketing campaigns from the same platform as your transactional email: drag-and-drop editor, contact lists, segments and multilingual sends.';

	// Campaigns are the green side of the brand (owner, 2 Dec 2026): sections set the primary tokens to
	// the campaign greens.
	const green =
		'--color-primary: var(--color-green); --color-primary-strong: var(--color-green); --color-primary-soft: var(--color-mint); --color-primary-outline: var(--color-mint-outline)';

	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant, destination_type: external ? 'external' : 'internal' });
		if (variant === 'primary') trackSignupClick(placement, href);
	}

	// The annotated editor (owner, 2 Dec 2026: numbers on the editor, each explained in a popover on
	// hover or focus, not a row of cards). Markers find their parts through the data-part hooks in
	// CampaignEditorPreview, so they follow the layout at any width. Phones, with no hover and the
	// sidebar hidden, get the plain list instead.
	// 'header' is the email's brand header: the synced section part 2 explains.
	const partKeys = ['blocks', 'header', 'languages', 'audience', 'send'];
	let walkthrough: HTMLElement | undefined = $state();
	let markers: { n: number; x: number; y: number; side: 'left' | 'right' }[] = $state([]);

	// The crop ends just under the email's button, wherever the copy wraps to at this width.
	let cropHeight = $state(732);

	function placeMarkers() {
		if (!walkthrough) return;
		const box = walkthrough.getBoundingClientRect();
		const end = walkthrough.querySelector('[data-crop-end]')?.getBoundingClientRect();
		if (end?.height) cropHeight = Math.round(end.bottom - box.top + 12);
		markers = partKeys.flatMap((key, i) => {
			const rect = walkthrough?.querySelector(`[data-part="${key}"]`)?.getBoundingClientRect();
			if (!rect || !rect.width) return [];
			// Beside the part, centred on it, so the marker never covers a label: on the right for the send
			// button (its left neighbour is Preview), on the left for the rest.
			const x = key === 'send' ? rect.right - box.left + 24 : rect.left - box.left - 28;
			// The popover opens towards the middle, so it never runs off the editor.
			const side = x > box.width * 0.55 ? 'left' : 'right';
			return [{ n: i + 1, x, y: rect.top - box.top + rect.height / 2, side }];
		});
	}

	onMount(() => {
		placeMarkers();
		const observer = new ResizeObserver(placeMarkers);
		if (walkthrough) observer.observe(walkthrough);
		return () => observer.disconnect();
	});

	const languageVersions = [
		{ lang: 'EN', subject: 'Three things we shipped in March', count: '5,120 contacts' },
		{ lang: 'DE', subject: 'Drei Neuerungen im März', count: '2,310 contacts' },
		{ lang: 'FR', subject: 'Trois nouveautés en mars', count: '1,178 contacts' }
	];

	const oneAccount = [
		{
			art: 'card-lightning-green',
			title: 'Password resets never wait',
			body: 'Campaigns go through their own queue, so password resets don’t line up behind a big send.',
			href: '/email-api/',
			link: 'Email API'
		},
		{
			art: 'card-shield-green',
			title: 'Reputations kept apart',
			body: 'Send campaigns from their own subdomain, like news.yourapp.com, so a newsletter never touches the domain your app sends from.',
			href: '/platform/deliverability/',
			link: 'Deliverability'
		},
		{
			art: 'card-megaphone',
			title: 'What SaaS teams send',
			body: 'Product updates, changelog emails, feature announcements and newsletters, next to the receipts and resets your app already sends.',
			href: '/pricing/',
			link: 'One invoice for both'
		}
	];

	const related = [
		{ href: '/platform/templates/', title: 'Visual editor', body: 'The drag-and-drop editor your campaigns are built in.' },
		{ href: '/platform/multilingual-campaigns/', title: 'Multilingual campaigns', body: 'Send one campaign in every contact’s language.' },
		{ href: '/platform/analytics/', title: 'Analytics and logs', body: 'Delivery and engagement for every email you send.' },
		{ href: '/platform/mcp/', title: 'MCP server', body: 'Run Lettr from Claude, ChatGPT or Cursor.' },
		{ href: '/compare/mailerlite-alternatives/', title: 'MailerLite alternatives', body: 'Five tools compared for teams that also send from their app.' },
		{ href: '/pricing/', title: 'Pricing', body: 'Emails per send, campaigns per stored contact, one invoice.' }
	];
</script>

<!-- The card illustration: one green dithered sprite on the forest panel, as on the homepage cards. -->
{#snippet art(name: string)}
	<div class="relative h-40 bg-[#00301a] md:h-44" aria-hidden="true">
		<img src="/home/art/{name}.png" alt="" width="72" height="72" loading="lazy" class="absolute inset-0 m-auto size-36 [image-rendering:pixelated]" />
	</div>
{/snippet}

<Seo
	title="Email Marketing & Campaigns | Lettr"
	description={metaDescription}
	ogDescription="Run marketing campaigns from the same platform that sends your transactional email."
/>

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: '/email-marketing/',
			name: 'Email Marketing & Campaigns',
			description: metaDescription
		})
	)}
</svelte:head>

<!-- The hero as a full-width forest band (owner, 2 Dec 2026: dark ground, the homepage's bright
     marketing green for the accents), from right under the navigation, with the campaign editor rising
     from its bottom edge, cropped by it. The green button keeps white text (owner: it reads more
     naturally than dark text, despite the lower measured contrast). -->
<section aria-labelledby="marketing-title" class="relative overflow-hidden bleed bg-forest pt-page" style={green}>
	<!-- The marketing mark from the homepage's Marketing card, huge and faint in the empty right half,
	     behind the editor (owner, 2 Dec 2026). Hidden on phones, where it would sit behind the copy. -->
	<svg
		viewBox="-67 -67 150 150"
		class="pointer-events-none absolute top-24 left-1/2 hidden size-[640px] translate-x-[8%] opacity-[0.14] md:block lg:size-[760px]"
		aria-hidden="true"
	>
		<path
			d="M8 45.5L-29.5 83-67 45.5-29.5 8 8 45.5ZM83 45.5L45.5 83 8 45.5 45.5 8 83 45.5ZM8-29.5L-29.5 8-67-29.5-29.5-67 8-29.5ZM83-29.5L45.5 8 8-29.5 45.5-67 83-29.5Z"
			fill="var(--color-green)"
		/>
	</svg>
	<div class="relative mx-auto flex max-w-page flex-col px-6">
		<div class="flex flex-col items-start gap-6">
			<h1 id="marketing-title" class="m-0 flex flex-col items-start type-display text-white">
				Email marketing for SaaS,
				<span class="type-accent text-green">sent by your team.</span>
			</h1>
			<p class="-mt-2 max-w-[600px] type-lead text-white/80">
				Lettr sends your product’s transactional email and your team’s campaigns from one account. Change the copy,
				pick a segment, send. No ticket for a developer.
			</p>
			<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
				<Button size="lg" href={registerHref} onclick={() => trackCta('campaigns_hero', 'Start free', registerHref, 'primary')}>
					Start free
				</Button>
				<Button size="lg" variant="ghost" href="#pricing" onclick={() => trackCta('campaigns_hero', 'See pricing', '#pricing', 'secondary')}>
					See pricing
				</Button>
			</div>
			<p class="m-0 text-sm text-white/60">500 contacts free, no card. Unlimited campaigns.</p>
		</div>
		<!-- Cropped through the product screenshot at every width, never through a line of text (owner); from sm
		     up at 317px, between two rows of blocks, the same cut as the editor walkthrough. -->
		<div class="mt-12 h-[290px] overflow-hidden sm:h-[317px] md:mt-16">
			<div class="w-full select-none" role="img" aria-label="Preview of the Lettr campaign editor: a product update for a segment, in three languages">
				<CampaignEditorPreview />
			</div>
		</div>
	</div>
</section>

<!-- The facts as one horizontal card under the hero. -->
<section aria-labelledby="facts-heading" class="mt-2 flex flex-col gap-6 bg-white p-6 md:p-8" style={green}>
	<h2 id="facts-heading" class="type-h4 m-0 text-surface">At a glance.</h2>
	<dl class="m-0 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
		{#each marketingFacts as fact (fact.term)}
			<div class="flex flex-col gap-1 border-t border-hairline pt-4">
				<dt class="text-sm text-subtle">{fact.term}</dt>
				<dd class="m-0 text-base leading-[1.5] text-surface">{fact.value}</dd>
			</div>
		{/each}
	</dl>
</section>

<!-- A price strip, not the calculator (growth, 2 Dec): marketers came for the per-contact price, and
     "See pricing" in the hero jumps here. Tiers come from the /pricing/ data. -->
<section id="pricing" aria-labelledby="price-heading" class="section-y flex scroll-mt-24 flex-col gap-10" style={green}>
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="price-heading" class="type-h2 m-0 text-surface">How much does email marketing cost?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Priced per stored contact, with unlimited campaigns. No card to start.</p>
	</div>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
		{#each priceTiers as tier (tier.contacts)}
			<li class="flex flex-col gap-1 bg-white p-6 md:p-8">
				<span class="type-h3 text-surface">{tier.price}</span>
				<span class="text-base text-subtle">{tier.contacts}</span>
			</li>
		{/each}
	</ul>
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<p class="m-0 text-sm text-subtle">Every stored contact counts, unsubscribed and bounced ones included. Plans go up to 40,000 contacts.</p>
		<a
			href="/pricing/"
			class="group inline-flex shrink-0 items-center gap-2 text-base text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
			onclick={() => trackCta('campaigns_pricing', 'Add transactional email', '/pricing/', 'secondary')}
		>
			Add transactional email on the same invoice
			<ArrowRightIcon size={16} class="text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
		</a>
	</div>
</section>

<!-- Multilingual campaigns: the strongest marketing search evidence on the site (growth, 2 Dec). -->
<section aria-labelledby="languages-heading" class="section-y" style={green}>
	<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
		<div class="flex flex-col gap-6 bg-white p-6 md:col-span-6 md:p-8 lg:col-span-5">
			<div class="flex flex-col gap-3 md:gap-4">
				<h2 id="languages-heading" class="type-h2 m-0 text-surface">Can I send one campaign in several languages?</h2>
				<p class="type-lead m-0 text-muted-light">Yes, without a list or a copy per language.</p>
			</div>
			<ul class="m-0 flex list-none flex-col gap-3 p-0">
				{#each languagePoints as point (point)}
					<li class="flex items-baseline gap-3 text-base leading-[1.6] text-surface">
						<span class="size-2 shrink-0 translate-y-[-1px] bg-green" aria-hidden="true"></span>
						{point}
					</li>
				{/each}
			</ul>
			<a href="/platform/multilingual-campaigns/" class="mt-auto self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">
				How multilingual campaigns work
			</a>
		</div>
		<div class="flex min-w-0 flex-col justify-center gap-2 bg-forest p-6 md:col-span-6 md:p-8 lg:col-span-7" aria-hidden="true" data-markdown="skip">
			<p class="m-0 mb-2 text-sm text-white/60">march-product-update · one send, three versions</p>
			{#each languageVersions as version (version.lang)}
				<div class="flex items-center gap-4 bg-white px-4 py-3">
					<span class="grid size-9 shrink-0 place-items-center bg-mint text-sm font-semibold text-forest">{version.lang}</span>
					<span class="min-w-0 flex-1 truncate text-base text-surface">{version.subject}</span>
					<span class="hidden shrink-0 text-sm text-subtle sm:inline">{version.count}</span>
				</div>
			{/each}
			<p class="m-0 mt-2 text-sm text-white/60">312 contacts without a matching language get the English version.</p>
		</div>
	</div>
</section>

<!-- Campaigns from an AI assistant, as far as the MCP tools go: send, schedule, report, manage the audience. -->
<section aria-labelledby="mcp-heading" class="section-y" style={green}>
	<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
		<div class="order-2 flex min-w-0 flex-col justify-center gap-3 bg-forest p-6 md:order-1 md:col-span-6 md:p-8 lg:col-span-7" aria-hidden="true" data-markdown="skip">
			<div class="max-w-[85%] self-end bg-white/10 px-4 py-3 text-base text-white">Schedule the March product update for Active trials, tomorrow at 9:00.</div>
			<div class="flex max-w-[90%] flex-col gap-2 bg-white px-4 py-3">
				<span class="inline-flex items-center gap-1.5 self-start bg-mint px-2 py-0.5 text-xs text-forest">
					<CheckIcon size={12} weight="bold" aria-hidden="true" />
					Lettr · campaign scheduled
				</span>
				<span class="text-base text-surface">Done: “march-product-update” goes to Active trials (8,920 contacts) tomorrow at 09:00. I’ll pull the report once it’s sent.</span>
			</div>
			<div class="max-w-[85%] self-end bg-white/10 px-4 py-3 text-base text-white">How did last week’s newsletter do?</div>
			<div class="max-w-[90%] bg-white px-4 py-3 text-base text-surface">Delivered to 7,940 contacts: 41% opened, 6.3% clicked, 12 unsubscribed.</div>
		</div>
		<div class="order-1 flex flex-col gap-6 bg-white p-6 md:order-2 md:col-span-6 md:p-8 lg:col-span-5">
			<div class="flex flex-col gap-3 md:gap-4">
				<h2 id="mcp-heading" class="type-h2 m-0 text-surface">Can Claude or ChatGPT send my campaigns?</h2>
				<p class="type-lead m-0 text-muted-light">
					Yes, through Lettr’s MCP server. Build the campaign in the dashboard, then ask your assistant to send or schedule it and report back.
				</p>
			</div>
			<ul class="m-0 flex list-none flex-col gap-3 p-0">
				{#each ['Send, schedule and report on campaigns', 'Manage contacts, lists, topics and segments', 'Sends and deletions wait for your OK'] as point (point)}
					<li class="flex items-baseline gap-3 text-base leading-[1.6] text-surface">
						<span class="size-2 shrink-0 translate-y-[-1px] bg-green" aria-hidden="true"></span>
						{point}
					</li>
				{/each}
			</ul>
			<a href="/platform/mcp/" class="mt-auto self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">Lettr MCP server</a>
		</div>
	</div>
</section>

<!-- The editor, annotated (growth, 2 Dec: the page's main job is "can my marketer send without me?"). -->
<section aria-labelledby="editor-heading" class="section-y flex flex-col gap-10" style={green}>
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="editor-heading" class="type-h2 m-0 text-surface">How does the campaign editor work?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Five parts, in the order you use them. Nobody on the team needs to write code.</p>
	</div>
	<!-- From sm up only: on phones the mockup hides its block palette, audience bar and send button, so
	     nothing could carry a number (owner, 2 Dec). Phones get the parts as numbered steps below; the
	     hero already shows the editor. -->
	<div class="hidden bg-forest px-8 pt-8 sm:block lg:px-12 lg:pt-12">
		<div bind:this={walkthrough} class="relative">
			<!-- Cropped by the panel's bottom edge like the hero, just under the email's button: the copy and
			     merge tag stay, and only the sign-off and footer (no numbered part) fall below the edge (owner). -->
			<div class="select-none overflow-hidden" style:height="{cropHeight}px" aria-hidden="true">
				<CampaignEditorPreview animate={false} />
			</div>
			{#each markers as marker (marker.n)}
				{@const part = editorParts[marker.n - 1]}
				<div class="group absolute z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block" style:left="{marker.x}px" style:top="{marker.y}px">
					<button
						type="button"
						aria-describedby="editor-part-{marker.n}"
						class="grid size-8 cursor-help place-items-center bg-forest text-sm font-semibold text-green shadow-[0_0_0_2px_var(--color-green),0_6px_16px_rgba(0,32,16,0.4)] transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
					>
						<span class="sr-only">Part </span>{marker.n}
					</button>
					<div
						id="editor-part-{marker.n}"
						role="tooltip"
						class="pointer-events-none absolute top-1/2 w-80 -translate-y-1/2 bg-white p-5 opacity-0 shadow-[0_12px_32px_rgba(0,32,16,0.3)] transition-opacity duration-150 group-focus-within:opacity-100 group-hover:opacity-100 {marker.side === 'left' ? 'right-full mr-4' : 'left-full ml-4'}"
					>
						<p class="type-h6 m-0 text-surface">{part.title}</p>
						<p class="m-0 mt-1 text-sm leading-[1.5] text-subtle">{part.body}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
	<p class="m-0 hidden text-sm text-subtle sm:block">Hover or tab to a number to see what each part does. The editor is built by Topol, from the team behind Ecomail (since 2014).</p>
	<!-- Phones: no hover and no sidebar, so the five parts as a plain list. -->
	<ol class="m-0 flex list-none flex-col gap-2 p-0 sm:hidden">
		{#each editorParts as part, i (part.title)}
			<li class="flex gap-4 bg-white p-5">
				<span class="grid size-8 shrink-0 place-items-center bg-forest text-sm font-semibold text-green" aria-hidden="true">{i + 1}</span>
				<span class="flex flex-col gap-1">
					<span class="type-h6 text-surface">{part.title}</span>
					<span class="text-base leading-[1.6] text-subtle">{part.body}</span>
				</span>
			</li>
		{/each}
	</ol>
	<p class="m-0 text-sm text-subtle sm:hidden">The editor is built by Topol, from the team behind Ecomail (since 2014).</p>
</section>

<section aria-labelledby="contacts-heading" class="section-y flex flex-col gap-10" style={green}>
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="contacts-heading" class="type-h2 m-0 text-surface">How do contacts get in?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">From your old tool, from your product and from your website.</p>
	</div>
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each contactPaths as path (path.title)}
			<li class="flex flex-col bg-white">
				{@render art(path.art)}
				<div class="flex flex-1 flex-col gap-4 p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">{path.title}</h3>
				<p class="m-0 flex-1 text-base leading-[1.6] text-subtle">{path.body}</p>
				<a
					href={path.href}
					target="_blank"
					rel="noopener noreferrer"
					class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
				>
					{path.link}
				</a>
				</div>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="account-heading" class="section-y flex flex-col gap-10" style={green}>
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="account-heading" class="type-h2 m-0 text-surface">Can app email and campaigns share one account?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Yes, and neither gets in the other’s way.</p>
	</div>
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each oneAccount as item (item.title)}
			<li class="flex flex-col bg-white">
				{@render art(item.art)}
				<div class="flex flex-1 flex-col gap-4 p-6 md:p-8">
					<h3 class="type-h5 m-0 text-surface">{item.title}</h3>
					<p class="m-0 flex-1 text-base leading-[1.6] text-subtle">{item.body}</p>
					<a href={item.href} class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">{item.link}</a>
				</div>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="notyet-heading" class="section-y">
	<div class="flex flex-col gap-8 bg-forest p-6 md:p-10">
		<div class="flex flex-col gap-3 md:gap-4">
			<h2 id="notyet-heading" class="type-h2 m-0 max-w-[640px] text-white">What isn’t there yet?</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">If you need these today, a dedicated marketing tool fits better for now.</p>
		</div>
		<ul class="m-0 flex list-none flex-col gap-3 p-0">
			{#each notYet as item (item)}
				<li class="flex items-baseline gap-3 text-base leading-[1.6] text-white/85">
					<span class="size-2 shrink-0 translate-y-[-1px] bg-white/40" aria-hidden="true"></span>
					{item}
				</li>
			{/each}
		</ul>
	</div>
</section>

<section aria-labelledby="related-heading" class="section-y flex flex-col gap-10" style={green}>
	<h2 id="related-heading" class="type-h2 m-0 text-surface">Keep exploring.</h2>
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

<div style={green}>
	<FaqSection items={marketingFaqs} heading="Email marketing questions." placement="email_marketing" />
</div>
