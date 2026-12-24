<script lang="ts">
  import { goto } from '$app/navigation';
  import Button from '#lib/components/Button.svelte';
  import BrandLogo from '#lib/components/BrandLogo.svelte';
  import Input from '#lib/components/Input.svelte';
  import Stepper, { type StepItem } from '#lib/components/Stepper.svelte';

  let stepIndex = $state(0);
  let fullName = $state('');
  let workEmail = $state('');
  let mobile = $state('');
  let password = $state('');
  let emailOtp = $state('');
  let mobileOtp = $state('');
  let agreeTerms = $state(false);
  let promoConsent = $state(false);
  let captchaVerified = $state(false);

  const steps: StepItem[] = [
    { id: 'account', label: 'Account Details' },
    { id: 'verify', label: 'Verify Email & Mobile' },
    { id: 'org', label: 'Organisation Info' }
  ];

  async function continueToOrganisation(event: SubmitEvent) {
    event.preventDefault();
    await goto('/onboarding/org');
  }
</script>

<main class="auth-page">
  <div class="auth-card">
    <BrandLogo size="large" />
    <h1>Sign Up - Create your Account</h1>
    <Stepper {steps} currentIndex={stepIndex} />

    {#if stepIndex === 0}
      <form class="form" onsubmit={(e) => { e.preventDefault(); stepIndex = 1; }}>
        <Input label="Full Name" bind:value={fullName} required />
        <Input label="Work Email" type="email" bind:value={workEmail} required />
        <Input label="Mobile No" type="tel" mono bind:value={mobile} required />
        <Input label="Password" type="password" bind:value={password} required />
        <label class="check"><input type="checkbox" bind:checked={agreeTerms} required /> Agree for Terms and Conditions</label>
        <label class="check"><input type="checkbox" bind:checked={promoConsent} /> Consent for sending promotional Messages*</label>
        <label class="check"><input type="checkbox" bind:checked={captchaVerified} required /> I'm not a robot (CAPTCHA)</label>
        <Button type="submit" fullWidth>Sign Up</Button>
      </form>
    {:else}
      <form class="form" onsubmit={continueToOrganisation}>
        <Input label="Verify your email — Enter the OTP" mono maxlength={6} bind:value={emailOtp} required />
        <Input label="Verify your mobile number — Enter the OTP" mono maxlength={6} bind:value={mobileOtp} required />
        <div class="row">
          <Button type="button" variant="secondary" fullWidth onclick={() => (stepIndex = 0)}>Back</Button>
          <Button type="submit" fullWidth>Continue</Button>
        </div>
      </form>
    {/if}
  </div>
</main>

<style>
  .auth-page { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--bg); color: var(--ink); }
  .auth-card { width: 100%; max-width: 480px; display: flex; flex-direction: column; gap: 20px; padding: 24px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--surface-100); }
  h1 { margin: 0; font-family: var(--font-display); font-size: 32px; font-weight: 400; line-height: 1.1; letter-spacing: -0.02em; }
  .form { display: flex; flex-direction: column; gap: 14px; }
  .check { display: flex; gap: 8px; align-items: center; font-size: 13px; color: var(--ink-muted); }
  .row { display: flex; gap: 10px; }
  .row :global(.ns-btn--full) { flex: 1; }
</style>
