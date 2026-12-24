<script lang="ts" generics="T extends string">
	export interface SelectOption<T extends string> {
		value: T;
		label: string;
	}

	interface Props<T extends string> {
		options: SelectOption<T>[];
		value: T;
		ariaLabelledBy: string;
		onchange?: (value: T) => void;
	}

	let { options, value = $bindable(), ariaLabelledBy, onchange }: Props<T> = $props();

	let open = $state(false);
	let activeIndex = $state(0);
	let dropdownElement = $state<HTMLDivElement | null>(null);
	let triggerElement = $state<HTMLButtonElement | null>(null);

	const listboxId = `ns-select-${Math.random().toString(36).slice(2, 9)}`;
	const selectedIndex = $derived(
		Math.max(
			0,
			options.findIndex((option) => option.value === value)
		)
	);

	function toggle() {
		if (!options.length) return;
		open = !open;
		if (open) activeIndex = selectedIndex;
	}

	function selectOption(index: number) {
		const option = options[index];
		if (!option) return;

		value = option.value;
		onchange?.(option.value);
		open = false;
		triggerElement?.focus();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!options.length) return;

		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			if (!open) {
				open = true;
				activeIndex = selectedIndex;
			} else {
				const direction = event.key === 'ArrowDown' ? 1 : -1;
				activeIndex = (activeIndex + direction + options.length) % options.length;
			}
		} else if (event.key === 'Home' || event.key === 'End') {
			event.preventDefault();
			open = true;
			activeIndex = event.key === 'Home' ? 0 : options.length - 1;
		} else if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			if (open) selectOption(activeIndex);
			else toggle();
		} else if (event.key === 'Escape' && open) {
			event.preventDefault();
			open = false;
		}
	}

	function handleWindowClick(event: MouseEvent) {
		const target = event.target;
		if (open && target instanceof Node && !dropdownElement?.contains(target)) {
			open = false;
		}
	}
</script>

<svelte:window onclick={handleWindowClick} />

<div bind:this={dropdownElement} class="select-menu">
	<button
		bind:this={triggerElement}
		type="button"
		class="select-menu__trigger"
		role="combobox"
		aria-labelledby={ariaLabelledBy}
		aria-haspopup="listbox"
		aria-expanded={open}
		aria-controls={listboxId}
		aria-activedescendant={open ? `${listboxId}-option-${activeIndex}` : undefined}
		onclick={toggle}
		onkeydown={handleKeydown}
	>
		<span>{options[selectedIndex]?.label ?? ''}</span>
		<svg viewBox="0 0 12 12" aria-hidden="true">
			<path d="m3 4.5 3 3 3-3" />
		</svg>
	</button>

	{#if open}
		<div
			id={listboxId}
			class="select-menu__options"
			role="listbox"
			aria-labelledby={ariaLabelledBy}
		>
			{#each options as option, index (option.value)}
				<button
					id="{listboxId}-option-{index}"
					type="button"
					role="option"
					aria-selected={option.value === value}
					class={{
						'select-menu__option': true,
						'select-menu__option--active': index === activeIndex,
						'select-menu__option--selected': option.value === value
					}}
					onmouseenter={() => (activeIndex = index)}
					onclick={() => selectOption(index)}
				>
					{option.label}
				</button>
			{/each}
		</div>
	{/if}
</div>

<style>
	.select-menu {
		position: relative;
		width: 100%;
	}

	.select-menu__trigger {
		display: flex;
		width: 100%;
		height: 34px;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 0 10px;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-control);
		background: var(--bg);
		color: var(--ink);
		text-align: left;
		font-size: 13px;
		cursor: pointer;
		transition:
			border-color 120ms ease,
			box-shadow 120ms ease;
	}

	.select-menu__trigger[aria-expanded='true'] {
		border-color: color-mix(in srgb, var(--primary) 55%, var(--line-strong));
	}

	.select-menu__trigger:focus-visible {
		border-color: color-mix(in srgb, var(--primary) 55%, var(--line-strong));
		outline: none;
		box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary) 38%, transparent);
	}

	.select-menu__trigger svg {
		width: 12px;
		height: 12px;
		flex: 0 0 auto;
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 1.5;
	}

	.select-menu__options {
		position: absolute;
		z-index: 20;
		top: calc(100% + 4px);
		right: 0;
		left: 0;
		display: flex;
		max-height: min(240px, 40vh);
		flex-direction: column;
		gap: 2px;
		overflow-y: auto;
		padding: 4px;
		border: 1px solid var(--line-strong);
		border-radius: 8px;
		background: var(--surface-100);
		box-shadow: 0 8px 24px rgb(0 0 0 / 16%);
	}

	.select-menu__option {
		width: 100%;
		min-height: 32px;
		padding: 0 9px;
		border: 0;
		border-radius: 5px;
		background: transparent;
		color: var(--ink);
		text-align: left;
		font-size: 13px;
		cursor: pointer;
	}

	.select-menu__option--active,
	.select-menu__option--selected {
		background: color-mix(in srgb, var(--primary) 8%, var(--surface-100));
	}

	.select-menu__option:focus-visible {
		outline: none;
	}
</style>
