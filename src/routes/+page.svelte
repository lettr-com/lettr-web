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
</script>

<HomeHeroOrbit />
<DevTeamsSection codeTabs={data.codeTabs} />
<PointCards />
<SendingLanesSection />
<MarqueeBand />
<CaseStudySection />
<RecordBand />
<DeliverabilitySection />
<InvoiceSection />
<SwitchingSection />
<FaqSection />
<ClosingCta tabs={data.closingTabs} />
