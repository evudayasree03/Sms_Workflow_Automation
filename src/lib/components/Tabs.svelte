<script lang="ts">
  import Button from '#lib/components/Button.svelte';

  export interface TabItem {
    id: string;
    label: string;
    count?: number;
    disabled?: boolean;
  }

  interface Props {
    tabs: TabItem[];
    value?: string;
    ariaLabel?: string;
    fullWidth?: boolean;
    onchange?: (id: string) => void;
  }

  let {
    tabs,
    value = $bindable(tabs[0]?.id ?? ''),
    ariaLabel = 'View switcher',
    fullWidth = false,
    onchange
  }: Props = $props();

  let buttonRefs = $state<Array<{ focus: () => void } | null>>([]);

  function selectTab(index: number, focus = false) {
    const tab = tabs[index];
    if (!tab || tab.disabled) return;
    value = tab.id;
    onchange?.(tab.id);
    if (focus) {
      buttonRefs[index]?.focus();
    }
  }

  function findNextEnabled(startIndex: number, step: 1 | -1): number {
    const len = tabs.length;
    for (let offset = 1; offset <= len; offset++) {
      const idx = (startIndex + offset * step + len) % len;
      if (!tabs[idx]?.disabled) return idx;
    }
    return startIndex;
  }

  function handleKeydown(event: KeyboardEvent, index: number) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectTab(findNextEnabled(index, 1), true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectTab(findNextEnabled(index, -1), true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      const first = tabs.findIndex((t) => !t.disabled);
      if (first !== -1) selectTab(first, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      for (let i = tabs.length - 1; i >= 0; i--) {
        if (!tabs[i]?.disabled) {
          selectTab(i, true);
          break;
        }
      }
    }
  }
</script>

<div
  class={{ tabs: true, 'tabs--full': fullWidth }}
  role="tablist"
  aria-label={ariaLabel}
>
  {#each tabs as tab, index (tab.id)}
    <Button
      bind:this={buttonRefs[index]}
      type="button"
      role="tab"
      variant="ghost"
      size="sm"
      class={`tabs__tab${value === tab.id ? ' tabs__tab--active' : ''}`}
      aria-selected={value === tab.id}
      disabled={tab.disabled}
      tabindex={value === tab.id ? 0 : -1}
      onclick={() => selectTab(index)}
      onkeydown={(e) => handleKeydown(e, index)}
    >
      <span class="tabs__label">{tab.label}</span>
      {#if tab.count !== undefined}
        <span class="tabs__count">{tab.count}</span>
      {/if}
    </Button>
  {/each}
</div>

<style>
  .tabs {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 3px;
    border-radius: 6px;
    border: 1px solid var(--line);
    background: var(--surface-100);
  }

  .tabs--full {
    display: flex;
    width: 100%;
  }

  :global(.ns-btn.tabs__tab) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 30px;
    padding: 0 12px;
    border: 1px solid transparent;
    border-radius: 4px;
    background: transparent;
    color: var(--ink-muted);
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 500;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
  }

  :global(.tabs--full .ns-btn.tabs__tab) {
    flex: 1;
  }

  :global(.ns-btn.tabs__tab:hover:not(:disabled):not(.tabs__tab--active)) {
    color: var(--ink);
    background: var(--surface-200);
  }

  :global(.ns-btn.tabs__tab--active) {
    background: var(--surface-200);
    border-color: var(--line-strong);
    color: var(--ink);
  }

  :global(.ns-btn.tabs__tab:focus-visible) {
    outline: 2px solid var(--primary);
    outline-offset: 1px;
  }

  :global(.ns-btn.tabs__tab:disabled) {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .tabs__count {
    font-family: var(--font-mono);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--ink-muted);
  }

  :global(.ns-btn.tabs__tab--active) .tabs__count {
    color: var(--ink);
  }
</style>
