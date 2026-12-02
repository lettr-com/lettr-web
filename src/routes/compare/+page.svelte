<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import { onMount } from 'svelte';
	import Seo from '$lib/components/Seo.svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { maxSavings, providerList } from '$lib/data/providers';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';

	// The headline saving is the biggest one on any compare page's price table, so it can't drift from them.
	const topSavings = Math.max(...providerList.map(maxSavings));
	const metaDescription = `See how Lettr compares with Resend, Postmark, SendGrid, Mailgun, MailerSend and Brevo on price and features. Transactional email up to ${topSavings}% cheaper.`;

	function trackProviderClick(slug: string, name: string, savings: string | number) {
		void capturePosthogEvent('compare_provider_clicked', {
			provider_slug: slug,
			provider_name: name,
			average_savings: savings
		});
	}

	function trackCompareCta() {
		void capturePosthogEvent('cta_clicked', {
			placement: 'compare_bottom',
			label: 'Try Lettr free',
			href: registerHref,
			destination_type: 'internal'
		});
		trackSignupClick('compare_bottom', registerHref);
	}

	function trackGuideClick(slug: string, title: string) {
		void capturePosthogEvent('compare_guide_clicked', {
			guide_slug: slug,
			guide_title: title
		});
	}

	// Roundup / "alternatives" landing pages that live alongside the head-to-head
	// provider comparisons. These target switch-intent searches.
	const guides = [
		{
			slug: 'mailerlite-alternatives',
			title: 'MailerLite alternatives',
			description:
				'MailerLite vs Lettr, Brevo, Resend and MailerSend on transactional support, API quality, analytics and pricing — an honest breakdown for switchers.'
		},
		{
			slug: 'aws-ses-alternatives',
			title: 'AWS SES alternatives',
			description:
				'AWS SES vs Lettr, SendGrid and Postmark on setup, dashboard, analytics, templates and deliverability — where SES makes you build it yourself, and where it still wins.'
		}
	];

	let registerHref: string = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);

	});
</script>

<Seo
	title="Best Email APIs Compared – SendGrid, Mailgun, Resend | Lettr"
	description={metaDescription}
	ogTitle="Compare Email Providers | Lettr"
	ogDescription="See how Lettr compares to other email providers. Switch from Resend, Postmark, SendGrid, Mailgun, or MailerSend."
/>

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({ path: '/compare/', name: 'Compare', description: metaDescription })
	)}
</svelte:head>

<section class="pt-page pb-24">
	<!-- Hero -->
	<div>
		<span class="mb-4 inline-block font-heading text-xs tracking-label text-primary uppercase">
			COMPARE & MIGRATE
		</span>
		<h1>
			Switch to Lettr from<br />any provider
		</h1>
		<p class="mt-6 text-body leading-[1.8] text-muted">
			How Lettr compares with the email tools you use today: features, prices from each provider's own pages, and
			who each one suits better.
		</p>
	</div>

	<!-- Provider Grid -->
	<div class="mt-16">
		<div class="grid gap-4 sm:grid-cols-2">
			{#each providerList as provider}
				<a
					href="/compare/{provider.slug}/"
					class="group flex flex-col border border-border/50 bg-white p-6 transition-colors hover:border-primary/30"
					onclick={() => trackProviderClick(provider.slug, provider.name, maxSavings(provider))}
				>
					<div class="mb-4 flex items-center gap-3">
						<div class="flex h-10 w-10 shrink-0 items-center justify-center border border-border/50 bg-background">
							<img src={provider.logo} alt={provider.name} class="h-5 w-5" />
						</div>
						<span class="text-sm font-semibold text-surface">Lettr vs {provider.name}</span>
					</div>
					<p class="mb-4 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
						{provider.tagline}
					</p>
					<div class="mt-auto flex items-center justify-between">
						<span class="inline-block border border-primary/20 bg-primary/5 px-2 py-1 text-xs font-semibold text-primary">
							Up to {maxSavings(provider)}% less
						</span>
						<span class="flex items-center gap-1 text-sm font-medium text-muted transition-colors group-hover:text-primary">
							Compare
							<ArrowRightIcon
								size={14}
								class="transition-transform duration-200 group-hover:translate-x-1"
							/>
						</span>
					</div>
				</a>
			{/each}
		</div>
	</div>

	<!-- Switching guides -->
	<div class="mt-20">
		<h2 class="mb-2">Switching guides</h2>
		<p class="mb-6 text-sm text-muted">
			Honest, multi-tool roundups for teams shopping to move off a specific provider.
		</p>
		<div class="grid gap-4 sm:grid-cols-2">
			{#each guides as guide}
				<a
					href="/compare/{guide.slug}/"
					class="group flex flex-col border border-border/50 bg-white p-6 transition-colors hover:border-primary/30"
					onclick={() => trackGuideClick(guide.slug, guide.title)}
				>
					<span class="text-sm font-semibold text-surface transition-colors group-hover:text-primary">
						{guide.title}
					</span>
					<p class="mt-2 mb-4 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
						{guide.description}
					</p>
					<span class="mt-auto flex items-center gap-1 text-sm font-medium text-muted transition-colors group-hover:text-primary">
						Read the guide
						<ArrowRightIcon
							size={14}
							class="transition-transform duration-200 group-hover:translate-x-1"
						/>
					</span>
				</a>
			{/each}
		</div>
	</div>

	<!-- CTA -->
	<div class="mt-20">
		<div class="border border-border/50 bg-white p-8 text-center md:p-12">
			<h2>Ready to switch?</h2>
			<p class="mx-auto mt-3 max-w-lg text-body leading-[1.7] text-muted">
				Changing your credentials takes minutes; moving a lot of templates can take a day. Verify your domain, swap your
				mail driver, and keep your old provider running until you're sure.
			</p>
			<div class="mt-8">
				<Button
					href={registerHref}
					size="lg"
					onclick={trackCompareCta}
				>
					Try Lettr free &rarr;
				</Button>
			</div>
		</div>
	</div>
</section>
