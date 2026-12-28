<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'accent';
	type Size = 'sm' | 'md' | 'lg';

	interface Props extends Omit<HTMLAnchorAttributes, 'children' | 'class'> {
		variant?: Variant;
		size?: Size;
		fullWidth?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		fullWidth = false,
		class: className = '',
		children,
		...rest
	}: Props = $props();
</script>

<a
	class={`ns-btn ns-btn--${variant} ns-btn--${size} ns-btn--link${fullWidth ? ' ns-btn--full' : ''}${className ? ` ${className}` : ''}`}
	{...rest}
>
	{@render children()}
</a>
