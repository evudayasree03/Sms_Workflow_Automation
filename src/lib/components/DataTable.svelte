<script lang="ts" generics="T extends Record<string, unknown>">
  import Button from '#lib/components/Button.svelte';
  import type { Snippet } from 'svelte';

  export interface Column<T> {
    key: string;
    label: string;
    sortable?: boolean;
    mono?: boolean;
    align?: 'left' | 'right' | 'center';
    width?: string;
    cell?: Snippet<[T]>;
  }

  interface Props<T> {
    columns: Column<T>[];
    rows: T[];
    rowKey?: (row: T, index: number) => string | number;
    pageSize?: number;
    emptyText?: string;
    rowActions?: Snippet<[T]>;
  }

  let {
    columns,
    rows,
    rowKey = (_row, i) => i,
    pageSize = 10,
    emptyText = 'No records found.',
    rowActions
  }: Props<T> = $props();

  let sortKey = $state<string | null>(null);
  let sortDir = $state<'asc' | 'desc'>('asc');
  let page = $state(1);

  function toggleSort(key: string) {
    if (sortKey === key) {
      sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      sortKey = key;
      sortDir = 'asc';
    }
    page = 1;
  }

  const sortedRows = $derived.by(() => {
    if (!sortKey) return rows;
    const key = sortKey;
    const dir = sortDir === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === 'number' && typeof bv === 'number') {
        return (av - bv) * dir;
      }
      return String(av).localeCompare(String(bv)) * dir;
    });
  });

  const totalPages = $derived(Math.max(1, Math.ceil(sortedRows.length / pageSize)));
  const pagedRows = $derived.by(() => {
    const start = (page - 1) * pageSize;
    return sortedRows.slice(start, start + pageSize);
  });
</script>

<div class="ns-table-wrap">
  <table class="ns-table">
    <thead>
      <tr>
        {#each columns as col (col.key)}
          <th
            style:width={col.width}
            style:text-align={col.align ?? 'left'}
            aria-sort={sortKey === col.key
              ? sortDir === 'asc'
                ? 'ascending'
                : 'descending'
              : 'none'}
          >
            {#if col.sortable}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                class="ns-sort-btn"
                onclick={() => toggleSort(col.key)}
              >
                <span>{col.label}</span>
                <span class="ns-sort-indicator" aria-hidden="true">
                  {sortKey === col.key ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
                </span>
              </Button>
            {:else}
              {col.label}
            {/if}
          </th>
        {/each}
        {#if rowActions}
          <th style:text-align="right">Actions</th>
        {/if}
      </tr>
    </thead>
    <tbody>
      {#if pagedRows.length === 0}
        <tr>
          <td colspan={columns.length + (rowActions ? 1 : 0)} class="ns-empty">
            {emptyText}
          </td>
        </tr>
      {:else}
        {#each pagedRows as row, i (rowKey(row, i))}
          <tr>
            {#each columns as col (col.key)}
              <td
                style:text-align={col.align ?? 'left'}
                class={{ 'ns-mono': col.mono }}
              >
                {#if col.cell}
                  {@render col.cell(row)}
                {:else}
                  {String(row[col.key] ?? '—')}
                {/if}
              </td>
            {/each}
            {#if rowActions}
              <td class="ns-actions">
                {@render rowActions(row)}
              </td>
            {/if}
          </tr>
        {/each}
      {/if}
    </tbody>
  </table>

  {#if sortedRows.length > pageSize}
    <div class="ns-pagination">
      <span class="ns-pagination__meta">
        Page <strong class="ns-mono">{page}</strong> of <strong class="ns-mono">{totalPages}</strong>
      </span>
      <div class="ns-pagination__controls">
        <Button
          type="button"
          variant="outline"
          size="sm"
          class="ns-page-btn"
          disabled={page <= 1}
          onclick={() => (page = Math.max(1, page - 1))}
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          class="ns-page-btn"
          disabled={page >= totalPages}
          onclick={() => (page = Math.min(totalPages, page + 1))}
        >
          Next
        </Button>
      </div>
    </div>
  {/if}
</div>

<style>
  .ns-table-wrap {
    border-radius: 12px;
    border: 1px solid var(--line-strong);
    background: var(--surface-100);
    overflow-x: auto;
  }

  .ns-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }

  th,
  td {
    padding: 12px 14px;
    border-bottom: 1px solid var(--line);
    vertical-align: middle;
  }

  th {
    font-size: 12px;
    font-weight: 500;
    color: var(--ink-muted);
    background: var(--surface-200);
    white-space: nowrap;
  }

  tbody tr:last-child td {
    border-bottom: 0;
  }

  :global(.ns-btn.ns-sort-btn) {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  .ns-mono {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }

  .ns-empty {
    text-align: center;
    color: var(--ink-muted);
    padding: 28px 16px;
  }

  .ns-actions {
    text-align: right;
    white-space: nowrap;
  }

  .ns-pagination {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    font-size: 12px;
    color: var(--ink-muted);
  }

  .ns-pagination__controls {
    display: flex;
    gap: 8px;
  }

  :global(.ns-btn.ns-page-btn) {
    height: 30px;
    padding: 0 10px;
    border-radius: 6px;
    border: 1px solid var(--line-strong);
    background: var(--surface-100);
    color: var(--ink);
    font-size: 12px;
    cursor: pointer;
  }

  :global(.ns-btn.ns-page-btn:disabled) {
    opacity: 0.45;
    cursor: not-allowed;
  }
</style>
