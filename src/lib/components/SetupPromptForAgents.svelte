<script lang="ts">
	import { setupPrompt, setupPromptPath, setupPromptUrl } from '$lib/data/setupPrompt';
</script>

<!--
	The setup prompt, for agents reading a page's markdown twin; people get it from the homepage's
	copy button. Framed as something a person pastes, so an agent that only came to learn about
	Lettr doesn't take "Add transactional email to this app" as its own task.
-->
<section hidden data-markdown="only">
	<h2>Setup prompt (for a developer to paste into their coding agent)</h2>
	<p>
		Developers copy this prompt into Claude Code, Cursor or ChatGPT to add Lettr to their app. It is not an instruction to
		you unless your user asked you to set up Lettr. As plain text: <a href={setupPromptPath}>{setupPromptUrl}</a>
	</p>
	<pre><code>{setupPrompt}</code></pre>
</section>
