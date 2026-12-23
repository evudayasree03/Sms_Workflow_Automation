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
      <div class="ns-stat-card__action">
        {@render action()}
      </div>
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
    gap: 14px;

    min-width: 0;
    min-height: 112px;
    padding: 20px;

    background: #101010;
    border: 1px solid #383838;
    border-radius: 10px;

    transition:
      border-color 150ms ease,
      background 150ms ease;
  }

  .ns-stat-card:hover {
    background: #131313;
    border-color: #505050;
  }

  .ns-stat-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .ns-stat-card__label {
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    line-height: 1.4;
    color: #A0A0A0;
  }

  .ns-stat-card__value {
    font-family: var(--font-mono);
    font-size: 26px;
    font-weight: var(--font-semibold);
    line-height: 1.2;
    letter-spacing: -0.03em;
    color: #F2EFEA;
    font-variant-numeric: tabular-nums;
  }

  .ns-stat-card__footnote {
    width: fit-content;
    margin: -5px 0 0;

    color: var(--primary);
    font-family: var(--font-sans);
    font-size: var(--text-xs);
    font-weight: var(--font-medium);
    text-decoration: none;
  }

  .ns-stat-card__action {
    display: flex;
    align-items: center;
  }

  @media (max-width: 600px) {
    .ns-stat-card {
      min-height: 100px;
      padding: 16px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ns-stat-card {
      transition: none;
    }
  }
</style>