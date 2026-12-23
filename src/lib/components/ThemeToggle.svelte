<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import { onMount } from 'svelte';

	let theme = $state<'dark' | 'light'>('dark');

	function applyTheme(nextTheme: 'dark' | 'light') {
		theme = nextTheme;
		document.documentElement.dataset.theme = nextTheme;
		localStorage.setItem('nitrostack-theme', nextTheme);
	}

	function toggleTheme() {
		applyTheme(theme === 'dark' ? 'light' : 'dark');
	}

	onMount(() => {
		const savedTheme = localStorage.getItem('nitrostack-theme');
		const preferredTheme = window.matchMedia('(prefers-color-scheme: light)').matches
			? 'light'
			: 'dark';
		const initialTheme =
			savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : preferredTheme;

		theme = initialTheme;
		document.documentElement.dataset.theme = initialTheme;
	});
</script>

<Button
	class="theme-toggle"
	type="button"
	variant="outline"
	size="sm"
	aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
	onclick={toggleTheme}
>
	<span class="theme-toggle__indicator" aria-hidden="true"></span>
	{theme === 'dark' ? 'Dark' : 'Light'}
</Button>

<style>
	:global(.ns-btn.theme-toggle) {
		position: fixed;
		z-index: 20;
		top: 10px;
		right: 16px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		height: 32px;
		padding: 0 10px;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-control);
		background: var(--surface-100);
		color: var(--ink);
		font-size: 12px;
		cursor: pointer;
	}

	:global(.ns-btn.theme-toggle:hover:not(:disabled)) {
		background: var(--surface-200);
	}

	.theme-toggle__indicator {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--ink);
	}
</style>
