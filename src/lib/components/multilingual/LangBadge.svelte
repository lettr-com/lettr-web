<script lang="ts">
	/* A language code chip, as the app shows it (DE, FR). Sans, so the capitals never sit in a mono face. */
	interface Props {
		code: string;
		class?: string;
	}

	let { code, class: extra = '' }: Props = $props();
</script>

<span class="{extra} inline-block border border-hairline px-1.5 py-0.5 text-[10px] leading-none text-surface">{code.toUpperCase()}</span>
