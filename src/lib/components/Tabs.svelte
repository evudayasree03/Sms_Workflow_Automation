
<script lang="ts">
  interface Tab {
    label: string;
    value: string;
    count?: number;
    disabled?: boolean;
  }

  interface Props {
    tabs: Tab[];
    activeTab?: string;
    variant?: 'underline' | 'pills';
    onchange?: (value: string) => void;
  }

  let {
    tabs,
    activeTab = $bindable(tabs[0]?.value ?? ''),
    variant = 'underline',
    onchange
  }: Props = $props();

  function selectTab(value: string) {
    const selected = tabs.find((tab) => tab.value === value);

    if (!selected || selected.disabled) return;

    activeTab = value;
    onchange?.(value);
  }
</script>

<div
  class={`ns-tabs ns-tabs--${variant}`}
  role="tablist"
  aria-label="Content sections"
>
  {#each tabs as tab}
    <button
      type="button"
      role="tab"
      class="ns-tabs__tab"
      class:ns-tabs__tab--active={activeTab === tab.value}
      aria-selected={activeTab === tab.value}
      aria-controls={`panel-${tab.value}`}
      id={`tab-${tab.value}`}
      tabindex={activeTab === tab.value ? 0 : -1}
      disabled={tab.disabled}
      onclick={() => selectTab(tab.value)}
    >
      <span>{tab.label}</span>

      {#if tab.count !== undefined}
        <span class="ns-tabs__count">{tab.count}</span>
      {/if}
    </button>
  {/each}
</div>

<style>
  .ns-tabs {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
  }

  .ns-tabs--underline {
    gap: 24px;
    border-bottom: 1px solid var(--line);
  }

  .ns-tabs__tab {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: 0;
    background: transparent;
    color: var(--ink-muted);
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    cursor: pointer;
    transition:
      color var(--transition-fast),
      background var(--transition-fast);
  }

  .ns-tabs__tab:hover:not(:disabled) {
    color: var(--ink);
  }

  .ns-tabs__tab:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .ns-tabs--underline .ns-tabs__tab {
    min-height: 42px;
    padding: 0 2px;
  }

  .ns-tabs--underline .ns-tabs__tab--active {
    color: var(--primary);
  }

  .ns-tabs--underline .ns-tabs__tab--active::after {
    position: absolute;
    right: 0;
    bottom: -1px;
    left: 0;
    height: 2px;
    background: var(--primary);
    content: '';
  }

  .ns-tabs--pills {
    gap: 4px;
    padding: 4px;
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    background: var(--surface-200);
    width: fit-content;
  }

  .ns-tabs--pills .ns-tabs__tab {
    min-height: 32px;
    padding: 0 12px;
    border-radius: var(--radius-sm);
  }

  .ns-tabs--pills .ns-tabs__tab--active {
    background: var(--surface-100);
    color: var(--ink);
    box-shadow: var(--shadow-sm);
  }

  .ns-tabs__count {
    display: inline-flex;
    min-width: 20px;
    height: 20px;
    align-items: center;
    justify-content: center;
    padding: 0 6px;
    border-radius: var(--radius-full);
    background: var(--surface-200);
    color: var(--ink-muted);
    font-family: var(--font-mono);
    font-size: 10px;
  }

  .ns-tabs__tab--active .ns-tabs__count {
    color: var(--primary);
  }

  @media (max-width: 480px) {
    .ns-tabs--underline {
      gap: 16px;
    }

    .ns-tabs__tab {
      white-space: nowrap;
    }
  }
</style>
