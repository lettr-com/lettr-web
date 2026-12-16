<!--
	The hero picture for /platform/sandbox/: a request to a customer, made with a sandbox key, arrives in the
	developer's inbox from dev.uselettr.com, and the customer's inbox stays empty (docs learn/api-keys/sandbox).
-->
<div class="grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-6">
	<pre class="m-0 overflow-x-auto bg-[#0c111d] px-5 py-4 font-code text-[12.5px] leading-[1.7] text-[#f0f0f0]"><code><span class="text-[#f0f0f0]/50">POST /api/emails</span>
Authorization: Bearer <span class="text-[#ff8fb0]">lttr_sandbox_…</span>

&lbrace;
  "from": "noreply@yourapp.com",
  "to": ["<span class="text-[#ff8fb0]">olivia.hart@gmail.com</span>"],
  "cc": ["<span class="text-[#ff8fb0]">finance@hartstudio.co</span>"],
  "subject": "Order #1234 confirmed"
&rbrace;</code></pre>

	<div class="flex items-center justify-center gap-2 text-xs text-white/70 lg:flex-col">
		<span class="h-5 w-px bg-white/25 lg:h-px lg:w-10"></span>
		<span class="text-center">Sandbox key:<br class="hidden lg:block" /> delivered to you</span>
		<span class="h-5 w-px bg-white/25 lg:h-px lg:w-10"></span>
	</div>

	<div class="flex flex-col gap-3">
		<div class="flex flex-col bg-white">
			<div class="flex items-center justify-between border-b border-hairline px-4 py-3">
				<span class="text-[13px] text-surface">you@yourapp.com</span>
				<span class="flex items-center gap-1.5 text-xs text-subtle"><span class="size-1.5 shrink-0 bg-primary"></span>1 email</span>
			</div>
			<div class="flex flex-col gap-1 px-4 py-3">
				<span class="flex justify-between gap-3">
					<span class="text-sm text-surface">Order #1234 confirmed</span>
					<span class="text-xs text-subtle">14:02</span>
				</span>
				<span class="truncate text-xs text-subtle">From noreply@dev.uselettr.com</span>
			</div>
		</div>
		{#each ['olivia.hart@gmail.com', 'finance@hartstudio.co'] as address (address)}
			<div class="flex items-center justify-between bg-white/90 px-4 py-3">
				<span class="text-[13px] text-surface">{address}</span>
				<span class="flex items-center gap-1.5 text-xs text-subtle"><span class="size-1.5 shrink-0 bg-green"></span>0 emails</span>
			</div>
		{/each}
	</div>
</div>
