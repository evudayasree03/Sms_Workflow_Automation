<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		children: Snippet;
		spacing?: 'standard' | 'loose';
	}

	let { title, children, spacing = 'standard' }: Props = $props();
</script>

<main class="ns-auth-page">
	<section
		class={{
			'ns-auth-card': true,
			'ns-auth-card--loose': spacing === 'loose'
		}}
		aria-labelledby="auth-title"
	>
		<p class="ns-brand">NitroStack</p>
		<h1 class="ns-display-heading" id="auth-title">{title}</h1>
		{@render children()}
	</section>
</main>

<style>
	.ns-auth-page {
		display: grid;
		min-height: 100vh;
		place-items: center;
		padding: 24px;
		background: var(--bg);
		color: var(--ink);
	}

	.ns-auth-card {
		display: flex;
		width: 100%;
		max-width: 480px;
		flex-direction: column;
		gap: 18px;
		padding: 24px;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-card);
		background: var(--surface-100);
	}

	.ns-auth-card--loose {
		gap: 20px;
	}

	:global(.ns-auth-form) {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
</style>
