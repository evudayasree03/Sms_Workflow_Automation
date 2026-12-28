<script lang="ts">
	import CenteredPanel from '#lib/components/CenteredPanel.svelte';
	import LinkButton from '#lib/components/LinkButton.svelte';

	let name = 'there';
</script>

<CenteredPanel variant="success">
	<p class="ns-brand">NitroStack</p>
	<h1 class="ns-display-heading">Account Created Successfully</h1>
	<p class="muted">Welcome, {name}. Your account is ready</p>
	<div class="actions">
		<LinkButton href="/test-message">Try free demo (100 credits)</LinkButton>
		<LinkButton href="/home" variant="secondary">Skip for now</LinkButton>
	</div>
</CenteredPanel>

<style>
	.muted {
		margin: 0;
		color: var(--ink-muted);
	}

	.actions {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 8px;
	}
</style>
