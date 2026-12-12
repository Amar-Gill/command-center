<script setup lang="ts">
defineProps<{
  namespaces: NamespaceItem[]
}>()
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <UCard
      v-for="namespace in namespaces"
      :key="namespace.name"
    >
      <div class="flex items-center justify-between gap-2 mb-3">
        <span class="font-mono text-sm font-semibold text-highlighted truncate">
          {{ namespace.name }}
        </span>
        <UBadge
          :label="namespace.status"
          :color="namespace.status === 'Active' ? 'success' : 'warning'"
          variant="subtle"
        />
      </div>
      <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt class="text-muted">
          Age
        </dt>
        <dd class="text-highlighted">
          {{ namespace.age }}
        </dd>
      </dl>
    </UCard>
  </div>
</template>
