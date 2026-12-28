<script lang="ts">
	import { goto } from '$app/navigation';
	import Button from '#lib/components/Button.svelte';
	import CenteredPanel from '#lib/components/CenteredPanel.svelte';
	import Input from '#lib/components/Input.svelte';
	import Stepper, { type StepItem } from '#lib/components/Stepper.svelte';

	let orgName = $state('');
	let orgEmail = $state('');
	let orgMobile = $state('');
	let orgWebsite = $state('');
	let orgType = $state('');
	let industry = $state('');
	let country = $state('India (IN)');

	const steps: StepItem[] = [
		{ id: 'step1', label: 'Step 1 of 2 � Account' },
		{ id: 'step2', label: 'Step 2 of 2 � Organisation Information' }
	];

	async function createAccount(event: SubmitEvent) {
		event.preventDefault();
		await goto('/onboarding/created');
	}
</script>

<CenteredPanel>
	<p class="ns-brand">NitroStack</p>
	<h1 class="ns-heading-sm">Organisation Information</h1>
	<Stepper {steps} currentIndex={1} />
	<form class="form" onsubmit={createAccount}>
		<Input label="Organisation name" required bind:value={orgName} />
		<Input label="Organisation email" type="email" required bind:value={orgEmail} />
		<Input label="Organisation mobile number" type="tel" mono required bind:value={orgMobile} />
		<Input label="Organisation website" type="url" bind:value={orgWebsite} />
		<Input label="Organisation type" bind:value={orgType} />
		<Input label="Industry" bind:value={industry} />
		<Input label="Country" required bind:value={country} />
		<Button type="submit" fullWidth>Continue</Button>
	</form>
</CenteredPanel>

<style>
	.form {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
</style>
