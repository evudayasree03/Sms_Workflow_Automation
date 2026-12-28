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
