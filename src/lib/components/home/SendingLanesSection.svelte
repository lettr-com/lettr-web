<script lang="ts">
	import DitherSide from './DitherSide.svelte';
	import GetStartedButton from './GetStartedButton.svelte';
	import FeatureAccordion, { type AccordionItem } from './FeatureAccordion.svelte';

	// No automations before they launch (redesign, Dec 2026): onboarding sequences and trial nudges
	// gave way to receipts and notifications, which the API sends today.
	const transactionalItems: AccordionItem[] = [
		{
			id: 'security',
			title: 'Password resets & security',
			description: 'Resets and login alerts jump the queue, even mid-campaign.'
		},
		{
			id: 'receipts',
			title: 'Receipts & invoices',
			description: 'Send a receipt the moment a payment goes through, filled in from your API call.'
		},
		{
			id: 'notifications',
			title: 'Invites & notifications',
			description: 'Team invites, comment alerts, usage warnings: whatever your app needs to tell people.'
		}
	];
	const marketingItems: AccordionItem[] = [
		{
			id: 'segments',
			title: 'Contacts, lists & segments',
			description: 'Group contacts into lists and segments so every send hits the right people.'
		},
		{
			id: 'campaigns',
			title: 'Unlimited campaigns',
			description: 'Send as many campaigns as you want. No caps.'
		},
		{
			id: 'analytics',
			title: 'Dashboards & analytics',
			description: 'See what was delivered, opened and clicked across every email, in one place.'
		}
	];
</script>

<!-- Left-aligned head with its intro 16px below in the muted tone, cards on the 8px gutter
     (redesign, Dec 2026). -->
<section aria-labelledby="lanes-heading" class="section-y">
	<div class="mb-10 flex flex-col items-start gap-4">
		<h2 id="lanes-heading" class="type-h2 m-0 text-surface">
			One platform.<br />
			Separate sending lanes.
		</h2>
		<p class="type-lead m-0 max-w-[480px] text-muted-light">A big campaign never holds up a password reset.</p>
	</div>

	<div class="grid items-start gap-2 md:grid-cols-2">
		<!-- Transactional -->
		<div class="flex flex-col gap-2">
			<div class="relative flex h-[480px] flex-col justify-between overflow-hidden bg-[#23020b] p-6 md:h-[560px] md:p-8">
				<DitherSide color="#ec104b" variant="ripple" width={20} />
				<h3 class="type-h3 relative m-0 text-white">Transactional.</h3>
				<svg
					viewBox="-133.5 -133 300 300"
					class="absolute top-1/2 left-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 overflow-visible bg-primary shadow-[inset_0_0_32px_rgba(255,236,241,0.2)] md:h-[220px] md:w-[220px] lg:h-[300px] lg:w-[300px]"
					aria-hidden="true"
				>
					<defs>
						<filter id="lane-tx-shadow" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">
							<feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#1a0007" flood-opacity="0.2" />
						</filter>
						<linearGradient id="lane-tx-fill" x1="0.5" y1="0" x2="0.5" y2="1">
							<stop offset="0" stop-color="#ffeff4" />
							<stop offset="1" stop-color="#ff90ae" />
						</linearGradient>
					</defs>
					<g transform="translate(10.5 8)" filter="url(#lane-tx-shadow)">
						<path
							d="M23.721 25.716L57.565 58.548 31.793 83.541 6.002 58.548-19.77 83.541-45.56 58.548-19.77 33.535 6.002 8.541 23.721 25.716ZM57.565-41.465L27.076-11.897 6.002 8.541-19.77-16.452-45.56-41.465-19.77-66.459 6.002-41.465 31.793-66.459 57.565-41.465Z"
							fill="url(#lane-tx-fill)"
						/>
					</g>
				</svg>
				<p class="type-lead relative m-0 max-w-[429px] text-white">
					The emails your app triggers, sent the moment something happens.
				</p>
			</div>
			<FeatureAccordion items={transactionalItems} name="transactional" />
		</div>

		<!-- Marketing -->
		<div class="flex flex-col gap-2">
			<div class="relative flex h-[480px] flex-col justify-between overflow-hidden bg-[#002010] p-6 md:h-[560px] md:p-8">
				<DitherSide color="#00c851" variant="noise" width={40} />
				<h3 class="type-h3 relative m-0 text-white">Marketing.</h3>
				<svg
					viewBox="-134 -134 300 300"
					class="absolute top-1/2 left-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 overflow-visible bg-green shadow-[inset_0_0_4px_#06c767] md:h-[220px] md:w-[220px] lg:h-[300px] lg:w-[300px]"
					aria-hidden="true"
				>
					<defs>
						<filter id="lane-mk-shadow" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">
							<feDropShadow dx="0" dy="0" stdDeviation="1.5" flood-color="#00190a" flood-opacity="0.2" />
						</filter>
						<linearGradient id="lane-mk-fill" x1="0.5" y1="0" x2="0.5" y2="1">
							<stop offset="0" stop-color="#fff" />
							<stop offset="1" stop-color="#aaffd5" />
						</linearGradient>
					</defs>
					<g transform="translate(8 8)" filter="url(#lane-mk-shadow)">
						<path
							d="M8 45.5L-29.5 83-67 45.5-29.5 8 8 45.5ZM83 45.5L45.5 83 8 45.5 45.5 8 83 45.5ZM8-29.5L-29.5 8-67-29.5-29.5-67 8-29.5ZM83-29.5L45.5 8 8-29.5 45.5-67 83-29.5Z"
							fill="url(#lane-mk-fill)"
						/>
					</g>
				</svg>
				<p class="type-lead relative m-0 max-w-[429px] text-white">
					Campaigns for your whole audience, sent from the same account.
				</p>
			</div>
			<FeatureAccordion items={marketingItems} name="marketing" />
		</div>
	</div>

	<div class="mt-10 flex justify-start">
		<GetStartedButton placement="home_sending_lanes" />
	</div>
</section>
