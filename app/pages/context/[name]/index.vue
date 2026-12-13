<script setup lang="ts">
const route = useRoute()
const name = computed(() => String(route.params.name))

const { data, error, refresh } = await useFetch(
  () => `/api/context/${encodeURIComponent(name.value)}/cluster-info`
)

const links = computed(() => [
  {
    title: 'Nodes',
    description: 'kubectl get nodes',
    icon: 'i-lucide-server',
    to: `/context/${encodeURIComponent(name.value)}/node`
  },
  {
    title: 'Namespaces',
    description: 'kubectl get namespaces',
    icon: 'i-lucide-layers',
    to: `/context/${encodeURIComponent(name.value)}/namespace`
  }
])

const errorMessage = computed(() => {
  const data = error.value?.data as { message?: string } | undefined
  return data?.message || error.value?.message
})
</script>

<template>
  <UContainer class="w-full py-12">
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-mono text-[13px] text-highlighted">
        kubectl --context {{ name }} cluster-info
      </h2>
      <UButton
        icon="i-lucide-refresh-cw"
        label="Refresh"
        color="neutral"
        variant="subtle"
        size="sm"
        loading-auto
        @click="() => refresh()"
      />
    </div>

    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      title="kubectl cluster-info failed"
      :description="errorMessage"
    />
    <template v-else-if="data">
      <div class="grid gap-3 sm:grid-cols-2 mb-6">
        <UPageCard
          v-for="link in links"
          :key="link.to"
          v-bind="link"
          variant="subtle"
        />
      </div>

      <pre
        class="overflow-x-auto rounded-lg border border-muted bg-elevated/50 p-4 font-mono text-[13px] text-highlighted"
      >{{ data.raw }}</pre>
    </template>
  </UContainer>
</template>
