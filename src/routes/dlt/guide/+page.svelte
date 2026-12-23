<script lang="ts">
  const checklist = [
    'Register your business as a Principal Entity',
    'Register your sender ID / Header',
    'Registration of Message Template',
    'Registration of Consent Template',
    'Principal Entity and Telemarketer Binding'
  ];
</script>

<main class="page">
  <div class="card">
    <p class="eyebrow">Without PE ID</p>
    <h1>Let's get your Business a DLT registration</h1>
    <p class="muted">Here is what you'll need:</p>
    <ol class="list">
      {#each checklist as item}
        <li>{item}</li>
      {/each}
    </ol>
    <div class="actions">
      <a class="btn-secondary" href="/home">Schedule a call</a>
      <a class="btn-primary" href="/dlt/verify">Get Started</a>
    </div>
  </div>
</main>

<style>
  .page { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--bg); color: var(--ink); }
  .card { max-width: 560px; width: 100%; padding: 28px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--surface-100); display: flex; flex-direction: column; gap: 16px; }
  .eyebrow { margin: 0; font-size: 12px; color: var(--ink-muted); font-family: var(--font-mono); }
  h1 { margin: 0; font-size: 24px; }
  .muted { margin: 0; color: var(--ink-muted); }
  .list { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px; }
  .actions { display: flex; gap: 12px; margin-top: 8px; }
  .btn-primary, .btn-secondary { flex: 1; display: flex; align-items: center; justify-content: center; height: 38px; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 500; }
  .btn-primary { background: var(--primary); color: var(--bg); }
  .btn-secondary { border: 1px solid var(--line-strong); color: var(--ink); }
</style>
