<script lang="ts">
  interface Step {
    label: string;
    description?: string;
  }

  interface Props {
    steps: Step[];
    currentStep: number;
    orientation?: 'horizontal' | 'vertical';
  }

  let {
    steps,
    currentStep,
    orientation = 'horizontal'
  }: Props = $props();

  const getStatus = (index: number) => {
    if (index < currentStep) return 'completed';
    if (index === currentStep) return 'current';
    return 'upcoming';
  };
</script>

<nav
  class={`ns-stepper ns-stepper--${orientation}`}
  aria-label="Progress"
>
  {#each steps as step, index}
    <div
      class="ns-step"
      class:ns-step--completed={getStatus(index) === 'completed'}
      class:ns-step--current={getStatus(index) === 'current'}
      class:ns-step--upcoming={getStatus(index) === 'upcoming'}
      aria-current={getStatus(index) === 'current' ? 'step' : undefined}
    >
      <div class="ns-step__indicator">
        {#if getStatus(index) === 'completed'}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m5 12 4 4L19 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        {:else}
          <span>{index + 1}</span>
        {/if}
      </div>

      <div class="ns-step__content">
        <span class="ns-step__label">{step.label}</span>

        {#if step.description}
          <span class="ns-step__description">
            {step.description}
          </span>
        {/if}
      </div>

      {#if index < steps.length - 1}
        <div class="ns-step__connector" aria-hidden="true"></div>
      {/if}
    </div>
  {/each}
</nav>

<style>
  .ns-stepper {
    display: flex;
    width: 100%;
  }

  .ns-stepper--horizontal {
    flex-direction: row;
    align-items: flex-start;
  }

  .ns-stepper--vertical {
    flex-direction: column;
    align-items: stretch;
  }

  .ns-step {
    position: relative;
    display: flex;
    min-width: 0;
    gap: 10px;
  }

  .ns-stepper--horizontal .ns-step {
    flex: 1;
    align-items: center;
  }

  .ns-stepper--vertical .ns-step {
    align-items: flex-start;
    padding-bottom: 24px;
  }

  .ns-stepper--vertical .ns-step:last-child {
    padding-bottom: 0;
  }

  .ns-step__indicator {
    z-index: 1;
    display: flex;
    flex: 0 0 30px;
    width: 30px;
    height: 30px;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--line-strong);
    border-radius: 50%;
    background: var(--surface-100);
    color: var(--ink-muted);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    font-weight: var(--font-medium);
  }

  .ns-step__indicator svg {
    width: 16px;
    height: 16px;
  }

  .ns-step--completed .ns-step__indicator {
    border-color: var(--success);
    background: var(--success);
    color: #ffffff;
  }

  .ns-step--current .ns-step__indicator {
    border-color: var(--primary);
    background: var(--primary);
    color: #ffffff;
  }

  .ns-step__content {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
  }

  .ns-step__label {
    color: var(--ink);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
  }

  .ns-step--upcoming .ns-step__label {
    color: var(--ink-muted);
  }

  .ns-step__description {
    color: var(--ink-muted);
    font-size: var(--text-xs);
  }

  .ns-step__connector {
    height: 1px;
    background: var(--line-strong);
  }

  .ns-step--completed .ns-step__connector {
    background: var(--success);
  }

  .ns-stepper--horizontal .ns-step__connector {
    flex: 1;
    margin: 0 12px;
  }

  .ns-stepper--vertical .ns-step__connector {
    position: absolute;
    top: 34px;
    bottom: 4px;
    left: 14px;
    width: 1px;
    height: auto;
    margin: 0;
  }

  @media (max-width: 600px) {
    .ns-stepper--horizontal {
      gap: 8px;
    }

    .ns-stepper--horizontal .ns-step {
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
    }

    .ns-stepper--horizontal .ns-step__connector {
      position: absolute;
      top: 15px;
      left: 38px;
      width: calc(100% - 42px);
      margin: 0;
    }

    .ns-step__description {
      display: none;
    }
  }
</style>