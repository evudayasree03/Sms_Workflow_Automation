<script lang="ts">
	import AuthLayout from '#lib/components/AuthLayout.svelte';
	import Button from '#lib/components/Button.svelte';
	import Input from '#lib/components/Input.svelte';
	import LinkButton from '#lib/components/LinkButton.svelte';

	let email = $state('');
	let submitted = $state(false);
</script>

<AuthLayout title="Reset your password">
	{#if submitted}
		<p class="status">
			If an account exists for {email}, password reset instructions have been sent.
		</p>
		<LinkButton href="/login">Back to login</LinkButton>
	{:else}
		<form
			class="ns-auth-form"
			onsubmit={(event) => {
				event.preventDefault();
				submitted = true;
			}}
		>
			<Input label="Email address" type="email" required bind:value={email} />
			<Button type="submit" fullWidth>Send reset instructions</Button>
		</form>
		<a class="back-link" href="/login">Back to login</a>
	{/if}
</AuthLayout>

<style>
	.status {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.5;
	}

	.back-link {
		color: var(--ink-muted);
		font-size: 13px;
		text-decoration: none;
	}
</style>
