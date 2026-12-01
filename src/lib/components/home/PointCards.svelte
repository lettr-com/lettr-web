<script lang="ts">
	import DitherSide from './DitherSide.svelte';

	// Three cards under the hero in place of the 40,000+ / 12,000+ / 12 years figures (owner request,
	// 1 Dec; those were Topol and Ecomail numbers). Built from the moment the owner liked in the record
	// band: a plum panel, one dithered object, and the animated pixel strip on its edge. No outer frame
	// and no float (moving pixel art by fractions of a pixel softened it); sprites are drawn at whole
	// multiples (72px art at 144 or 216) so every dot stays sharp. The text sits right under
	// the panel. The points recur across the wireframes and are in the strategy session's verified
	// quick facts (discovery/hifi-homepage-copy.md §7).
	interface PointCard {
		art: string;
		title: string;
		body: string;
		/** Draws the animated pixel strip on the panel's edge. */
		strip?: boolean;
		/** Makes the title a link. */
		href?: string;
	}

	interface Props {
		cards?: PointCard[];
	}

	const defaults: PointCard[] = [
		{ art: 'card-stamp', title: 'Free to start', body: '3,000 emails a month and 500 contacts, no card.', href: '/free-email-api/' },
		{ art: 'card-eu', title: 'Data in the EU', body: 'Account data stored in the EU, GDPR compliant.' },
		{ art: 'card-badge', title: 'From the team behind Topol and Ecomail', body: 'Two email products, one team, now building Lettr.', strip: true }
	];

	let { cards = defaults }: Props = $props();
</script>

<section aria-label="Why Lettr" class="section-y">
	<ul class="m-0 grid list-none gap-x-2 gap-y-10 p-0 md:grid-cols-3">
		{#each cards as card (card.art)}
			<li class="flex flex-col gap-4">
				<div class="relative aspect-[4/3] overflow-hidden bg-plum-raised" aria-hidden="true">
					<img
						src="/home/art/{card.art}.png"
						alt=""
						width="72"
						height="72"
						loading="lazy"
						class="absolute inset-0 m-auto size-36 [image-rendering:pixelated] lg:size-54"
					/>
					<!-- The pixel strip only on the last card (owner request 1 Dec). -->
					{#if card.strip}
						<div class="absolute inset-y-0 right-0">
							<DitherSide color="#ec104b" width={30} />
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
