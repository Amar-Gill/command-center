<script setup lang="ts">
const {
  data,
  status,
  error,
  refresh
} = await useFetch('/api/nodes')
</script>

<template>
  <UContainer class="w-full py-12">
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-mono text-[13px] text-highlighted">
        kubectl get nodes
      </h2>
      <UButton
        icon="i-lucide-refresh-cw"
        label="Refresh"
        color="neutral"
        variant="subtle"
        size="sm"
        :loading="status === 'pending'"
        @click="() => refresh()"
      />
    </div>

    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      title="kubectl get nodes failed"
      :description="error.data?.message || error.message"
    />
    <template v-else-if="data">
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-6">
        <UCard
          v-for="node in data.nodes"
          :key="node.name"
        >
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="font-mono text-sm font-semibold text-highlighted truncate">
              {{ node.name }}
            </span>
            <UBadge
              :label="node.status"
              :color="node.status === 'Ready' ? 'success' : 'error'"
              variant="subtle"
            />
          </div>
          <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt class="text-muted">
              Roles
            </dt>
            <dd class="text-highlighted">
              {{ node.roles }}
            </dd>
            <dt class="text-muted">
              Age
            </dt>
            <dd class="text-highlighted">
              {{ node.age }}
            </dd>
            <dt class="text-muted">
              Version
            </dt>
            <dd class="font-mono text-highlighted">
              {{ node.version }}
            </dd>
          </dl>
        </UCard>
      </div>

      <pre
        class="overflow-x-auto rounded-lg border border-muted bg-elevated/50 p-4 font-mono text-[13px] text-highlighted"
      >{{ data.raw }}</pre>
    </template>
  </UContainer>
</template>
