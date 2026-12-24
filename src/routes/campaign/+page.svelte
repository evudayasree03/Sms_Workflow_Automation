
<script lang="ts">
  import AppShell from '#lib/components/AppShell.svelte';
  import DataTable, { type Column } from '#lib/components/DataTable.svelte';
  import StatusBadge from '#lib/components/StatusBadge.svelte';
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';

  type CampaignStatus =
    | 'Completed'
    | 'Scheduled'
    | 'Draft'
    | 'Running'
    | 'Paused'
    | 'Stopped';

  const badgeStatus: Record<
    CampaignStatus,
    'completed' | 'scheduled' | 'draft' | 'running' | 'paused' | 'failed'
  > = {
    Completed: 'completed',
    Scheduled: 'scheduled',
    Draft: 'draft',
    Running: 'running',
    Paused: 'paused',
    Stopped: 'failed'
  };

  interface Campaign {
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

  const statusOptions = [
    'All',
    'Completed',
    'Scheduled',
    'Draft',
    'Running',
    'Paused',
    'Stopped'
  ];

  const columns: Column[] = [
    { key: 'id', label: 'Campaign ID' },
    { key: 'name', label: 'Campaign Name' },
    { key: 'contactList', label: 'Contact List' },
    { key: 'status', label: 'Status' },
    { key: 'from', label: 'From' },
    { key: 'to', label: 'To' },
    { key: 'actions', label: 'Actions' }
  ];

  const filteredCampaigns = $derived(
    campaigns.filter((campaign) => {
      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        (filterById && campaign.id.toLowerCase().includes(query)) ||
        (filterByName && campaign.name.toLowerCase().includes(query));

      const matchesStatus =
        statusFilter === 'All' || campaign.status === statusFilter;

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
      const saved: Campaign[] = JSON.parse(
        localStorage.getItem('nitrostack-campaigns') || '[]'
      );

      const merged = [...campaigns];

      for (const item of saved) {
        const index = merged.findIndex(
          (campaign) => campaign.id === item.id
        );

        if (index >= 0) {
          merged[index] = { ...merged[index], ...item };
        } else {
          merged.push(item);
        }
      }

      campaigns = merged;

      localStorage.setItem(
        'nitrostack-campaigns',
        JSON.stringify(campaigns)
      );
    } catch (error) {
      console.error('Unable to load saved campaigns:', error);
    }
  });

  function editCampaign(id: string) {
    goto(`/campaign/new?id=${encodeURIComponent(id)}`);
  }

  function deleteCampaign(id: string) {
    const confirmed = confirm("Are you sure you want to delete this campaign?");
    if(!confirmed) return;
    campaigns = campaigns.filter((campaign) => campaign.id !== id);
    localStorage.setItem('nitrostack-campaigns', JSON.stringify(campaigns));
  }
</script>

<svelte:head>
  <title>Campaigns | NitroStack</title>
  <meta
    name="description"
    content="Manage and monitor your NitroStack messaging campaigns."
  />
</svelte:head>

<AppShell
  bind:mode
  activeNav="Campaigns"
  creditsLabel={mode === 'Dev' ? '100 Demo Credits' : 'Wallet: 10,550'}
>
  <main class="campaign-page">
    <header class="page-header">
      <div>
        <h1>Campaign</h1>
        <p>Manage and monitor your messaging campaigns.</p>
      </div>
    </header>

    <div class="toolbar">
      <a href="/campaign/new" class="new-campaign">
        <span class="plus">+</span>
        New Campaign
      </a>
    </div>

    <section class="campaign-controls">
      <div class="search-box">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle
            cx="11"
            cy="11"
            r="7"
            stroke="currentColor"
            stroke-width="1.7"
          />
          <path
            d="m16 16 4 4"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
          />
        </svg>

        <input
          type="search"
          bind:value={searchQuery}
          placeholder="Search (By id, name)"
          aria-label="Search campaigns by ID or name"
        />

        {#if searchQuery}
          <button
            class="clear-search"
            onclick={() => (searchQuery = '')}
            aria-label="Clear search"
          >
            ×
          </button>
        {/if}
      </div>

      <button
        class:filter-active={showFilters}
        class="filter-button"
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
              <input
                type="radio"
                name="campaign-status"
                value={status}
                bind:group={statusFilter}
              />
              {status}
            </label>
          {/each}
        </div>

        <div class="filter-actions">
          <button class="reset-button" onclick={clearFilters}>
            Reset
          </button>

          <button
            class="apply-button"
            onclick={() => (showFilters = false)}
          >
            Apply
          </button>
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
          emptyMessage="No campaigns found. Try changing your search or filters."
        >
          {#snippet children({ row, column, value })}
            {#if column.key === 'status'}
              <StatusBadge
                status={badgeStatus[value as CampaignStatus]}
                label={String(value)}
              />
            {:else if column.key === 'actions'}
              {#if row.status === 'Scheduled' || 'Draft'}
                <button
                  class="edit-button"
                  onclick={() => editCampaign(String(row.id))}
                >
                  Edit
                </button>
                <button
                  class="delete-button"
                  onclick={() => deleteCampaign(String(row.id))}
                >
                  Delete
                </button>
              {:else}
                <span>—</span>
              {/if}
            {:else}
              {value ?? '—'}
            {/if}
          {/snippet}
        </DataTable>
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
    max-width: var(--content-max-width, 1280px);
    margin: 0 auto;
    padding: 32px;
    color: var(--ink);
  }

  .page-header {
    margin-bottom: 22px;
  }

  .page-header h1 {
    margin: 0;
    font-size: 27px;
    font-weight: 650;
    letter-spacing: -0.035em;
  }

  .page-header p {
    margin: 6px 0 0;
    color: var(--ink-muted);
    font-size: 13px;
  }

  .toolbar {
    display: flex;
    margin-bottom: 25px;
  }

  .new-campaign {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 40px;
    padding: 0 15px;
    border: 1px solid rgba(241, 90, 50, 0.35);
    border-radius: var(--radius-md, 8px);
    background: rgba(241, 90, 50, 0.1);
    color: var(--primary);
    font-size: 13px;
    font-weight: 650;
    text-decoration: none;
  }

  .new-campaign:hover {
    background: rgba(241, 90, 50, 0.17);
  }

  .plus {
    font-size: 22px;
    line-height: 1;
  }

  .campaign-controls {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 26px;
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
    margin: -10px 0 28px;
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
    margin-top: 10px;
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
    font-size: 15px;
    font-weight: 650;
  }

  .section-heading p {
    margin: 5px 0 0;
    color: var(--ink-muted);
    font-size: 12px;
  }

  .result-count {
    color: var(--ink-muted);
    font-size: 11px;
  }

  .table-surface {
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius-md, 8px);
    background: var(--surface-100);
  }

  .table-footer {
    padding: 15px 2px;
    color: var(--ink-muted);
    font-size: 11px;
  }

  .actions-button {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .edit-button, .delete-button {
    padding: 6px 12px;
    border: 1px solid var(--line);
    border-radius: var(--radius-md, 6px);
    background: var(--surface-200);
    color: var(--primary);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }

  .edit-button {
    color: var(--primary);
  }

  .edit-button:hover {
    border-color: var(--primary);
  }

  .delete-button {
    color: var(--danger);
  }

  .delete-button:hover {
    border-color: var(--danger);
  }
  @media (max-width: 1050px) {
    .filter-panel {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .filter-actions {
      flex-direction: row;
      align-self: center;
    }
  }

  @media (max-width: 700px) {
    .campaign-page {
      padding: 22px 16px;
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
    .campaign-controls {
      flex-direction: column;
    }

    .filter-button {
      align-self: flex-start;
    }
  }
</style>
