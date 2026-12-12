<script setup lang="ts">
const { data, status, error, refresh } = await useFetch('/api/nodes')

const errorMessage = computed(() => {
  const data = error.value?.data as { message?: string } | undefined
  return data?.message || error.value?.message
})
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
      :description="errorMessage"
    />
    <template v-else-if="data">
      <NodeList
        :nodes="data.nodes"
        class="mb-6"
      />

      <pre
        class="overflow-x-auto rounded-lg border border-muted bg-elevated/50 p-4 font-mono text-[13px] text-highlighted"
      >{{ data.raw }}</pre>
    </template>
  </UContainer>
</template>
