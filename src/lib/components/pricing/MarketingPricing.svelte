<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '$lib/components/Button.svelte';
	import VolumeCard from './VolumeCard.svelte';
	import EnterpriseRow from './EnterpriseRow.svelte';
	import { marketingFeatures, marketingQuestion, marketingSteps } from '$lib/data/pricing';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { createChangeTracker } from '$lib/analytics/changeTracker';

	let step = $state(1);
	let registerHref: string = $state(registerUrl);
	const trackVolume = createChangeTracker();

	const last = marketingSteps.length - 1;
	const current = $derived(marketingSteps[step]);
	const isEnterprise = $derived(step >= last);
	const cta = $derived(step === 0 ? 'Start for free' : 'Start campaigns');

	$effect(() => {
		const label = current.label;
		const value = step;
		trackVolume(value, () => {
			void capturePosthogEvent('campaigns_pricing_volume_changed', { slider_value: value, volume_label: label });
		});
	});

	function trackPlanCta() {
		void capturePosthogEvent('campaigns_pricing_plan_cta_clicked', { cta_label: cta, slider_value: step, volume_label: current.label });
		trackSignupClick('campaigns_pricing_plan', registerHref, { cta_label: cta, volume_label: current.label });
	}

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});
</script>

<div class="flex flex-col gap-2">
	<h2 class="sr-only">Marketing plan</h2>
	<VolumeCard
		question={marketingQuestion}
		labels={marketingSteps.map((s) => s.label)}
		volume={current.volume}
		planName={isEnterprise ? 'Enterprise' : undefined}
		price={isEnterprise ? 'Custom' : current.price}
		showPeriod={!isEnterprise}
		detail={isEnterprise ? '40,000+ contacts, dedicated IPs and an SLA' : `${current.contacts}, unlimited campaigns`}
		accent="green"
		bind:value={step}
		valueText="{current.volume} contacts, {isEnterprise ? 'Enterprise' : 'Marketing'} plan"
		holdZoneRow
	/>

	<div
		class="order-2 flex flex-col gap-8 p-6 transition-colors duration-300 md:p-8 lg:flex-row lg:justify-between lg:gap-12 {isEnterprise
			? 'bg-white'
			: 'bg-[#002010]'}"
	>
		<div class="flex shrink-0 flex-col justify-between gap-8 lg:w-[360px]">
			<div class="flex flex-col gap-2">
				<h3 class="type-h5 m-0 {isEnterprise ? 'text-surface' : 'text-[#aaffd5]'}">Marketing</h3>
				<p class="m-0 flex items-baseline gap-1.5">
					<span class="type-h1 {isEnterprise ? 'text-surface' : 'text-white'}">{current.price}</span>
					<span class="text-base {isEnterprise ? 'text-subtle' : 'text-white/70'}">a month</span>
				</p>
				<p class="m-0 text-sm {isEnterprise ? 'text-subtle' : 'text-white/70'}">{current.contacts}</p>
			</div>
			<Button href={registerHref} onclick={trackPlanCta} variant={isEnterprise ? 'green-outline' : 'green'} class="w-full">
				{cta}
			</Button>
		</div>
		<ul class="m-0 flex flex-1 list-none flex-col gap-3 border-t p-0 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12 {isEnterprise ? 'border-hairline' : 'border-white/15'}">
			{#each marketingFeatures as feature (feature)}
				<li class="flex items-center gap-3 text-sm {isEnterprise ? 'text-surface' : 'text-white/85'}">
					<span class="size-2 shrink-0 bg-green" aria-hidden="true"></span>
					{feature}
				</li>
			{/each}
		</ul>
	</div>

	<!-- the selected plan sits right under the slider -->
	<div class={isEnterprise ? 'order-1' : 'order-3'}>
		<EnterpriseRow
			description="40,000+ contacts, dedicated IPs, SLA, SSO/SAML, and a dedicated account manager."
			selected={isEnterprise}
			tone="green"
			placement="campaigns_pricing_enterprise"
			volumeLabel={current.label}
		/>
	</div>
</div>
