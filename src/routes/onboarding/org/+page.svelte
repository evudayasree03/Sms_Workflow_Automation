<script lang="ts">
  import { goto } from '$app/navigation';
  import Button from '#lib/components/Button.svelte';
  import BrandLogo from '#lib/components/BrandLogo.svelte';
  import Input from '#lib/components/Input.svelte';
  import Stepper, { type StepItem } from '#lib/components/Stepper.svelte';

  let orgName = $state('');
  let orgEmail = $state('');
  let orgMobile = $state('');
  let orgWebsite = $state('');
  let orgType = $state('');
  let industry = $state('');
  let country = $state('India (IN)');

  const steps: StepItem[] = [
    { id: 'step1', label: 'Step 1 of 2 — Account' },
    { id: 'step2', label: 'Step 2 of 2 — Organisation Information' }
  ];

  async function createAccount(event: SubmitEvent) {
    event.preventDefault();
    await goto('/onboarding/created');
  }
</script>

<main class="page">
  <div class="card">
    <BrandLogo size="large" />
    <h1>Organisation Information</h1>
    <Stepper {steps} currentIndex={1} />
    <form class="form" onsubmit={createAccount}>
      <Input label="Organisation name" required bind:value={orgName} />
      <Input label="Organisation email" type="email" required bind:value={orgEmail} />
      <Input label="Organisation mobile number" type="tel" mono required bind:value={orgMobile} />
      <Input label="Organisation website" type="url" bind:value={orgWebsite} />
      <Input label="Organisation type" bind:value={orgType} />
      <Input label="Industry" bind:value={industry} />
      <Input label="Country" required bind:value={country} />
      <Button type="submit" fullWidth>Continue</Button>
    </form>
  </div>
</main>

<style>
  .page { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--bg); color: var(--ink); }
  .card { width: 100%; max-width: 480px; display: flex; flex-direction: column; gap: 18px; padding: 24px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--surface-100); }
  h1 { margin: 0; font-size: 22px; }
  .form { display: flex; flex-direction: column; gap: 14px; }
</style>
