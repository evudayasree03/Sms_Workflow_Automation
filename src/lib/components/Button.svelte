<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'accent';

	type Size = 'sm' | 'md' | 'lg';

	interface Props extends Omit<HTMLButtonAttributes, 'children' | 'type' | 'disabled' | 'class'> {
		variant?: Variant;
		size?: Size;
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
		loading?: boolean;
		fullWidth?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		type = 'button',
		disabled = false,
		loading = false,
		fullWidth = false,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	let buttonElement: HTMLButtonElement;

	export function focus() {
		buttonElement?.focus();
	}
</script>

<button
	class={`ns-btn ns-btn--${variant} ns-btn--${size}${fullWidth ? ' ns-btn--full' : ''}${className ? ` ${className}` : ''}`}
	{type}
	disabled={disabled || loading}
	aria-busy={loading}
	bind:this={buttonElement}
	{...rest}
>
	{#if loading}
		<span class="ns-btn__spinner" aria-hidden="true"></span>
	{/if}

	<span>
		{@render children()}
	</span>
</button>

<style>
	.ns-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 8px;

		border: 1px solid transparent;
		border-radius: 6px;

		font-family: var(--font-sans);
		font-weight: var(--font-semibold);
		text-decoration: none;
		white-space: nowrap;

		cursor: pointer;

		transition:
			background 150ms ease,
			border-color 150ms ease,
			color 150ms ease,
			opacity 150ms ease;
	}

	.ns-btn--sm {
		min-height: 32px;
		padding: 0 12px;
		font-size: var(--text-xs);
	}

	.ns-btn--md {
		min-height: 38px;
		padding: 0 16px;
		font-size: var(--text-sm);
	}

	.ns-btn--lg {
		min-height: 44px;
		padding: 0 20px;
		font-size: var(--text-base);
	}

	.ns-btn--primary {
		background: var(--primary);
		border-color: var(--primary);
		color: var(--primary-ink);
	}

	.ns-btn--primary:hover:not(:disabled) {
		filter: brightness(1.1);
	}

	.ns-btn--secondary {
		background: var(--surface-200);
		border-color: var(--line-strong);
		color: var(--ink);
	}

	.ns-btn--secondary:hover:not(:disabled) {
		border-color: var(--primary);
	}

	.ns-btn--outline {
		background: transparent;
		border-color: var(--line-strong);
		color: var(--ink);
	}

	.ns-btn--outline:hover:not(:disabled) {
		background: var(--surface-200);
		border-color: var(--primary);
	}

	.ns-btn--ghost {
		background: transparent;
		color: var(--ink-muted);
	}

	.ns-btn--ghost:hover:not(:disabled) {
		background: var(--surface-200);
		color: var(--ink);
	}

	.ns-btn--danger {
		background: var(--danger);
		border-color: var(--danger);
		color: #ffffff;
	}

	.ns-btn--accent {
		background: var(--ignition);
		border-color: var(--ignition);
		color: #0a0a0a;
	}

	.ns-btn--accent:hover:not(:disabled) {
		filter: brightness(1.1);
	}

	.ns-btn--danger:hover:not(:disabled) {
		filter: brightness(1.1);
	}

	.ns-btn--full {
		width: 100%;
	}

	.ns-btn:focus-visible {
		outline: 2px solid var(--primary);
		outline-offset: 3px;
	}

	.ns-btn:disabled {
		opacity: 0.45;
		cursor: not-allowed;
	}

	.ns-btn__spinner {
		width: 14px;
		height: 14px;
		border: 2px solid currentColor;
		border-right-color: transparent;
		border-radius: 50%;
		animation: ns-spin 650ms linear infinite;
	}

	@keyframes ns-spin {
		to {
			transform: rotate(360deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.ns-btn,
		.ns-btn__spinner {
			animation: none;
			transition: none;
		}
	}
</style>
