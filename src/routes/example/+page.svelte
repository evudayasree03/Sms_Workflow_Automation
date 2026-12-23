<script lang="ts">
  import ChannelTag from "#lib/components/ChannelTag.svelte";
  import Tabs, { type TabItem } from '#lib/components/Tabs.svelte';

  let activeChannel = $state('all');

  const channelTabs: TabItem[] = [
    { id: 'all', label: 'All', count: 13546 },
    { id: 'sms', label: 'SMS', count: 10456 },
    { id: 'whatsapp', label: 'WhatsApp', count: 2568 },
    { id: 'email', label: 'Email', count: 522 }
  ];
</script>

<Tabs bind:value={activeChannel} tabs={channelTabs} ariaLabel="Message log channels" />

<div style="display: flex; gap: 8px; margin-top: 12px;">
  <ChannelTag channel="SMS" />
  <ChannelTag channel="WhatsApp" />
  <ChannelTag channel="Email" />
  <ChannelTag channel="Voice" size="sm" />
  <ChannelTag channel="Survey" mono={false} />
</div>
