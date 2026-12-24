<script lang="ts">
	type Tone = 'success' | 'danger' | 'warning' | 'info' | 'neutral';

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
		stopped: 'danger',
		pending: 'warning',
		paused: 'warning',
		'low balance': 'warning',
		scheduled: 'info',
		running: 'info',
		draft: 'neutral'
	};

	const tone = $derived(tones[status.toLowerCase()] ?? 'neutral');
</script>

<span class={`status-badge status-badge--${tone}`}>
	<span class="status-badge__dot" aria-hidden="true"></span>
	<span>{status}</span>
</span>

<style>
	.status-badge {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		color: var(--ink-muted);
		font-size: 12px;
		font-weight: 500;
		line-height: 1;
		white-space: nowrap;
	}

	.status-badge--success {
		color: var(--success);
	}

	.status-badge--danger {
		color: var(--danger);
	}

	.status-badge--warning {
		color: var(--warning);
	}

	.status-badge--info {
		color: var(--info);
	}

	.status-badge--neutral {
		color: var(--ink-muted);
	}

	.status-badge__dot {
		width: 7px;
		height: 7px;
		flex: 0 0 7px;
		border-radius: 50%;
		background: currentColor;
	}
</style>
