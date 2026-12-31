<script setup lang="ts">
import type { ContentSurroundLink } from '@nuxt/ui'
import { getProjectYear, sortProjects } from '../../../shared/utils/projects'

const route = useRoute()
const slug = computed(() => {
  const param = route.params.slug
  return Array.isArray(param) ? param.join('/') : String(param || '')
})

const { data: projects } = await useAsyncData('projects-sorted', async () => {
  const items = await queryCollection('projects').all()
  return sortProjects(items)
})

const projectIndex = computed(() => {
  return (projects.value ?? []).findIndex(item => item.slug === slug.value)
})

const project = computed(() => {
  return projectIndex.value >= 0 ? projects.value?.[projectIndex.value] : undefined
})

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found',
    fatal: true
  })
}

const surround = computed<ContentSurroundLink[]>(() => {
  const list = projects.value ?? []
  const idx = projectIndex.value
  const prev = idx > 0 ? list[idx - 1] : undefined
  const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : undefined

  const mapItem = (item?: typeof list[number]): ContentSurroundLink | undefined => {
    if (!item) {
      return undefined
    }
    return {
      path: `/projects/${item.slug}`,
      title: item.title,
      description: item.description
    }
  }

  return [mapItem(prev), mapItem(next)] as ContentSurroundLink[]
})

const resolveOgImage = (image?: string) => {
  const fallback = 'https://aghiljose.com/assets/images/seo/homePageSEO.png'
  const safePath = resolveSafeMediaUrl(image)
  if (!safePath || /\.svg(?:[?#]|$)/i.test(safePath)) {
    return fallback
  }
  if (/^https?:\/\//i.test(safePath)) {
    return safePath
  }
  return `https://aghiljose.com${safePath}`
}

useSeoMeta({
  title: project.value.title,
  ogTitle: project.value.title,
  description: project.value.description,
  ogDescription: project.value.description,
  ogImage: resolveOgImage(project.value.image)
})

const requestUrl = useRequestURL()
const projectLink = computed(() => (import.meta.client ? window.location.href : requestUrl.href))
</script>

<template>
  <UPage
    v-if="project"
    class="relative min-h-screen pt-12 pb-16"
  >
    <ULink
      to="/projects"
      class="text-sm flex items-center gap-1"
    >
      <UIcon name="lucide:chevron-left" />
      Projects
    </ULink>

    <div class="flex flex-col gap-3 mt-8">
      <div class="flex text-xs text-muted items-center justify-center gap-2">
        <span>{{ getProjectYear(project.date) }}</span>
      </div>
      <img
        v-if="resolveSafeMediaUrl(project.image)"
        :src="resolveSafeMediaUrl(project.image)"
        :alt="project.title"
        class="rounded-lg w-full h-[300px] object-cover object-center"
      >
      <h1 class="text-4xl text-center font-medium max-w-3xl mx-auto mt-4">
        {{ project.title }}
      </h1>
      <p class="text-muted text-center max-w-2xl mx-auto">
        {{ project.description }}
      </p>
    </div>

    <div class="max-w-3xl mx-auto mt-8 flex flex-col gap-8">
      <section aria-labelledby="project-summary" class="flex flex-col gap-3">
        <h2 id="project-summary" class="text-xl font-semibold text-highlighted">
          Summary
        </h2>
        <p
          v-for="(paragraph, index) in project.summary"
          :key="index"
          class="text-base leading-relaxed text-default"
        >
          {{ paragraph }}
        </p>
      </section>

      <section aria-labelledby="project-technologies" class="flex flex-col gap-3">
        <h2 id="project-technologies" class="text-xl font-semibold text-highlighted">
          Technologies
        </h2>
        <div class="flex flex-wrap gap-2">
          <UBadge
            v-for="tech in project.technologies"
            :key="tech"
            :label="tech"
            color="neutral"
            variant="subtle"
            size="md"
          />
        </div>
      </section>

      <section
        v-if="project.githubRepos?.length"
        aria-labelledby="project-github"
        class="flex flex-col gap-3"
      >
        <h2 id="project-github" class="text-xl font-semibold text-highlighted">
          GitHub
        </h2>
        <div class="flex flex-wrap gap-3">
          <UButton
            v-for="repo in project.githubRepos"
            :key="repo.url"
            :label="repo.label"
            :to="repo.url"
            icon="i-simple-icons-github"
            trailing-icon="i-lucide-external-link"
            color="neutral"
            variant="outline"
            target="_blank"
            rel="noopener noreferrer"
          />
        </div>
      </section>

      <section
        v-if="project.websiteUrl"
        aria-labelledby="project-website"
        class="flex flex-col gap-3"
      >
        <h2 id="project-website" class="text-xl font-semibold text-highlighted">
          Website
        </h2>
        <div class="flex flex-wrap gap-3">
          <UButton
            label="Visit Website"
            :to="project.websiteUrl"
            icon="i-lucide-globe"
            trailing-icon="i-lucide-external-link"
            color="primary"
            variant="soft"
            target="_blank"
            rel="noopener noreferrer"
          />
        </div>
      </section>

      <section
        v-if="project.playStoreUrl"
        aria-labelledby="project-play-store"
        class="flex flex-col gap-3"
      >
        <h2 id="project-play-store" class="text-xl font-semibold text-highlighted">
          Google Play Store
        </h2>
        <div class="flex flex-wrap gap-3">
          <UButton
            label="Get it on Google Play"
            :to="project.playStoreUrl"
            icon="i-simple-icons-googleplay"
            trailing-icon="i-lucide-external-link"
            color="neutral"
            variant="outline"
            target="_blank"
            rel="noopener noreferrer"
          />
        </div>
      </section>

      <div class="flex items-center justify-end gap-2 text-sm text-muted">
        <UButton
          size="sm"
          variant="link"
          color="neutral"
          label="Copy link"
          @click="copyToClipboard(projectLink, 'Project link copied to clipboard')"
        />
      </div>

      <UContentSurround :surround="surround" />
    </div>
  </UPage>
</template>
