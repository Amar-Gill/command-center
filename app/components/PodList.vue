<script setup lang="ts">
defineProps<{
  pods: (PodItem & { namespace?: string })[]
}>()

function statusColor(status: string) {
  if (status === 'Running') return 'success'
  if (status === 'Completed') return 'neutral'
  if (
    ['Pending', 'ContainerCreating', 'PodInitializing', 'Terminating'].includes(
      status
    )
    || status.startsWith('Init:')
  ) {
    return 'warning'
  }
  return 'error'
}
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <UCard
      v-for="pod in pods"
      :key="`${pod.namespace ?? ''}/${pod.name}`"
    >
      <div class="flex items-center justify-between gap-2 mb-3">
        <span class="font-mono text-sm font-semibold text-highlighted truncate">
          {{ pod.name }}
        </span>
        <UBadge
          :label="pod.status"
          :color="statusColor(pod.status)"
          variant="subtle"
        />
      </div>
      <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <template v-if="pod.namespace">
          <dt class="text-muted">
            Namespace
          </dt>
          <dd class="font-mono text-highlighted truncate">
            {{ pod.namespace }}
          </dd>
        </template>
        <dt class="text-muted">
          Ready
        </dt>
        <dd class="font-mono text-highlighted">
          {{ pod.ready }}
        </dd>
        <dt class="text-muted">
          Restarts
        </dt>
        <dd class="text-highlighted">
          {{ pod.restarts }}
        </dd>
        <dt class="text-muted">
          Age
        </dt>
        <dd class="text-highlighted">
          {{ pod.age }}
        </dd>
      </dl>
    </UCard>
  </div>
</template>
