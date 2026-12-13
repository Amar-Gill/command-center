<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const props = defineProps<{
  contexts: ContextItem[]
}>()

const emit = defineEmits<{
  select: [name: string]
}>()

const current = computed(() => props.contexts.find(context => context.current))

const items = computed<DropdownMenuItem[]>(() =>
  props.contexts.map(context => ({
    label: context.name,
    color: context.current ? 'primary' : 'neutral',
    icon: context.current ? 'i-lucide-check' : undefined,
    onSelect: () => {
      if (!context.current) emit('select', context.name)
    }
  }))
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
      :label="current?.name ?? 'Contexts'"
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
