
<script lang="ts">
  type Status =
    | 'active'
    | 'pending'
    | 'inactive'
    | 'failed'
    | 'draft';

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
    active: 'badge-success',
    pending: 'badge-warning',
    inactive: 'badge-ghost',
    failed: 'badge-error',
    draft: 'badge-info'
  };

  const statusLabels: Record<Status, string> = {
    active: 'Active',
    pending: 'Pending',
    inactive: 'Inactive',
    failed: 'Failed',
    draft: 'Draft'
  };
</script>

<span
  class={`badge ${statusClasses[status]} badge-${size} ${outline ? 'badge-outline' : ''}`}
>
  {label ?? statusLabels[status]}
</span>
