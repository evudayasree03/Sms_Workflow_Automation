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

  const navGroups = [
    {
      title: '',
      items: [
        { label: 'Home', href: '/home' },
        { label: 'Campaigns', href: '/home#campaigns' },
        { label: 'Contacts', href: '/home#contacts' },
        { label: 'Templates', href: '/dlt/verify' },
        { label: 'Channels', href: '/test-message' }
      ]
    },
    {
      title: 'DEVELOPERS',
      items: [
        { label: 'API keys', href: '/home#apis' },
        { label: 'Webhooks', href: '/home#webhooks' },
        { label: 'Logs', href: '/home#logs' }
      ]
    },
    {
      title: 'ACCOUNT',
      items: [
        { label: 'Analytics', href: '/home#analytics' },
        { label: 'Billing & wallet', href: '/home#billing' },
        { label: 'Settings', href: '/home#settings' }
      ]
    }
  ];

  function closeMobileNav() {
    mobileNavOpen = false;
  }
</script>

<div class="ns-shell">

  {#if mobileNavOpen}
    <button
      class="ns-backdrop"
      aria-label="Close navigation"
      onclick={closeMobileNav}
    ></button>
  {/if}

  <aside
    class="ns-sidebar"
    class:ns-sidebar--open={mobileNavOpen}
    aria-label="Workspace navigation"
  >
    <div class="ns-sidebar__top">
      <a class="ns-brand" href="/home">
        <span class="ns-brand__mark">N</span>
        <span>NitroStack</span>
      </a>

      <button
        class="ns-mobile-close"
        aria-label="Close navigation"
        onclick={closeMobileNav}
      >
        ×
      </button>
    </div>

    <div class="ns-workspace">
      <label class="ns-sidebar-label" for="ns-workspace">
        Workspace
      </label>

      <select
        id="ns-workspace"
        class="ns-select"
        value={workspace}
        onchange={(e) =>
          onworkspacechange?.(
            (e.currentTarget as HTMLSelectElement).value
          )}
      >
        {#each workspaces as ws}
          <option value={ws}>{ws}</option>
        {/each}
      </select>
    </div>

    <nav class="ns-nav" aria-label="Main navigation">
      {#each navGroups as group}
        <div class="ns-nav__group">

          {#if group.title}
            <p class="ns-nav__heading">{group.title}</p>
          {/if}

          {#each group.items as item}
            <a
              href={item.href}
              class="ns-nav__link"
              class:ns-nav__link--active={activeNav === item.label}
              aria-current={activeNav === item.label ? 'page' : undefined}
              onclick={closeMobileNav}
            >
              {item.label}
            </a>
          {/each}

        </div>
      {/each}
    </nav>

    <div class="ns-sidebar__footer">
      <span class="ns-sidebar__footer-label">NITROSTACK</span>
      <span class="ns-sidebar__version">Messaging platform</span>
    </div>
  </aside>

  <div class="ns-main-wrap">

    <header class="ns-topbar">

      <button
        class="ns-menu-button"
        aria-label="Open navigation"
        aria-expanded={mobileNavOpen}
        onclick={() => (mobileNavOpen = true)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div class="ns-topbar__right">

        <label class="ns-mode-control">
          <span class="ns-mode-label">Environment</span>
          <select
            class="ns-mode-select"
            bind:value={mode}
            onchange={() => onmodechange?.(mode)}
          >
            <option value="Dev">Dev</option>
            <option value="Production">Production</option>
          </select>
        </label>

        <div class="ns-topbar__divider"></div>

        <div class="ns-credits">
          <span class="ns-credits__label">BALANCE</span>
          <span class="ns-credits__value">{creditsLabel}</span>
        </div>

      </div>
    </header>

    <main class="ns-content">
      {@render children()}
    </main>

  </div>
</div>

<style>
  .ns-shell {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    min-height: 100vh;
    background: var(--bg);
    color: var(--ink);
  }

  /* SIDEBAR */

  .ns-sidebar {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    gap: 28px;
    width: 240px;
    height: 100vh;
    overflow-y: auto;
    padding: 24px 16px 16px;
    box-sizing: border-box;
    border-right: 1px solid var(--line);
    background: var(--surface-100);
    z-index: 20;
  }

  .ns-sidebar__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .ns-brand {
    display: flex;
    align-items: center;
    gap: 9px;
    color: var(--ink);
    text-decoration: none;
    font-size: 16px;
    font-weight: var(--font-bold);
    letter-spacing: -0.02em;
  }

  .ns-brand__mark {
    display: grid;
    place-items: center;
    width: 27px;
    height: 27px;
    border-radius: 6px;
    background: var(--primary);
    color: white;
    font-size: 15px;
    font-weight: var(--font-bold);
  }

  /* WORKSPACE */

  .ns-workspace {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .ns-sidebar-label {
    color: var(--ink-muted);
    font-size: var(--text-xs);
    font-weight: var(--font-medium);
  }

  .ns-select {
    width: 100%;
    height: 38px;
    padding: 0 10px;
    border: 1px solid var(--line-strong);
    border-radius: 20px;
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    outline: none;
  }

  .ns-select:focus-visible,
  .ns-mode-select:focus-visible {
    border-color: var(--primary);
    outline: 1px solid var(--primary);
  }

  /* NAVIGATION */

  .ns-nav {
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  .ns-nav__group {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .ns-nav__heading {
    margin: 0 0 5px;
    padding: 0 10px;
    color: var(--ink-muted);
    font-size: 10px;
    font-weight: var(--font-semibold);
    letter-spacing: 0.07em;
  }

  .ns-nav__link {
    display: flex;
    align-items: center;
    min-height: 36px;
    padding: 0 10px;
    border-radius: 6px;
    color: var(--ink-muted);
    text-decoration: none;
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
    transition:
      color 120ms ease,
      background 120ms ease;
  }

  .ns-nav__link:hover {
    color: var(--ink);
    background: var(--surface-200);
  }

  .ns-nav__link--active {
    color: var(--ink);
    background: var(--surface-200);
  }

  /* SIDEBAR FOOTER */

  .ns-sidebar__footer {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: auto;
    padding: 14px 8px 4px;
    border-top: 1px solid var(--line);
  }

  .ns-sidebar__footer-label {
    color: var(--primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: var(--font-semibold);
  }

  .ns-sidebar__version {
    color: var(--ink-muted);
    font-size: 11px;
  }

  /* MAIN CONTENT */

  .ns-main-wrap {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  /* TOPBAR */

  .ns-topbar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    min-height: 56px;
    padding: 0 32px;
    border-bottom: 1px solid var(--line);
    background: var(--bg);
  }

  .ns-topbar__right {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .ns-mode-control {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .ns-mode-label,
  .ns-credits__label {
    color: var(--ink-muted);
    font-size: 10px;
    font-weight: var(--font-medium);
    letter-spacing: 0.05em;
  }

  .ns-mode-select {
    height: 30px;
    padding: 0 8px;
    border: 1px solid var(--line);
    border-radius: 5px;
    background: var(--surface-100);
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: var(--text-xs);
  }

  .ns-topbar__divider {
    width: 1px;
    height: 24px;
    background: var(--line);
  }

  .ns-credits {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .ns-credits__value {
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    font-weight: var(--font-medium);
    font-variant-numeric: tabular-nums;
  }

  /* PAGE CONTENT */

  .ns-content {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 32px;
    box-sizing: border-box;
  }

  /* MOBILE */

  .ns-menu-button,
  .ns-mobile-close,
  .ns-backdrop {
    display: none;
  }

  @media (max-width: 820px) {
    .ns-shell {
      display: block;
    }

    .ns-sidebar {
      position: fixed;
      top: 0;
      bottom: 0;
      left: 0;
      height: 100dvh;
      transform: translateX(-100%);
      transition: transform 180ms ease;
      box-shadow: none;
    }

    .ns-sidebar--open {
      transform: translateX(0);
      box-shadow: 12px 0 40px rgba(0, 0, 0, 0.35);
    }

    .ns-backdrop {
      display: block;
      position: fixed;
      inset: 0;
      z-index: 19;
      width: 100%;
      height: 100%;
      border: 0;
      background: rgba(0, 0, 0, 0.65);
    }

    .ns-mobile-close {
      display: block;
      border: 0;
      background: transparent;
      color: var(--ink-muted);
      font-size: 25px;
      cursor: pointer;
    }

    .ns-topbar {
      justify-content: space-between;
      padding: 0 20px;
    }

    .ns-menu-button {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 4px;
      width: 34px;
      height: 34px;
      padding: 7px;
      border: 1px solid var(--line);
      border-radius: 6px;
      background: var(--surface-100);
      cursor: pointer;
    }

    .ns-menu-button span {
      display: block;
      width: 100%;
      height: 2px;
      background: var(--ink);
    }

    .ns-content {
      padding: 24px 20px;
    }
  }

  @media (max-width: 480px) {
    .ns-topbar {
      padding: 0 14px;
    }

    .ns-topbar__right {
      gap: 10px;
    }

    .ns-mode-label {
      display: none;
    }

    .ns-content {
      padding: 20px 14px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ns-sidebar,
    .ns-nav__link {
      transition: none;
    }
  }
</style>