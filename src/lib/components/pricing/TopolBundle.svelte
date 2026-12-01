<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import { capturePosthogEvent } from '$lib/analytics/posthog';

	function track(label: string, href: string, external: boolean) {
		void capturePosthogEvent('cta_clicked', {
			placement: 'pricing_bundle',
			label,
			href,
			destination_type: external ? 'external' : 'internal'
		});
	}
</script>

<section aria-labelledby="bundle-heading">
	<div class="flex flex-col gap-8 bg-white p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
		<div class="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
			<span class="flex h-12 w-12 shrink-0 items-center justify-center border border-primary-outline bg-primary-soft" aria-hidden="true">
				<img src="/images/logos/topol-icon.svg" alt="" width="24" height="24" class="h-6 w-6" />
			</span>
			<div class="flex flex-col gap-4">
				<h2 id="bundle-heading" class="type-h3 m-0 text-surface">Bundle with Topol.</h2>
				<p class="m-0 max-w-[520px] text-base leading-[1.6] text-subtle">
					Topol Plugin is our drag-and-drop email editor, built to embed in your own app. Users design emails inside your product, and Lettr sends them.
				</p>
			</div>
		</div>
		<!-- Large buttons like every section CTA; no flex-1, which in the stacked column overrode the
		     button's fixed height and collapsed it to its text. -->
		<div class="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
			<Button size="lg" href="/demo/" onclick={() => track('Talk to us', '/demo/', false)} class="lg:w-full">Talk to us</Button>
			<Button
				size="lg"
				href="https://topol.io"
				target="_blank"
				rel="noopener noreferrer"
				variant="outline"
				onclick={() => track('Explore Topol', 'https://topol.io', true)}
				class="lg:w-full"
			>
				Explore Topol
			</Button>
		</div>
	</div>
</section>
