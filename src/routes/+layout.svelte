<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { APP_MODE_CONTEXT, type AppModeState } from '#lib/app-mode.js';
	import type { LayoutProps } from './$types';
	import { setContext } from 'svelte';

	let { children }: LayoutProps = $props();
	const appMode = $state<AppModeState>({ mode: 'Dev' });
	setContext(APP_MODE_CONTEXT, appMode);

	const devAvailableRoutes = new Set([
		'/home',
		'/test-message',
		'/login',
		'/signup',
		'/forgot-password',
		'/onboarding/org',
		'/onboarding/created'
	]);
	const currentPath = $derived(page.url.pathname.replace(/\/+$/, '') || '/');
	const isRouteAvailable =
		$derived(appMode.mode === 'Production' || devAvailableRoutes.has(currentPath));

	$effect(() => {
		if (appMode.mode === 'Dev' && !devAvailableRoutes.has(currentPath)) {
			void goto('/home', { replaceState: true });
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#000000" />
</svelte:head>

<ThemeToggle />
{#if isRouteAvailable}
	{@render children()}
{/if}



