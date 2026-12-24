<script lang="ts">
  import BrandLogo from '#lib/components/BrandLogo.svelte';

  let name = 'there';
</script>

<main class="center">
  <div class="box">
    <BrandLogo size="large" />
    <h1>Account Created Successfully</h1>
    <p class="muted">Welcome, {name}. Your account is ready</p>
    <div class="actions">
      <a class="btn-primary" href="/test-message">Try free demo (100 credits)</a>
      <a class="btn-secondary" href="/home">Skip for now</a>
    </div>
  </div>
</main>

<style>
  .center { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--bg); color: var(--ink); }
  .box { max-width: 480px; width: 100%; padding: 28px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--surface-100); display: flex; flex-direction: column; gap: 14px; }
  h1 { margin: 0; font-family: var(--font-display); font-size: 32px; font-weight: 400; line-height: 1.1; letter-spacing: -0.02em; }
  .muted { margin: 0; color: var(--ink-muted); }
  .actions { display: flex; flex-direction: column; gap: 10px; margin-top: 8px; }
  .btn-primary, .btn-secondary { display: flex; align-items: center; justify-content: center; height: 38px; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 500; }
  .btn-primary { background: var(--primary); color: var(--bg); }
  .btn-secondary { border: 1px solid var(--line-strong); color: var(--ink); }
</style>
