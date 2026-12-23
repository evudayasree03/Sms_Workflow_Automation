<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label: string;
    value: string | number;
    footnote?: string;
    action?: Snippet;
  }

  let { label, value, footnote, action }: Props = $props();
</script>

<section class="ns-stat-card" aria-label={label}>
  <div class="ns-stat-card__top">
    <span class="ns-stat-card__label">{label}</span>
    {#if action}
      <div class="ns-stat-card__action">{@render action()}</div>
    {/if}
  </div>

  <div class="ns-stat-card__value">{value}</div>

  {#if footnote}
    <p class="ns-stat-card__footnote">{footnote}</p>
  {/if}
</section>

<style>
  .ns-stat-card {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 16px;
    border-radius: 12px;
    border: 1px solid var(--line-strong);
    background: var(--surface-100);
  }

  .ns-stat-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .ns-stat-card__label {
    font-family: var(--font-sans);
    font-size: 12px;
    font-weight: 500;
    color: var(--ink-muted);
  }

  .ns-stat-card__value {
    font-family: var(--font-mono);
    font-size: 24px;
    font-weight: 500;
    line-height: 1.2;
    color: var(--ink);
    font-variant-numeric: tabular-nums;
  }

  .ns-stat-card__footnote {
    margin: 0;
    font-size: 12px;
    color: var(--ink-muted);
  }
</style>
