<template>
  <UContainer class="w-full py-12">
    <h1 class="text-3xl font-semibold text-highlighted">
      Welcome
    </h1>
    <div class="flex gap-3 mt-6">
      <UButton
        to="/nodes"
        label="View nodes"
        trailing-icon="i-lucide-arrow-right"
      />
      <UButton
        to="/namespaces"
        label="View namespaces"
        trailing-icon="i-lucide-arrow-right"
      />
    </div>
  </UContainer>
</template>
