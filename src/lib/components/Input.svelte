<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label?: string;
    name?: string;
    type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'number' | 'search';
    value?: string;
    placeholder?: string;
    helperText?: string;
    error?: string;
    required?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    mono?: boolean;
    maxlength?: number;
    prefix?: Snippet;
    suffix?: Snippet;
    onchange?: (value: string) => void;
  }

  let {
    label,
    name,
    type = 'text',
    value = $bindable(''),
    placeholder = '',
    helperText,
    error,
    required = false,
    disabled = false,
    readonly = false,
    mono = false,
    maxlength,
    prefix,
    suffix,
    onchange
  }: Props = $props();

  const uid = `ns-input-${Math.random().toString(36).slice(2, 9)}`;
  const hasError = $derived(Boolean(error && error.trim().length > 0));
  const describedBy = $derived(
    hasError ? `${uid}-error` : helperText ? `${uid}-helper` : undefined
  );
</script>

<div class={{ 'ns-field': true, 'ns-field--disabled': disabled }}>
  {#if label}
    <label class="ns-label" for={uid}>
      <span>{label}</span>
      {#if required}
        <span class="ns-required" aria-hidden="true">*</span>
      {/if}
    </label>
  {/if}

  <div class={{ 'ns-input-wrap': true, 'ns-input-wrap--error': hasError }}>
    {#if prefix}
      <span class="ns-affix ns-affix--prefix">{@render prefix()}</span>
    {/if}

    <input
      id={uid}
      {name}
      {type}
      {placeholder}
      {required}
      {disabled}
      {readonly}
      {maxlength}
      bind:value
      aria-invalid={hasError}
      aria-describedby={describedBy}
      class={{ 'ns-input': true, 'ns-input--mono': mono }}
      oninput={(e) => onchange?.((e.currentTarget as HTMLInputElement).value)}
    />

    {#if suffix}
      <span class="ns-affix ns-affix--suffix">{@render suffix()}</span>
    {/if}
  </div>

  {#if hasError}
    <p id="{uid}-error" class="ns-error" role="alert">{error}</p>
  {:else if helperText}
    <p id="{uid}-helper" class="ns-helper">{helperText}</p>
  {/if}
</div>

<style>
  .ns-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
  }

  .ns-field--disabled {
    opacity: 0.55;
  }

  .ns-label {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 500;
    color: var(--ink);
  }

  .ns-required {
    color: var(--danger, #ff6369);
  }

  .ns-input-wrap {
    display: flex;
    align-items: center;
    min-height: 38px;
    border-radius: 6px;
    border: 1px solid var(--line-strong);
    background: var(--surface-100);
    transition: border-color 120ms ease;
    overflow: hidden;
  }

  .ns-input-wrap:focus-within {
    border-color: var(--primary);
  }

  .ns-input-wrap--error {
    border-color: var(--danger, #ff6369);
  }

  .ns-input {
    flex: 1;
    min-width: 0;
    height: 36px;
    padding: 0 12px;
    border: 0;
    background: transparent;
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: 14px;
    outline: none;
  }

  .ns-input--mono {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }

  .ns-input::placeholder {
    color: var(--ink-muted);
  }

  .ns-affix {
    display: inline-flex;
    align-items: center;
    padding: 0 10px;
    color: var(--ink-muted);
    font-size: 13px;
    white-space: nowrap;
  }

  .ns-affix--prefix {
    border-right: 1px solid var(--line);
    height: 100%;
    background: var(--surface-200);
  }

  .ns-helper {
    margin: 0;
    font-size: 12px;
    color: var(--ink-muted);
  }

  .ns-error {
    margin: 0;
    font-size: 12px;
    color: var(--danger, #ff6369);
  }
</style>
