<script lang="ts">
  import Input from '#lib/components/Input.svelte';
  import Button from '#lib/components/Button.svelte';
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
    {
      id: 'account',
      label: 'Account Details'
    },
    {
      id: 'verify',
      label: 'Verify Email & Mobile'
    },
    {
      id: 'org',
      label: 'Organisation Info'
    }
  ];

  function handleAccountSubmit(event: SubmitEvent) {
    event.preventDefault();
    stepIndex = 1;
  }

  function handleVerificationSubmit(event: SubmitEvent) {
    event.preventDefault();
    window.location.href = '/onboarding/org';
  }
</script>

<main class="auth-page">
  <div class="auth-card">

    <!-- Header -->
    <div class="header">
      <p class="brand">NitroStack</p>

      <h1 class="page-title">
        Sign Up - Create your Account
      </h1>

      <p class="subtitle">
        Create your account to get started with NitroStack.
      </p>
    </div>

    <!-- Progress -->
    <Stepper {steps} currentIndex={stepIndex} />

    {#if stepIndex === 0}

      <!-- Account Details -->
      <form class="form" onsubmit={handleAccountSubmit}>

        <Input
          label="Full Name"
          placeholder="Enter your full name"
          bind:value={fullName}
          required
        />

        <Input
          label="Work Email"
          type="email"
          placeholder="Enter your work email"
          bind:value={workEmail}
          required
        />

        <Input
          label="Mobile No"
          type="tel"
          placeholder="Enter your mobile number"
          mono
          bind:value={mobile}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="Create a password"
          bind:value={password}
          required
        />

        <!-- Consents -->
        <div class="consents">

          <label class="check">
            <input
              type="checkbox"
              bind:checked={agreeTerms}
              required
            />
            <span>
              I agree to the Terms and Conditions.
            </span>
          </label>

          <label class="check">
            <input
              type="checkbox"
              bind:checked={promoConsent}
            />
            <span>
              I consent to receive promotional messages.
            </span>
          </label>

          <label class="check">
            <input
              type="checkbox"
              bind:checked={captchaVerified}
              required
            />
            <span>
              I'm not a robot (CAPTCHA).
            </span>
          </label>

        </div>

        <Button variant="primary" type="submit">
          Sign Up
        </Button>

      </form>

    {:else if stepIndex === 1}

      <!-- Verification -->
      <form class="form" onsubmit={handleVerificationSubmit}>

        <div class="section-heading">
          <h2>Verify your account</h2>

          <p>
            Enter the OTPs sent to your email and mobile number.
          </p>
        </div>

        <Input
          label="Email Verification OTP"
          placeholder="Enter email OTP"
          mono
          maxlength={6}
          bind:value={emailOtp}
          required
        />

        <Input
          label="Mobile Verification OTP"
          placeholder="Enter mobile OTP"
          mono
          maxlength={6}
          bind:value={mobileOtp}
          required
        />

        <div class="row">

          <Button
            variant="secondary"
            type="button"
            onclick={() => (stepIndex = 0)}
          >
            Back
          </Button>

          <Button variant="primary" type="submit">
            Continue
          </Button>

        </div>

      </form>

    {/if}

    <!-- Footer -->
    <div class="footer">
      {#if stepIndex === 0}
        <p>
          Already have an account?
          <a href="/login">Sign in</a>
        </p>
      {:else}
        <p>
          Having trouble verifying your account?
          <a href="/login">Contact support</a>
        </p>
      {/if}
    </div>

  </div>
</main>

<style>
  /* Page */
  .auth-page {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font-sans);
  }

  /* Card */
  .auth-card {
    width: 100%;
    max-width: 480px;
    display: flex;
    flex-direction: column;
    gap: 22px;
    padding: 28px;
    border-radius: 12px;
    border: 1px solid var(--line-strong);
    background: var(--surface-100);
  }

  /* Header */
  .header {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .brand {
    margin: 0;
    font-family: var(--font-sans);
    font-size: var(--text-lg);
    font-weight: var(--font-semibold);
    color: var(--primary);
  }

  .page-title {
    margin: 0;
    font-family: var(--font-sans);
    font-size: var(--text-2xl);
    line-height: 1.3;
    font-weight: var(--font-bold);
  }

  .subtitle {
    margin: 0;
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    line-height: 1.5;
    color: var(--ink-muted);
  }

  /* Form */
  .form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .consents {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .check {
    display: flex;
    gap: 9px;
    align-items: flex-start;
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    line-height: 1.5;
    color: var(--ink-muted);
    cursor: pointer;
  }

  .check input {
    margin-top: 3px;
    accent-color: var(--primary);
  }

  /* Verification */
  .section-heading {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .section-heading h2 {
    margin: 0;
    font-family: var(--font-sans);
    font-size: var(--text-lg);
    font-weight: var(--font-semibold);
  }

  .section-heading p {
    margin: 0;
    font-size: var(--text-sm);
    line-height: 1.5;
    color: var(--ink-muted);
  }

  .row {
    display: flex;
    gap: 10px;
  }

  .row :global(button) {
    flex: 1;
  }

  /* Footer */
  .footer {
    border-top: 1px solid var(--line);
    padding-top: 16px;
    text-align: center;
  }

  .footer p {
    margin: 0;
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    color: var(--ink-muted);
  }

  .footer a {
    color: var(--primary);
    text-decoration: underline;
    font-weight: var(--font-medium);
  }

  /* Responsive */
  @media (max-width: 480px) {
    .auth-page {
      padding: 16px;
      align-items: start;
    }

    .auth-card {
      padding: 20px;
    }

    .page-title {
      font-size: var(--text-xl);
    }
  }
</style>
