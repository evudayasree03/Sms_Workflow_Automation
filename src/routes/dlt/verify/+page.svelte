<script lang="ts">
	import { tick } from 'svelte';
	import AppShell from '#lib/components/AppShell.svelte';
	import Button from '#lib/components/Button.svelte';
	import DataTable, { type Column } from '#lib/components/DataTable.svelte';
	import Input from '#lib/components/Input.svelte';
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import Tabs, { type TabItem } from '#lib/components/Tabs.svelte';

	let peId = $state('');
	let operator = $state('');
	let businessName = $state('');
	let headers = $state<string[]>([]);
	let templateIds = $state<string[]>([]);
	let headerDraft = $state('');
	let templateIdDraft = $state('');
	let confirmed = $state(false);
	let verified = $state(false);
	let activeChannel = $state<Channel>('sms');
	let createDialog = $state<HTMLDialogElement | null>(null);
	let senderPicker = $state<HTMLDetailsElement | null>(null);
	let templateName = $state('');
	let templateId = $state('');
	let selectedSenderIds = $state<string[]>([]);
	let messageContent = $state('');
	let variableCount = $state(1);
	let openActionId = $state<string | null>(null);
	let actionMenuElement = $state<HTMLDivElement | null>(null);
	let actionMenuPosition = $state<{ top: number; left: number } | null>(null);

	type Channel = 'sms' | 'whatsapp' | 'email';

	interface TemplateRow extends Record<string, unknown> {
		id: string;
		serial: number;
		name: string;
		templateId: string;
		senderIds: string;
		content: string;
		status: string;
		channel: Channel;
	}

	const tabs: TabItem[] = [
		{ id: 'sms', label: 'SMS' },
		{ id: 'whatsapp', label: 'WhatsApp' },
		{ id: 'email', label: 'Email' }
	];

	let templates = $state<TemplateRow[]>([
		{
			id: 'promo-1',
			serial: 1,
			name: 'Promo1',
			templateId: '120001312323131',
			senderIds: 'SWFTBM',
			content: 'SALE 50% OFF coming Soon',
			status: 'Active',
			channel: 'sms'
		},
		{
			id: 'promo-2',
			serial: 2,
			name: 'Promo2',
			templateId: '120001312212131',
			senderIds: 'SWFTBM',
			content: 'SALE 50% OFF coming Soon',
			status: 'Active',
			channel: 'sms'
		},
		{
			id: 'promo-3',
			serial: 3,
			name: 'Promo3',
			templateId: '120001313232131',
			senderIds: 'SWFTBM',
			content: 'SALE 50% OFF coming Soon',
			status: 'Active',
			channel: 'sms'
		},
		{
			id: 'promo-4',
			serial: 4,
			name: 'Promo4',
			templateId: '120001312252231',
			senderIds: 'SWFTBM',
			content: 'SALE 50% OFF coming Soon',
			status: 'Active',
			channel: 'sms'
		},
		{
			id: 'promo-5',
			serial: 5,
			name: 'Promo5',
			templateId: '120001333232323',
			senderIds: 'SWFTBM',
			content: 'SALE 50% OFF coming Soon',
			status: 'Active',
			channel: 'sms'
		},
		{
			id: 'promo-6',
			serial: 6,
			name: 'Promo6',
			templateId: '120001113232323',
			senderIds: 'SWFTBM',
			content: 'SALE 50% OFF coming Soon',
			status: 'Submitted',
			channel: 'sms'
		}
	]);

	const headerOptions = $derived(headers.length ? headers : ['SWFTBM', 'SWFTGS', 'SWFTDM']);
	const visibleTemplates = $derived(
		templates.filter((template) => template.channel === activeChannel)
	);
	const columns: Column<TemplateRow>[] = [
		{ key: 'serial', label: 'S.No', width: '64px' },
		{ key: 'name', label: 'Template Name' },
		{ key: 'templateId', label: 'Template ID', mono: true },
		{ key: 'senderIds', label: 'Sender IDs' },
		{ key: 'content', label: 'Content', cell: contentCell },
		{ key: 'status', label: 'Status', cell: statusCell },
		{ key: 'actions', label: 'Action', align: 'right', cell: actionCell }
	];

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

	function submitVerification(event: SubmitEvent) {
		event.preventDefault();
		verified = true;
	}

	function openCreateDialog() {
		selectedSenderIds = [];
		messageContent = '';
		variableCount = 1;
		if (senderPicker) senderPicker.open = false;
		createDialog?.showModal();
	}

	function toggleSenderId(senderId: string) {
		selectedSenderIds = selectedSenderIds.includes(senderId)
			? selectedSenderIds.filter((id) => id !== senderId)
			: [...selectedSenderIds, senderId];
	}

	function closeSenderPickerOnDialogClick(event: MouseEvent) {
		if (!senderPicker?.open) return;

		const target = event.target;
		if (target instanceof Element && target.closest('.sender-picker')) return;

		senderPicker.open = false;
	}

	function addVariable() {
		messageContent = `${messageContent}${messageContent ? ' ' : ''}##var${variableCount}##`;
		variableCount += 1;
	}

	function submitTemplate(event: SubmitEvent) {
		event.preventDefault();
		const nextSerial = Math.max(0, ...templates.map((template) => template.serial)) + 1;
		templates = [
			...templates,
			{
				id: `template-${nextSerial}`,
				serial: nextSerial,
				name: templateName.trim(),
				templateId: templateId.trim(),
				senderIds: selectedSenderIds.join(', ') || '—',
				content: messageContent.trim(),
				status: 'Submitted',
				channel: activeChannel
			}
		];
		resetTemplateForm();
		createDialog?.close();
	}

	function resetTemplateForm() {
		templateName = '';
		templateId = '';
		selectedSenderIds = [];
		messageContent = '';
		variableCount = 1;
	}

	function updateTemplateStatus(row: TemplateRow, status: string) {
		templates = templates.map((template) =>
			template.id === row.id ? { ...template, status } : template
		);
		closeActionMenu();
	}

	function deleteTemplate(row: TemplateRow) {
		templates = templates.filter((template) => template.id !== row.id);
		closeActionMenu();
	}

	async function toggleActionMenu(row: TemplateRow, event: MouseEvent) {
		if (openActionId === row.id) {
			closeActionMenu();
			return;
		}

		openActionId = row.id;
		actionMenuPosition = null;
		const trigger = event.currentTarget as HTMLButtonElement;
		await tick();

		const menu = actionMenuElement;
		if (!menu) {
			closeActionMenu();
			return;
		}

		const triggerRect = trigger.getBoundingClientRect();
		const menuRect = menu.getBoundingClientRect();
		const edge = 8;
		const gap = 4;
		const top =
			triggerRect.bottom + menuRect.height + gap <= window.innerHeight - edge
				? triggerRect.bottom + gap
				: Math.max(edge, triggerRect.top - menuRect.height - gap);
		const left = Math.max(
			edge,
			Math.min(triggerRect.right - menuRect.width, window.innerWidth - menuRect.width - edge)
		);

		actionMenuPosition = { top, left };
	}

	function closeActionMenu() {
		openActionId = null;
		actionMenuPosition = null;
	}

	function handleWindowClick(event: MouseEvent) {
		if (!openActionId) return;

		const target = event.target;
		if (target instanceof Element && target.closest('.action-menu, .action-trigger')) return;

		closeActionMenu();
	}
</script>

<svelte:window onclick={handleWindowClick} />

{#snippet contentCell(row: TemplateRow)}
	<span class="content-cell" title={row.content}>{row.content}</span>
{/snippet}

{#snippet statusCell(row: TemplateRow)}
	<StatusBadge status={row.status} />
{/snippet}

{#snippet actionCell(row: TemplateRow)}
	<div class="row-actions">
		<button
			type="button"
			class="action-trigger"
			aria-label="Actions for {row.name}"
			aria-haspopup="menu"
			aria-expanded={openActionId === row.id}
			onclick={(event) => toggleActionMenu(row, event)}
		>
			⋮
		</button>
		{#if openActionId === row.id}
			<div
				bind:this={actionMenuElement}
				class="action-menu"
				role="menu"
				style:left="{actionMenuPosition?.left ?? 0}px"
				style:top="{actionMenuPosition?.top ?? 0}px"
				style:visibility={actionMenuPosition ? 'visible' : 'hidden'}
			>
				<button
					type="button"
					role="menuitem"
					onclick={() =>
						updateTemplateStatus(row, row.status === 'Disabled' ? 'Active' : 'Disabled')}
				>
					{row.status === 'Disabled' ? 'Enable' : 'Disable'}
				</button>
				<button type="button" role="menuitem" onclick={() => deleteTemplate(row)}>Delete</button>
				<button type="button" role="menuitem" onclick={() => updateTemplateStatus(row, 'Tested')}>
					Test DLT
				</button>
			</div>
		{/if}
	</div>
{/snippet}

<AppShell mode="Production" activeNav="Templates">
	{#if verified}
		<div class="templates-header">
			<div>
				<h1>Templates</h1>
				<p>Manage your message templates across channels.</p>
			</div>
			<Button type="button" onclick={openCreateDialog}>Create Template</Button>
		</div>
		<div class="template-tabs">
			<Tabs bind:value={activeChannel} {tabs} ariaLabel="Template channel" />
		</div>
		<DataTable
			{columns}
			rows={visibleTemplates}
			rowKey={(row) => row.id}
			emptyText="No templates for this channel yet."
		/>
		<dialog
			bind:this={createDialog}
			class="create-dialog"
			onclose={resetTemplateForm}
			onclick={closeSenderPickerOnDialogClick}
		>
			<div class="dialog-header">
				<h2>Create Template</h2>
				<button
					type="button"
					class="dialog-close"
					aria-label="Close dialog"
					onclick={() => createDialog?.close()}
				>
					×
				</button>
			</div>
			<form class="template-form" onsubmit={submitTemplate}>
				<Input label="Template Name" required bind:value={templateName} />
				<Input label="Template ID" mono required bind:value={templateId} />
				<div class="sender-field">
					<label class="field-label" for="sender-id-picker">Sender IDs</label>
					<details bind:this={senderPicker} class="sender-picker">
						<summary id="sender-id-picker">Select headers that apply (Multiselect)</summary>
						<div class="sender-options">
							{#each headerOptions as senderId (senderId)}
								<label>
									<input
										type="checkbox"
										checked={selectedSenderIds.includes(senderId)}
										onchange={() => toggleSenderId(senderId)}
									/>
									{senderId}
								</label>
							{/each}
						</div>
					</details>
					<p class="selected-senders">
						<strong>Headers Selected:</strong>
						{selectedSenderIds.length ? selectedSenderIds.join(', ') : 'None'}
					</p>
				</div>
				<div class="message-field">
					<label class="field-label" for="template-content">Message Content</label>
					<textarea id="template-content" bind:value={messageContent} required></textarea>
					<button type="button" class="add-variable" onclick={addVariable}>
						+ Add Variable (Adds Variable in Message Content)
					</button>
				</div>
				<div class="dialog-actions">
					<Button type="button" variant="outline" onclick={() => createDialog?.close()}>
						Cancel
					</Button>
					<Button type="submit">Submit</Button>
				</div>
			</form>
		</dialog>
	{:else}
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
					{#each templateIds as registeredTemplateId, i (registeredTemplateId + i)}
						<span class="chip">
							<span>{registeredTemplateId}</span>
							<button
								type="button"
								aria-label="Remove template ID {registeredTemplateId}"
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
					<Button
						type="button"
						size="sm"
						variant="secondary"
						onclick={() => addValue('templateId')}
					>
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
	{/if}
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
	.templates-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		margin-bottom: 20px;
	}
	.templates-header h1 {
		margin: 0;
		font-size: 24px;
	}
	.templates-header p {
		margin: 5px 0 0;
		color: var(--ink-muted);
		font-size: 13px;
	}
	.template-tabs {
		margin-bottom: 14px;
	}
	:global(.content-cell) {
		display: block;
		max-width: 260px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	:global(.row-actions) {
		position: relative;
		display: inline-flex;
	}
	:global(.action-trigger) {
		width: 32px;
		height: 32px;
		border: 0;
		border-radius: 6px;
		background: transparent;
		color: var(--ink-muted);
		font-size: 20px;
		cursor: pointer;
	}
	:global(.action-trigger:hover) {
		background: var(--surface-200);
		color: var(--ink);
	}
	:global(.action-menu) {
		position: fixed;
		z-index: 20;
		display: flex;
		min-width: 140px;
		max-height: calc(100vh - 16px);
		flex-direction: column;
		overflow-y: auto;
		padding: 4px;
		border: 1px solid var(--line-strong);
		border-radius: 8px;
		background: var(--surface-100);
		box-shadow: 0 8px 24px rgb(0 0 0 / 16%);
	}
	:global(.action-menu button) {
		padding: 8px 10px;
		border: 0;
		border-radius: 4px;
		background: transparent;
		color: var(--ink);
		text-align: left;
		font: 13px var(--font-sans);
		cursor: pointer;
	}
	:global(.action-menu button:hover) {
		background: var(--surface-200);
	}
	.create-dialog {
		width: min(680px, calc(100vw - 32px));
		max-height: min(90vh, 860px);
		margin: auto;
		padding: 0;
		border: 1px solid var(--line-strong);
		border-radius: 12px;
		background: var(--surface-100);
		color: var(--ink);
		box-shadow: 0 24px 80px rgb(0 0 0 / 24%);
	}
	.create-dialog::backdrop {
		background: rgb(0 0 0 / 55%);
		backdrop-filter: blur(2px);
	}
	.dialog-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 18px 22px;
		border-bottom: 1px solid var(--line);
	}
	.dialog-header h2 {
		margin: 0;
		font-size: 18px;
	}
	.dialog-close {
		width: 32px;
		height: 32px;
		border: 0;
		border-radius: 6px;
		background: transparent;
		color: var(--ink-muted);
		font-size: 22px;
		cursor: pointer;
	}
	.dialog-close:hover {
		background: var(--surface-200);
		color: var(--ink);
	}
	.template-form {
		display: flex;
		flex-direction: column;
		gap: 18px;
		padding: 22px;
	}
	.sender-field,
	.message-field {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.sender-picker {
		position: relative;
	}
	.sender-picker summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 38px;
		padding: 0 12px;
		border: 1px solid var(--line-strong);
		border-radius: 6px;
		background: var(--surface-100);
		color: var(--ink);
		font-size: 13px;
		cursor: pointer;
		list-style: none;
	}
	.sender-picker summary::-webkit-details-marker {
		display: none;
	}
	.sender-picker summary::after {
		content: '▾';
		color: var(--ink-muted);
	}
	.sender-options {
		position: absolute;
		z-index: 3;
		top: calc(100% + 4px);
		right: 0;
		left: 0;
		display: flex;
		flex-direction: column;
		gap: 2px;
		padding: 6px;
		border: 1px solid var(--line-strong);
		border-radius: 8px;
		background: var(--surface-100);
		box-shadow: 0 8px 24px rgb(0 0 0 / 16%);
	}
	.sender-options label {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px;
		border-radius: 4px;
		font-size: 13px;
		cursor: pointer;
	}
	.sender-options label:hover {
		background: var(--surface-200);
	}
	.selected-senders {
		margin: 0;
		font-size: 13px;
		color: var(--ink-muted);
	}
	.selected-senders strong {
		margin-right: 10px;
		color: var(--ink);
	}
	.message-field textarea {
		min-height: 180px;
		resize: vertical;
		padding: 12px;
		border: 1px solid var(--line-strong);
		border-radius: 6px;
		background: var(--surface-100);
		color: var(--ink);
		font: 14px/1.5 var(--font-mono);
	}
	.message-field textarea:focus,
	.sender-picker summary:focus-visible,
	.dialog-close:focus-visible,
	:global(.action-trigger:focus-visible) {
		outline: 2px solid var(--primary);
		outline-offset: 2px;
	}
	.add-variable {
		align-self: flex-start;
		padding: 0;
		border: 0;
		background: transparent;
		color: var(--primary);
		font: 13px var(--font-sans);
		cursor: pointer;
	}
	.add-variable:hover {
		text-decoration: underline;
	}
	.dialog-actions {
		display: flex;
		justify-content: flex-end;
		gap: 10px;
		margin-top: 6px;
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
	@media (max-width: 600px) {
		.templates-header {
			align-items: flex-start;
			flex-direction: column;
		}
		.template-form {
			padding: 16px;
		}
	}
</style>
