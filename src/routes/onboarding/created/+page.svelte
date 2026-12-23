<script lang="ts">
  import Button from '#lib/components/Button.svelte';
  let name = 'there';
</script>

<svelte:head>
  <title>Account Created | NitroStack</title>
  <meta
    name="description"
    content="Your NitroStack account has been created successfully."
  />
</svelte:head>

<main class="created-page">
  <section class="success-card">
    <div class="success-icon" aria-hidden="true">
      <span>✓</span>
    </div>

    <p class="brand">NitroStack</p>
    <h1>Account Created Successfully</h1>
    <p class="message">
      Welcome, {name}. Your account is ready.
    </p>

    <div class="actions">
      <Button variant="primary" size="lg" onclick={() => window.location.href = '/test-message'}>
        Try free demo (100 credits)
      </Button>

      <Button variant="outline" size="lg" onclick={() => window.location.href = '/home'}>
        Skip for now
      </Button>
    </div>

    <p class="footer-note">
      You can explore NitroStack whenever you're ready.
    </p>
  </section>
</main>

<style>
  .created-page {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
    background: var(--bg);
    color: var(--ink);
  }

  .success-card {
    width: 100%;
    max-width: 480px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    padding: 36px 28px;
    border: 1px solid var(--line-strong);
    border-radius: 12px;
    background: var(--surface-100);
    text-align: center;
  }

  .success-icon {
    width: 52px;
    height: 52px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--success);
    color: white;
    font-size: 26px;
    font-weight: var(--font-bold);
  }

  .brand {
    margin: 4px 0 0;
    font-size: var(--text-base);
    font-weight: var(--font-semibold);
    letter-spacing: 0.02em;
  }

  h1 {
    margin: 0;
    font-size: var(--text-2xl);
    font-weight: var(--font-bold);
    line-height: 1.25;
  }

  .message {
    margin: 0;
    color: var(--ink-muted);
    font-size: var(--text-base);
    line-height: 1.6;
  }

  .actions {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 12px;
  }

  .footer-note {
    margin: 8px 0 0;
    color: var(--ink-muted);
    font-size: var(--text-sm);
  }

  @media (max-width: 480px) {
    .success-card {
      padding: 28px 20px;
    }

    h1 {
      font-size: var(--text-xl);
    }
  }
</style>