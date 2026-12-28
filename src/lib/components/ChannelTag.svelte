<script lang="ts">
	import type { Snippet } from 'svelte';

	export type Channel = 'SMS' | 'WhatsApp' | 'Email' | 'Voice' | 'Survey';

	interface Props {
		channel: Channel;
		size?: 'sm' | 'md';
		mono?: boolean;
		icon?: Snippet;
	}

	let { channel, size = 'md', mono = false, icon }: Props = $props();
</script>

<span
	class={{
		'channel-tag': true,
		'channel-tag--sm': size === 'sm',
		'channel-tag--mono': mono
	}}
	data-channel={channel.toLowerCase()}
>
	{#if icon}
		<span class="channel-tag__icon" aria-hidden="true">
			{@render icon()}
		</span>
	{:else}
		<span class="channel-tag__icon" aria-hidden="true">
			{#if channel === 'SMS'}
				<svg viewBox="0 0 16 16" fill="none">
					<path d="M2 3.5h12v8H7l-3.5 2v-2H2z" />
					<path d="M5 7.5h.01M8 7.5h.01M11 7.5h.01" />
				</svg>
			{:else if channel === 'WhatsApp'}
				<svg viewBox="0 0 16 16" fill="none">
					<path d="M13.5 7.6a5.5 5.5 0 0 1-8.1 4.8L2 13l.7-3.2a5.5 5.5 0 1 1 10.8-2.2Z" />
					<path
						d="M5.5 5.4c.3 1.8 1.3 2.8 3.2 3.7l.8-.8 1.2.6-.3 1.2c-2.8.4-5.8-2.5-5.4-5.3l1.2-.3.6 1.2z"
					/>
				</svg>
			{:else if channel === 'Email'}
				<svg viewBox="0 0 16 16" fill="none">
					<rect x="2" y="3.5" width="12" height="9" rx="1" />
					<path d="m2.5 4.5 5.5 4 5.5-4" />
				</svg>
			{:else if channel === 'Voice'}
				<svg viewBox="0 0 16 16" fill="none">
					<path
						d="M5.1 2.5 3.4 3.7c-.5.4-.7 1-.5 1.6a11 11 0 0 0 7.8 7.8c.6.2 1.2 0 1.6-.5l1.2-1.7-2.8-1.4-1.1 1a8.6 8.6 0 0 1-3.6-3.6l1-1.1z"
					/>
				</svg>
			{:else}
				<svg viewBox="0 0 16 16" fill="none">
					<rect x="3" y="2.5" width="10" height="12" rx="1" />
					<path d="M6 2.5v-1h4v1M5.5 6h5M5.5 8.5h5M5.5 11h3" />
				</svg>
			{/if}
		</span>
	{/if}
	<span class="channel-tag__label">{channel}</span>
</span>

<style>
	.channel-tag {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		height: 24px;
		padding: 0 8px;
		border-radius: 6px;
		border: 1px solid var(--line-strong);
		background: var(--surface-200);
		color: var(--ink);
		font-family: var(--font-sans);
		font-size: 12px;
		font-weight: 500;
		line-height: 1;
		white-space: nowrap;
		user-select: none;
	}

	.channel-tag--sm {
		height: 20px;
		padding: 0 6px;
		font-size: 11px;
	}

	.channel-tag--mono {
		font-family: var(--font-mono);
		letter-spacing: 0.01em;
	}

	.channel-tag__icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: inherit;
		width: 12px;
		height: 12px;
	}

	.channel-tag__icon svg {
		width: 100%;
		height: 100%;
		stroke: currentColor;
		stroke-width: 1.35;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
