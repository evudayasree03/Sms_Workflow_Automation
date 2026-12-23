<script lang="ts">
  import { goto } from '$app/navigation';
  import AppShell from '#lib/components/AppShell.svelte';
  import Button from '#lib/components/Button.svelte';
  import Input from '#lib/components/Input.svelte';

  let peId = $state('');
  let operator = $state('');
  let businessName = $state('');
  let headers = $state(['']);
  let templateIds = $state(['']);
  let confirmed = $state(false);

  async function submitVerification(event: SubmitEvent) {
    event.preventDefault();
    await goto('/dlt/verification');
  }
</script>

<AppShell mode="Production" activeNav="Templates">
  <h1>Continue With PE ID</h1>
  <form class="form" onsubmit={submitVerification}>
    <Input label="Principal Entity (PE) ID" mono required bind:value={peId} />
    <Input label="DLT portal/operator" required bind:value={operator} />
    <Input label="Registered business name" required bind:value={businessName} />

    {#each headers as h, i}
      <Input label="Registered headers / Sender IDs (character limit - 6)" mono maxlength={6} bind:value={headers[i]} />
    {/each}
    <Button type="button" variant="secondary" onclick={() => (headers = [...headers, ''])}>+ Add Header</Button>

    {#each templateIds as t, i}
      <Input label="Registered content template IDs" mono bind:value={templateIds[i]} />
    {/each}
    <Button type="button" variant="secondary" onclick={() => (templateIds = [...templateIds, ''])}>+ Add Template ID</Button>

    <label class="check">
      <input type="checkbox" bind:checked={confirmed} required />
      I confirm that these registration details belong to my business.
    </label>

    <Button type="submit" fullWidth>Verify DLT Details</Button>
  </form>
</AppShell>

<style>
  h1 { margin: 0 0 20px; font-size: 24px; }
  .form { max-width: 480px; display: flex; flex-direction: column; gap: 14px; }
  .check { display: flex; gap: 8px; align-items: center; font-size: 13px; color: var(--ink-muted); }
</style>
