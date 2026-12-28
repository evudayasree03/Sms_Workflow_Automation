<script lang="ts">
	import type { Snippet } from 'svelte';

	type Variant = 'standard' | 'success' | 'guide';

	interface Props {
		variant?: Variant;
		children: Snippet;
	}

	let { variant = 'standard', children }: Props = $props();
</script>

<main class="ns-centered-page">
	<section class={`ns-centered-panel ns-centered-panel--${variant}`}>
		{@render children()}
	</section>
</main>

<style>
	.ns-centered-page {
		display: grid;
		min-height: 100vh;
		place-items: center;
		padding: 24px;
		background: var(--bg);
		color: var(--ink);
	}

	.ns-centered-panel {
		display: flex;
		width: 100%;
		flex-direction: column;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-card);
		background: var(--surface-100);
	}

	.ns-centered-panel--standard {
		max-width: 480px;
		gap: 18px;
		padding: 24px;
	}

	.ns-centered-panel--success {
		max-width: 480px;
		gap: 14px;
		padding: 28px;
	}

	.ns-centered-panel--guide {
		max-width: 560px;
		gap: 16px;
		padding: 28px;
	}
</style>
