
<script lang="ts">
  import AppShell from '#lib/components/AppShell.svelte';
  import StatCard from '#lib/components/StatCard.svelte';
  import DataTable from '#lib/components/DataTable.svelte';
  import Tabs from '#lib/components/Tabs.svelte';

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
      status: 'Delivered'
    },
    {
      id: 'msg_23B',
      channel: 'WhatsApp',
      recipient: '+91 9876543210',
      status: 'Pending'
    },
    {
      id: 'msg_23C',
      channel: 'Email',
      recipient: 'ops@zudio.example',
      status: 'Scheduled'
    }
  ];

  const columns = [
    { key: 'id', label: 'Message ID' },
    { key: 'channel', label: 'Channel' },
    { key: 'recipient', label: 'Recipient' },
    { key: 'status', label: 'Status' }
  ];
</script>

<AppShell
  bind:mode
  activeNav="Home"
  creditsLabel={mode === 'Dev' ? '100 Demo Credits' : 'Wallet: 10,550'}
>
  <div class="header">
    <div>
      <h1>Home</h1>
      <p class="page-subtitle">Your messaging dashboard at a glance.</p>
    </div>
  </div>

  <section class="banner">
    <div class="banner-content">
      <span class="eyebrow">GET STARTED</span>
      <h2>Send a test message</h2>
      <p>Try your messaging workflow without DLT registration.</p>
    </div>

    <a class="banner-action" href="/test-message">
      Send a test message →
    </a>
  </section>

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
        <h2>Recent Messages</h2>
        <button
          class="view-all"
          type="button"
          onclick={() => (activeTab = 'logs')}
        >
          View all →
        </button>
      </div>

      <DataTable
        {columns}
        {rows}
        emptyMessage="No messages available."
      />
    </section>

  {:else if activeTab === 'logs'}
    <section class="records-section">
      <div class="section-heading">
        <h2>Recent Message Logs</h2>
      </div>

      <DataTable
        {columns}
        {rows}
        emptyMessage="No message logs available."
      />
    </section>
  {/if}
</AppShell>

<style>
  .header {
    margin-bottom: 20px;
  }

  h1 {
    margin: 0;
    font-size: var(--text-2xl);
    font-weight: var(--font-bold);
    line-height: 1.3;
  }

  .page-subtitle {
    margin: 5px 0 0;
    color: var(--ink-muted);
    font-size: var(--text-sm);
  }

  .banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    padding: 24px;
    margin-bottom: 20px;
    background: var(--surface-100);
    border: 1px solid var(--line-strong);
    border-radius: 10px;
  }

  .banner-content {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .eyebrow {
    color: var(--primary);
    font-size: var(--text-xs);
    font-weight: var(--font-semibold);
    letter-spacing: 0.08em;
  }

  .banner h2 {
    margin: 0;
    font-size: var(--text-lg);
    font-weight: var(--font-semibold);
  }

  .banner p {
    margin: 0;
    color: var(--ink-muted);
    font-size: var(--text-sm);
  }

  .banner-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
    padding: 0 16px;
    border-radius: 6px;
    background: var(--primary);
    color: white;
    text-decoration: none;
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    white-space: nowrap;
  }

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
    font-size: var(--text-base);
    font-weight: var(--font-semibold);
  }

  .tile span {
    color: var(--ink-muted);
    font-size: var(--text-sm);
    line-height: 1.5;
  }

  .tile .tile-arrow {
    color: var(--primary);
    font-size: var(--text-lg);
  }

  .tabs-wrap {
    margin-bottom: 20px;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }

  .records-section {
    width: 100%;
    min-width: 0;
    margin-top: 24px;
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
    font-size: var(--text-lg);
    font-weight: var(--font-semibold);
  }

  .view-all {
    border: 0;
    background: transparent;
    color: var(--primary);
    font: inherit;
    font-size: var(--text-sm);
    cursor: pointer;
  }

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
