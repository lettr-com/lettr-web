<script lang="ts">
	/*
	 * A small chart for each metric group card on /platform/analytics/: sending as stacked bars (injected
	 * with a sliver rejected), delivery as accepted against targeted with bounces below, engagement as opens
	 * and clicks. Shapes only, made-up data.
	 */
	interface Props {
		kind: 'sending' | 'delivery' | 'engagement';
	}

	let { kind }: Props = $props();

	const n = 14;
	const base = Array.from({ length: n }, (_, i) => {
		const weekend = i % 7 === 5 || i % 7 === 6;
		return (weekend ? 48 : 78) + ((i * 29) % 9) * 2;
	});

	const w = 280;
	const h = 120;
	const x = (i: number) => (i / (n - 1)) * w;
	const y = (v: number) => h - (v / 100) * h;
	const line = (values: number[]) => values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
	const accepted = base.map((v) => v - 3);
	const bar = w / n;
</script>

<svg viewBox="0 0 {w} {h}" preserveAspectRatio="none" class="h-full w-full" aria-hidden="true">
	{#each [0.33, 0.66] as g (g)}
		<line x1="0" x2={w} y1={h * g} y2={h * g} stroke="currentColor" stroke-opacity="0.08" stroke-width="1" vector-effect="non-scaling-stroke" />
	{/each}
	{#if kind === 'sending'}
		{#each base as v, i (i)}
			<rect x={i * bar + bar * 0.18} width={bar * 0.64} y={y(v)} height={h - y(v)} fill="var(--color-primary)" fill-opacity="0.85" />
			<rect x={i * bar + bar * 0.18} width={bar * 0.64} y={y(v) - 4 - (i % 4 === 1 ? 4 : 0)} height={2 + (i % 4 === 1 ? 4 : 0)} fill="var(--color-primary)" fill-opacity="0.3" />
		{/each}
	{:else if kind === 'delivery'}
		<path d={`${line(accepted)} L${w},${h} L0,${h} Z`} fill="var(--color-live)" fill-opacity="0.1" />
		<path d={line(base)} fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="4 3" vector-effect="non-scaling-stroke" />
		<path d={line(accepted)} fill="none" stroke="var(--color-live)" stroke-width="2" vector-effect="non-scaling-stroke" />
		{#each base as v, i (i)}
			<rect x={i * bar + bar * 0.3} width={bar * 0.4} y={h - 4 - ((i * 7) % 5) * 1.5} height={4 + ((i * 7) % 5) * 1.5} fill="#f59e0b" />
		{/each}
	{:else}
		{#each base as v, i (i)}
			<rect x={i * bar + bar * 0.12} width={bar * 0.36} y={y(v * 0.62)} height={h - y(v * 0.62)} fill="#6366f1" fill-opacity="0.85" />
			<rect x={i * bar + bar * 0.52} width={bar * 0.36} y={y(v * 0.22)} height={h - y(v * 0.22)} fill="#6366f1" fill-opacity="0.35" />
		{/each}
	{/if}
</svg>
