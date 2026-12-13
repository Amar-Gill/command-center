<script setup lang="ts">
useHead({
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
  link: [{ rel: 'icon', href: '/favicon.ico' }],
  htmlAttrs: {
    lang: 'en'
  }
})

const title = 'Nuxt Starter Template'
const description
  = 'A clean slate for your next Nuxt app. Everything you need to start, nothing you\'ll delete. Nuxt UI, Tailwind CSS, TypeScript and ESLint, configured and ready to go.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterCard: 'summary_large_image'
})

const { data: contextsData } = await useFetch('/api/context', {
  key: 'context'
})

const toast = useToast()

async function switchContext(name: string) {
  try {
    await $fetch('/api/context', { method: 'POST', body: { name } })
    await refreshNuxtData()
    toast.add({ title: `Switched to ${name}`, color: 'success' })
  } catch (error) {
    const data = (error as { data?: { message?: string } }).data
    toast.add({
      title: 'Failed to switch context',
      description: data?.message || (error as Error).message,
      color: 'error'
    })
  }
}

const route = useRoute()

const activeContext = computed(
  () =>
    (route.params.name as string | undefined)
    ?? contextsData.value?.contexts.find(context => context.current)?.name
)

const links = computed(() => {
  if (!activeContext.value) return []

  const base = `/context/${encodeURIComponent(activeContext.value)}`
  return [
    {
      label: 'Nodes',
      to: `${base}/node`
    },
    {
      label: 'Namespaces',
      to: `${base}/namespace`
    }
  ]
})
</script>

<template>
  <NuxtLoadingIndicator />
  <UApp>
    <div class="flex flex-col min-h-screen">
      <UHeader :ui="{ root: 'border-transparent' }">
        <template #left>
          <NuxtLink
            to="/"
            class="focus-visible:outline-3 outline-primary/25 rounded-md p-1 -ms-1"
          >
            <AppLogo class="w-auto h-6 shrink-0" />
          </NuxtLink>

          <ContextMenu
            :contexts="contextsData?.contexts ?? []"
            @select="switchContext"
          />
        </template>

        <template #right>
          <UNavigationMenu
            :items="links"
            variant="link"
            class="hidden lg:flex"
          />

          <USeparator
            orientation="vertical"
            class="hidden lg:block h-5 mx-2"
          />

          <UButton
            to="https://github.com/Amar-Gill/command-center"
            target="_blank"
            icon="i-simple-icons-github"
            aria-label="GitHub"
            color="neutral"
            variant="ghost"
          />

          <UColorModeButton />
        </template>

        <template #body>
          <UNavigationMenu
            :items="links"
            orientation="vertical"
            class="-mx-2.5"
          />
        </template>
      </UHeader>

      <UMain class="flex-1 flex items-center min-h-0">
        <NuxtPage />
      </UMain>

      <UFooter
        :ui="{ root: 'border-t border-muted', container: 'py-4 lg:py-4' }"
      >
        <template #left>
          <p class="text-[13px] text-dimmed">
            Get started by editing
            <code class="font-mono text-xs text-toned">app/pages/index.vue</code>
          </p>
        </template>

        <template #right>
          <p class="hidden lg:block text-[13px] text-dimmed">
            Built with
            <NuxtLink
              to="https://ui.nuxt.com"
              target="_blank"
              class="font-medium text-toned"
            >
              Nuxt UI
            </NuxtLink>
            · © {{ new Date().getFullYear() }}
          </p>
        </template>
      </UFooter>
    </div>
  </UApp>
</template>
