<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import LaravelHero from '$lib/components/laravel/LaravelHero.svelte';
	import PipelineSection from '$lib/components/laravel/PipelineSection.svelte';
	import CodeWall from '$lib/components/laravel/CodeWall.svelte';
	import TeamWorkflowSection from '$lib/components/laravel/TeamWorkflowSection.svelte';
	import RetriesSection from '$lib/components/laravel/RetriesSection.svelte';
	import SandboxSection from '$lib/components/laravel/SandboxSection.svelte';
	import VideoSection from '$lib/components/laravel/VideoSection.svelte';
	import IndexSection from '$lib/components/laravel/IndexSection.svelte';
	import LaravelFaq from '$lib/components/laravel/LaravelFaq.svelte';
	import InvoiceSection from '$lib/components/home/InvoiceSection.svelte';
	import { absoluteUrl, jsonLdScript, organization } from '$lib/utils/jsonLd';
	import { faqPage, featurePageJsonLd } from '$lib/utils/pageJsonLd';
	import { laravelFaqs } from '$lib/laravel/faqs';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const path = '/laravel/';
	const title = 'Laravel Email API and Mail Driver | Lettr';
	const description =
		'Lettr for Laravel: a mail driver for your Mailables, typed templates your team edits without a deploy, and queued sends that never go out twice.';

	const base = featurePageJsonLd({ path, title: 'Lettr for Laravel', description });
	const structuredData = {
		...base,
		'@graph': [
			...base['@graph'],
			{
				'@type': 'SoftwareSourceCode',
				'@id': `${absoluteUrl(path)}#package`,
				name: 'lettr/lettr-laravel',
				description: 'The official Laravel package for Lettr: a mail transport, typed templates and the Lettr facade.',
				codeRepository: 'https://github.com/TOPOL-io/lettr-laravel',
				programmingLanguage: 'PHP',
				runtimePlatform: 'PHP 8.4',
				license: 'https://opensource.org/licenses/MIT',
				publisher: { '@id': organization['@id'] }
			},
			faqPage(absoluteUrl(path), laravelFaqs.map(({ question, answer }) => ({ question, answer })))
		]
	};
</script>

<Seo
	{title}
	{description}
	ogTitle="The email API built for Laravel | Lettr"
	ogDescription="Keep your Mailables and Mail::to(). Lettr adds templates your team edits without a deploy, generated types for every merge tag, and retry-safe queued sends."
	canonical={path}
/>

<svelte:head>
	{@html jsonLdScript(structuredData)}
</svelte:head>

<LaravelHero />
<PipelineSection />
<CodeWall highlighted={data.highlighted} />
<TeamWorkflowSection />
<RetriesSection syncSend={data.highlighted.syncSend} />
<SandboxSection />
<VideoSection />
<IndexSection />
<InvoiceSection placement="laravel_pricing" />
<LaravelFaq highlighted={data.highlighted} />
