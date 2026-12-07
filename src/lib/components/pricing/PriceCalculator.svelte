<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '$lib/components/Button.svelte';
	import VolumeRange from './VolumeRange.svelte';
	import { marketingSteps, transactionalSteps, transactionalZones, type PlanKey } from '$lib/data/pricing';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';

	/*
	 * The combined price calculator (redesign, Dec 2026), on the homepage and /pricing/: two meters on
	 * the dithered slider, emails a month and marketing contacts, add up to one monthly total with one
	 * call to action. Stops and prices come from $lib/data/pricing. Past the last paid stop on either
	 * meter (2M+ emails, 40k+ contacts) the total reads "Talk to us" and the button books a call.
	 */
	interface Props {
		/** Where clicks and slider changes are tracked from. */
		placement: string;
		/** A quiet link under the button. */
		link?: { label: string; href: string };
		/** The plan the emails slider sits on, for a plan table beside the calculator to highlight. */
		plan?: PlanKey;
	}

	let { placement, link, plan = $bindable('pro') }: Props = $props();

	const uid = $props.id();
	let emails = $state(1);
	// Marketing starts on its free stop (owner, 7 Dec 2026), so the default total is Pro alone.
	let contacts = $state(0);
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
	function trackSlider(meter: 'emails' | 'contacts') {
		if (tracked.has(meter)) return;
		tracked.add(meter);
		void capturePosthogEvent('pricing_slider_changed', { placement, meter });
	}

	function trackCta(label: string, href: string) {
		void capturePosthogEvent('cta_clicked', {
			placement,
			label,
			href,
			variant: 'primary',
			emails: t.volume,
			contacts: m.volume,
			total: total === null ? 'custom' : total
		});
		if (!custom) trackSignupClick(placement, href, { emails: t.volume, contacts: m.volume });
	}

	function getEmails() {
		return emails;
	}
	function setEmails(next: number) {
		emails = next;
		plan = transactionalSteps[next].plan;
		trackSlider('emails');
	}
	function getContacts() {
		return contacts;
	}
	function setContacts(next: number) {
		contacts = next;
		trackSlider('contacts');
	}
</script>

<div class="grid gap-2 md:grid-cols-12">
	<div class="flex min-w-0 flex-col justify-center gap-10 bg-white p-6 md:col-span-7 md:p-8">
		<div class="flex flex-col gap-4">
			<div class="flex items-baseline justify-between gap-4">
				<label for="{uid}-emails" class="text-base text-surface">Emails a month</label>
				<span class="font-heading text-base text-surface">{t.volume}</span>
			</div>
			<VolumeRange
				id="{uid}-emails"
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
				<label for="{uid}-contacts" class="text-base text-surface">Marketing contacts</label>
				<span class="font-heading text-base text-surface">{m.volume}</span>
			</div>
			<VolumeRange
				id="{uid}-contacts"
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
				<Button size="lg" variant="ink" href="/demo/" onclick={() => trackCta('Talk to us', '/demo/')}>Talk to us</Button>
			{:else}
				<Button size="lg" href={registerHref} onclick={() => trackCta('Start free', registerHref)}>Start free</Button>
			{/if}
			{#if link}
				<a href={link.href} class="text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">{link.label}</a>
			{/if}
		</div>
	</div>
</div>
