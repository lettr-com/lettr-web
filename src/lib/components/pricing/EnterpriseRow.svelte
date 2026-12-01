<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import { capturePosthogEvent } from '$lib/analytics/posthog';

	interface Props {
		description: string;
		/** Lit up when the slider is at the enterprise stop. */
		selected?: boolean;
		tone?: 'primary' | 'green';
		placement: string;
		volumeLabel: string;
	}

	let { description, selected = false, tone = 'primary', placement, volumeLabel }: Props = $props();

	function track() {
		void capturePosthogEvent('cta_clicked', {
			placement,
			label: 'Contact sales',
			href: '/demo/',
			destination_type: 'internal',
			volume_label: volumeLabel
		});
	}
</script>

<div
	class="flex flex-col gap-6 p-6 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-8 md:p-8 {selected
		? tone === 'primary'
			? 'bg-plum'
			: 'bg-[#002010]'
		: 'bg-white'}"
>
	<div class="flex flex-col gap-2">
		<h3 class="type-h5 m-0 {selected ? 'text-white' : 'text-surface'}">Enterprise</h3>
		<p class="m-0 text-sm {selected ? 'text-white/70' : 'text-subtle'}">{description}</p>
	</div>
	<Button
		href="/demo/"
		onclick={track}
		variant={tone === 'primary' ? (selected ? 'primary' : 'outline') : selected ? 'green' : 'green-outline'}
		class="shrink-0"
	>
		Contact sales
	</Button>
</div>
