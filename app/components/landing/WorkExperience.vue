<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <UPageSection
    :title="page.experience.title"
    :ui="{
      container: 'p-0! gap-4 sm:gap-4',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
      description: 'mt-2'
    }"
  >
    <template #description>
      <div class="flex flex-col gap-3 sm:gap-2">
        <Motion
          v-for="(experience, index) in page.experience.items"
          :key="index"
          :initial="{ opacity: 0, transform: 'translateY(20px)' }"
          :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
          :transition="{ delay: 0.4 + 0.2 * index }"
          :in-view-options="{ once: true }"
          class="text-muted flex flex-col sm:flex-row sm:items-center sm:text-nowrap gap-1 sm:gap-2 text-left"
        >
          <p class="text-sm shrink-0 whitespace-nowrap">
            {{ experience.date }}
          </p>
          <USeparator class="hidden sm:flex flex-1 min-w-2" />
          <ULink
            class="flex items-center gap-1 shrink-0 whitespace-nowrap"
            :to="experience.company.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="text-sm">
              {{ experience.position }}
            </span>
            <span
              class="font-medium text-(color:--company-color) dark:text-(color:--company-color-dark)"
              :style="{
                '--company-color': experience.company.color,
                '--company-color-dark': experience.company.darkColor || experience.company.color
              }"
            >
              {{ experience.company.name }}
            </span>
          </ULink>
        </Motion>
      </div>
    </template>
  </UPageSection>
</template>
