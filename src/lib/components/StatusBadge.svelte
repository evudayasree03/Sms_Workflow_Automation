<script lang="ts">
	type Tone = 'success' | 'danger' | 'warning' | 'info' | 'sending';

	interface Props {
		status: string;
	}

	let { status }: Props = $props();

	const tones: Record<string, Tone> = {
		delivered: 'success',
		active: 'success',
		approved: 'success',
		completed: 'success',
		failed: 'danger',
		suspended: 'danger',
		revoked: 'danger',
		disabled: 'danger',
		pending: 'warning',
		paused: 'warning',
		'low balance': 'warning',
		submitted: 'info',
		scheduled: 'info',
		running: 'info',
		tested: 'info',
		sending: 'sending'
	};

	const tone = $derived(tones[status.trim().toLowerCase()] ?? 'info');
</script>

<span class={`status-badge status-badge--${tone}`}>
	<span class="status-badge__dot" aria-hidden="true"></span>
	<span>{status}</span>
</span>

<style>
	.status-badge {
		--status-color: var(--info);
		--status-background-mix: 14%;

		display: inline-flex;
		align-items: center;
		gap: 7px;
		padding: 5px 8px;
		border-radius: var(--radius-control);
		background: color-mix(
			in srgb,
			var(--status-color) var(--status-background-mix),
			var(--surface-100)
		);
		color: var(--status-color);
		font-size: 12px;
		font-weight: 500;
		line-height: 1;
		white-space: nowrap;
	}

	:global(:root[data-theme='light']) .status-badge {
		--status-background-mix: 4%;
	}

	.status-badge--success {
		--status-color: var(--success);
	}

	.status-badge--danger {
		--status-color: var(--danger);
	}

	.status-badge--warning {
		--status-color: var(--warning);
	}

	.status-badge--info {
		--status-color: var(--info);
	}

	.status-badge--sending {
		--status-color: var(--ignition);

		color: var(--ink);
	}

	.status-badge__dot {
		width: 7px;
		height: 7px;
		flex: 0 0 7px;
		border-radius: 50%;
		background: var(--status-color);
	}
</style>
