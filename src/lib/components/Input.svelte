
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

  const hasError = $derived(Boolean(error?.trim()));

  const describedBy = $derived(
    [
      hasError ? `${uid}-error` : undefined,
      helperText ? `${uid}-helper` : undefined
    ].filter(Boolean).join(' ') || undefined
  );
</script>

<div class="ns-field" class:ns-field--disabled={disabled}>
  {#if label}
    <label class="ns-label" for={uid}>
      {label}
      {#if required}
        <span class="ns-required" aria-hidden="true">*</span>
      {/if}
    </label>
  {/if}

  <div class="ns-input-wrap" class:ns-input-wrap--error={hasError}>
    {#if prefix}
      <span class="ns-affix ns-affix--prefix">
        {@render prefix()}
      </span>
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
      class="ns-input"
      class:ns-input--mono={mono}
      oninput={(event) =>
        onchange?.((event.currentTarget as HTMLInputElement).value)}
    />

    {#if suffix}
      <span class="ns-affix ns-affix--suffix">
        {@render suffix()}
      </span>
    {/if}
  </div>

  {#if hasError}
    <p id={`${uid}-error`} class="ns-error" role="alert">
      {error}
    </p>
  {/if}

  {#if helperText}
    <p id={`${uid}-helper`} class="ns-helper">
      {helperText}
    </p>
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
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
  }

  .ns-required {
    color: var(--danger);
  }

  .ns-input-wrap {
    display: flex;
    align-items: center;
    width: 100%;
    min-height: 42px;
    overflow: hidden;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-md);
    background: var(--surface-100);
    transition:
      border-color var(--transition-fast),
      box-shadow var(--transition-fast);
  }

  .ns-input-wrap:focus-within {
    border-color: var(--primary);
    box-shadow: 0 0 0 2px
      color-mix(in srgb, var(--primary) 15%, transparent);
  }

  .ns-input-wrap--error {
    border-color: var(--danger);
  }

  .ns-input {
    flex: 1;
    width: 100%;
    min-width: 0;
    height: 40px;
    padding: 0 12px;
    border: 0;
    outline: none;
    background: transparent;
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: var(--text-base);
  }

  .ns-input--mono {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }

  .ns-input::placeholder {
    color: var(--ink-muted);
    opacity: 1;
  }

  .ns-affix {
    display: inline-flex;
    align-items: center;
    padding: 0 10px;
    color: var(--ink-muted);
    font-size: var(--text-sm);
    white-space: nowrap;
  }

  .ns-affix--prefix {
    align-self: stretch;
    border-right: 1px solid var(--line);
    background: var(--surface-200);
  }

  .ns-helper,
  .ns-error {
    margin: 0;
    font-size: var(--text-xs);
    line-height: var(--leading-normal);
  }

  .ns-helper {
    color: var(--ink-muted);
  }

  .ns-error {
    color: var(--danger);
  }
</style>
