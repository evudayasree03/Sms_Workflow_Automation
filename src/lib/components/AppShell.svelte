<script lang="ts">
  import type { Snippet } from 'svelte';
  import BrandLogo from '#lib/components/BrandLogo.svelte';
  import SelectMenu from '#lib/components/SelectMenu.svelte';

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
  const workspaceOptions = $derived(workspaces.map((name) => ({ value: name, label: name })));
  const modeOptions: { value: 'Dev' | 'Production'; label: string }[] = [
    { value: 'Dev', label: 'Dev' },
    { value: 'Production', label: 'Production' }
  ];
</script>

<div class="ns-shell">
  <aside class="ns-sidebar" aria-label="Workspace navigation">
    <BrandLogo size="small" />

    <div class="ns-sidebar-label">
      <span id="workspace-label">Workspace</span>
      <SelectMenu
        options={workspaceOptions}
        value={workspace}
        ariaLabelledBy="workspace-label"
        onchange={onworkspacechange}
      />
    </div>

    <div class="ns-sidebar-label">
      <span id="mode-label">Mode</span>
      <SelectMenu
        options={modeOptions}
        bind:value={mode}
        ariaLabelledBy="mode-label"
        onchange={onmodechange}
      />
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

  .ns-sidebar-label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12px;
    color: var(--ink-muted);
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
