<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const props = defineProps<{
  contexts: ContextItem[]
}>()

const route = useRoute()

const routeContext = computed(() => route.params.name as string | undefined)

const selected = computed(
  () =>
    routeContext.value
    ?? props.contexts.find(context => context.current)?.name
)

const items = computed<DropdownMenuItem[]>(() =>
  props.contexts.map((context) => {
    const isSelected = context.name === selected.value
    return {
      label: context.name,
      color: isSelected ? 'primary' : 'neutral',
      icon: isSelected ? 'i-lucide-check' : undefined,
      onSelect: () => {
        if (context.name !== routeContext.value) {
          navigateTo(`/context/${encodeURIComponent(context.name)}`)
        }
      }
    }
  })
)
</script>

<template>
  <UDropdownMenu
    v-slot="{ open }"
    :modal="false"
    :items="items"
    :content="{ align: 'start' }"
    :ui="{ content: 'min-w-fit' }"
    size="xs"
  >
    <UButton
      :label="selected ?? 'Contexts'"
      variant="subtle"
      trailing-icon="i-lucide-chevron-down"
      size="xs"
      class="max-w-xs font-semibold rounded-full truncate"
      :class="[open && 'bg-primary/15']"
      :ui="{
        trailingIcon: ['transition-transform duration-200', open ? 'rotate-180' : undefined].filter(Boolean).join(' ')
      }"
    />
  </UDropdownMenu>
</template>
