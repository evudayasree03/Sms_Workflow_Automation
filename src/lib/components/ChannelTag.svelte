<script lang="ts">
  import type { Snippet } from 'svelte';

  export type Channel = 'SMS' | 'WhatsApp' | 'Email' | 'Voice' | 'Survey';

  interface Props {
    channel: Channel;
    size?: 'sm' | 'md';
    mono?: boolean;
    icon?: Snippet;
  }

  let { channel, size = 'md', mono = true, icon }: Props = $props();
</script>

<span
  class={['channel-tag', {
      'channel-tag--sm': size === 'sm',
      'channel-tag--mono': mono
    }
  ]}
  data-channel={channel.toLowerCase()}
>
  {#if icon}
    <span class="channel-tag__icon" aria-hidden="true">
      {@render icon()}
    </span>
  {/if}
  <span class="channel-tag__label">{channel}</span>
</span>

<style>
  .channel-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 24px;
    padding: 0 8px;
    border-radius: 6px;
    border: 1px solid var(--line-strong);
    background: var(--surface-200);
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    white-space: nowrap;
    user-select: none;
  }

  .channel-tag--sm {
    height: 20px;
    padding: 0 6px;
    font-size: 11px;
  }

  .channel-tag--mono {
    font-family: var(--font-mono);
    letter-spacing: 0.01em;
  }

  .channel-tag__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--ink-muted);
    width: 12px;
    height: 12px;
  }
</style>
