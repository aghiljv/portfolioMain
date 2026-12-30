<script setup lang="ts">
const { data: page } = await useAsyncData('projects-page', () => {
  return queryCollection('pages').path('/projects').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: projects } = await useAsyncData('projects', async () => {
  const items = await queryCollection('projects').order('date', 'DESC').all()
  return [...items].sort((a, b) => {
    const orderDiff = (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
    if (orderDiff !== 0) {
      return orderDiff
    }
    const dateDiff = b.date.localeCompare(a.date)
    if (dateDiff !== 0) {
      return dateDiff
    }
    return a.title.localeCompare(b.title)
  })
})

const { global } = useAppConfig()
const { openBookingModal } = useBookingModal()

const getProjectYear = (date: string | Date) => {
  if (typeof date === 'string' && /^\d{4}$/.test(date.trim())) {
    return date.trim()
  }
  return new Date(date).getUTCFullYear()
}

useSeoMeta({
  title: page.value?.seo.title || page.value?.title,
  ogTitle: page.value?.seo.title || page.value?.title,
  description: page.value?.seo.description || page.value?.description,
  ogDescription: page.value?.seo.description || page.value?.description,
  ogImage: 'https://aghiljose.com/assets/images/seo/homePageSEO.png'
})
</script>

<template>
  <UPage v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.description"
      :ui="{
        title: 'mx-0! text-left',
        description: 'mx-0! text-left',
        links: 'justify-start'
      }"
    >
      <template #links>
        <div v-if="page.links?.length" class="flex items-center gap-2">
          <UButton
            v-if="page.links[0]"
            type="button"
            :label="page.links[0].label"
            :color="page.links[0].color || 'neutral'"
            :variant="page.links[0].variant"
            :icon="page.links[0].icon"
            :size="page.links[0].size"
            @click="openBookingModal()"
          />
          <UButton
            v-if="page.links[1]"
            v-bind="page.links[1]"
            :to="page.links[1].to || `mailto:${global.email}`"
          />
        </div>
      </template>
    </UPageHero>
    <UPageSection
      :ui="{
        container: 'pt-0!'
      }"
    >
      <Motion
        v-for="(project, index) in projects"
        :key="project.title"
        :initial="{ opacity: 0, transform: 'translateY(10px)' }"
        :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ delay: 0.2 * index }"
        :in-view-options="{ once: true }"
      >
        <UPageCard
          :title="project.title"
          :description="project.description"
          orientation="horizontal"
          variant="naked"
          :reverse="index % 2 === 1"
          class="group"
          :ui="{
            wrapper: 'max-sm:order-last'
          }"
        >
          <template #leading>
            <span class="text-sm text-muted">
              {{ getProjectYear(project.date) }}
            </span>
          </template>
          <template #footer>
            <div class="flex flex-col gap-3">
              <div v-if="project.tags?.length" class="flex flex-wrap gap-1.5">
                <UBadge
                  v-for="tag in project.tags"
                  :key="tag"
                  :label="tag"
                  color="neutral"
                  variant="subtle"
                  size="sm"
                />
              </div>
              <ULink
                v-if="project.url"
                :to="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-sm text-primary flex items-center gap-1"
              >
                View Project
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-4 text-primary transition-all opacity-0 group-hover:translate-x-1 group-hover:opacity-100"
                />
              </ULink>
            </div>
          </template>
          <img
            :src="project.image"
            :alt="project.title"
            loading="lazy"
            decoding="async"
            class="object-cover w-full h-48 rounded-lg"
          >
        </UPageCard>
      </Motion>
    </UPageSection>
  </UPage>
</template>
