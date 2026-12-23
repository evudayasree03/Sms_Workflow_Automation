<script lang="ts">
  import Button from '#lib/components/Button.svelte';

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

  type StepStatus = 'complete' | 'current' | 'upcoming';

  function getStepStatus(index: number): StepStatus {
    return index < currentIndex ? 'complete' : index === currentIndex ? 'current' : 'upcoming';
  }

  const stepsWithStatus = $derived(
    steps.map((step, index) => ({ ...step, status: getStepStatus(index) }))
  );
</script>

<nav class="ns-stepper" aria-label="Progress">
  <ol class="ns-stepper__list">
    {#each stepsWithStatus as step, index (step.id)}
      <li class="ns-stepper__item ns-stepper__item--{step.status}">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          class="ns-stepper__btn"
          aria-current={step.status === 'current' ? 'step' : undefined}
          disabled={!onselect}
          onclick={() => onselect?.(index)}
        >
          <span class="ns-stepper__index">
            {step.status === 'complete' ? '✓' : String(index + 1).padStart(2, '0')}
          </span>
          <span class="ns-stepper__text">
            <span class="ns-stepper__label">{step.label}</span>
            {#if step.description}
              <span class="ns-stepper__desc">{step.description}</span>
            {/if}
          </span>
        </Button>
      </li>
    {/each}
  </ol>
</nav>

<style>
  .ns-stepper__list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .ns-stepper__item {
    flex: 1 1 160px;
  }

  :global(.ns-btn.ns-stepper__btn) {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 10px 12px;
    border-radius: 6px;
    border: 1px solid var(--line);
    background: var(--surface-100);
    color: var(--ink-muted);
    text-align: left;
    cursor: pointer;
  }

  :global(.ns-btn.ns-stepper__btn:disabled) {
    cursor: default;
  }

  :global(.ns-stepper__item--current .ns-btn.ns-stepper__btn) {
    border-color: var(--primary);
    color: var(--ink);
    background: var(--surface-200);
  }

  :global(.ns-stepper__item--complete .ns-btn.ns-stepper__btn) {
    border-color: var(--line-strong);
    color: var(--ink);
  }

  .ns-stepper__index {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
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

  .ns-stepper__text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .ns-stepper__label {
    font-size: 13px;
    font-weight: 500;
  }

  .ns-stepper__desc {
    font-size: 11px;
    color: var(--ink-muted);
  }
</style>
