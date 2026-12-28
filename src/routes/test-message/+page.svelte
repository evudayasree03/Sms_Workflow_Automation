<script lang="ts">
  import AppShell from '#lib/components/AppShell.svelte';
  import Button from '#lib/components/Button.svelte';
  import Input from '#lib/components/Input.svelte';

  let recipient = $state('+91 8974563215');
  let senderId = $state('NITSTK');
  let message = $state(
    'Get 1GB Data Loan for 1 day from Airtel at NO EXTRA COST. 1GB will be deducted from your next Data Recharge. Dial *567*3# to avail.'
  );
  let sent = $state(false);
</script>

<AppShell mode="Dev" activeNav="Channels" creditsLabel="100 Demo Credits">
  <h1>Send a test message</h1>
  <p class="muted">Messaging workflow without DLT registration</p>

  <div class="layout">
    <form class="form" onsubmit={(e) => { e.preventDefault(); sent = true; }}>
      <Input label="Recipient (To self)" mono required bind:value={recipient} />
      <Input label="Sender ID (platform provided)" mono readonly bind:value={senderId} />
      <label class="field">
        <span>Message</span>
        <textarea rows="5" bind:value={message}></textarea>
      </label>
      <Button type="submit" fullWidth>Send message</Button>
      {#if sent}
        <section class="sent-card" role="status" aria-live="polite">
          <div class="sent-card-header">
            <span class="sent-indicator" aria-hidden="true"></span>
            <h2>Message sent successfully</h2>
          </div>
          <p class="sent-recipient">To: <span>{recipient}</span></p>
          <p class="sent-message">{message}</p>
        </section>
      {/if}
    </form>

    <aside class="preview">
      <div class="preview-header">Message Preview</div>
      <div class="sender">{senderId}</div>
      <p class="bubble">{message}</p>
    </aside>
  </div>
</AppShell>

<style>
  h1 { margin: 0 0 6px; font-size: 24px; }
  .muted { margin: 0 0 24px; color: var(--ink-muted); }
  .layout { display: grid; grid-template-columns: minmax(0, 480px) minmax(0, 340px); gap: 24px; align-items: start; }
  .form { display: flex; flex-direction: column; gap: 14px; }
  .field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 500; }
  textarea { padding: 10px 12px; border-radius: 6px; border: 1px solid var(--line-strong); background: var(--surface-100); color: var(--ink); font-family: var(--font-sans); font-size: 14px; }
  .preview { padding: 18px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--surface-100); }
  .preview-header { font-size: 12px; color: var(--ink-muted); margin-bottom: 10px; }
  .sender { font-family: var(--font-mono); font-size: 12px; margin-bottom: 8px; }
  .bubble { margin: 0; padding: 12px; border-radius: 8px; background: var(--surface-200); font-size: 13px; line-height: 1.5; }
  .sent-card { padding: 16px; border: 1px solid var(--line-strong); border-radius: 12px; background: var(--surface-100); }
  .sent-card-header { display: flex; align-items: center; gap: 8px; }
  .sent-card-header h2 { margin: 0; font-size: 15px; }
  .sent-indicator { width: 8px; height: 8px; border-radius: 50%; background: var(--success, #4ade80); }
  .sent-recipient { margin: 12px 0 8px; color: var(--ink-muted); font-size: 12px; }
  .sent-recipient span { color: var(--ink); font-family: var(--font-mono); }
  .sent-message { margin: 0; padding: 12px; border-radius: 8px; background: var(--surface-200); font-size: 13px; line-height: 1.5; }
  @media (max-width: 820px) { .layout { grid-template-columns: 1fr; } }
</style>
