<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

useHead({
  meta: [
    { name: 'referrer', content: 'strict-origin-when-cross-origin' }
  ],
  link: [
    { rel: 'icon', type: 'image/jpeg', href: '/assets/images/icon.jpg' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const isNotFound = computed(() => props.error?.statusCode === 404)

useSeoMeta({
  title: () => isNotFound.value ? 'Page not found' : `Error ${props.error?.statusCode || ''}`.trim(),
  description: () => isNotFound.value
    ? 'We are sorry but this page could not be found.'
    : props.error?.statusMessage || 'An unexpected error occurred.'
})
</script>

<template>
  <UApp>
    <UContainer class="sm:border-x border-default pt-10">
      <AppHeader :links="navLinks" />

      <UMain>
        <UPage>
          <UError :error="error" />
        </UPage>
      </UMain>

      <AppFooter />
    </UContainer>
  </UApp>
</template>
