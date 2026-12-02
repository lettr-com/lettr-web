<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import InvoiceSection from '$lib/components/home/InvoiceSection.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { checkedLabel, freePlan, lettr, maxSavings, providerList } from '$lib/data/providers';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';

	/*
	 * /compare/ on the redesign system (Dec 2026), from page brief 1 in
	 * docs/design/redesign/strategy/10-page-briefs.md: the comparison hub that also carries the
	 * switching story (no separate /switch/ URL). Copy comes from concept C's modules (stack table,
	 * switching steps, fit block), checked against docs.lettr.com on 2 Dec: CSV import keeps
	 * unsubscribes when a Status column is mapped, Cloudflare Domain Connect, Adamko drafting branded
	 * templates. "One invoice" is owner-approved. #switching is the homepage's "Running two tools?" target.
	 * Tracking keeps compare_provider_clicked, compare_guide_clicked and the compare_bottom placement.
	 */

	// The headline saving is the biggest one on any compare page's price table, so it can't drift from them.
	const topSavings = Math.max(...providerList.map(maxSavings));
	const metaDescription = `See how Lettr compares with Resend, Postmark, SendGrid, Mailgun, MailerSend and Brevo, what switching involves, and who it isn't for. Up to ${topSavings}% cheaper.`;

	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant, destination_type: external ? 'external' : 'internal' });
		if (variant === 'primary') trackSignupClick(placement, href);
	}

	function trackProviderClick(slug: string, name: string, savings: number) {
		void capturePosthogEvent('compare_provider_clicked', { provider_slug: slug, provider_name: name, average_savings: savings });
	}

	function trackGuideClick(slug: string, title: string) {
		void capturePosthogEvent('compare_guide_clicked', { guide_slug: slug, guide_title: title });
	}

	const stackRows = [
		{ feature: 'Where templates live', today: 'In your code, and in the newsletter tool', lettr: 'In one editor, used by both' },
		{ feature: 'Who changes the copy', today: 'A developer, for transactional email', lettr: 'Anyone on your team' },
		{ feature: 'Where you check delivery', today: 'Two dashboards', lettr: 'One timeline per email' },
		{ feature: 'Contacts for campaigns', today: 'In the newsletter tool', lettr: 'In Lettr, with lists, segments and topics' },
		{ feature: 'Developer access', today: 'An API for transactional email only', lettr: 'One API for both, with SDKs for six languages' },
		{ feature: 'Bills', today: 'Two', lettr: 'One invoice' }
	];

	const guides = [
		{ slug: 'aws-ses-alternatives', title: 'Amazon SES alternatives' },
		{ slug: 'mailerlite-alternatives', title: 'MailerLite alternatives' }
	];

	const steps = [
		{
			title: 'Send a test from the sandbox',
			body: 'A sandbox key sends only to your own inbox, so you can try Lettr before touching DNS.',
			link: { label: 'Sandbox keys', href: 'https://docs.lettr.com/learn/api-keys/sandbox' }
		},
		{
			title: 'Verify your domain',
			body: 'Add a few DNS records, or connect Cloudflare in one click. The domain stays yours.',
			link: { label: 'Deliverability', href: '/platform/deliverability/' }
		},
		{
			title: 'Move your sending',
			body: 'Change your SMTP host and credentials, or switch sends to the API. Rebuild templates in the editor, or let Adamko draft them from your website.',
			link: { label: 'SMTP setup', href: 'https://docs.lettr.com/quickstart/smtp/introduction' }
		},
		{
			title: 'Import your contacts',
			body: 'Export a CSV from your newsletter tool and map the columns. Map its Status column and unsubscribed contacts stay unsubscribed.',
			link: { label: 'Importing contacts', href: 'https://docs.lettr.com/learn/audience/importing-and-exporting' }
		}
	];

	const fit = {
		good: [
			'You run a SaaS product that sends transactional email and campaigns.',
			'Developers set email up, and other people write it.',
			'You want public prices and a free start.',
			'You work in, or sell into, the EU.',
			'You build with Laravel, Node.js, Python, Go, Rust, Java or PHP.'
		],
		notYet: [
			'You need automated sequences or journeys. Campaigns are one-off or scheduled sends.',
			'You need hosted sign-up forms or landing pages.',
			'You A/B test subject lines and content.',
			'You sell through Shopify or WooCommerce and need store sync.'
		]
	};

	const faqs = [
		{
			question: 'Which transactional email provider has the best free plan?',
			answer:
				'Lettr and Resend both give 3,000 emails a month (100 a day) with no end date; Lettr adds 500 marketing contacts, Resend 1,000. Brevo gives 300 emails a day, MailerSend 500 a month, Mailgun 100 a day, Postmark 100 a month, and SendGrid a 60-day trial. Checked 2 December 2026.',
			links: [{ label: 'Free email API', href: '/free-email-api/' }]
		},
		{
			question: 'Can I run Lettr next to my current provider while I switch?',
			answer:
				"Yes. Add Lettr's DNS records next to your current provider's and move one kind of email at a time. Nothing stops the old setup until you turn it off."
		},
		{
			question: 'Do I keep my sending domain?',
			answer: "Yes. You add Lettr's DNS records to your own domain, and Lettr checks SPF, DKIM and DMARC for you."
		},
		{
			question: 'Do I have to change my code?',
			answer:
				'Not if you send over SMTP: change the host and credentials. To let your team edit transactional email, move those sends to the API with a template name.',
			links: [{ label: 'Email API', href: '/email-api/' }]
		},
		{
			question: 'What happens to my unsubscribed contacts?',
			answer:
				'Map the Status column when you import your CSV, and they come in as unsubscribed and are never emailed. Without that column, contacts are imported as subscribed.'
		},
		{
			question: 'Do my existing templates come across?',
			answer:
				"There's no one-click importer. Rebuild them in the drag-and-drop editor, paste in your own HTML, or let Adamko, Lettr's AI assistant, draft branded templates from your website."
		},
		{
			question: 'Will campaigns slow down my password resets?',
			answer: "No. Campaigns go through their own queue, so password resets don't line up behind them."
		},
		{
			question: 'How long does switching take?',
			answer:
				'Changing credentials takes minutes. Moving a lot of templates and contacts takes longer: Zaptime replaced two email vendors with Lettr in one day of engineering.',
			links: [{ label: 'The Zaptime story', href: '/blog/zaptime-cut-deliverability-tickets-to-zero/' }]
		},
		{
			question: 'Where is my data stored?',
			answer: 'Account data is stored in the EU, and Lettr is GDPR compliant. A data processing agreement is available from support.'
		}
	];
</script>

{#snippet bulletList(items: string[], tone: string, text: string)}
	<ul class="m-0 flex list-none flex-col gap-3 p-0">
		{#each items as item (item)}
			<li class="flex items-baseline gap-3 text-base leading-[1.6] {text}">
				<span class="size-2 shrink-0 translate-y-[-1px] {tone}" aria-hidden="true"></span>
				{item}
			</li>
		{/each}
	</ul>
{/snippet}

<Seo
	title="Best Email APIs Compared: SendGrid, Mailgun, Resend | Lettr"
	description={metaDescription}
	ogTitle="Compare Lettr with the tools you use today"
	ogDescription={metaDescription}
/>

<svelte:head>
	{@html jsonLdScript(productPageJsonLd({ path: '/compare/', name: 'Compare', description: metaDescription }))}
</svelte:head>

<section aria-labelledby="compare-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<h1 id="compare-title" class="m-0 flex flex-col items-start type-display text-surface">
			Compare Lettr
			<span class="type-accent text-primary">with the tools you use today.</span>
		</h1>
		<p class="-mt-2 max-w-[600px] type-lead text-surface">
			Most SaaS teams run an email API for the app and a newsletter tool for campaigns. Here is how Lettr compares
			with both, what switching involves, what it costs, and who it isn't for yet.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('compare_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button size="lg" variant="secondary" href="#switching" onclick={() => trackCta('compare_hero', 'What switching involves', '#switching', 'secondary')}>
				What switching involves
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">Test with a sandbox key before you change any DNS.</p>
	</div>
</section>

<section aria-labelledby="pick-heading" class="section-y-sm flex flex-col gap-10">
	<div class="flex flex-col gap-4">
		<h2 id="pick-heading" class="type-h2 m-0 text-surface">Which tool are you comparing?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Features and prices from each provider's own pages, with the date we checked.</p>
	</div>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each providerList as provider (provider.slug)}
			{@const savings = maxSavings(provider)}
			<li class="flex">
				<!-- Card B from the lab round (owner pick, 2 Dec): both logos on a plum stage after beehiiv and
				     Kajabi, the saving spelled out in the footer. Hover lightens the stage and underlines Compare; text colours never change. -->
				<a
					href="/compare/{provider.slug}/"
					class="group flex w-full flex-col bg-white"
					onclick={() => trackProviderClick(provider.slug, provider.name, savings)}
				>
					<span class="flex h-42 items-center justify-center bg-plum transition-colors group-hover:bg-plum-raised">
						<!-- data-markdown="skip" keeps typeset from turning the space after "vs" into an extra grid item. -->
						<span class="inline-grid grid-cols-[72px_48px_72px] items-center" aria-hidden="true" data-markdown="skip">
							<span class="flex size-18 items-center justify-center bg-white">
								<span class="size-9 bg-primary [mask:url(/images/logos/lettr-icon.svg)_center/contain_no-repeat]"></span>
							</span>
							<span class="text-center text-sm text-white/70">vs</span>
							<span class="flex size-18 items-center justify-center bg-white">
								<img src={provider.logo} alt="" class="size-9 {provider.slug === 'resend' ? 'scale-[1.8]' : ''}" />
							</span>
						</span>
					</span>
					<span class="flex flex-1 flex-col gap-2 p-6">
						<span class="type-h5 text-surface">Lettr vs {provider.name}</span>
						<span class="text-base leading-[1.6] text-subtle">{provider.tagline}</span>
					</span>
					<span class="flex items-center justify-between gap-4 border-t border-hairline px-6 py-4">
						<span class="text-sm text-surface">{savings > 0 ? `Up to ${savings}% cheaper to send email` : 'See how they compare'}</span>
						<span class="flex items-center gap-1 text-sm font-semibold text-primary underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-primary">
							Compare
							<ArrowRightIcon size={16} class="transition-transform group-hover:translate-x-1" aria-hidden="true" />
						</span>
					</span>
				</a>
			</li>
		{/each}
	</ul>
	<p class="m-0 text-sm text-subtle">Percentages are the lower monthly price for sending email, from each comparison's price table.</p>
	<p class="m-0 flex flex-wrap gap-x-6 gap-y-2 text-base text-subtle">
		<span>Roundups:</span>
		{#each guides as guide (guide.slug)}
			<a
				href="/compare/{guide.slug}/"
				class="text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
				onclick={() => trackGuideClick(guide.slug, guide.title)}
			>
				{guide.title}
			</a>
		{/each}
	</p>
</section>

<!-- Free plans side by side (growth review, 2 Dec): Google shows the site for long "free transactional
     email api ... comparison" questions and no page answered them. Rows come from each compare page's data. -->
<section aria-labelledby="free-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-4">
		<h2 id="free-heading" class="type-h2 m-0 text-surface">How do the free plans compare?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">What each transactional email provider gives you before you pay, from their own pricing pages.</p>
	</div>
	<div class="bg-white p-6 md:p-8">
		<table class="w-full border-collapse text-left">
			<thead>
				<tr>
					<th scope="col" class="w-[32%] pb-3.5 text-sm font-normal text-subtle">Provider</th>
					<th scope="col" class="pb-3.5 text-sm font-normal text-subtle">Free plan</th>
				</tr>
			</thead>
			<tbody>
				<tr class="border-t border-hairline">
					<th scope="row" class="py-3.5 pr-4 align-top text-sm font-bold text-primary">Lettr</th>
					<td class="py-3.5 align-top text-sm text-surface">{lettr.free}</td>
				</tr>
				{#each providerList as provider (provider.slug)}
					<tr class="border-t border-hairline">
						<th scope="row" class="py-3.5 pr-4 align-top text-sm font-semibold text-surface">
							<a href="/compare/{provider.slug}/" class="underline decoration-border underline-offset-4 hover:decoration-surface">{provider.name}</a>
						</th>
						<td class="py-3.5 align-top text-sm text-subtle">{freePlan(provider)}</td>
					</tr>
				{/each}
			</tbody>
		</table>
		<p class="m-0 mt-6 text-xs text-subtle">From each provider's public pricing page, checked {checkedLabel(providerList[0].checked)}.</p>
	</div>
</section>

<section aria-labelledby="stack-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-4">
		<h2 id="stack-heading" class="type-h2 m-0 text-surface">Running two email tools today?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			Many SaaS teams send app email through an email API (like SendGrid or Postmark) and newsletters through a
			separate tool (like Mailchimp). Lettr does both. Here is what changes when you move to one.
		</p>
	</div>
	<div class="bg-white p-6 md:p-8">
		<p class="m-0 mb-4 text-xs text-subtle lg:hidden" data-markdown="skip">Swipe to compare</p>
		<div class="-mx-6 overflow-x-auto px-6 md:-mx-8 md:px-8">
			<table class="w-full min-w-[600px] border-collapse text-left">
				<thead>
					<tr>
						<th scope="col" class="w-[28%] pb-3.5 text-sm font-normal text-subtle"><span class="sr-only">What</span></th>
						<th scope="col" class="w-[36%] pb-3.5 text-sm font-normal text-subtle">Email API + newsletter tool</th>
						<th scope="col" class="pb-3.5 text-sm font-bold text-primary">Lettr</th>
					</tr>
				</thead>
				<tbody>
					{#each stackRows as row (row.feature)}
						<tr class="border-t border-hairline">
							<th scope="row" class="py-3.5 pr-4 align-top text-sm font-semibold text-surface">{row.feature}</th>
							<td class="py-3.5 pr-4 align-top text-sm text-subtle">{row.today}</td>
							<td class="py-3.5 align-top text-sm text-surface">{row.lettr}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</section>

<section id="switching" aria-labelledby="switching-heading" class="section-y flex scroll-mt-24 flex-col gap-10">
	<div class="flex flex-col gap-4">
		<h2 id="switching-heading" class="type-h2 m-0 text-surface">What does switching involve?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">There's no one-click importer. Here is the actual work, in order.</p>
	</div>
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-2">
		{#each steps as step, i (step.title)}
			<li class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary" aria-hidden="true">{i + 1}</span>
				<div class="flex flex-1 flex-col gap-2">
					<h3 class="type-h5 m-0 text-surface">{step.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{step.body}</p>
				</div>
				<a
					href={step.link.href}
					target={step.link.href.startsWith('http') ? '_blank' : undefined}
					rel={step.link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
					class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
				>
					{step.link.label}
				</a>
			</li>
		{/each}
	</ol>
	<p class="m-0 max-w-measure text-base leading-[1.6] text-subtle">
		Zaptime replaced two email vendors with Lettr in one day of engineering.
		<a href="/blog/zaptime-cut-deliverability-tickets-to-zero/" class="text-surface underline decoration-border underline-offset-4 hover:decoration-surface">Read how</a>
	</p>
</section>

<InvoiceSection heading="What does it cost?" />

<section aria-labelledby="fit-heading" class="section-y">
	<div class="flex flex-col gap-10 bg-plum p-6 md:p-10">
		<h2 id="fit-heading" class="type-h2 m-0 max-w-[640px] text-balance text-white">Where Lettr fits, and where it doesn't yet.</h2>
		<div class="grid gap-10 md:grid-cols-2 md:gap-8">
			<div class="flex flex-col gap-6">
				<h3 class="type-h5 m-0 text-white">A good fit</h3>
				{@render bulletList(fit.good, 'bg-primary', 'text-white/85')}
			</div>
			<div class="flex flex-col gap-6">
				<h3 class="type-h5 m-0 text-white">Not a fit yet</h3>
				{@render bulletList(fit.notYet, 'bg-white/40', 'text-white/85')}
			</div>
		</div>
	</div>
</section>

<FaqSection items={faqs} heading="Before you switch." placement="compare" />

<section aria-labelledby="try-heading" class="section-y">
	<div class="flex flex-col items-start gap-6 bg-white p-6 md:p-10">
		<h2 id="try-heading" class="type-h2 m-0 max-w-[560px] text-balance text-surface">Run both from one account.</h2>
		<p class="type-lead m-0 max-w-[520px] text-pretty text-muted-light">Free for 3,000 emails a month and 500 contacts. No card.</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('compare_bottom', 'Try Lettr free', registerHref, 'primary')}>Try Lettr free</Button>
			<Button size="lg" variant="outline" href="/pricing/" onclick={() => trackCta('compare_bottom', 'See pricing', '/pricing/', 'secondary')}>See pricing</Button>
		</div>
	</div>
</section>
