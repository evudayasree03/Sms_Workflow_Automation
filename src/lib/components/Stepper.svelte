
<script lang="ts">
  export interface StepItem {
    id: string;
    label: string;
    description?: string;
  }

  interface Props {
    steps: StepItem[];
    currentIndex?: number;
    onselect?: (index: number) => void;
  }

  let { steps, currentIndex = 0, onselect }: Props = $props();
</script>

<nav class="ns-stepper" aria-label="Progress">
  <ol class="ns-stepper__list">
    {#each steps as step, index (step.id)}
      {@const status =
        index < currentIndex
          ? 'complete'
          : index === currentIndex
            ? 'current'
            : 'upcoming'}

      <li class={`ns-stepper__item ns-stepper__item--${status}`}>
        <button
          type="button"
          class="ns-stepper__btn"
          aria-current={status === 'current' ? 'step' : undefined}
          disabled={!onselect}
          onclick={() => onselect?.(index)}
        >
          <span class="ns-stepper__index">
            {status === 'complete'
              ? '✓'
              : String(index + 1).padStart(2, '0')}
          </span>

          <span class="ns-stepper__text">
            <span class="ns-stepper__label">{step.label}</span>

            {#if step.description}
              <span class="ns-stepper__desc">
                {step.description}
              </span>
            {/if}
          </span>
        </button>
      </li>
    {/each}
  </ol>
</nav>

<style>
  .ns-stepper {
    width: 100%;
  }

  .ns-stepper__list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .ns-stepper__item {
    min-width: 0;
  }

  .ns-stepper__btn {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 10px;
    width: 100%;
    min-height: 86px;
    padding: 12px;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: var(--surface-100);
    color: var(--ink-muted);
    text-align: left;
    cursor: default;
    transition: border-color 150ms ease, background 150ms ease;
  }

  .ns-stepper__item--current .ns-stepper__btn {
    border-color: var(--primary);
    color: var(--ink);
    background: var(--surface-200);
  }

  .ns-stepper__item--complete .ns-stepper__btn {
    border-color: var(--line-strong);
    color: var(--ink);
  }

  .ns-stepper__index {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 6px;
    border: 1px solid var(--line-strong);
    font-family: var(--font-mono);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }

  .ns-stepper__item--current .ns-stepper__index {
    background: var(--primary);
    color: var(--bg);
    border-color: var(--primary);
  }

  .ns-stepper__item--complete .ns-stepper__index {
    color: var(--success, #4ade80);
    border-color: var(--success, #4ade80);
  }

  .ns-stepper__text {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }

  .ns-stepper__label {
    font-size: 12px;
    line-height: 1.4;
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  .ns-stepper__desc {
    font-size: 11px;
    color: var(--ink-muted);
  }

  @media (max-width: 360px) {
    .ns-stepper__list {
      grid-template-columns: 1fr;
    }

    .ns-stepper__btn {
      min-height: 65px;
      flex-direction: row;
      align-items: center;
    }
  }
</style>
