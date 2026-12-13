<script setup lang="ts">
const route = useRoute()
const name = computed(() => String(route.params.name))
const node = computed(() => String(route.params.node))

const { data, error, refresh } = await useAPI(
  () =>
    `/api/context/${encodeURIComponent(name.value)}/node/${encodeURIComponent(node.value)}/pod`
)

const errorMessage = computed(() => {
  const data = error.value?.data as { message?: string } | undefined
  return data?.message || error.value?.message
})
</script>

<template>
  <UContainer class="w-full py-12">
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-mono text-[13px] text-highlighted truncate">
        kubectl --context {{ name }} get pods -A --field-selector
        spec.nodeName={{ node }}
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
      title="kubectl get pods failed"
      :description="errorMessage"
    />
    <template v-else-if="data">
      <PodList
        v-if="data.pods.length"
        :pods="data.pods"
        class="mb-6"
      />
      <UAlert
        v-else
        color="neutral"
        variant="subtle"
        title="No pods found"
        :description="`Node &quot;${node}&quot; has no pods.`"
        class="mb-6"
      />

      <pre
        v-if="data.raw"
        class="overflow-x-auto rounded-lg border border-muted bg-elevated/50 p-4 font-mono text-[13px] text-highlighted"
      >{{ data.raw }}</pre>
    </template>
  </UContainer>
</template>
