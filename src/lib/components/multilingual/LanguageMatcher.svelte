<script lang="ts">
	import LangBadge from './LangBadge.svelte';
	import { matchRules } from '$lib/data/multilingual';

	/*
	 * Type a contact's language value and watch the three rules resolve it against a template in en, de and
	 * fr. The aliases are a subset of the accepted spellings in docs/learn/multilingual-campaigns/contact-language.
	 */
	interface TemplateLanguage {
		code: string;
		name: string;
	}

	const templateLanguages: TemplateLanguage[] = [
		{ code: 'en', name: 'English' },
		{ code: 'de', name: 'German' },
		{ code: 'fr', name: 'French' }
	];
	const primary = templateLanguages[0];

	const aliases: Record<string, string[]> = {
		en: ['eng', 'english'],
		de: ['deu', 'ger', 'german', 'deutsch', 'germany'],
		fr: ['fra', 'fre', 'french', 'francais', 'français']
	};

	const samples = ['de-AT', 'German', 'français', 'en_US', 'Deutsch', 'it', 'germn', ''];

	type Result = { kind: 'match'; language: TemplateLanguage; rule: 1 | 2 | 3 } | { kind: 'fallback'; reason: 'empty' | 'unmatched' };

	function match(raw: string): Result {
		const value = raw.trim().toLowerCase().replace(/_/g, '-');
		if (!value) return { kind: 'fallback', reason: 'empty' };
		const exact = templateLanguages.find((l) => l.code === value);
		if (exact) return { kind: 'match', language: exact, rule: 1 };
		const base = templateLanguages.find((l) => l.code === value.split('-')[0]);
		if (base) return { kind: 'match', language: base, rule: 2 };
		const named = templateLanguages.find((l) => aliases[l.code]?.includes(value));
		if (named) return { kind: 'match', language: named, rule: 3 };
		return { kind: 'fallback', reason: 'unmatched' };
	}

	function ruleState(result: Result, index: number): 'match' | 'miss' | 'skipped' {
		if (result.kind === 'fallback') return result.reason === 'empty' ? 'skipped' : 'miss';
		const rule = index + 1;
		if (rule === result.rule) return 'match';
		return rule < result.rule ? 'miss' : 'skipped';
	}

	let value = $state('de-AT');
	const result = $derived(match(value));
	const resolved = $derived(result.kind === 'match' ? result.language : primary);
</script>

<div class="bg-white">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-5 py-3 md:px-6">
		<span class="text-sm text-surface">Try a value</span>
		<span class="flex items-center gap-1.5 text-xs text-subtle">
			Template languages
			{#each templateLanguages as lang (lang.code)}<LangBadge code={lang.code} />{/each}
		</span>
	</div>
	<div class="p-5 md:p-6">
		<label class="flex flex-col gap-2">
			<span class="text-sm text-subtle">The contact's language value</span>
			<input
				type="text"
				bind:value
				placeholder="(empty)"
				spellcheck="false"
				autocomplete="off"
				class="w-full border border-hairline bg-background px-3 py-2.5 font-code text-sm text-surface outline-none placeholder:text-subtle/60 focus:border-primary"
			/>
		</label>
		<div class="mt-3 flex flex-wrap gap-1.5">
			{#each samples as sample (sample)}
				<button
					type="button"
					aria-pressed={value === sample}
					onclick={() => (value = sample)}
					class="cursor-pointer border px-2.5 py-1.5 font-code text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary {value === sample
						? 'border-primary text-primary'
						: 'border-hairline text-subtle hover:border-surface/40 hover:text-surface'}"
				>
					{sample === '' ? '(empty)' : sample}
				</button>
			{/each}
		</div>
	</div>
	<ol class="m-0 list-none border-t border-hairline p-0">
		{#each matchRules as rule, i (rule.title)}
			{@const state = ruleState(result, i)}
			<li class="flex items-center gap-3 border-t border-hairline px-5 py-3 transition-opacity first:border-t-0 md:px-6 {state === 'skipped' ? 'opacity-40' : ''}">
				<span class="flex size-6 shrink-0 items-center justify-center text-xs {state === 'match' ? 'bg-primary text-white' : 'border border-hairline text-subtle'}">{i + 1}</span>
				<span class="flex min-w-0 flex-1 flex-col">
					<span class="text-sm text-surface">{rule.title}</span>
					<span class="text-xs text-subtle">{rule.body}</span>
				</span>
				{#if state === 'match'}
					<span class="shrink-0 text-xs text-primary">Match</span>
				{:else if state === 'miss'}
					<span class="shrink-0 text-xs text-subtle">No match</span>
				{/if}
			</li>
		{/each}
	</ol>
	<div class="flex items-center justify-between gap-3 border-t border-hairline bg-background px-5 py-3 md:px-6" aria-live="polite">
		<span class="text-sm text-subtle">Gets the</span>
		<span class="flex items-center gap-2">
			{#if result.kind === 'fallback'}
				<span class="text-xs text-primary">{result.reason === 'empty' ? 'No value, so the primary' : 'No match, so the primary'}</span>
			{/if}
			<LangBadge code={resolved.code} />
			<span class="text-sm text-surface">{resolved.name} version</span>
		</span>
	</div>
</div>
