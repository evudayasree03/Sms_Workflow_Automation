<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Workspace {
    id: string;
    name: string;
    initials?: string;
  }

  interface Props {
    workspace?: string;
    workspaces?: Workspace[];
    mode?: 'Development' | 'Production';
    creditsLabel?: string;
    activeNav?: string;
    children: Snippet;
    onworkspacechange?: (workspace: string) => void;
    onmodechange?: (mode: 'Development' | 'Production') => void;
  }

  let {
    workspace = 'NitroStack',
    workspaces = [],
    mode = $bindable('Development'),
    creditsLabel = '1,000 credits',
    activeNav = 'Home',
    children,
    onworkspacechange,
    onmodechange
  }: Props = $props();

  let mobileNavOpen = $state(false);

  const navigation = [
    {
      section: 'Workspace',
      items: [
        { label: 'Home', href: '/home', icon: '⌂' },
        { label: 'Campaigns', href: '/campaigns', icon: '◫' },
        { label: 'Contacts', href: '/contacts', icon: '♙' },
        { label: 'Templates', href: '/templates', icon: '▤' },
        { label: 'Channels', href: '/channels', icon: '◎' }
      ]
    },
    {
      section: 'Developers',
      items: [
        { label: 'API Keys', href: '/developers/api-keys', icon: '⌘' },
        { label: 'Webhooks', href: '/developers/webhooks', icon: '↗' },
        { label: 'Logs', href: '/developers/logs', icon: '≡' }
      ]
    },
    {
      section: 'Account',
      items: [
        { label: 'Analytics', href: '/analytics', icon: '▥' },
        { label: 'Billing & Wallet', href: '/billing', icon: '◈' },
        { label: 'Settings', href: '/settings', icon: '⚙' }
      ]
    }
  ];

  function changeMode(value: string) {
    if (value !== 'Development' && value !== 'Production') return;

    mode = value;
    onmodechange?.(value);
  }

  function changeWorkspace(value: string) {
    onworkspacechange?.(value);
    mobileNavOpen = false;
  }
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === 'Escape') mobileNavOpen = false;
  }}
/>

<div class="ns-app-shell">
  {#if mobileNavOpen}
    <button
      class="ns-sidebar-overlay"
      aria-label="Close navigation"
      onclick={() => (mobileNavOpen = false)}
    ></button>
  {/if}

  <aside class="ns-sidebar" class:ns-sidebar--open={mobileNavOpen}>
    <div class="ns-brand">
      <a href="/home" class="ns-brand__link">
        <span class="ns-brand__mark">N</span>
        <span class="ns-brand__name">NitroStack</span>
      </a>

      <button
        class="ns-mobile-close"
        aria-label="Close navigation"
        onclick={() => (mobileNavOpen = false)}
      >
        ×
      </button>
    </div>

    <div class="ns-workspace">
      <label for="ns-workspace-select">WORKSPACE</label>

      {#if workspaces.length > 0}
        <select
          id="ns-workspace-select"
          value={workspace}
          onchange={(event) =>
            changeWorkspace((event.currentTarget as HTMLSelectElement).value)}
        >
          {#each workspaces as item}
            <option value={item.id}>{item.name}</option>
          {/each}
        </select>
      {:else}
        <div class="ns-workspace__current">
          <span class="ns-workspace__avatar">N</span>
          <span>{workspace}</span>
        </div>
      {/if}
    </div>

    <nav class="ns-navigation" aria-label="Main navigation">
      {#each navigation as group}
        <div class="ns-nav-group">
          <p class="ns-nav-group__title">{group.section}</p>

          {#each group.items as item}
            <a
              href={item.href}
              class="ns-nav-link"
              class:ns-nav-link--active={activeNav === item.label}
              aria-current={activeNav === item.label ? 'page' : undefined}
              onclick={() => (mobileNavOpen = false)}
            >
              <span class="ns-nav-link__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </a>
          {/each}
        </div>
      {/each}
    </nav>

    <div class="ns-sidebar-footer">
      <div class="ns-help-card">
        <span class="ns-help-card__icon">?</span>
        <div>
          <strong>Need help?</strong>
          <span>Visit our documentation</span>
        </div>
        <a href="/docs" aria-label="Open documentation">↗</a>
      </div>

      <div class="ns-user">
        <div class="ns-user__avatar">U</div>
        <div class="ns-user__details">
          <strong>My Account</strong>
          <span>Workspace member</span>
        </div>
        <a href="/settings" aria-label="Account settings">···</a>
      </div>
    </div>
  </aside>

  <div class="ns-main">
    <header class="ns-topbar">
      <div class="ns-topbar__left">
        <button
          class="ns-menu-button"
          aria-label="Open navigation"
          aria-expanded={mobileNavOpen}
          onclick={() => (mobileNavOpen = true)}
        >
          ☰
        </button>

        <span class="ns-topbar__workspace">{workspace}</span>
      </div>

      <div class="ns-topbar__right">
        <label class="ns-mode">
          <span class="ns-mode__label">Environment</span>
          <select
            value={mode}
            onchange={(event) =>
              changeMode((event.currentTarget as HTMLSelectElement).value)}
          >
            <option value="Development">Development</option>
            <option value="Production">Production</option>
          </select>
        </label>

        <a href="/billing" class="ns-credits">
          <span class="ns-credits__icon">◈</span>
          <span>{creditsLabel}</span>
        </a>
      </div>
    </header>

    <main class="ns-content">
      {@render children()}
    </main>
  </div>
</div>

<style>
  .ns-app-shell {
    display: flex;
    min-height: 100vh;
    background: var(--bg);
    color: var(--ink);
  }

  /* Sidebar */
  .ns-sidebar {
    position: fixed;
    z-index: 300;
    top: 0;
    bottom: 0;
    left: 0;
    display: flex;
    width: var(--sidebar-width);
    flex-direction: column;
    border-right: 1px solid var(--line);
    background: var(--surface-100);
  }

  .ns-brand {
    display: flex;
    height: var(--topbar-height);
    flex-shrink: 0;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    border-bottom: 1px solid var(--line);
  }

  .ns-brand__link {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--ink);
  }

  .ns-brand__mark {
    display: grid;
    width: 30px;
    height: 30px;
    place-items: center;
    border-radius: 8px;
    background: var(--primary);
    color: white;
    font-size: 17px;
    font-weight: var(--font-bold);
  }

  .ns-brand__name {
    font-size: 17px;
    font-weight: var(--font-bold);
    letter-spacing: -0.04em;
  }

  .ns-mobile-close {
    display: none;
    border: 0;
    background: transparent;
    color: var(--ink);
    font-size: 24px;
  }

  /* Workspace */
  .ns-workspace {
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 20px 16px 16px;
  }

  .ns-workspace > label {
    color: var(--ink-muted);
    font-size: 10px;
    font-weight: var(--font-semibold);
    letter-spacing: 0.08em;
  }

  .ns-workspace select {
    width: 100%;
    min-height: 40px;
    padding: 0 10px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-md);
    background: var(--surface-200);
    color: var(--ink);
    font-size: var(--text-sm);
  }

  .ns-workspace__current {
    display: flex;
    min-height: 40px;
    align-items: center;
    gap: 10px;
    color: var(--ink);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
  }

  .ns-workspace__avatar {
    display: grid;
    width: 28px;
    height: 28px;
    place-items: center;
    border-radius: 7px;
    background: var(--surface-200);
    color: var(--primary);
    font-weight: var(--font-semibold);
  }

  /* Navigation */
  .ns-navigation {
    flex: 1;
    overflow-y: auto;
    padding: 8px 12px 20px;
  }

  .ns-nav-group {
    margin-bottom: 24px;
  }

  .ns-nav-group__title {
    margin: 0 0 8px;
    padding: 0 10px;
    color: var(--ink-muted);
    font-size: 10px;
    font-weight: var(--font-semibold);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .ns-nav-link {
    display: flex;
    min-height: 39px;
    align-items: center;
    gap: 12px;
    margin-bottom: 3px;
    padding: 0 10px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    color: var(--ink-muted);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    transition:
      background var(--transition-fast),
      color var(--transition-fast);
  }

  .ns-nav-link:hover {
    background: var(--surface-200);
    color: var(--ink);
  }

  .ns-nav-link--active {
    border-color: rgb(241 90 50 / 18%);
    background: rgb(241 90 50 / 10%);
    color: var(--primary);
  }

  .ns-nav-link--active:hover {
    background: rgb(241 90 50 / 14%);
    color: var(--primary);
  }

  .ns-nav-link__icon {
    display: inline-grid;
    width: 18px;
    place-items: center;
    font-size: 17px;
  }

  /* Sidebar footer */
  .ns-sidebar-footer {
    padding: 12px;
    border-top: 1px solid var(--line);
  }

  .ns-help-card {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-bottom: 12px;
    padding: 12px 9px;
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    background: var(--surface-200);
  }

  .ns-help-card__icon {
    display: grid;
    width: 24px;
    height: 24px;
    flex-shrink: 0;
    place-items: center;
    border: 1px solid var(--line-strong);
    border-radius: 50%;
    color: var(--ink-muted);
    font-size: 12px;
    font-weight: var(--font-semibold);
  }

  .ns-help-card > div {
    display: flex;
    min-width: 0;
    flex: 1;
    flex-direction: column;
    gap: 3px;
  }

  .ns-help-card strong {
    color: var(--ink);
    font-size: var(--text-xs);
  }

  .ns-help-card > div span {
    color: var(--ink-muted);
    font-size: 10px;
  }

  .ns-help-card > a,
  .ns-user > a {
    color: var(--ink-muted);
    font-size: 16px;
  }

  .ns-user {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 4px 2px;
  }

  .ns-user__avatar {
    display: grid;
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    place-items: center;
    border-radius: 50%;
    background: var(--surface-200);
    color: var(--ink);
    font-size: var(--text-sm);
    font-weight: var(--font-semibold);
  }

  .ns-user__details {
    display: flex;
    min-width: 0;
    flex: 1;
    flex-direction: column;
    gap: 3px;
  }

  .ns-user__details strong {
    color: var(--ink);
    font-size: var(--text-xs);
  }

  .ns-user__details span {
    color: var(--ink-muted);
    font-size: 10px;
  }

  /* Main content */
  .ns-main {
    display: flex;
    min-width: 0;
    min-height: 100vh;
    flex: 1;
    flex-direction: column;
    margin-left: var(--sidebar-width);
  }

  .ns-topbar {
    position: sticky;
    z-index: 100;
    top: 0;
    display: flex;
    height: var(--topbar-height);
    flex-shrink: 0;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 0 32px;
    border-bottom: 1px solid var(--line);
    background: var(--surface-100);
  }

  .ns-topbar__left,
  .ns-topbar__right {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .ns-topbar__workspace {
    color: var(--ink-muted);
    font-size: var(--text-sm);
  }

  .ns-menu-button {
    display: none;
    border: 0;
    background: transparent;
    color: var(--ink);
    font-size: 20px;
  }

  .ns-mode {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .ns-mode__label {
    color: var(--ink-muted);
    font-size: var(--text-xs);
  }

  .ns-mode select {
    min-height: 34px;
    padding: 0 9px;
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    background: var(--surface-200);
    color: var(--ink);
    font-size: var(--text-xs);
  }

  .ns-credits {
    display: flex;
    min-height: 34px;
    align-items: center;
    gap: 7px;
    padding: 0 11px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-md);
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
  }

  .ns-credits:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .ns-credits__icon {
    color: var(--primary);
    font-size: 15px;
  }

  .ns-content {
    width: 100%;
    max-width: var(--content-max-width);
    flex: 1;
    margin: 0 auto;
    padding: 32px;
  }

  .ns-sidebar-overlay {
    display: none;
  }

  /* Mobile */
  @media (max-width: 900px) {
    .ns-sidebar {
      transform: translateX(-100%);
      transition: transform var(--transition-normal);
    }

    .ns-sidebar--open {
      transform: translateX(0);
    }

    .ns-sidebar-overlay {
      position: fixed;
      z-index: 250;
      inset: 0;
      display: block;
      border: 0;
      background: rgb(0 0 0 / 55%);
    }

    .ns-mobile-close,
    .ns-menu-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .ns-main {
      margin-left: 0;
    }

    .ns-topbar {
      padding: 0 20px;
    }

    .ns-content {
      padding: 24px 20px;
    }
  }

  @media (max-width: 560px) {
    .ns-topbar {
      padding: 0 14px;
    }

    .ns-topbar__right {
      gap: 8px;
    }

    .ns-mode__label {
      display: none;
    }

    .ns-credits {
      padding: 0 8px;
    }

    .ns-content {
      padding: 20px 14px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ns-sidebar {
      transition: none;
    }
  }
</style>