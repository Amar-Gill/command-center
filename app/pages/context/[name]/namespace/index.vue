<script setup lang="ts">
const route = useRoute()
const name = computed(() => String(route.params.name))

const { data, error, refresh } = await useFetch(
  () => `/api/context/${encodeURIComponent(name.value)}/namespace`
)

const errorMessage = computed(() => {
  const data = error.value?.data as { message?: string } | undefined
  return data?.message || error.value?.message
})
</script>

<template>
  <UContainer class="w-full py-12">
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-mono text-[13px] text-highlighted">
        kubectl --context {{ name }} get namespaces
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
      title="kubectl get namespaces failed"
      :description="errorMessage"
    />
    <template v-else-if="data">
      <NamespaceList
        :context="name"
        :namespaces="data.namespaces"
        class="mb-6"
      />

      <pre
        class="overflow-x-auto rounded-lg border border-muted bg-elevated/50 p-4 font-mono text-[13px] text-highlighted"
      >{{ data.raw }}</pre>
    </template>
  </UContainer>
</template>
