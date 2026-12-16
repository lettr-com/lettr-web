<script lang="ts">
	import DitherSide from './DitherSide.svelte';

	/*
	 * Illustrated point cards (redesign, Dec 2026): a dark panel with one dithered object, the title
	 * and a short line under it. Sprites are drawn at whole multiples (72px art at 144 or 216) so
	 * every dot stays sharp. Three under the homepage's dev/teams section (verified quick facts,
	 * discovery/hifi-homepage-copy.md §7); /pricing/ uses two, marketing on forest and the EU on plum.
	 */
	interface PointCard {
		art: string;
		title: string;
		body: string;
		/** The panel's ground: plum (default) or forest, the marketing colour. */
		tone?: 'plum' | 'forest';
		/** Draws the animated pixel strip on the panel's edge. */
		strip?: boolean;
		/** Makes the title a link. */
		href?: string;
	}

	interface Props {
		cards?: PointCard[];
		/** Cards per row from tablet up. Two cards get a wider, 16:9 panel; four sit 2x2, then in one row from xl. */
		columns?: 2 | 3 | 4;
		/** Accessible name of the group. */
		label?: string;
		/** Section padding; off when the cards sit inside another section. */
		padded?: boolean;
	}

	const defaults: PointCard[] = [
		{ art: 'card-stamp', title: 'Free to start', body: '3,000 emails a month and 500 contacts, no card.', href: '/free-email-api/' },
		{ art: 'card-eu', title: 'Data in the EU', body: 'Hosted in the EU, sent from the EU, processed under the GDPR.', href: '/security/' },
		{ art: 'card-badge', title: 'From the team behind Topol and Ecomail', body: 'Two email products, one team, now building Lettr.', strip: true }
	];

	let { cards = defaults, columns = 3, label = 'Why Lettr', padded = true }: Props = $props();

	const panel = { plum: 'bg-plum-raised', forest: 'bg-[#00301a]' };
	const stripColor = { plum: '#ec104b', forest: '#00c851' };
</script>

<section aria-label={label} class={padded ? 'section-y' : ''}>
	<ul class="m-0 grid list-none gap-x-2 gap-y-10 p-0 {columns === 2 ? 'md:grid-cols-2' : columns === 4 ? 'md:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-3'}">
		{#each cards as card (card.art)}
			{@const tone = card.tone ?? 'plum'}
			<li class="flex flex-col gap-4">
				<div class="relative overflow-hidden {columns === 2 ? 'aspect-video' : columns === 4 ? 'aspect-video xl:aspect-[4/3]' : 'aspect-[4/3]'} {panel[tone]}" aria-hidden="true">
					<img
						src="/home/art/{card.art}.png"
						alt=""
						width="72"
						height="72"
						loading="lazy"
						class="absolute inset-0 m-auto size-36 [image-rendering:pixelated] {columns === 4 ? '' : 'lg:size-54'}"
					/>
					{#if card.strip}
						<div class="absolute inset-y-0 right-0">
							<DitherSide color={stripColor[tone]} width={30} />
						</div>
					{/if}
				</div>
				<div class="flex flex-col gap-1">
					<h3 class="type-h6 m-0 text-surface">
						{#if card.href}
							<a href={card.href} class="underline decoration-border underline-offset-4 hover:decoration-surface">{card.title}</a>
						{:else}
							{card.title}
						{/if}
					</h3>
					<p class="m-0 max-w-[25ch] text-base leading-[1.6] text-muted-light">{card.body}</p>
				</div>
			</li>
		{/each}
	</ul>
</section>
