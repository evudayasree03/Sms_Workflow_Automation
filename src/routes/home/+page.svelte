
<script lang="ts">
  import AppShell from '#lib/components/AppShell.svelte';
  import StatCard from '#lib/components/StatCard.svelte';
  import DataTable from '#lib/components/DataTable.svelte';
  import Tabs from '#lib/components/Tabs.svelte';
  import StatusBadge from '#lib/components/StatusBadge.svelte';

  type MessageStatus = 'Delivered' | 'Failed' | 'Pending' | 'Scheduled';

  const badgeStatus: Record<
    MessageStatus,
    'delivered' | 'failed' | 'pending' | 'scheduled'
  > = {
    Delivered: 'delivered',
    Failed: 'failed',
    Pending: 'pending',
    Scheduled: 'scheduled'
  };

  let mode = $state<'Dev' | 'Production'>('Dev');
  let activeTab = $state('overview');

  const tabs = [
    { value: 'overview', label: 'Overview' },
    { value: 'logs', label: 'Recent Logs', count: 3 }
  ];

  const rows = [
    {
      id: 'msg_23A',
      channel: 'SMS',
      recipient: '+91 8974563215',
      status: 'Delivered' as MessageStatus
    },
    {
      id: 'msg_23B',
      channel: 'WhatsApp',
      recipient: '+91 9876543210',
      status: 'Pending' as MessageStatus
    },
    {
      id: 'msg_23C',
      channel: 'Email',
      recipient: 'ops@zudio.example',
      status: 'Scheduled' as MessageStatus
    }
  ];

  const columns = [
    { key: 'id', label: 'Message ID' },
    { key: 'channel', label: 'Channel' },
    { key: 'recipient', label: 'Recipient' },
    { key: 'status', label: 'Status' }
  ];
</script>

<svelte:head>
  <title>Home | NitroStack</title>
  <meta
    name="description"
    content="Your NitroStack messaging dashboard."
  />
</svelte:head>

<AppShell
  bind:mode
  activeNav="Home"
  creditsLabel={mode === 'Dev' ? '100 Demo Credits' : 'Wallet: 10,550'}
>
  <main class="dashboard">
    <header class="header">
      <div>
        <h1>Home</h1>
        <p class="page-subtitle">
          Your messaging dashboard at a glance.
        </p>
      </div>
    </header>

    <section class="banner">
      <div class="banner-content">
        <span class="eyebrow">GET STARTED</span>
        <h2>Send a test message</h2>
        <p>Try your messaging workflow without DLT registration.</p>
      </div>

      <a class="banner-action" href="/test-message">
        Send a test message <span>→</span>
      </a>
    </section>

    {#if mode === 'Production'}
      <section class="grid-2" aria-label="DLT registration resources">
        <a class="tile" href="/dlt/verify">
          <div class="tile-heading">
            <strong>Continue with PE ID</strong>
            <span class="tile-arrow">→</span>
          </div>
          <span>Complete registration and verify your DLT details.</span>
        </a>

        <a class="tile" href="/dlt/guide">
          <div class="tile-heading">
            <strong>New to DLT?</strong>
            <span class="tile-arrow">→</span>
          </div>
          <span>Learn how to get registered and start messaging.</span>
        </a>
      </section>

      <div class="tabs-wrap">
        <Tabs
          {tabs}
          bind:activeTab
          variant="underline"
        />
      </div>

      {#if activeTab === 'overview'}
        <section class="stats" aria-label="Account statistics">
          <StatCard label="Campaigns Completed" value={0} />
          <StatCard label="Campaigns In Progress" value={0} />
          <StatCard label="Campaigns Scheduled" value={0} />
          <StatCard label="Wallet" value="10,550" footnote="Add Funds" />
        </section>

        <section class="records-section">
          <div class="section-heading">
            <div>
              <h2>Recent Messages</h2>
              <p>Your latest messaging activity.</p>
            </div>

            <button
              class="view-all"
              type="button"
              onclick={() => (activeTab = 'logs')}
            >
              View all <span>→</span>
            </button>
          </div>

          <DataTable
            {columns}
            {rows}
            emptyMessage="No messages available."
          >
            {#snippet children({ column, value })}
              {#if column.key === 'status'}
                <StatusBadge
                  status={badgeStatus[value as MessageStatus]}
                  label={String(value)}
                />
              {:else if column.key === 'id'}
                <span class="data-mono">{value}</span>
              {:else}
                {value ?? '—'}
              {/if}
            {/snippet}
          </DataTable>
        </section>

      {:else if activeTab === 'logs'}
        <section class="records-section">
          <div class="section-heading">
            <div>
              <h2>Recent Message Logs</h2>
              <p>Review your latest message records.</p>
            </div>
          </div>

          <DataTable
            {columns}
            {rows}
            emptyMessage="No message logs available."
          >
            {#snippet children({ column, value })}
              {#if column.key === 'status'}
                <StatusBadge
                  status={badgeStatus[value as MessageStatus]}
                  label={String(value)}
                />
              {:else if column.key === 'id'}
                <span class="data-mono">{value}</span>
              {:else}
                {value ?? '—'}
              {/if}
            {/snippet}
          </DataTable>
        </section>
      {/if}
    {/if}
  </main>
</AppShell>

<style>
  .dashboard {
    width: 100%;
    max-width: var(--content-max-width, 1280px);
    margin: 0 auto;
  }

  /* Page heading */

  .header {
    margin-bottom: 24px;
  }

  .header h1 {
    margin: 0;
    font-family: var(--font-sans);
    font-size: var(--text-2xl);
    font-weight: var(--font-semibold);
    line-height: var(--leading-tight);
    letter-spacing: var(--tracking-tight);
    color: var(--ink);
  }

  .page-subtitle {
    margin: 6px 0 0;
    color: var(--ink-muted);
    font-family: var(--font-sans);
    font-size: var(--text-base);
    font-weight: var(--font-regular);
    line-height: var(--leading-normal);
  }

  /* Main banner */

  .banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    padding: 24px;
    margin-bottom: 24px;
    background: var(--surface-100);
    border: 1px solid var(--line-strong);
    border-radius: 10px;
  }

  .banner-content {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .eyebrow {
    color: var(--primary);
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    letter-spacing: var(--tracking-wide);
  }

  .banner h2 {
    margin: 0;
    font-family: var(--font-sans);
    font-size: var(--text-xl);
    font-weight: var(--font-semibold);
    line-height: var(--leading-tight);
    letter-spacing: var(--tracking-tight);
    color: var(--ink);
  }

  .banner p {
    margin: 0;
    color: var(--ink-muted);
    font-family: var(--font-sans);
    font-size: var(--text-base);
    font-weight: var(--font-regular);
    line-height: var(--leading-normal);
  }

  .banner-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    min-height: 40px;
    padding: 0 16px;
    border-radius: 6px;
    background: var(--primary);
    color: white;
    text-decoration: none;
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    white-space: nowrap;
    transition: opacity var(--transition-fast);
  }

  .banner-action:hover {
    opacity: 0.9;
  }

  /* DLT resource cards */

  .grid-2 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 24px;
  }

  .tile {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
    min-height: 110px;
    padding: 20px;
    background: var(--surface-100);
    border: 1px solid var(--line-strong);
    border-radius: 10px;
    color: var(--ink);
    text-decoration: none;
    transition:
      background var(--transition-fast),
      border-color var(--transition-fast);
  }

  .tile:hover {
    background: var(--surface-200);
    border-color: var(--primary);
  }

  .tile-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .tile strong {
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: var(--text-base);
    font-weight: var(--font-semibold);
  }

  .tile span {
    color: var(--ink-muted);
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    line-height: var(--leading-normal);
  }

  .tile .tile-arrow {
    color: var(--primary);
    font-size: var(--text-lg);
  }

  /* Tabs */

  .tabs-wrap {
    margin-bottom: 24px;
  }

  /* Statistics */

  .stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }

  /* Message records */

  .records-section {
    width: 100%;
    min-width: 0;
    margin-top: 28px;
  }

  .section-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
  }

  .section-heading h2 {
    margin: 0;
    font-family: var(--font-sans);
    font-size: var(--text-xl);
    font-weight: var(--font-semibold);
    line-height: var(--leading-tight);
    letter-spacing: var(--tracking-tight);
    color: var(--ink);
  }

  .section-heading p {
    margin: 5px 0 0;
    color: var(--ink-muted);
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    line-height: var(--leading-normal);
  }

  .view-all {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 0;
    border: 0;
    background: transparent;
    color: var(--primary);
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    cursor: pointer;
  }

  .view-all:hover {
    opacity: 0.8;
  }

  /* Technical data */

  .data-mono {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
  }

  /* Responsive */

  @media (max-width: 900px) {
    .stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 600px) {
    .banner {
      align-items: stretch;
      flex-direction: column;
      padding: 18px;
    }

    .banner-action {
      width: 100%;
    }

    .grid-2 {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 400px) {
    .stats {
      grid-template-columns: 1fr;
    }
  }
</style>
