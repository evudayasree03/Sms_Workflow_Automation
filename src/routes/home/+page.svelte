<script lang="ts">
	import AppShell from '#lib/components/AppShell.svelte';
	import StatCard from '#lib/components/StatCard.svelte';
	import DataTable, { type Column } from '#lib/components/DataTable.svelte';
	import ChannelTag from '#lib/components/ChannelTag.svelte';
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import Tabs, { type TabItem } from '#lib/components/Tabs.svelte';

	let mode = $state<'Dev' | 'Production'>('Dev');
	let activeTab = $state('overview');

	const tabs: TabItem[] = [
		{ id: 'overview', label: 'Overview' },
		{ id: 'logs', label: 'Recent Logs', count: 3 }
	];

	interface LogRow extends Record<string, unknown> {
		id: string;
		channel: 'SMS' | 'WhatsApp' | 'Email';
		recipient: string;
		status: string;
	}

	const columns: Column<LogRow>[] = [
		{ key: 'id', label: 'Message ID', mono: true, sortable: true },
		{ key: 'channel', label: 'Channel', cell: channelCell },
		{ key: 'recipient', label: 'Recipient', mono: true },
		{ key: 'status', label: 'Status', sortable: true, cell: statusCell }
	];

	const rows: LogRow[] = [
		{ id: 'msg_23A', channel: 'SMS', recipient: '+91 8974563215', status: 'Delivered' },
		{ id: 'msg_23B', channel: 'WhatsApp', recipient: '+91 9876543210', status: 'Pending' },
		{ id: 'msg_23C', channel: 'Email', recipient: 'ops@zudio.example', status: 'Scheduled' }
	];
</script>

{#snippet channelCell(row: LogRow)}
	<ChannelTag channel={row.channel} size="sm" />
{/snippet}

{#snippet statusCell(row: LogRow)}
	<StatusBadge status={row.status} />
{/snippet}

<AppShell
	bind:mode
	activeNav="Home"
	creditsLabel={mode === 'Dev' ? '100 Demo Credits' : 'Wallet: 10,550'}
>
	<div class="header">
		<h1>Home</h1>
	</div>

	<section class="banner">
		<div>
			<h2>Send a test message</h2>
			<p>Messaging workflow without DLT registration</p>
		</div>
		<a class="btn-primary" href="/test-message">Send a Test message</a>
	</section>

	<section class="grid-2">
		<a class="tile" href="/dlt/verify">
			<strong>Continue with PE ID</strong>
			<span>Complete registration and verify your DLT details</span>
		</a>
		<a class="tile" href="/dlt/guide">
			<strong>New to DLT?</strong>
			<span>Get registered</span>
		</a>
	</section>

	{#if mode === 'Production'}
		<div class="tabs-wrap">
			<Tabs bind:value={activeTab} {tabs} />
		</div>

		{#if activeTab === 'overview'}
			<section class="stats">
				<StatCard label="Campaigns Completed" value={0} />
				<StatCard label="Campaigns In Progress" value={0} />
				<StatCard label="Campaigns Scheduled" value={0} />
				<StatCard label="Wallet" value="10,550" footnote="Add Funds" />
			</section>
		{:else}
			<DataTable {columns} {rows} rowKey={(r) => r.id} />
		{/if}
	{/if}
</AppShell>

<style>
	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20px;
	}
	h1 {
		margin: 0;
		font-size: 24px;
	}
	.banner {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 16px;
		padding: 20px;
		border-radius: 12px;
		border: 1px solid var(--line-strong);
		background: var(--surface-100);
		margin-bottom: 16px;
	}
	.banner h2 {
		margin: 0 0 4px;
		font-size: 16px;
	}
	.banner p {
		margin: 0;
		color: var(--ink-muted);
		font-size: 13px;
	}
	.grid-2 {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		gap: 16px;
		margin-bottom: 24px;
	}
	.tile {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 18px;
		border-radius: 12px;
		border: 1px solid var(--line-strong);
		background: var(--surface-100);
		color: var(--ink);
		text-decoration: none;
	}
	.tile span {
		color: var(--ink-muted);
		font-size: 13px;
	}
	.tabs-wrap {
		margin-bottom: 16px;
	}
	.stats {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 16px;
	}
	.btn-primary {
		display: inline-flex;
		align-items: center;
		height: 36px;
		padding: 0 14px;
		border-radius: 6px;
		background: var(--primary);
		color: var(--bg);
		text-decoration: none;
		font-size: 13px;
		font-weight: 500;
		white-space: nowrap;
	}
</style>
