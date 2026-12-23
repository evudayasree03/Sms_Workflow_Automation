<script lang="ts">
  import type { Snippet } from 'svelte';

  export interface Column {
    key: string;
    label: string;
    align?: 'left' | 'center' | 'right';
    width?: string;
  }

  interface Props {
    columns: Column[];
    rows: Record<string, unknown>[];
    emptyMessage?: string;
    rowKey?: string;
    striped?: boolean;
    children?: Snippet<[{
      row: Record<string, unknown>;
      column: Column;
      value: unknown;
    }]>;
  }

  let {
    columns,
    rows,
    emptyMessage = 'No records found.',
    rowKey = 'id',
    striped = false,
    children
  }: Props = $props();
</script>

<div class="ns-table-wrapper">
  <table class="ns-table" class:ns-table--striped={striped}>
    <thead>
      <tr>
        {#each columns as column}
          <th
            scope="col"
            style:width={column.width}
            class={`ns-table__heading ns-table__align--${column.align ?? 'left'}`}
          >
            {column.label}
          </th>
        {/each}
      </tr>
    </thead>

    <tbody>
      {#each rows as row, index (row[rowKey] ?? index)}
        <tr>
          {#each columns as column}
            <td class={`ns-table__cell ns-table__align--${column.align ?? 'left'}`}>
              {#if children}
                {@render children({ row, column, value: row[column.key] })}
              {:else}
                {row[column.key] ?? '—'}
              {/if}
            </td>
          {/each}
        </tr>
      {:else}
        <tr>
          <td class="ns-table__empty" colspan={columns.length}>
            {emptyMessage}
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .ns-table-wrapper {
    width: 100%;
    overflow-x: auto;
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    background: var(--surface-100);
  }

  .ns-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    font-size: var(--text-sm);
  }

  .ns-table__heading {
    padding: 13px 16px;
    border-bottom: 1px solid var(--line-strong);
    background: var(--surface-200);
    color: var(--ink-muted);
    font-size: var(--text-xs);
    font-weight: var(--font-semibold);
    letter-spacing: var(--tracking-wide);
    white-space: nowrap;
  }

  .ns-table__cell {
    padding: 15px 16px;
    border-bottom: 1px solid var(--line);
    color: var(--ink);
    vertical-align: middle;
  }

  .ns-table tbody tr:last-child .ns-table__cell {
    border-bottom: 0;
  }

  .ns-table tbody tr {
    transition: background var(--transition-fast);
  }

  .ns-table tbody tr:hover {
    background: var(--surface-200);
  }

  .ns-table--striped tbody tr:nth-child(even) {
    background: var(--surface-200);
  }

  .ns-table--striped tbody tr:hover {
    background: var(--surface-200);
  }

  .ns-table__align--left {
    text-align: left;
  }

  .ns-table__align--center {
    text-align: center;
  }

  .ns-table__align--right {
    text-align: right;
  }

  .ns-table__empty {
    padding: 36px 16px;
    color: var(--ink-muted);
    text-align: center;
  }

  @media (max-width: 640px) {
    .ns-table {
      min-width: 600px;
    }
  }
</style>