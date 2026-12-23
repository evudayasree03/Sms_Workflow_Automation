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

  let mobileNavOpen = $state(false);

  const navItems = [
    { label: 'Home', href: '/home', icon: '⌂' },
    { label: 'Campaigns', href: '/home#campaigns', icon: '◫' },
    { label: 'APIs', href: '/home#apis', icon: '⌘' },
    { label: 'Contacts', href: '/home#contacts', icon: '♙' },
    { label: 'Channels', href: '/test-message', icon: '◎' },
    { label: 'Templates', href: '/dlt/verify', icon: '▤' },
    { label: 'Analytics', href: '/home#analytics', icon: '▥' },
    { label: 'Billing', href: '/home#billing', icon: '◈' },
    { label: 'Wallet', href: '/home#wallet', icon: '◉' },
    { label: 'Logs', href: '/home#logs', icon: '≡' },
    { label: 'Settings', href: '/home#settings', icon: '⚙' }
  ];

  function handleWorkspaceChange(value: string) {
    onworkspacechange?.(value);
    mobileNavOpen = false;
  }

  function handleModeChange(value: string) {
    if (value !== 'Dev' && value !== 'Production') return;

    mode = value;
    onmodechange?.(value);
  }
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === 'Escape') {
      mobileNavOpen = false;
    }
  }}
/>

<div class="ns-shell">

  {#if mobileNavOpen}
    <button
      class="ns-sidebar-overlay"
      aria-label="Close navigation"
      onclick={() => (mobileNavOpen = false)}
    ></button>
  {/if}

  <!-- Sidebar -->
  <aside
    class="ns-sidebar"
    class:ns-sidebar--open={mobileNavOpen}
    aria-label="Workspace navigation"
  >
    <!-- Brand -->
    <div class="ns-brand">
      <a href="/home" class="ns-brand__link">
        <span class="ns-brand__logo">N</span>
        <span class="ns-brand__name">NitroStack</span>
      </a>

      <button
        class="ns-sidebar__close"
        aria-label="Close navigation"
        onclick={() => (mobileNavOpen = false)}
      >
        ×
      </button>
    </div>

    <!-- Workspace -->
    <div class="ns-workspace">
      <label for="ns-workspace" class="ns-section-label">
        WORKSPACE
      </label>

      <div class="ns-workspace__select-wrap">
        <span class="ns-workspace__avatar">Z</span>

        <select
          id="ns-workspace"
          class="ns-select"
          value={workspace}
          onchange={(event) =>
            handleWorkspaceChange(
              (event.currentTarget as HTMLSelectElement).value
            )}
        >
          {#each workspaces as ws}
            <option value={ws}>{ws}</option>
          {/each}
        </select>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="ns-nav" aria-label="Main navigation">
      <p class="ns-section-label ns-nav__heading">MENU</p>

      {#each navItems as item}
        <a
          href={item.href}
          class="ns-nav__link"
          class:ns-nav__link--active={activeNav === item.label}
          aria-current={activeNav === item.label ? 'page' : undefined}
          onclick={() => (mobileNavOpen = false)}
        >
          <span class="ns-nav__icon" aria-hidden="true">
            {item.icon}
          </span>

          <span>{item.label}</span>

          {#if activeNav === item.label}
            <span class="ns-nav__indicator"></span>
          {/if}
        </a>
      {/each}
    </nav>

    <!-- Sidebar bottom -->
    <div class="ns-sidebar__footer">
      <a href="/docs" class="ns-help">
        <span class="ns-help__icon">?</span>

        <span class="ns-help__content">
          <strong>Need help?</strong>
          <small>Visit documentation</small>
        </span>

        <span class="ns-help__arrow">↗</span>
      </a>

      <div class="ns-user">
        <div class="ns-user__avatar">U</div>

        <div class="ns-user__details">
          <strong>My Account</strong>
          <span>Workspace member</span>
        </div>

        <a href="/home#settings" class="ns-user__menu" aria-label="Account settings">
          ···
        </a>
      </div>
    </div>
  </aside>

  <!-- Main area -->
  <div class="ns-main-wrap">

    <!-- Topbar -->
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

        <div class="ns-breadcrumb">
          <span>Workspace</span>
          <span class="ns-breadcrumb__separator">/</span>
          <strong>{activeNav}</strong>
        </div>
      </div>

      <div class="ns-topbar__right">

        <!-- Environment -->
        <div class="ns-environment">
          <span class="ns-environment__label">Environment</span>

          <select
            class="ns-mode-select"
            value={mode}
            onchange={(event) =>
              handleModeChange(
                (event.currentTarget as HTMLSelectElement).value
              )}
          >
            <option value="Dev">Dev</option>
            <option value="Production">Production</option>
          </select>
        </div>

        <!-- Credits -->
        <a href="/home#wallet" class="ns-credits">
          <span class="ns-credits__icon">◈</span>
          <span>{creditsLabel}</span>
        </a>

      </div>
    </header>

    <!-- Page content -->
    <main class="ns-content">
      {@render children()}
    </main>

  </div>
</div>

<style>
  /* Main layout */

  .ns-shell {
    display: flex;
    min-height: 100vh;
    background: var(--bg);
    color: var(--ink);
  }

  /* Sidebar */

  .ns-sidebar {
    position: fixed;
    z-index: 300;
    inset: 0 auto 0 0;
    display: flex;
    width: 240px;
    flex-direction: column;
    border-right: 1px solid var(--line);
    background: var(--surface-100);
  }

  /* Brand */

  .ns-brand {
    display: flex;
    height: 64px;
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
    text-decoration: none;
  }

  .ns-brand__logo {
    display: grid;
    width: 31px;
    height: 31px;
    place-items: center;
    border-radius: 8px;
    background: var(--primary);
    color: #fff;
    font-size: 17px;
    font-weight: var(--font-bold);
  }

  .ns-brand__name {
    font-size: 17px;
    font-weight: var(--font-bold);
    letter-spacing: -0.04em;
  }

  .ns-sidebar__close {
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
    gap: 10px;
    padding: 22px 16px 18px;
  }

  .ns-section-label {
    margin: 0;
    color: var(--ink-muted);
    font-size: 10px;
    font-weight: var(--font-semibold);
    letter-spacing: 0.09em;
  }

  .ns-workspace__select-wrap {
    display: flex;
    min-height: 42px;
    align-items: center;
    gap: 9px;
    padding: 0 9px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-md);
    background: var(--surface-200);
  }

  .ns-workspace__avatar {
    display: grid;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    place-items: center;
    border-radius: 6px;
    background: rgb(241 90 50 / 12%);
    color: var(--primary);
    font-size: 12px;
    font-weight: var(--font-semibold);
  }

  .ns-select {
    width: 100%;
    min-width: 0;
    height: 38px;
    border: 0;
    outline: none;
    background: transparent;
    color: var(--ink);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    cursor: pointer;
  }

  .ns-select option,
  .ns-mode-select option {
    background: var(--surface-100);
    color: var(--ink);
  }

  /* Navigation */

  .ns-nav {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    overflow-y: auto;
    padding: 10px 12px 20px;
  }

  .ns-nav__heading {
    margin: 0 0 10px;
    padding: 0 10px;
  }

  .ns-nav__link {
    position: relative;
    display: flex;
    min-height: 40px;
    align-items: center;
    gap: 12px;
    padding: 0 11px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    color: var(--ink-muted);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    text-decoration: none;
    transition:
      color var(--transition-fast),
      background var(--transition-fast),
      border-color var(--transition-fast);
  }

  .ns-nav__link:hover {
    background: var(--surface-200);
    color: var(--ink);
  }

  .ns-nav__link--active {
    border-color: rgb(241 90 50 / 18%);
    background: rgb(241 90 50 / 10%);
    color: var(--primary);
  }

  .ns-nav__link--active:hover {
    background: rgb(241 90 50 / 14%);
    color: var(--primary);
  }

  .ns-nav__icon {
    display: grid;
    width: 19px;
    flex-shrink: 0;
    place-items: center;
    font-size: 17px;
  }

  .ns-nav__indicator {
    width: 5px;
    height: 5px;
    margin-left: auto;
    border-radius: 50%;
    background: var(--primary);
  }

  /* Sidebar footer */

  .ns-sidebar__footer {
    padding: 12px;
    border-top: 1px solid var(--line);
  }

  .ns-help {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
    padding: 12px 9px;
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    background: var(--surface-200);
    text-decoration: none;
  }

  .ns-help__icon {
    display: grid;
    width: 25px;
    height: 25px;
    flex-shrink: 0;
    place-items: center;
    border: 1px solid var(--line-strong);
    border-radius: 50%;
    color: var(--ink-muted);
    font-size: 12px;
    font-weight: var(--font-semibold);
  }

  .ns-help__content {
    display: flex;
    min-width: 0;
    flex: 1;
    flex-direction: column;
    gap: 3px;
  }

  .ns-help__content strong {
    color: var(--ink);
    font-size: var(--text-xs);
  }

  .ns-help__content small {
    color: var(--ink-muted);
    font-size: 10px;
  }

  .ns-help__arrow {
    color: var(--ink-muted);
    font-size: 15px;
  }

  .ns-user {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 4px 2px;
  }

  .ns-user__avatar {
    display: grid;
    width: 33px;
    height: 33px;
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

  .ns-user__menu {
    color: var(--ink-muted);
    font-size: 18px;
    text-decoration: none;
  }

  /* Main area */

  .ns-main-wrap {
    display: flex;
    min-width: 0;
    min-height: 100vh;
    flex: 1;
    flex-direction: column;
    margin-left: 240px;
  }

  /* Topbar */

  .ns-topbar {
    position: sticky;
    z-index: 100;
    top: 0;
    display: flex;
    height: 64px;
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

  .ns-breadcrumb {
    display: flex;
    align-items: center;
    gap: 9px;
    color: var(--ink-muted);
    font-size: var(--text-sm);
  }

  .ns-breadcrumb strong {
    color: var(--ink);
    font-weight: var(--font-medium);
  }

  .ns-breadcrumb__separator {
    color: var(--line-strong);
  }

  .ns-menu-button {
    display: none;
    border: 0;
    background: transparent;
    color: var(--ink);
    font-size: 20px;
  }

  /* Environment */

  .ns-environment {
    display: flex;
    align-items: center;
    gap: 9px;
  }

  .ns-environment__label {
    color: var(--ink-muted);
    font-size: var(--text-xs);
  }

  .ns-mode-select {
    min-height: 35px;
    padding: 0 10px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-md);
    background: var(--surface-200);
    color: var(--ink);
    font-size: var(--text-xs);
    font-weight: var(--font-medium);
    cursor: pointer;
  }

  /* Credits */

  .ns-credits {
    display: flex;
    min-height: 35px;
    align-items: center;
    gap: 8px;
    padding: 0 12px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-md);
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    text-decoration: none;
    transition:
      border-color var(--transition-fast),
      color var(--transition-fast);
  }

  .ns-credits:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .ns-credits__icon {
    color: var(--primary);
    font-size: 15px;
  }

  /* Page content */

  .ns-content {
    width: 100%;
    max-width: var(--content-max-width);
    flex: 1;
    margin: 0 auto;
    padding: 32px;
  }

  /* Mobile overlay */

  .ns-sidebar-overlay {
    display: none;
  }

  /* Responsive */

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

    .ns-sidebar__close,
    .ns-menu-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .ns-main-wrap {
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

    .ns-environment__label {
      display: none;
    }

    .ns-credits {
      gap: 5px;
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