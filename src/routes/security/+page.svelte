<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import {
		accountControls,
		accountHighlights,
		dataLocation,
		dpaTerms,
		securityContact,
		securityFacts,
		securityFaqs,
		statusHref,
		subprocessors,
		termsHref,
		transportFacts
	} from '$lib/data/security';
	import { salesHref } from '$lib/navigation/menu';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { basicPageJsonLd } from '$lib/utils/pageJsonLd';

	/*
	 * /security/, a new page (Dec 2026) from the page matrix ("Where your data lives and who processes
	 * it") and growth's plan of 2 Dec: one page with question headings, the subprocessors and the DPA as
	 * anchored sections (#subprocessors, #dpa) the footer links to, built for trust and AI answers rather
	 * than search volume. Facts and their sources: $lib/data/security.
	 * SEO data: the title is growth's, chosen by the owner on 2 Dec 2026; the description is growth's
	 * EU-line version (no "SSO": Enterprise only, not shipped in the changelog), approved by the owner on 16 Dec 2026.
	 */
	const metaDescription =
		'Lettr is hosted in the EU and sends from the EU, names its subprocessors and offers a data processing agreement. See 2FA, passkey and API key controls.';

	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant, destination_type: external ? 'external' : 'internal' });
		if (href === registerHref) trackSignupClick(placement, href);
	}

	const related = [
		{ href: termsHref, title: 'Terms of Use', body: 'The binding text, with the DPA and the subprocessor list.' },
		{ href: '/privacy-policy/', title: 'Privacy Policy', body: 'What Lettr collects about you, and why.' },
		{ href: '/platform/deliverability/', title: 'Deliverability', body: 'How your mail is authenticated and delivered.' }
	];
</script>

<Seo title="Security and GDPR: Where Your Data Lives | Lettr" description={metaDescription} ogDescription={metaDescription} />

<svelte:head>
	{@html jsonLdScript(basicPageJsonLd({ path: '/security/', name: 'Security and GDPR' }))}
</svelte:head>

<section aria-labelledby="security-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<h1 id="security-title" class="m-0 flex flex-col items-start type-display text-surface">
			Where your data lives
			<span class="type-accent text-primary">and who processes it.</span>
		</h1>
		<p class="-mt-2 max-w-[600px] type-lead text-surface">
			Lettr is hosted in the EU and sends from the EU, names the companies that process your data, and makes a data processing agreement
			part of its Terms.
		</p>
		<!-- Start free first (growth, 2 Dec): most visitors arrive mid-evaluation from /compare/ and /pricing/. -->
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('security_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button size="lg" variant="secondary" href={salesHref} onclick={() => trackCta('security_hero', 'Talk to the team', salesHref, 'secondary')}>
				Talk to the team
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">Run by TOPOL.io s.r.o. in Prague, the team behind Ecomail (since 2014), Topol and DMARCeye.</p>
	</div>
</section>

<!-- The EU mark and the facts side by side, like the email API page's request and facts. -->
<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
	<div class="relative flex min-h-64 flex-col justify-end overflow-hidden bg-plum-raised p-6 md:col-span-5 md:p-8" aria-hidden="true" data-markdown="skip">
		<img
			src="/home/art/card-eu.png"
			alt=""
			width="72"
			height="72"
			class="absolute inset-0 m-auto size-48 -translate-y-6 [image-rendering:pixelated] lg:size-60"
		/>
		<p class="type-h5 relative m-0 text-white">Hosted in the EU, sent from the EU.</p>
	</div>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-7 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<!-- A table, not a list, so the Markdown twin keeps each fact on one quotable row. -->
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each securityFacts as fact (fact.term)}
					<tr class="border-t border-hairline first:border-t-0">
						<th scope="row" class="w-[120px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
						<td class="py-3 align-top text-surface">{fact.value}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>

<section aria-labelledby="where-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="where-heading" class="type-h2 m-0 text-surface">Where is my data stored?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Lettr is hosted in the EU and sends from the EU. Here is what that covers, and what it doesn’t.</p>
	</div>
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each dataLocation as item (item.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">{item.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{item.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section id="subprocessors" aria-labelledby="subprocessors-heading" class="section-y flex scroll-mt-24 flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="subprocessors-heading" class="type-h2 m-0 text-surface">Who processes my data?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			Eight subprocessors, each bound by its own data processing agreement. None of them uses your data for its own
			purposes.
		</p>
	</div>
	<!-- A real table from sm up; on phones each row stacks into a block, so no column hides off-screen. -->
	<div class="bg-white">
		<table class="block w-full border-collapse text-left sm:table">
			<thead class="hidden sm:table-header-group">
				<tr class="text-sm text-subtle">
					<th scope="col" class="px-6 py-4 font-normal md:px-8">Company</th>
					<th scope="col" class="px-6 py-4 font-normal">What for</th>
					<th scope="col" class="px-6 py-4 font-normal md:pr-8">Outside the EU</th>
				</tr>
			</thead>
			<tbody class="block sm:table-row-group">
				{#each subprocessors as sub (sub.name)}
					<tr class="block border-t border-hairline px-6 py-5 align-top first:border-t-0 sm:table-row sm:px-0 sm:py-0 sm:first:border-t">
						<th scope="row" class="block text-base font-normal text-surface sm:table-cell sm:px-6 sm:py-4 md:px-8">{sub.name}</th>
						<td class="block text-sm text-primary sm:table-cell sm:px-6 sm:py-4 sm:text-base sm:text-surface">{sub.purpose}</td>
						<td class="mt-2 block text-sm leading-[1.6] text-subtle sm:mt-0 sm:table-cell sm:px-6 sm:py-4 md:pr-8">{sub.outsideEu}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<p class="m-0 max-w-measure text-sm text-subtle">
		The list in Annex C of the <a href={termsHref} class="text-surface underline decoration-border underline-offset-4 hover:decoration-surface">Terms</a> is
		the binding one. We tell you by email or in the app before adding a subprocessor, and you can object within 5 days.
	</p>
</section>

<section id="dpa" aria-labelledby="dpa-heading" class="section-y flex scroll-mt-24 flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="dpa-heading" class="type-h2 m-0 text-surface">Can I sign a DPA?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			You already have one. The data processing agreement is Annex 1 of the Terms, so it applies once you accept them.
			For a copy signed by both sides, email {securityContact}.
		</p>
	</div>
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each dpaTerms as term (term.value)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary">{term.value}</span>
				<span class="text-base leading-[1.6] text-subtle">{term.label}</span>
			</li>
		{/each}
	</ul>
	<a href={termsHref} class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">Read the DPA in the Terms</a>
</section>

<section aria-labelledby="account-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="account-heading" class="type-h2 m-0 text-surface">How do I lock down my team’s account?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">With two-factor sign-in, roles and API keys that can only do what you allow.</p>
	</div>
	<PointCards cards={accountHighlights} columns={3} label="Account security" padded={false} />
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each accountControls as control (control.title)}
			<li class="flex flex-col gap-2 bg-white p-6">
				<h3 class="type-h6 m-0 text-surface">{control.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{control.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section id="protection" aria-labelledby="transport-heading" class="section-y flex scroll-mt-24 flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="transport-heading" class="type-h2 m-0 text-surface">How is my email protected?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Encrypted on the way in and on the way out, and sent from domains you’ve authenticated.</p>
	</div>
	<ul class="m-0 grid list-none gap-x-8 gap-y-6 bg-white p-6 sm:grid-cols-2 md:p-8 lg:grid-cols-3">
		{#each transportFacts as fact (fact.title)}
			<li class="flex flex-col gap-1 border-t border-hairline pt-4">
				<h3 class="type-h6 m-0 text-surface">{fact.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{fact.body}</p>
			</li>
		{/each}
	</ul>
	<a href="/platform/deliverability/" class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">How deliverability works</a>
</section>

<section aria-labelledby="report-heading" class="section-y">
	<div class="flex flex-col gap-8 bg-surface p-6 md:flex-row md:items-end md:justify-between md:p-10">
		<div class="flex flex-col gap-3 md:gap-4">
			<h2 id="report-heading" class="type-h2 m-0 max-w-[640px] text-white">How do I report a security issue?</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">
				Email {securityContact} with what you found and how to reproduce it. For incidents and maintenance, check the status page.
			</p>
		</div>
		<div class="flex shrink-0 flex-col gap-3 sm:flex-row">
			<Button size="lg" href="mailto:{securityContact}" onclick={() => trackCta('security_report', 'Email us', `mailto:${securityContact}`, 'secondary')}>Email us</Button>
			<Button
				size="lg"
				variant="ghost"
				href={statusHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('security_report', 'Status page', statusHref, 'secondary')}
			>
				Status page
			</Button>
		</div>
	</div>
</section>

<section aria-labelledby="related-heading" class="section-y flex flex-col gap-10">
	<h2 id="related-heading" class="type-h2 m-0 text-surface">Read the details.</h2>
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

<FaqSection items={securityFaqs} heading="Security questions." placement="security" />
