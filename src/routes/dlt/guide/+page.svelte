<script lang="ts">
	import CenteredPanel from '#lib/components/CenteredPanel.svelte';
	import LinkButton from '#lib/components/LinkButton.svelte';

	const checklist = [
		'Register your business as a Principal Entity',
		'Register your sender ID / Header',
		'Registration of Message Template',
		'Registration of Consent Template',
		'Principal Entity and Telemarketer Binding'
	];
</script>

<CenteredPanel variant="guide">
	<p class="eyebrow">Without PE ID</p>
	<h1 class="ns-heading-md">Let's get your Business a DLT registration</h1>
	<p class="muted">Here is what you'll need:</p>
	<ol class="list">
		{#each checklist as item (item)}
			<li>{item}</li>
		{/each}
	</ol>
	<div class="actions">
		<LinkButton class="guide-action" href="/home" variant="outline">Schedule a call</LinkButton>
		<LinkButton class="guide-action" href="/dlt/verify">Get Started</LinkButton>
	</div>
</CenteredPanel>

<style>
	.eyebrow {
		margin: 0;
		color: var(--ink-muted);
		font-family: var(--font-mono);
		font-size: 12px;
	}

	.muted {
		margin: 0;
		color: var(--ink-muted);
	}

	.list {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin: 0;
		padding-left: 20px;
	}

	.actions {
		display: flex;
		gap: 12px;
		margin-top: 8px;
	}

	:global(.guide-action) {
		flex: 1;
	}
</style>
