<script lang="ts">
	import { goto } from '$app/navigation';
	import AuthLayout from '#lib/components/AuthLayout.svelte';
	import Button from '#lib/components/Button.svelte';
	import Input from '#lib/components/Input.svelte';
	import { setActiveAccountEmail } from '../../lib/theme';

	let email = $state('');
	let password = $state('');

	async function login(event: SubmitEvent) {
		event.preventDefault();
		setActiveAccountEmail(email);
		await goto('/home');
	}
</script>

<AuthLayout title="Welcome back">
	<form class="ns-auth-form" onsubmit={login}>
		<Input label="Email address" type="email" required bind:value={email} />
		<Input label="Password" type="password" required bind:value={password} />
		<div class="meta-row">
			<a href="/signup">Don't have an account? Sign up</a>
			<a href="/forgot-password">Forgot Password</a>
		</div>
		<Button type="submit" fullWidth>Login</Button>
	</form>
</AuthLayout>

<style>
	.meta-row {
		display: flex;
		justify-content: space-between;
		font-size: 13px;
	}

	.meta-row a {
		color: var(--ink-muted);
		text-decoration: none;
	}
</style>
