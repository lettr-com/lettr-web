<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '$lib/components/Button.svelte';
	import VolumeRange from '$lib/components/pricing/VolumeRange.svelte';
	import { marketingSteps, transactionalSteps, transactionalZones } from '$lib/data/pricing';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';

	// The homepage pricing section (redesign, Dec 2026): both meters
	// on the site's dithered slider, and the combined monthly total, which no competitor shows.
	// Stops and prices come from $lib/data/pricing, the data the /pricing page uses. The last
	// marketing stop reads "Talk to us", as on the live site. Copy: discovery/hifi-homepage-copy.md.
	interface Props {
		/** Replaces the heading. */
		heading?: string;
	}

	let { heading = 'One invoice.' }: Props = $props();

	let emails = $state(1);
	let contacts = $state(1);
	let registerHref = $state(registerUrl);

	const t = $derived(transactionalSteps[emails]);
	const m = $derived(marketingSteps[contacts]);
	const tCustom = $derived(t.price === 'Custom');
	const mCustom = $derived(contacts === marketingSteps.length - 1);
	const custom = $derived(tCustom || mCustom);
	const total = $derived(custom ? null : Number(t.price.replace('$', '')) + Number(m.price.replace('$', '')));

	const lines = $derived([
		{
			id: 'emails',
			color: 'bg-primary',
			text: tCustom
				? `Transactional · ${t.volume} emails · Enterprise`
				: t.price === '$0'
					? `Transactional · ${t.volume} emails · Free`
					: `Transactional ${t.name} · ${t.volume} emails · ${t.price}`
		},
		{
			id: 'contacts',
			color: 'bg-green',
			text: mCustom
				? `Marketing · ${m.volume} contacts · Talk to us`
				: `Marketing · ${m.volume} contacts · ${m.price === '$0' ? 'Free' : m.price}`
		}
	]);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	const tracked = new Set<string>();
	function track(meter: string) {
		if (tracked.has(meter)) return;
		tracked.add(meter);
		void capturePosthogEvent('pricing_slider_changed', { placement: 'lab_home_clean_pricing', meter });
	}

	function getEmails() {
		return emails;
	}
	function setEmails(next: number) {
		emails = next;
		track('emails');
	}
	function getContacts() {
		return contacts;
	}
	function setContacts(next: number) {
		contacts = next;
		track('contacts');
	}
</script>

<section id="pricing" aria-labelledby="pricing-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-4">
		<h2 id="pricing-heading" class="type-h2 m-0 text-balance text-surface">{heading}</h2>
		<p class="type-lead m-0 max-w-measure text-pretty text-muted-light">
			Emails are priced per send, campaigns per stored contact. Unlimited campaigns.
		</p>
	</div>

	<div class="grid gap-2 md:grid-cols-12">
		<div class="flex min-w-0 flex-col justify-center gap-10 bg-white p-6 md:col-span-7 md:p-8">
			<div class="flex flex-col gap-4">
				<div class="flex items-baseline justify-between gap-4">
					<label for="invoice-emails" class="text-base text-surface">Emails a month</label>
					<span class="font-heading text-base text-surface">{t.volume}</span>
				</div>
				<VolumeRange
					id="invoice-emails"
					labels={transactionalSteps.map((s) => s.label)}
					bind:value={getEmails, setEmails}
					valueText="{t.volume} emails a month, {t.name} plan"
					accent="primary"
					zones={transactionalZones}
					activePlan={t.plan}
				/>
			</div>
			<div class="flex flex-col gap-4">
				<div class="flex items-baseline justify-between gap-4">
					<label for="invoice-contacts" class="text-base text-surface">Marketing contacts</label>
					<span class="font-heading text-base text-surface">{m.volume}</span>
				</div>
				<VolumeRange
					id="invoice-contacts"
					labels={marketingSteps.map((s) => s.label)}
					bind:value={getContacts, setContacts}
					valueText="{m.volume} marketing contacts"
					accent="green"
				/>
			</div>
		</div>

		<div class="flex flex-col bg-white p-6 md:col-span-5 md:p-8">
			<p class="m-0 text-sm text-subtle">Your total</p>
			<p class="type-h3 m-0 mt-2 text-surface" aria-live="polite">
				{total === null ? 'Talk to us' : total === 0 ? 'Free' : `$${total} a month`}
			</p>
			<ul class="m-0 mt-6 flex list-none flex-col gap-3 border-t border-hairline p-0 pt-6">
				{#each lines as line (line.id)}
					<li class="flex items-center gap-3 text-sm text-surface">
						<span class="size-2 shrink-0 {line.color}" aria-hidden="true"></span>
						{line.text}
					</li>
				{/each}
			</ul>
			<div class="mt-auto flex flex-col items-start gap-4 pt-10">
				{#if custom}
					<Button size="lg" variant="ink" href="/support/">Talk to us</Button>
				{:else}
					<Button size="lg" href={registerHref} onclick={() => trackSignupClick('lab_home_clean_pricing', registerHref)}>Start free</Button>
				{/if}
				<a href="/pricing/" class="text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">Compare plans</a>
			</div>
		</div>
	</div>
</section>
