<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '$lib/components/Button.svelte';
	import VolumeCard from './VolumeCard.svelte';
	import EnterpriseRow from './EnterpriseRow.svelte';
	import { transactionalPlans, transactionalQuestion, transactionalSteps, transactionalZones, type PlanKey } from '$lib/data/pricing';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { createChangeTracker } from '$lib/analytics/changeTracker';

	let step = $state(1);
	let registerHref: string = $state(registerUrl);
	const trackVolume = createChangeTracker();

	const current = $derived(transactionalSteps[step]);
	const plans = $derived(transactionalPlans(step));
	const highlighted: PlanKey = $derived(current.plan);
	// What the readout says the plan includes at this volume.
	const detail = $derived(
		highlighted === 'enterprise'
			? 'Unlimited emails, dedicated IPs and an SLA'
			: plans.find((plan) => plan.key === highlighted)?.blurb
	);
	// on phones only the plan that matches the slider is shown
	const mobilePlan: PlanKey = $derived(highlighted === 'enterprise' ? 'business' : highlighted);

	$effect(() => {
		const label = current.label;
		const value = step;
		const plan = highlighted;
		trackVolume(value, () => {
			void capturePosthogEvent('pricing_volume_changed', { slider_value: value, volume_label: label, highlighted_plan: plan });
		});
	});

	function trackPlanCta(key: PlanKey, name: string, cta: string) {
		void capturePosthogEvent('pricing_plan_cta_clicked', {
			plan: key,
			plan_name: name,
			cta_label: cta,
			highlighted_plan: highlighted,
			slider_value: step,
			volume_label: current.label
		});
		trackSignupClick(`pricing_plan_${key}`, registerHref, {
			plan: key,
			plan_name: name,
			cta_label: cta,
			highlighted_plan: highlighted,
			volume_label: current.label
		});
	}

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});
</script>

<div class="flex flex-col gap-2">
	<h2 class="sr-only">Transactional plans</h2>
	<VolumeCard
		question={transactionalQuestion}
		labels={transactionalSteps.map((s) => s.label)}
		volume={current.volume}
		planName={current.name}
		price={current.price}
		showPeriod={current.plan !== 'enterprise'}
		{detail}
		accent="primary"
		bind:value={step}
		valueText="{current.volume} emails per month, {current.name} plan"
		zones={transactionalZones}
		activePlan={highlighted}
	/>

	<div class="order-2 grid gap-2 md:grid-cols-3">
		{#each plans as plan}
			{@const selected = highlighted === plan.key}
			<div
				class="flex-col gap-6 p-6 transition-colors duration-300 md:p-8 {mobilePlan === plan.key ? 'flex' : 'hidden md:flex'} {selected
					? 'bg-plum'
					: 'bg-white'}"
			>
				<div class="flex flex-col gap-2">
					<div class="flex items-center justify-between gap-3">
						<h3 class="type-h5 m-0 {selected ? 'text-primary-outline' : 'text-surface'}">{plan.name}</h3>
						{#if selected}
							<span data-markdown="skip" class="bg-primary px-2 py-[3px] text-xs leading-4 font-semibold text-white">Your volume</span>
						{/if}
					</div>
					<p class="m-0 flex items-baseline gap-1.5">
						<span class="type-h1 {selected ? 'text-white' : 'text-surface'}">{plan.price}</span>
						<span class="text-base {selected ? 'text-white/70' : 'text-subtle'}">a month</span>
					</p>
					<p class="m-0 text-sm {selected ? 'text-white/70' : 'text-subtle'}">{plan.blurb}</p>
				</div>

				<ul class="m-0 flex flex-1 list-none flex-col gap-3 border-t p-0 pt-6 {selected ? 'border-white/15' : 'border-hairline'}">
					{#each plan.features as feature (feature.text)}
						<li class="flex items-center gap-3 text-sm {feature.excluded ? 'text-subtle' : selected ? 'text-white/85' : 'text-surface'}">
							{#if feature.excluded}
								<span class="flex size-2 shrink-0 items-center" aria-hidden="true"><span class="h-0.5 w-2 bg-border"></span></span>
							{:else}
								<span class="size-2 shrink-0 {selected ? 'bg-primary' : 'bg-border'}" aria-hidden="true"></span>
							{/if}
							{feature.text}
						</li>
					{/each}
				</ul>

				<Button
					href={registerHref}
					onclick={() => trackPlanCta(plan.key, plan.name, plan.cta)}
					variant={selected ? 'primary' : 'outline'}
					class="w-full"
				>
					{plan.cta}
				</Button>
			</div>
		{/each}
	</div>

	<!-- the selected plan sits right under the slider -->
	<div class={highlighted === 'enterprise' ? 'order-1' : 'order-3'}>
		<EnterpriseRow
			description="Unlimited emails, dedicated IPs, SLA guarantee, SSO/SAML, and a dedicated account manager."
			selected={highlighted === 'enterprise'}
			placement="pricing_enterprise"
			volumeLabel={current.label}
		/>
	</div>
</div>
