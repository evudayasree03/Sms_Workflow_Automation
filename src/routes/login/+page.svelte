<script lang="ts">
  import Input from '#lib/components/Input.svelte';
  let email = $state('');
  let password = $state('');
</script>

<main class="auth-page">
  <div class="auth-card">
    <p class="brand">NitroStack</p>
    <h1>Welcome back</h1>
    <form class="form" onsubmit={(e) => { e.preventDefault(); window.location.href = '/home'; }}>
      <Input label="Email address" type="email" required bind:value={email} />
      <Input label="Password" type="password" required bind:value={password} />
      <div class="meta-row">
        <a href="/signup">Don't have an account? Sign up</a>
        <a href="/login">Forgot Password</a>
      </div>
      <button class="btn-primary" type="submit">Login</button>
    </form>
  </div>
</main>

<style>
  .auth-page { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--bg); color: var(--ink); }
  .auth-card { width: 100%; max-width: 480px; display: flex; flex-direction: column; gap: 18px; padding: 24px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--surface-100); }
  .brand { margin: 0; font-weight: 600; }
  h1 { margin: 0; font-size: 24px; }
  .form { display: flex; flex-direction: column; gap: 14px; }
  .meta-row { display: flex; justify-content: space-between; font-size: 13px; }
  .meta-row a { color: var(--ink-muted); text-decoration: none; }
  .btn-primary { height: 38px; border: 0; border-radius: 6px; background: var(--primary); color: var(--bg); font-weight: 500; cursor: pointer; }
</style>
