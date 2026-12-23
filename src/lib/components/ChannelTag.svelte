<script lang="ts">
  type Channel = 'sms' | 'whatsapp' | 'email' | 'rcs' | 'voice';

  interface Props {
    channel: Channel;
    size?: 'sm' | 'md';
  }

  let {
    channel,
    size = 'md'
  }: Props = $props();

  const channelLabels: Record<Channel, string> = {
    sms: 'SMS',
    whatsapp: 'WhatsApp',
    email: 'Email',
    rcs: 'RCS',
    voice: 'Voice'
  };
</script>

<span class={`ns-channel-tag ns-channel-tag--${channel} ns-channel-tag--${size}`}>
  <span class="ns-channel-tag__dot" aria-hidden="true"></span>
  {channelLabels[channel]}
</span>

<style>
  .ns-channel-tag {
    display: inline-flex;
    width: fit-content;
    align-items: center;
    gap: 7px;
    border: 1px solid transparent;
    border-radius: var(--radius-full);
    font-family: var(--font-sans);
    font-weight: var(--font-medium);
    white-space: nowrap;
  }

  .ns-channel-tag--sm {
    padding: 3px 8px;
    font-size: var(--text-xs);
  }

  .ns-channel-tag--md {
    padding: 5px 10px;
    font-size: var(--text-sm);
  }

  .ns-channel-tag__dot {
    width: 6px;
    height: 6px;
    flex: 0 0 6px;
    border-radius: 50%;
    background: currentColor;
  }

  .ns-channel-tag--sms {
    color: #4c9be8;
    background: rgb(76 155 232 / 10%);
    border-color: rgb(76 155 232 / 20%);
  }

  .ns-channel-tag--whatsapp {
    color: #25a65a;
    background: rgb(37 166 90 / 10%);
    border-color: rgb(37 166 90 / 20%);
  }

  .ns-channel-tag--email {
    color: #a78bfa;
    background: rgb(167 139 250 / 10%);
    border-color: rgb(167 139 250 / 20%);
  }

  .ns-channel-tag--rcs {
    color: #e5a33b;
    background: rgb(229 163 59 / 10%);
    border-color: rgb(229 163 59 / 20%);
  }

  .ns-channel-tag--voice {
    color: #e879a9;
    background: rgb(232 121 169 / 10%);
    border-color: rgb(232 121 169 / 20%);
  }
</style>