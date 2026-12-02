<script lang="ts">
	// Deliverability and trust (growth review, 1 Dec): buyers rank deliverability first, and the record
	// band only shows the logs. Every point is on a live page already: SPF, DKIM and DMARC (smtp-relay),
	// automatic suppression (approved copy), dedicated IPs as a Business add-on (pricing.ts), the status
	// page (footer). Who delivers the mail (SparkPost) waits for the owner, so it is not named here.
	const points = [
		{
			title: 'Domain checks',
			body: 'Your domain is checked for SPF, DKIM and DMARC before the first email goes out.'
		},
		{
			title: 'Bounces handled',
			body: 'Hard bounces and complaints are suppressed automatically, so they stop hurting your reputation.',
			link: { label: 'How sending works', href: '/platform/deliverability/' }
		},
		{
			title: 'Dedicated IPs',
			body: 'Need your own sending IP? Add one on the Business plan.',
			link: { label: 'See plans', href: '/pricing/' }
		},
		{
			title: 'Public status page',
			body: 'Check sending health any time, without asking us.',
			link: { label: 'status.lettr.com', href: 'https://status.lettr.com/', external: true }
		}
	];
</script>

<section aria-labelledby="deliverability-heading" class="section-y flex flex-col gap-10">
	<div class="flex max-w-content flex-col gap-3 md:gap-4">
		<h2 id="deliverability-heading" class="type-h2 m-0 text-balance text-surface">Built to reach the inbox,<br /> not the spam folder.</h2>
		<p class="type-lead m-0 text-muted-light">The checks and safeguards that keep your sending reputation clean.</p>
	</div>

	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
		{#each points as point (point.title)}
			<li class="flex flex-col gap-2 bg-white p-6 md:p-8">
				<h3 class="type-h6 m-0 text-surface">{point.title}</h3>
				<p class="m-0 text-base leading-[1.6] text-subtle">{point.body}</p>
				{#if point.link}
					<a
						href={point.link.href}
						target={point.link.external ? '_blank' : undefined}
						rel={point.link.external ? 'noopener noreferrer' : undefined}
						class="mt-auto pt-2 text-base text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
						>{point.link.label}</a
					>
				{/if}
			</li>
		{/each}
	</ul>
</section>
