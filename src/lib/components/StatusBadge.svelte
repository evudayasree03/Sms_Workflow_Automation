
<script lang="ts">
  type Status =
    | 'active'
    | 'pending'
    | 'inactive'
    | 'failed'
    | 'draft'
    | 'delivered'
    | 'scheduled'
    | 'running'
    | 'paused'
    | 'completed'
    | 'suspended'
    | 'paid';

  type Props = {
    status: Status;
    label?: string;
    size?: 'sm' | 'md' | 'lg';
    outline?: boolean;
  };

  let {
    status,
    label,
    size = 'md',
    outline = false
  }: Props = $props();

  const statusClasses: Record<Status, string> = {
    active: 'status-success',
    delivered: 'status-success',
    completed: 'status-success',
    paid: 'status-success',

    pending: 'status-warning',
    paused: 'status-warning',

    scheduled: 'status-info',

    running: 'status-running',

    failed: 'status-error',
    suspended: 'status-error',

    inactive: 'status-neutral',
    draft: 'status-neutral'
  };

  const statusLabels: Record<Status, string> = {
    active: 'Active',
    delivered: 'Delivered',
    completed: 'Completed',
    paid: 'Paid',
    pending: 'Pending',
    paused: 'Paused',
    scheduled: 'Scheduled',
    running: 'Running',
    failed: 'Failed',
    suspended: 'Suspended',
    inactive: 'Inactive',
    draft: 'Draft'
  };
</script>

<span
  class="status-badge {statusClasses[status]} badge-{size}"
  class:outline
>
  <span class="status-dot"></span>
  <span>{label ?? statusLabels[status]}</span>
</span>

<style>
  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    width: fit-content;
    padding: 5px 9px;
    border: 1px solid transparent;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
  }

  .status-dot {
    width: 6px;
    height: 6px;
    flex: 0 0 6px;
    border-radius: 50%;
    background: currentColor;
  }

  .status-success {
    color: var(--success);
    background: rgba(39, 174, 96, 0.10);
    border-color: rgba(39, 174, 96, 0.20);
  }

  .status-warning {
    color: #d99b36;
    background: rgba(217, 155, 54, 0.10);
    border-color: rgba(217, 155, 54, 0.20);
  }

  .status-info {
    color: #5795e8;
    background: rgba(65, 135, 230, 0.10);
    border-color: rgba(65, 135, 230, 0.20);
  }

  .status-running {
    color: var(--primary);
    background: rgba(241, 90, 50, 0.10);
    border-color: rgba(241, 90, 50, 0.20);
  }

  .status-error {
    color: var(--danger);
    background: rgba(224, 82, 82, 0.10);
    border-color: rgba(224, 82, 82, 0.20);
  }

  .status-neutral {
    color: var(--ink-muted);
    background: var(--surface-200);
    border-color: var(--line);
  }

  .badge-sm {
    padding: 4px 7px;
    font-size: 10px;
  }

  .badge-md {
    padding: 5px 9px;
    font-size: 11px;
  }

  .badge-lg {
    padding: 6px 11px;
    font-size: 12px;
  }

  .outline {
    background: transparent;
  }
</style>
