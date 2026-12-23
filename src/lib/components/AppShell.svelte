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
    { label: 'Templates', href: '/dlt/verify' },
    { label: 'Analytics', href: '/home#analytics' },
    { label: 'Billing', href: '/home#billing' },
    { label: 'Wallet', href: '/home#wallet' },
    { label: 'Logs', href: '/home#logs' },
    { label: 'Settings', href: '/home#settings' }
  ];
</script>

<div class="ns-shell">
  <aside class="ns-sidebar" aria-label="Workspace navigation">
    <div class="ns-brand">NitroStack</div>

    <label class="ns-sidebar-label">
      Workspace
      <select
        class="ns-select"
        value={workspace}
        onchange={(e) => onworkspacechange?.((e.currentTarget as HTMLSelectElement).value)}
      >
        {#each workspaces as ws}
          <option value={ws}>{ws}</option>
        {/each}
      </select>
    </label>

    <label class="ns-sidebar-label">
      Mode
      <select
        class="ns-select"
        bind:value={mode}
        onchange={() => onmodechange?.(mode)}
      >
        <option value="Dev">Dev</option>
        <option value="Production">Production</option>
      </select>
    </label>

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

  .ns-select {
    height: 34px;
    padding: 0 10px;
    border-radius: 6px;
    border: 1px solid var(--line-strong);
    background: var(--bg);
    color: var(--ink);
    font-size: 13px;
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
