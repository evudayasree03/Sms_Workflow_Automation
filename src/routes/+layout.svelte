<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" sizes="any" href={favicon} />
	<meta name="theme-color" content="#000000" />
</svelte:head>

<ThemeToggle />
{@render children()}



