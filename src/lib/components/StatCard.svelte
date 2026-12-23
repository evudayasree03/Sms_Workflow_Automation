<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label: string;
    value: string | number;
    footnote?: string;
    trend?: string;
    trendType?: 'positive' | 'negative' | 'neutral';
    action?: Snippet;
  }

  let {
    label,
    value,
    footnote,
    trend,
    trendType = 'neutral',
    action
  }: Props = $props();
</script>

<article class="ns-stat-card">
  <div class="ns-stat-card__header">
    <span class="ns-stat-card__label">{label}</span>

    {#if action}
      <div class="ns-stat-card__action">
        {@render action()}
      </div>
    {/if}
  </div>

  <div class="ns-stat-card__value">
    {value}
  </div>

  {#if footnote || trend}
    <div class="ns-stat-card__footer">
      {#if trend}
        <span class={`ns-stat-card__trend ns-stat-card__trend--${trendType}`}>
          {trend}
        </span>
      {/if}

      {#if footnote}
        <span class="ns-stat-card__footnote">{footnote}</span>
      {/if}
    </div>
  {/if}
</article>

<style>
  .ns-stat-card {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 14px;
    padding: 20px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-lg);
    background: var(--surface-100);
    transition:
      border-color var(--transition-fast),
      background var(--transition-fast);
  }

  .ns-stat-card:hover {
    border-color: var(--ink-muted);
  }

  .ns-stat-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .ns-stat-card__label {
    color: var(--ink-muted);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
  }

  .ns-stat-card__action {
    flex-shrink: 0;
  }

  .ns-stat-card__value {
    overflow-wrap: anywhere;
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: 26px;
    font-weight: var(--font-semibold);
    line-height: 1.2;
    letter-spacing: -0.04em;
    font-variant-numeric: tabular-nums;
  }

  .ns-stat-card__footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }

  .ns-stat-card__trend {
    font-size: var(--text-xs);
    font-weight: var(--font-semibold);
  }

  .ns-stat-card__trend--positive {
    color: var(--success);
  }

  .ns-stat-card__trend--negative {
    color: var(--danger);
  }

  .ns-stat-card__trend--neutral {
    color: var(--ink-muted);
  }

  .ns-stat-card__footnote {
    color: var(--ink-muted);
    font-size: var(--text-xs);
  }

  @media (max-width: 480px) {
    .ns-stat-card {
      padding: 16px;
    }

    .ns-stat-card__value {
      font-size: 23px;
    }
  }
</style>