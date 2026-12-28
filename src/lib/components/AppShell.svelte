<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    workspace?: string;
    workspaces?: string[];
    mode?: 'Dev' | 'Production';
    creditsLabel?: string;
    activeNav?: string;
    children: Snippet;
    onmodechange?: (mode: 'Dev' | 'Production') => void;
    onworkspacechange?: (workspace: string) => void;
  }

  let {
    workspace = 'Zudio Retails',
    workspaces = ['Zudio Retails', 'WestSide', 'Tata Motors'],
    mode = $bindable<'Dev' | 'Production'>('Dev'),
    creditsLabel = '100 Demo Credits',
    activeNav = 'Home',
    children,
    onmodechange,
    onworkspacechange
  }: Props = $props();

  const navItems = [
    { label: 'Home', href: '/home' },
    { label: 'Campaigns', href: '/home#campaigns' },
    { label: 'APIs', href: '/home#apis' },
    { label: 'Contacts', href: '/home#contacts' },
    { label: 'Channels', href: '/test-message' },
    { label: 'Templates', href: '/templates' },
    { label: 'Analytics', href: '/home#analytics' },
    { label: 'Billing', href: '/home#billing' },
    { label: 'Wallet', href: '/home#wallet' },
    { label: 'Logs', href: '/home#logs' },
    { label: 'Settings', href: '/home#settings' }
  ];

  let workspaceMenu = $state<HTMLDetailsElement | null>(null);
  let modeMenu = $state<HTMLDetailsElement | null>(null);
  let selectedWorkspace = $state<string | null>(null);
  const currentWorkspace = $derived(selectedWorkspace ?? workspace);

  $effect(() => {
    selectedWorkspace = workspace;
  });

  function selectWorkspace(nextWorkspace: string) {
    selectedWorkspace = nextWorkspace;
    onworkspacechange?.(nextWorkspace);
    if (workspaceMenu) workspaceMenu.open = false;
  }

  function selectMode(nextMode: 'Dev' | 'Production') {
    mode = nextMode;
    onmodechange?.(nextMode);
    if (modeMenu) modeMenu.open = false;
  }

  function handleSelectorClick(event: MouseEvent) {
    const target = event.target;
    const clickedMenu = target instanceof Element ? target.closest('.ns-select-menu') : null;

    if (clickedMenu !== workspaceMenu && workspaceMenu) workspaceMenu.open = false;
    if (clickedMenu !== modeMenu && modeMenu) modeMenu.open = false;
  }

  function handleSelectorKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      if (workspaceMenu) workspaceMenu.open = false;
      if (modeMenu) modeMenu.open = false;
    }
  }
</script>

<svelte:window onclick={handleSelectorClick} onkeydown={handleSelectorKeydown} />

<div class="ns-shell">
  <aside class="ns-sidebar" aria-label="Workspace navigation">
    <div class="ns-brand">NitroStack</div>

    <div class="ns-sidebar-label">
      <span>Workspace</span>
      <details bind:this={workspaceMenu} class="ns-select-menu">
        <summary class="ns-select-trigger" aria-label="Workspace: {currentWorkspace}">
          {currentWorkspace}
        </summary>
        <div class="ns-select-options" role="group" aria-label="Workspace options">
          {#each workspaces as ws}
            <button
              type="button"
              class={{ 'ns-select-option--selected': currentWorkspace === ws }}
              aria-pressed={currentWorkspace === ws}
              onclick={() => selectWorkspace(ws)}
            >
              {ws}
            </button>
          {/each}
        </div>
      </details>
    </div>

    <div class="ns-sidebar-label">
      <span>Mode</span>
      <details bind:this={modeMenu} class="ns-select-menu">
        <summary class="ns-select-trigger" aria-label="Mode: {mode}">{mode}</summary>
        <div class="ns-select-options" role="group" aria-label="Mode options">
          <button
            type="button"
            class={{ 'ns-select-option--selected': mode === 'Dev' }}
            aria-pressed={mode === 'Dev'}
            onclick={() => selectMode('Dev')}
          >
            Dev
          </button>
          <button
            type="button"
            class={{ 'ns-select-option--selected': mode === 'Production' }}
            aria-pressed={mode === 'Production'}
            onclick={() => selectMode('Production')}
          >
            Production
          </button>
        </div>
      </details>
    </div>

    <nav class="ns-nav">
      {#each navItems as item}
        <a
          href={item.href}
          class={{
            'ns-nav__link': true,
            'ns-nav__link--active': activeNav === item.label
          }}
        >
          {item.label}
        </a>
      {/each}
    </nav>
  </aside>

  <div class="ns-main-wrap">
    <header class="ns-topbar">
      <span class="ns-topbar__mode">{mode}</span>
      <span class="ns-topbar__credits">{creditsLabel}</span>
    </header>
    <main class="ns-content">
      {@render children()}
    </main>
  </div>
</div>

<style>
  .ns-shell {
    display: grid;
    grid-template-columns: 240px 1fr;
    min-height: 100vh;
    background: var(--bg);
    color: var(--ink);
  }

  .ns-sidebar {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 24px 16px;
    border-right: 1px solid var(--line);
    background: var(--bg-subtle);
  }

  .ns-brand {
    font-size: 16px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .ns-sidebar-label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12px;
    color: var(--ink-muted);
  }

  .ns-select-menu {
    position: relative;
  }

  .ns-select-trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 34px;
    padding: 0 10px;
    border-radius: var(--radius-control);
    border: 1px solid var(--line-strong);
    background: var(--bg);
    color: var(--ink);
    font-size: 13px;
    cursor: pointer;
    list-style: none;
  }

  .ns-select-trigger::-webkit-details-marker {
    display: none;
  }

  .ns-select-trigger::after {
    width: 7px;
    height: 7px;
    border-right: 1.5px solid var(--ink-muted);
    border-bottom: 1.5px solid var(--ink-muted);
    content: '';
    transform: translateY(-2px) rotate(45deg);
  }

  .ns-select-menu[open] .ns-select-trigger {
    border-color: var(--primary);
  }

  .ns-select-trigger:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }

  .ns-select-options {
    position: absolute;
    z-index: 30;
    top: calc(100% + 6px);
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 4px;
    border: 1px solid var(--line-strong);
    border-radius: 8px;
    background: var(--surface-100);
    box-shadow: 0 8px 24px rgb(0 0 0 / 16%);
  }

  .ns-select-options button {
    min-height: 32px;
    padding: 6px 8px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--ink-muted);
    text-align: left;
    font: 13px var(--font-sans);
    cursor: pointer;
  }

  .ns-select-options button:hover,
  .ns-select-options button:focus-visible,
  .ns-select-options .ns-select-option--selected {
    background: var(--surface-200);
    color: var(--ink);
  }

  .ns-select-options button:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: -2px;
  }

  .ns-nav {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-top: 8px;
  }

  .ns-nav__link {
    padding: 8px 10px;
    border-radius: 6px;
    color: var(--ink-muted);
    text-decoration: none;
    font-size: 13px;
  }

  .ns-nav__link--active,
  .ns-nav__link:hover {
    color: var(--ink);
    background: var(--surface-200);
  }

  .ns-main-wrap {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .ns-topbar {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 16px;
    height: 52px;
    padding: 0 160px 0 32px;
    border-bottom: 1px solid var(--line);
    font-size: 12px;
  }

  .ns-topbar__credits {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    color: var(--ink-muted);
  }

  .ns-content {
    max-width: 1280px;
    width: 100%;
    padding: 32px;
  }

  @media (max-width: 820px) {
    .ns-shell {
      grid-template-columns: 1fr;
    }
    .ns-sidebar {
      border-right: 0;
      border-bottom: 1px solid var(--line);
    }
    .ns-topbar {
      padding-right: 140px;
    }
  }
</style>
