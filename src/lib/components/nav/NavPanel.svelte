<script lang="ts">
	import ArrowRight from 'phosphor-svelte/lib/ArrowRight';
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	import Button from '$lib/components/Button.svelte';
	import LaneMark from '$lib/components/nav/LaneMark.svelte';
	import {
		docsUrl,
		featuredPost,
		isCurrentItem,
		pricingHref,
		sisterProducts,
		type NavItem,
		type NavMenu,
		type NavSection
	} from '$lib/navigation/menu';

	interface Props {
		menu: NavMenu;
		id: string;
		pathname: string;
		onLinkClick: (item: NavItem) => void;
	}

	let { menu, id, pathname, onLinkClick }: Props = $props();

	const post = featuredPost();
	const section = (sectionId: string): NavSection | undefined =>
		menu.sections.find((candidate) => candidate.id === sectionId);
	const focusRing =
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
</script>

{#snippet itemLink(item: NavItem)}
	{@const isCurrent = isCurrentItem(item, pathname)}
	<a
		href={item.href}
		target={item.external ? '_blank' : undefined}
		rel={item.external ? 'noopener noreferrer' : undefined}
		aria-current={isCurrent ? 'page' : undefined}
		class="-ml-px flex items-center gap-1.5 border-l py-1.5 pl-4 type-h4 transition-colors hover:border-primary hover:text-primary {focusRing} {isCurrent
			? 'border-primary text-primary'
			: 'border-transparent text-surface'}"
		onclick={() => onLinkClick(item)}
	>
		{item.label}
		{#if item.external}
			<ArrowUpRight size={14} class="text-subtle" aria-hidden="true" />
			<span class="sr-only">(opens in a new tab)</span>
		{/if}
	</a>
{/snippet}

{#snippet columnLabel(text: string)}
	<p class="pb-3 text-sm leading-5 font-semibold text-subtle">{text}</p>
{/snippet}

{#snippet linkList(items: NavItem[])}
	<ul class="flex flex-col border-l border-surface/10">
		{#each items as item (item.href)}
			<li>{@render itemLink(item)}</li>
		{/each}
	</ul>
{/snippet}

<div {id}>
	{#if menu.key === 'product'}
		<!-- Links in the heading face at h4 size, each column's list hung on a hairline (redesign, 4 Dec, after Retool's menus). -->
		<div class="mx-auto grid max-w-page grid-cols-3 gap-10 px-6 pt-8 pb-9">
			{#each menu.sections as lane (lane.id)}
				<div class="flex flex-col">
					<div class="flex items-center gap-3 pb-4">
						<LaneMark lane={lane.lane ?? 'shared'} size="sm" />
						<div>
							<p class="text-sm leading-5 font-semibold text-surface">{lane.title}</p>
							<p class="text-xs leading-4 text-subtle">{lane.subtitle}</p>
						</div>
					</div>
					{@render linkList(lane.items)}
				</div>
			{/each}
		</div>
		<div class="bg-background">
			<div
				class="mx-auto flex h-13 max-w-page items-center justify-between px-6 text-caption leading-[19px]"
			>
				<p class="flex items-center gap-2.5 px-3 text-subtle">
					<span class="size-1.5 bg-primary" aria-hidden="true"></span>
					Free tier: 3,000 emails a month, no credit card.
					<a
						href="/free-email-api/"
						class="font-semibold text-surface underline-offset-4 hover:underline {focusRing}"
						onclick={() => onLinkClick({ label: 'Free email API', href: '/free-email-api/' })}
					>
						Free email API
					</a>
				</p>
				<a
					href={pricingHref}
					class="group flex items-center gap-1.5 px-3 font-semibold text-primary {focusRing}"
					onclick={() => onLinkClick({ label: 'Compare plans and prices', href: pricingHref })}
				>
					Compare plans and prices
					<ArrowRight size={12} class="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
				</a>
			</div>
		</div>
	{:else if menu.key === 'developers'}
		{@const docs = section('docs')?.items[0]}
		{@const reference = section('reference')}
		{@const quickstarts = section('quickstarts')}
		<div class="mx-auto grid max-w-page grid-cols-[1fr_1fr_1.4fr] gap-10 px-6 pt-8 pb-9">
			{#if docs}
				<!-- Most Developers links land in the docs, so the docs get the panel's one solid button. -->
				<div class="flex flex-col justify-between gap-5 bg-plum p-6">
					<div class="flex flex-col gap-2">
						<p class="type-h3 text-white">Documentation</p>
						<p class="text-body-sm text-pretty text-white/70">
							Guides, API reference and quickstarts. Send your first email in a few minutes.
						</p>
					</div>
					<div class="flex flex-col gap-3">
						<code
							class="block overflow-hidden bg-plum-raised px-3 py-2.5 text-xs leading-[18px] text-ellipsis whitespace-nowrap text-[#F9A8B8]"
							aria-hidden="true">$ composer require lettr/lettr-laravel</code
						>
						<Button
							href={docs.href}
							target="_blank"
							rel="noopener noreferrer"
							class="w-full"
							onclick={() => onLinkClick(docs)}
						>
							Open the docs
							<ArrowUpRight aria-hidden="true" />
							<span class="sr-only">(opens in a new tab)</span>
						</Button>
					</div>
				</div>
			{/if}
			{#if reference}
				<div class="flex flex-col">
					{@render columnLabel(reference.title)}
					{@render linkList(reference.items)}
				</div>
			{/if}
			{#if quickstarts}
				<div class="flex flex-col">
					{@render columnLabel(quickstarts.title)}
					<ul class="grid grid-cols-2 border-l border-surface/10">
						{#each quickstarts.items as item (item.href)}
							<li>
								<a
									href={item.href}
									target={item.external ? '_blank' : undefined}
									rel={item.external ? 'noopener noreferrer' : undefined}
									class="-ml-px flex items-center gap-2.5 border-l border-transparent py-1.5 pl-4 type-h4 text-surface transition-colors hover:border-primary hover:text-primary {focusRing}"
									onclick={() => onLinkClick(item)}
								>
									{#if item.icon}
										<img src={item.icon} alt="" class="size-5" loading="lazy" />
									{/if}
									{item.label}
									{#if item.external}
										<span class="sr-only">quickstart (opens in a new tab)</span>
									{/if}
								</a>
							</li>
						{/each}
					</ul>
					<p class="pt-4 text-caption leading-[19px] text-subtle">
						Another language? The <a
							href="{docsUrl}/api-reference/introduction"
							target="_blank"
							rel="noopener noreferrer"
							class="font-semibold text-surface underline-offset-4 hover:underline {focusRing}"
							onclick={() =>
								onLinkClick({ label: 'REST API', href: `${docsUrl}/api-reference/introduction`, external: true })}
							>REST API</a
						> works from anything that speaks HTTP.
					</p>
				</div>
			{/if}
		</div>
	{:else}
		<div class="mx-auto grid max-w-page grid-cols-[1fr_1fr_1.6fr] gap-10 px-6 pt-8 pb-9">
			{#each menu.sections as group (group.id)}
				<div class="flex flex-col">
					{@render columnLabel(group.title)}
					{@render linkList(group.items)}
				</div>
			{/each}
			<div class="flex flex-col gap-4">
				{#if post}
					<a
						href="/blog/{post.slug}/"
						class="group flex flex-col gap-3 bg-background p-6 transition-colors hover:bg-primary-soft {focusRing}"
						onclick={() => onLinkClick({ label: post.title, href: `/blog/${post.slug}/` })}
					>
						<span class="text-sm leading-5 font-semibold text-primary">
							From the blog · {post.readTime}
						</span>
						<span class="font-heading text-xl leading-[27px] tracking-[-0.02em] text-surface">
							{post.title}
						</span>
						<span class="flex items-center gap-1.5 pt-1 text-caption font-semibold text-surface">
							Read the article
							<ArrowRight size={12} class="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
						</span>
					</a>
				{/if}
				<div class="flex items-center gap-4 px-1">
					<p class="text-xs text-subtle">Same makers</p>
					{#each sisterProducts as product (product.href)}
						<a
							href={product.href}
							target="_blank"
							rel="noopener noreferrer"
							class="flex items-center gap-2 text-caption font-semibold text-surface underline-offset-4 hover:underline {focusRing}"
							onclick={() => onLinkClick(product)}
						>
							{#if product.icon}
								<img src={product.icon} alt="" class="size-4" loading="lazy" />
							{/if}
							{product.label}
							<span class="sr-only">(opens in a new tab)</span>
						</a>
					{/each}
				</div>
			</div>
		</div>
	{/if}
</div>
