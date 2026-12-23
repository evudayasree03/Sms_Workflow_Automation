<script lang="ts">
  import { goto } from '$app/navigation';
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
    <p class="brand">NitroStack</p>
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
        <button class="btn-primary" type="submit">Sign Up</button>
      </form>
    {:else}
      <form class="form" onsubmit={continueToOrganisation}>
        <Input label="Verify your email — Enter the OTP" mono maxlength={6} bind:value={emailOtp} required />
        <Input label="Verify your mobile number — Enter the OTP" mono maxlength={6} bind:value={mobileOtp} required />
        <div class="row">
          <button class="btn-secondary" type="button" onclick={() => (stepIndex = 0)}>Back</button>
          <button class="btn-primary" type="submit">Continue</button>
        </div>
      </form>
    {/if}
  </div>
</main>

<style>
  .auth-page { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--bg); color: var(--ink); }
  .auth-card { width: 100%; max-width: 480px; display: flex; flex-direction: column; gap: 20px; padding: 24px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--surface-100); }
  .brand { margin: 0; font-weight: 600; }
  h1 { margin: 0; font-family: var(--font-display); font-size: 32px; font-weight: 400; line-height: 1.1; letter-spacing: -0.02em; }
  .form { display: flex; flex-direction: column; gap: 14px; }
  .check { display: flex; gap: 8px; align-items: center; font-size: 13px; color: var(--ink-muted); }
  .row { display: flex; gap: 10px; }
  .btn-primary, .btn-secondary { height: 38px; padding: 0 16px; border-radius: 6px; font-size: 14px; font-weight: 500; cursor: pointer; flex: 1; }
  .btn-primary { border: 0; background: var(--primary); color: var(--bg); }
  .btn-secondary { border: 1px solid var(--line-strong); background: transparent; color: var(--ink); }
</style>
