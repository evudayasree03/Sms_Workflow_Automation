<script lang="ts">
	import AppShell from '#lib/components/AppShell.svelte';
	import Button from '#lib/components/Button.svelte';
	import Input from '#lib/components/Input.svelte';

	let country = $state('India');
	let selectedFileName = $state('');
	let submitted = $state(false);

	function handleFile(event: Event) {
		const file = (event.currentTarget as HTMLInputElement).files?.[0];
		selectedFileName = file ? file.name : '';
	}
</script>

<AppShell mode="Production" activeNav="Templates">
	<h1>Verification of the Business Organization</h1>
	<form
		class="form"
		onsubmit={(e) => {
			e.preventDefault();
			submitted = true;
		}}
	>
		<Input label="Country" required bind:value={country} />
		<label class="upload">
			<span>Upload Business Registration Certificate (PDF/JPG/PNG Allowed MAX 10 MB)</span>
			<input type="file" accept=".pdf,.jpg,.jpeg,.png" onchange={handleFile} required />
			{#if selectedFileName}
				<strong class="file-name">{selectedFileName}</strong>
			{/if}
		</label>
		<Button type="submit" fullWidth>Submit for Verification</Button>
		{#if submitted}
			<p class="status">Verification document submitted for review.</p>
			<a class="continue-link" href="/templates">Continue to Templates</a>
		{/if}
	</form>
</AppShell>

<style>
	h1 {
		margin: 0 0 20px;
		font-size: 24px;
	}
	.form {
		max-width: 480px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
	.upload {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 18px;
		border-radius: 12px;
		border: 1px dashed var(--line-strong);
		background: var(--surface-100);
		font-size: 12px;
		color: var(--ink-muted);
	}
	.file-name {
		font-family: var(--font-mono);
		color: var(--ink);
	}
	.status {
		margin: 0;
		font-size: 13px;
		color: var(--success);
	}
	.continue-link {
		align-self: flex-start;
		color: var(--primary);
		font-size: 13px;
		text-decoration: none;
	}
	.continue-link:hover {
		text-decoration: underline;
	}
</style>
