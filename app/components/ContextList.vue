<script setup lang="ts">
defineProps<{
  contexts: ContextItem[]
}>()
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <UCard
      v-for="context in contexts"
      :key="context.name"
    >
      <div class="flex items-center justify-between gap-2 mb-3">
        <NuxtLink
          :to="{ name: 'context-name', params: { name: context.name } }"
          class="font-mono text-sm font-semibold text-highlighted truncate hover:underline"
        >
          {{ context.name }}
        </NuxtLink>
        <UBadge
          v-if="context.current"
          label="Current"
          color="success"
          variant="subtle"
        />
      </div>
      <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt class="text-muted">
          Cluster
        </dt>
        <dd class="font-mono text-highlighted truncate">
          {{ context.cluster }}
        </dd>
        <dt class="text-muted">
          User
        </dt>
        <dd class="font-mono text-highlighted truncate">
          {{ context.authinfo }}
        </dd>
        <dt class="text-muted">
          Namespace
        </dt>
        <dd class="font-mono text-highlighted truncate">
          {{ context.namespace || "default" }}
        </dd>
      </dl>
    </UCard>
  </div>
</template>
