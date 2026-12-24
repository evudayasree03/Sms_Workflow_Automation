<script lang="ts">
	import { goto } from '$app/navigation';
	import AppShell from '#lib/components/AppShell.svelte';
	import Button from '#lib/components/Button.svelte';
	import Input from '#lib/components/Input.svelte';

	let peId = $state('');
	let operator = $state('');
	let businessName = $state('');
	let headers = $state<string[]>([]);
	let templateIds = $state<string[]>([]);
	let headerDraft = $state('');
	let templateIdDraft = $state('');
	let confirmed = $state(false);

	function addValue(type: 'header' | 'templateId') {
		const value = (type === 'header' ? headerDraft : templateIdDraft).trim();
		if (!value) return;

		if (type === 'header') {
			headers = [...headers, value];
			headerDraft = '';
		} else {
			templateIds = [...templateIds, value];
			templateIdDraft = '';
		}
	}

	function removeValue(type: 'header' | 'templateId', index: number) {
		if (type === 'header') {
			headers = headers.filter((_, i) => i !== index);
		} else {
			templateIds = templateIds.filter((_, i) => i !== index);
		}
	}

	function addOnEnter(event: KeyboardEvent, type: 'header' | 'templateId') {
		if (event.key === 'Enter') {
			event.preventDefault();
			addValue(type);
		}
	}

	async function submitVerification(event: SubmitEvent) {
		event.preventDefault();
		await goto('/dlt/verification');
	}
</script>

<AppShell mode="Production" activeNav="Templates">
	<h1>Continue With PE ID</h1>
	<form class="form" onsubmit={submitVerification}>
		<Input label="Principal Entity (PE) ID" mono required bind:value={peId} />
		<Input label="DLT portal/operator" required bind:value={operator} />
		<Input label="Registered business name" required bind:value={businessName} />

		<div class="multi-select-field">
			<label class="field-label" for="registered-headers">
				Registered headers / Sender IDs (character limit - 6)
			</label>
			<div class="multi-select">
				{#each headers as header, i (header + i)}
					<span class="chip">
						<span>{header}</span>
						<button
							type="button"
							aria-label="Remove header {header}"
							onclick={() => removeValue('header', i)}
						>
							×
						</button>
					</span>
				{/each}
				<input
					id="registered-headers"
					aria-label="Add registered header"
					class="multi-select__input mono"
					maxlength={6}
					placeholder="Type a header and press Enter"
					bind:value={headerDraft}
					onkeydown={(event) => addOnEnter(event, 'header')}
				/>
				<Button type="button" size="sm" variant="secondary" onclick={() => addValue('header')}>
					Add
				</Button>
			</div>
		</div>

		<div class="multi-select-field">
			<label class="field-label" for="registered-template-ids">
				Registered content template IDs
			</label>
			<div class="multi-select">
				{#each templateIds as templateId, i (templateId + i)}
					<span class="chip">
						<span>{templateId}</span>
						<button
							type="button"
							aria-label="Remove template ID {templateId}"
							onclick={() => removeValue('templateId', i)}
						>
							×
						</button>
					</span>
				{/each}
				<input
					id="registered-template-ids"
					aria-label="Add registered content template ID"
					class="multi-select__input mono"
					placeholder="Type a template ID and press Enter"
					bind:value={templateIdDraft}
					onkeydown={(event) => addOnEnter(event, 'templateId')}
				/>
				<Button type="button" size="sm" variant="secondary" onclick={() => addValue('templateId')}>
					Add
				</Button>
			</div>
		</div>

		<label class="check">
			<input type="checkbox" bind:checked={confirmed} required />
			I confirm that these registration details belong to my business.
		</label>

		<Button type="submit" fullWidth>Verify DLT Details</Button>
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
		gap: 14px;
	}
	.check {
		display: flex;
		gap: 8px;
		align-items: center;
		font-size: 13px;
		color: var(--ink-muted);
	}
	.multi-select-field {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.field-label {
		font-size: 13px;
		font-weight: 500;
		color: var(--ink);
	}
	.multi-select {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		min-height: 42px;
		padding: 6px 8px;
		border: 1px solid var(--line-strong);
		border-radius: 6px;
		background: var(--surface-100);
	}
	.multi-select:focus-within {
		border-color: var(--primary);
	}
	.multi-select__input {
		flex: 1;
		min-width: 160px;
		height: 30px;
		padding: 0 4px;
		border: 0;
		outline: none;
		background: transparent;
		color: var(--ink);
		font: 14px var(--font-sans);
	}
	.multi-select__input::placeholder {
		color: var(--ink-muted);
	}
	.multi-select__input.mono {
		font-family: var(--font-mono);
	}
	.chip {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 6px 4px 9px;
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		background: var(--surface-200);
		color: var(--ink);
		font: 12px var(--font-mono);
	}
	.chip button {
		display: inline-grid;
		width: 18px;
		height: 18px;
		place-items: center;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: var(--ink-muted);
		font: 16px/1 var(--font-sans);
		cursor: pointer;
	}
	.chip button:hover {
		background: var(--surface-100);
		color: var(--ink);
	}
	.chip button:focus-visible {
		outline: 2px solid var(--primary);
	}
</style>
