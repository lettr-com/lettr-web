<script lang="ts">
	// "Coming from another tool?" from the Record wireframe (owner request, 1 Dec), between pricing and
	// the domain setup. Competitor names stay out of headlines (strategy rule); they are links to the
	// compare pages, and only tools with a compare page are listed (SendGrid first: its free plan ended).
	interface ToolLink {
		label: string;
		href: string | null;
	}

	interface Props {
		links?: ToolLink[];
	}

	const defaults: ToolLink[] = [
		{ label: 'SendGrid', href: '/compare/sendgrid/' },
		{ label: 'Mailgun', href: '/compare/mailgun/' },
		{ label: 'Amazon SES', href: '/compare/aws-ses-alternatives/' },
		{ label: 'Postmark', href: '/compare/postmark/' },
		{ label: 'Resend', href: '/compare/resend/' }
	];

	let { links = defaults }: Props = $props();
</script>

<section aria-labelledby="switching-heading" class="section-y flex flex-col gap-10">
	<h2 id="switching-heading" class="type-h2 m-0 text-balance text-surface">Coming from another tool?</h2>
	<ul class="m-0 flex list-none flex-wrap gap-x-6 gap-y-3 p-0">
		{#each links as link (link.label)}
			<li class="text-base">
				{#if link.href}
					<a href={link.href} class="text-surface underline decoration-border underline-offset-4 hover:decoration-surface">{link.label}</a>
				{:else}
					<span class="text-surface">{link.label}</span>
					<span class="text-subtle">(new page)</span>
				{/if}
			</li>
		{/each}
	</ul>
</section>
