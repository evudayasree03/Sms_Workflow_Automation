<script lang="ts">
	import AppShell from '#lib/components/AppShell.svelte';
	import DataTable, { type Column } from '#lib/components/DataTable.svelte';
	import StatCard from '#lib/components/StatCard.svelte';
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	type CampaignStatus = 'Completed' | 'Scheduled' | 'Draft' | 'Running' | 'Paused' | 'Stopped';

	interface Campaign {
		id: string;
		name: string;
		contactList: string;
		status: CampaignStatus;
		from: string;
		to: string;
	}

	interface CampaignRow extends Record<string, unknown> {
		id: string;
		name: string;
		contactList: string;
		status: CampaignStatus;
		from: string;
		to: string;
	}

	let mode = $state<'Dev' | 'Production'>('Dev');
	let searchQuery = $state('');
	let showFilters = $state(false);
	let filterById = $state(true);
	let filterByName = $state(true);
	let dateFrom = $state('');
	let dateTo = $state('');
	let statusFilter = $state('All');

	let campaigns = $state<Campaign[]>([
		{
			id: 'CM342',
			name: 'Diwali Offer 2026',
			contactList: 'PhoneBook_1',
			status: 'Completed',
			from: '2026-11-01',
			to: '2026-11-20'
		},
		{
			id: 'CM343',
			name: 'Cart Reminder',
			contactList: 'Amazon',
			status: 'Running',
			from: '2026-12-01',
			to: '2026-12-15'
		},
		{
			id: 'CM344',
			name: 'New Year Promotion',
			contactList: 'Customers',
			status: 'Scheduled',
			from: '2026-12-26',
			to: '2027-01-05'
		},
		{
			id: 'CM345',
			name: 'Welcome Campaign',
			contactList: 'New Users',
			status: 'Draft',
			from: '2026-12-20',
			to: '2026-12-30'
		}
	]);

	const statusOptions = ['All', 'Completed', 'Scheduled', 'Draft', 'Running', 'Paused', 'Stopped'];

	const columns: Column<CampaignRow>[] = [
		{ key: 'id', label: 'Campaign ID', mono: true, sortable: true },
		{ key: 'name', label: 'Campaign Name', sortable: true },
		{ key: 'contactList', label: 'Contact List' },
		{ key: 'status', label: 'Status', sortable: true, cell: statusCell },
		{ key: 'from', label: 'From', mono: true },
		{ key: 'to', label: 'To', mono: true }
	];

	const filteredCampaigns = $derived(
		campaigns.filter((campaign) => {
			const query = searchQuery.trim().toLowerCase();

			const matchesSearch =
				!query ||
				(filterById && campaign.id.toLowerCase().includes(query)) ||
				(filterByName && campaign.name.toLowerCase().includes(query));

			const matchesStatus = statusFilter === 'All' || campaign.status === statusFilter;

			const matchesFrom = !dateFrom || campaign.from >= dateFrom;
			const matchesTo = !dateTo || campaign.to <= dateTo;

			return matchesSearch && matchesStatus && matchesFrom && matchesTo;
		})
	);

	const tableRows = $derived(
		filteredCampaigns.map((campaign) => ({
			id: campaign.id,
			name: campaign.name,
			contactList: campaign.contactList,
			status: campaign.status,
			from: formatDate(campaign.from),
			to: formatDate(campaign.to)
		}))
	);

	const totalCampaigns = $derived(campaigns.length);
	const completedCampaigns = $derived(
		campaigns.filter((campaign) => campaign.status === 'Completed').length
	);
	const runningCampaigns = $derived(
		campaigns.filter((campaign) => campaign.status === 'Running').length
	);
	const scheduledCampaigns = $derived(
		campaigns.filter((campaign) => campaign.status === 'Scheduled').length
	);

	function formatDate(date: string) {
		if (!date) return '—';

		const [year, month, day] = date.split('-');
		return `${day}/${month}/${year}`;
	}

	function clearFilters() {
		searchQuery = '';
		filterById = true;
		filterByName = true;
		dateFrom = '';
		dateTo = '';
		statusFilter = 'All';
	}

	onMount(() => {
		try {
			const saved: Campaign[] = JSON.parse(localStorage.getItem('nitrostack-campaigns') || '[]');

			const merged = [...campaigns];

			for (const item of saved) {
				const index = merged.findIndex((campaign) => campaign.id === item.id);

				if (index >= 0) {
					merged[index] = { ...merged[index], ...item };
				} else {
					merged.push(item);
				}
			}

			campaigns = merged;

			localStorage.setItem('nitrostack-campaigns', JSON.stringify(campaigns));
		} catch (error) {
			console.error('Unable to load saved campaigns:', error);
		}
	});

	function editCampaign(id: string) {
		goto(`/campaign/new?id=${encodeURIComponent(id)}`);
	}

	function deleteCampaign(id: string) {
		const confirmed = confirm('Are you sure you want to delete this campaign?');
		if (!confirmed) return;
		campaigns = campaigns.filter((campaign) => campaign.id !== id);
		localStorage.setItem('nitrostack-campaigns', JSON.stringify(campaigns));
	}

	function closeActionMenu(event: MouseEvent) {
		if (!(event.currentTarget instanceof HTMLButtonElement)) return;

		const menu = event.currentTarget.closest('details');
		if (menu instanceof HTMLDetailsElement) menu.open = false;
	}
</script>

{#snippet statusCell(row: CampaignRow)}
	<StatusBadge status={row.status} />
{/snippet}

{#snippet rowActions(row: CampaignRow)}
	{#if row.status === 'Scheduled' || row.status === 'Draft'}
		<details class="action-menu">
			<summary class="action-menu__trigger" aria-label={`Actions for ${row.name}`} title="Actions">
				<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<circle cx="5" cy="12" r="1.7" />
					<circle cx="12" cy="12" r="1.7" />
					<circle cx="19" cy="12" r="1.7" />
				</svg>
			</summary>
			<div class="action-menu__items">
				<button
					type="button"
					class="action-menu__item"
					onclick={(event) => {
						closeActionMenu(event);
						editCampaign(row.id);
					}}
				>
					Edit
				</button>
				<button
					type="button"
					class="action-menu__item action-menu__item--danger"
					onclick={(event) => {
						closeActionMenu(event);
						deleteCampaign(row.id);
					}}
				>
					Delete
				</button>
			</div>
		</details>
	{:else}
		<span class="no-actions">—</span>
	{/if}
{/snippet}

<svelte:head>
	<title>Campaigns | NitroStack</title>
	<meta name="description" content="Manage and monitor your NitroStack messaging campaigns." />
</svelte:head>

<AppShell
	bind:mode
	activeNav="Campaigns"
	creditsLabel={mode === 'Dev' ? '100 Demo Credits' : 'Wallet: 10,550'}
>
	<main class="campaign-page">
		<header class="page-header">
			<div>
				<h1>Campaigns</h1>
				<p>Manage and monitor your messaging campaigns.</p>
			</div>
			<a href="/campaign/new" class="new-campaign">
				<span class="plus" aria-hidden="true">+</span>
				New Campaign
			</a>
		</header>

		<section class="campaign-stats" aria-label="Campaign summary">
			<StatCard label="Total campaigns" value={totalCampaigns} />
			<StatCard label="Completed" value={completedCampaigns} />
			<StatCard label="In progress" value={runningCampaigns} />
			<StatCard label="Scheduled" value={scheduledCampaigns} />
		</section>

		<section class="campaign-controls">
			<div class="search-box">
				<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.7" />
					<path d="m16 16 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
				</svg>

				<input
					type="search"
					bind:value={searchQuery}
					placeholder="Search (By id, name)"
					aria-label="Search campaigns by ID or name"
				/>

				{#if searchQuery}
					<button class="clear-search" onclick={() => (searchQuery = '')} aria-label="Clear search">
						×
					</button>
				{/if}
			</div>

			<button
				class={{ 'filter-button': true, 'filter-active': showFilters }}
				onclick={() => (showFilters = !showFilters)}
				aria-expanded={showFilters}
			>
				<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<path
						d="M4 6h16M7 12h10m-7 6h4"
						stroke="currentColor"
						stroke-width="1.7"
						stroke-linecap="round"
					/>
				</svg>
				Filters
				<span>{showFilters ? '⌃' : '⌄'}</span>
			</button>
		</section>

		{#if showFilters}
			<section class="filter-panel">
				<div class="filter-group">
					<h3>Search by</h3>

					<label class="check-option">
						<input type="checkbox" bind:checked={filterById} />
						Campaign ID
					</label>

					<label class="check-option">
						<input type="checkbox" bind:checked={filterByName} />
						Campaign Name
					</label>
				</div>

				<div class="filter-group date-filter">
					<h3>By date</h3>

					<label>
						From
						<input type="date" bind:value={dateFrom} />
					</label>

					<label>
						To
						<input type="date" bind:value={dateTo} />
					</label>
				</div>

				<div class="filter-group">
					<h3>By Status</h3>

					{#each statusOptions as status}
						<label class="check-option">
							<input type="radio" name="campaign-status" value={status} bind:group={statusFilter} />
							{status}
						</label>
					{/each}
				</div>

				<div class="filter-actions">
					<button class="reset-button" onclick={clearFilters}> Reset </button>

					<button class="apply-button" onclick={() => (showFilters = false)}> Apply </button>
				</div>
			</section>
		{/if}

		<section class="campaign-list">
			<div class="section-heading">
				<div>
					<h2>Existing Campaigns</h2>
					<p>View and manage your campaigns.</p>
				</div>

				<span class="result-count">
					{filteredCampaigns.length} results
				</span>
			</div>

			<div class="table-surface">
				<DataTable
					{columns}
					rows={tableRows}
					rowKey={(row) => row.id}
					{rowActions}
					emptyText="No campaigns found. Try changing your search or filters."
				/>
			</div>

			<footer class="table-footer">
				<span>
					Showing {filteredCampaigns.length} of {campaigns.length} campaigns
				</span>
			</footer>
		</section>
	</main>
</AppShell>

<style>
	.campaign-page {
		width: 100%;
		min-width: 0;
		color: var(--ink);
	}

	.page-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		margin-bottom: 24px;
	}

	.page-header h1 {
		margin: 0;
		font-size: 24px;
		font-weight: 600;
		letter-spacing: -0.02em;
	}

	.page-header p {
		margin: 6px 0 0;
		color: var(--ink-muted);
		font-size: 13px;
	}

	.new-campaign {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		min-height: 38px;
		padding: 0 16px;
		border: 1px solid var(--primary);
		border-radius: 6px;
		background: var(--primary);
		color: var(--primary-ink);
		font-size: 13px;
		font-weight: 600;
		text-decoration: none;
		white-space: nowrap;
	}

	.new-campaign:hover {
		filter: brightness(1.1);
	}

	.plus {
		font-size: 18px;
		line-height: 1;
	}

	.campaign-stats {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 16px;
		margin-bottom: 24px;
	}

	.campaign-controls {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 20px;
	}

	.search-box {
		display: flex;
		align-items: center;
		gap: 10px;
		width: min(420px, 100%);
		min-height: 42px;
		padding: 0 12px;
		border: 1px solid var(--line);
		border-radius: var(--radius-md, 8px);
		background: var(--surface-100);
	}

	.search-box:focus-within {
		border-color: var(--primary);
	}

	.search-box svg {
		flex: 0 0 17px;
		width: 17px;
		color: var(--ink-muted);
	}

	.search-box input {
		width: 100%;
		min-width: 0;
		border: 0;
		outline: 0;
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-size: 13px;
	}

	.search-box input::placeholder {
		color: var(--ink-muted);
	}

	.clear-search {
		border: 0;
		background: transparent;
		color: var(--ink-muted);
		font-size: 20px;
		cursor: pointer;
	}

	.filter-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		min-height: 42px;
		padding: 0 15px;
		border: 1px solid var(--line);
		border-radius: var(--radius-md, 8px);
		background: var(--surface-200);
		color: var(--ink);
		font-size: 13px;
		cursor: pointer;
	}

	.filter-button:hover,
	.filter-button.filter-active {
		border-color: var(--primary);
	}

	.filter-button svg {
		width: 17px;
		height: 17px;
	}

	.filter-panel {
		display: grid;
		grid-template-columns: 1fr 1.3fr 1fr auto;
		gap: 25px;
		align-items: start;
		margin: -8px 0 22px;
		padding: 20px;
		border: 1px solid var(--line);
		border-radius: var(--radius-md, 10px);
		background: var(--surface-100);
	}

	.filter-group h3 {
		margin: 0 0 13px;
		font-size: 12px;
		font-weight: 650;
	}

	.check-option {
		display: flex;
		align-items: center;
		gap: 9px;
		margin: 9px 0;
		color: var(--ink-muted);
		font-size: 12px;
		cursor: pointer;
	}

	.check-option input {
		width: 14px;
		height: 14px;
		margin: 0;
		accent-color: var(--primary);
	}

	.date-filter label {
		display: flex;
		align-items: center;
		gap: 10px;
		margin: 8px 0;
		color: var(--ink-muted);
		font-size: 11px;
	}

	.date-filter input {
		width: 145px;
		min-height: 31px;
		padding: 4px 7px;
		border: 1px solid var(--line);
		border-radius: 5px;
		background: var(--surface-200);
		color: var(--ink);
		font: inherit;
	}

	.filter-actions {
		display: flex;
		flex-direction: column;
		gap: 9px;
		align-self: end;
	}

	.reset-button,
	.apply-button {
		min-height: 34px;
		padding: 0 12px;
		border-radius: 6px;
		font-size: 11px;
		font-weight: 600;
		cursor: pointer;
	}

	.reset-button {
		border: 1px solid var(--line);
		background: transparent;
		color: var(--ink-muted);
	}

	.apply-button {
		border: 1px solid var(--primary);
		background: var(--primary);
		color: white;
	}

	.campaign-list {
		margin-top: 0;
	}

	.section-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		margin-bottom: 13px;
	}

	.section-heading h2 {
		margin: 0;
		font-size: 16px;
		font-weight: 600;
	}

	.section-heading p {
		margin: 5px 0 0;
		color: var(--ink-muted);
		font-size: 12px;
	}

	.result-count {
		color: var(--ink-muted);
		font-size: 12px;
	}

	.table-surface {
		min-width: 0;
	}

	.table-footer {
		padding: 15px 2px;
		color: var(--ink-muted);
		font-size: 11px;
	}

	.action-menu {
		position: relative;
		display: inline-block;
		text-align: left;
	}

	.action-menu__trigger {
		display: inline-flex;
		width: 34px;
		height: 32px;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--line-strong);
		border-radius: 6px;
		background: var(--surface-100);
		color: var(--ink-muted);
		cursor: pointer;
		list-style: none;
	}

	.action-menu__trigger::-webkit-details-marker {
		display: none;
	}

	.action-menu__trigger:hover,
	.action-menu[open] .action-menu__trigger {
		border-color: var(--primary);
		color: var(--ink);
	}

	.action-menu__trigger:focus-visible,
	.action-menu__item:focus-visible {
		outline: 2px solid var(--primary);
		outline-offset: 2px;
	}

	.action-menu__trigger svg {
		width: 18px;
		height: 18px;
	}

	.action-menu__items {
		position: absolute;
		bottom: calc(100% + 4px);
		right: 0;
		z-index: 2;
		display: grid;
		min-width: 120px;
		padding: 4px;
		border: 1px solid var(--line-strong);
		border-radius: 8px;
		background: var(--surface-100);
		box-shadow: 0 8px 20px rgb(0 0 0 / 12%);
	}

	.action-menu__item {
		padding: 8px 10px;
		border: 0;
		border-radius: 4px;
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-size: 12px;
		text-align: left;
		cursor: pointer;
	}

	.action-menu__item:hover {
		background: var(--surface-200);
	}

	.action-menu__item--danger {
		color: var(--danger);
	}

	.no-actions {
		color: var(--ink-muted);
	}

	@media (max-width: 1050px) {
		.campaign-stats {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.filter-panel {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.filter-actions {
			flex-direction: row;
			align-self: center;
		}
	}

	@media (max-width: 700px) {
		.page-header {
			align-items: flex-start;
		}

		.filter-panel {
			grid-template-columns: 1fr;
			gap: 18px;
		}

		.campaign-controls {
			align-items: stretch;
		}

		.search-box {
			flex: 1;
			width: auto;
		}
	}

	@media (max-width: 450px) {
		.page-header {
			flex-direction: column;
			align-items: stretch;
		}

		.new-campaign {
			align-self: flex-start;
		}

		.campaign-controls {
			flex-direction: column;
		}

		.filter-button {
			align-self: flex-start;
		}

		.campaign-stats {
			gap: 10px;
		}
	}
</style>
