<script lang="ts">
  import Button from '#lib/components/Button.svelte';
  import BrandLogo from '#lib/components/BrandLogo.svelte';
  import Input from '#lib/components/Input.svelte';

  let email = $state('');
  let submitted = $state(false);
</script>

<main class="auth-page">
  <div class="auth-card">
    <BrandLogo size="large" />
    <h1>Reset your password</h1>

    {#if submitted}
      <p class="status">If an account exists for {email}, password reset instructions have been sent.</p>
      <a class="btn-primary" href="/login">Back to login</a>
    {:else}
      <form class="form" onsubmit={(event) => { event.preventDefault(); submitted = true; }}>
        <Input label="Email address" type="email" required bind:value={email} />
        <Button type="submit" fullWidth>Send reset instructions</Button>
      </form>
    {/if}

    {#if !submitted}
      <a class="back-link" href="/login">Back to login</a>
    {/if}
  </div>
</main>

<style>
  .auth-page { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--bg); color: var(--ink); }
  .auth-card { width: 100%; max-width: 480px; display: flex; flex-direction: column; gap: 18px; padding: 24px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--surface-100); }
  h1 { margin: 0; font-family: var(--font-display); font-size: 32px; font-weight: 400; line-height: 1.1; letter-spacing: -0.02em; }
  .form { display: flex; flex-direction: column; gap: 14px; }
  .status { margin: 0; color: var(--ink-muted); line-height: 1.5; }
  .btn-primary { display: flex; align-items: center; justify-content: center; height: 38px; border: 0; border-radius: 6px; background: var(--primary); color: var(--bg); font-weight: 500; text-decoration: none; cursor: pointer; }
  .back-link { color: var(--ink-muted); font-size: 13px; text-decoration: none; }
</style>
