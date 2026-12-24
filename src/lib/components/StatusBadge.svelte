<script lang="ts">
	type Tone = 'success' | 'danger' | 'warning' | 'info';

	interface Props {
		status: string;
	}

	let { status }: Props = $props();

	const tones: Record<string, Tone> = {
		delivered: 'success',
		active: 'success',
		approved: 'success',
		tested: 'success',
		failed: 'danger',
		suspended: 'danger',
		revoked: 'danger',
		disabled: 'danger',
		pending: 'warning',
		paused: 'warning',
		'low balance': 'warning',
		submitted: 'warning',
		scheduled: 'info',
		running: 'info'
	};

	const tone = $derived(tones[status.toLowerCase()] ?? 'info');
</script>

<span class={`status-badge status-badge--${tone}`}>
	<span class="status-badge__dot" aria-hidden="true"></span>
	<span>{status}</span>
</span>

<style>
	.status-badge {
		--badge-tone: var(--info);
		display: inline-flex;
		align-items: center;
		gap: 7px;
		padding: 5px 9px;
		border-radius: 6px;
		background: color-mix(in srgb, var(--badge-tone) 10%, var(--surface-100));
		color: var(--badge-tone);
		font-size: 12px;
		font-weight: 500;
		line-height: 1;
		white-space: nowrap;
	}

	.status-badge--success {
		--badge-tone: var(--success);
	}

	.status-badge--danger {
		--badge-tone: var(--danger);
	}

	.status-badge--warning {
		--badge-tone: var(--warning);
	}

	.status-badge--info {
		--badge-tone: var(--info);
	}

	.status-badge__dot {
		width: 7px;
		height: 7px;
		flex: 0 0 7px;
		border-radius: 50%;
		background: currentColor;
	}
</style>
