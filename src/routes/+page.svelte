<script lang="ts">
	import HomeHeroOrbit from '$lib/components/home/HomeHeroOrbit.svelte';
	import DevTeamsSection from '$lib/components/home/DevTeamsSection.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import SendingLanesSection from '$lib/components/home/SendingLanesSection.svelte';
	import MarqueeBand from '$lib/components/home/MarqueeBand.svelte';
	import CaseStudySection from '$lib/components/home/CaseStudySection.svelte';
	import RecordBand from '$lib/components/home/RecordBand.svelte';
	import DeliverabilitySection from '$lib/components/home/DeliverabilitySection.svelte';
	import InvoiceSection from '$lib/components/home/InvoiceSection.svelte';
	import SwitchingSection from '$lib/components/home/SwitchingSection.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import ClosingCta from '$lib/components/home/ClosingCta.svelte';
	import type { PageProps } from './$types';

	// The redesigned homepage (Dec 2026), from the "Final" lab variant with the owner's choices.
	let { data }: PageProps = $props();

	// The three product principles (AI-era positioning, Dec 2026) replaced the Free / EU / Topol cards;
	// those three facts moved to the line under the cards, and stay in the hero badges, pricing and FAQ.
	const principles = [
		{ art: 'card-braces', title: 'API-first.', body: 'Sending, domains, templates, campaigns and contacts, all through the API.', href: '/email-api/' },
		{ art: 'card-cursor', title: 'Human-friendly.', body: 'A drag-and-drop editor and dashboard your whole team can use.', href: '/platform/templates/' },
		{ art: 'card-agent', title: 'Agent-ready.', body: 'Connect your agent over MCP. It gets the domains, templates and logs you do.', href: '/ai/', strip: true }
	];
</script>

<HomeHeroOrbit />
<DevTeamsSection codeTabs={data.codeTabs} />
<section aria-label="How Lettr works" class="section-y flex flex-col gap-8">
	<PointCards cards={principles} label="Lettr's principles" padded={false} />
	<p class="m-0 text-base leading-[1.6] text-muted-light">
		<a href="/free-email-api/" class="text-surface underline decoration-border underline-offset-4 hover:decoration-surface">Free up to 3,000 emails a month</a>, no card.
		<a href="/security/" class="text-surface underline decoration-border underline-offset-4 hover:decoration-surface">Hosted in the EU, sent from the EU</a>.
		Built by <a href="/about/" class="text-surface underline decoration-border underline-offset-4 hover:decoration-surface">the team behind Topol and Ecomail</a>.
	</p>
</section>
<SendingLanesSection />
<MarqueeBand />
<CaseStudySection />
<RecordBand />
<DeliverabilitySection />
<InvoiceSection />
<SwitchingSection />
<FaqSection />
<ClosingCta tabs={data.closingTabs} />
