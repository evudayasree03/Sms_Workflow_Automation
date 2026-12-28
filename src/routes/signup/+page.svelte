<script lang="ts">
	import { goto } from '$app/navigation';
	import AuthLayout from '#lib/components/AuthLayout.svelte';
	import Button from '#lib/components/Button.svelte';
	import Input from '#lib/components/Input.svelte';
	import Stepper, { type StepItem } from '#lib/components/Stepper.svelte';
	import { setActiveAccountEmail } from '../../lib/theme';

	let stepIndex = $state(0);
	let fullName = $state('');
	let workEmail = $state('');
	let mobile = $state('');
	let password = $state('');
	let emailOtp = $state('');
	let mobileOtp = $state('');
	let agreeTerms = $state(false);
	let promoConsent = $state(false);
	let captchaVerified = $state(false);

	const steps: StepItem[] = [
		{ id: 'account', label: 'Account Details' },
		{ id: 'verify', label: 'Verify Email & Mobile' },
		{ id: 'org', label: 'Organisation Info' }
	];

	async function continueToOrganisation(event: SubmitEvent) {
		event.preventDefault();
		setActiveAccountEmail(workEmail);
		await goto('/onboarding/org');
	}
</script>

<AuthLayout title="Sign Up - Create your Account" spacing="loose">
	<Stepper {steps} currentIndex={stepIndex} />

	{#if stepIndex === 0}
		<form
			class="ns-auth-form"
			onsubmit={(event) => {
				event.preventDefault();
				stepIndex = 1;
			}}
		>
			<Input label="Full Name" bind:value={fullName} required />
			<Input label="Work Email" type="email" bind:value={workEmail} required />
			<Input label="Mobile No" type="tel" mono bind:value={mobile} required />
			<Input label="Password" type="password" bind:value={password} required />
			<label class="check">
				<input type="checkbox" bind:checked={agreeTerms} required /> Agree for Terms and Conditions
			</label>
			<label class="check">
				<input type="checkbox" bind:checked={promoConsent} /> Consent for sending promotional Messages*
			</label>
			<label class="check">
				<input type="checkbox" bind:checked={captchaVerified} required /> I'm not a robot (CAPTCHA)
			</label>
			<Button type="submit" fullWidth>Sign Up</Button>
		</form>
	{:else}
		<form class="ns-auth-form" onsubmit={continueToOrganisation}>
			<Input
				label="Verify your email � Enter the OTP"
				mono
				maxlength={6}
				bind:value={emailOtp}
				required
			/>
			<Input
				label="Verify your mobile number � Enter the OTP"
				mono
				maxlength={6}
				bind:value={mobileOtp}
				required
			/>
			<div class="row">
				<Button type="button" variant="secondary" fullWidth onclick={() => (stepIndex = 0)}>
					Back
				</Button>
				<Button type="submit" fullWidth>Continue</Button>
			</div>
		</form>
	{/if}
</AuthLayout>

<style>
	.check {
		display: flex;
		align-items: center;
		gap: 8px;
		color: var(--ink-muted);
		font-size: 12px;
	}

	.row {
		display: flex;
		gap: 10px;
	}

	.row :global(.ns-btn--full) {
		flex: 1;
	}
</style>
