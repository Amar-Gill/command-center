<script setup lang="ts">
interface NodeItem {
  name: string
  status: string
  roles: string
  age: string
  version: string
}

defineProps<{
  nodes: NodeItem[]
}>()
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <UCard
      v-for="node in nodes"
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
</template>
