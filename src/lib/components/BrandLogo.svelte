<script lang="ts">
	interface Props {
		size?: 'small' | 'large';
	}

	let { size = 'small' }: Props = $props();
</script>

<span class={`brand-logo brand-logo--${size}`}>
	<svg class="brand-logo__mark" viewBox="0 0 38 38" aria-hidden="true">
		<path d="M4 3h10l18 22V3h6v32h-9L10 13v22H4z" fill="currentColor" />
	</svg>
	<span class="brand-logo__wordmark">NitroStack</span>
</span>

<style>
	.brand-logo {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		width: fit-content;
		color: var(--ink);
		white-space: nowrap;
	}

	.brand-logo__mark {
		flex: 0 0 auto;
	}

	.brand-logo__wordmark {
		font-family: var(--font-sans);
		font-size: 19px;
		font-weight: 700;
		letter-spacing: -0.04em;
		line-height: 1;
	}

	.brand-logo--small .brand-logo__mark {
		width: 27px;
		height: 27px;
	}

	.brand-logo--small .brand-logo__wordmark {
		font-size: 18px;
	}

	.brand-logo--large {
		gap: 11px;
	}

	.brand-logo--large .brand-logo__mark {
		width: 38px;
		height: 38px;
	}

	.brand-logo--large .brand-logo__wordmark {
		font-size: 28px;
	}
</style>
