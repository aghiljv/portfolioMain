<script setup lang="ts">
import { withoutTrailingSlash } from 'ufo'

const route = useRoute()
const routePath = computed(() => withoutTrailingSlash(route.path))

const { data: page } = await useAsyncData(routePath.value, () =>
  queryCollection('blog').path(routePath.value).first()
)
if (!page.value) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const { data: surround } = await useAsyncData(`${routePath.value}-surround`, () =>
  queryCollectionItemSurroundings('blog', routePath.value, {
    fields: ['description']
  }).order('date', 'DESC')
)

const resolveOgImage = (image?: string) => {
  const safePath = resolveSafeMediaUrl(image) || '/assets/images/seo/homePageSEO.png'
  if (/^https?:\/\//i.test(safePath)) {
    return safePath
  }
  return `https://aghiljose.com${safePath}`
}

useSeoMeta({
  title: page.value?.seo.title || page.value?.title,
  ogTitle: page.value?.seo.title || page.value?.title,
  description: page.value?.seo.description || page.value?.description,
  ogDescription: page.value?.seo.description || page.value?.description,
  ogImage: resolveOgImage(page.value?.image)
})

const requestUrl = useRequestURL()
const articleLink = computed(() => (import.meta.client ? window.location.href : requestUrl.href))

const formatDate = (dateString: string | Date) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  })
}

// Custom Prose image component that normalizes paths cleanly across SSR/SSG and client
const components = {
  img: defineComponent({
    props: {
      src: { type: String, default: '' },
      alt: { type: String, default: '' },
      width: { type: [String, Number], default: undefined },
      height: { type: [String, Number], default: undefined }
    },
    setup(props) {
      const resolvedSrc = computed(() => resolveSafeMediaUrl(props.src))

      return () => h('img', {
        src: resolvedSrc.value,
        alt: props.alt,
        width: props.width,
        height: props.height,
        loading: 'lazy',
        decoding: 'async',
        class: 'rounded-lg max-w-full h-auto mx-auto my-4'
      })
    }
  })
}
</script>

<template>
  <UPage
    v-if="page"
    class="relative min-h-screen pt-12 pb-16"
  >
        <ULink
          to="/blog"
          class="text-sm flex items-center gap-1"
        >
          <UIcon name="lucide:chevron-left" />
          Blog
        </ULink>
        <div class="flex flex-col gap-3 mt-8">
          <div class="flex text-xs text-muted items-center justify-center gap-2">
            <span v-if="page.date">
              {{ formatDate(page.date) }}
            </span>
            <span v-if="page.date && page.minRead">
              -
            </span>
            <span v-if="page.minRead">
              {{ page.minRead }} MIN READ
            </span>
          </div>
          <img
            v-if="page.image"
            :src="typeof page.image === 'string' ? page.image : ''"
            :alt="page.title"
            class="rounded-lg w-full h-[300px] object-cover object-center"
          >
          <h1 class="text-4xl text-center font-medium max-w-3xl mx-auto mt-4">
            {{ page.title }}
          </h1>
          <p class="text-muted text-center max-w-2xl mx-auto">
            {{ page.description }}
          </p>
          <div class="flex items-center justify-center gap-2 mt-2">
            <div
              v-if="page.author"
              class="flex flex-col justify-center items-center text-center gap-2"
            >
              <img
                v-if="page.author.avatar"
                :src="typeof page.author.avatar === 'string' ? page.author.avatar : page.author.avatar?.src"
                :alt="page.author.name"
                class="w-10 h-10 rounded-full object-cover"
              >
              <div class="flex flex-col">
                <span v-if="page.author.name" class="text-sm font-medium">
                  {{ page.author.name }}
                </span>
                <span v-if="page.author.description" class="text-xs text-muted">
                  {{ page.author.description }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="max-w-3xl mx-auto mt-8 flex flex-col gap-6">
          <ContentRenderer
            v-if="page.body"
            :value="page"
            :components="components"
          />

          <aside
            aria-label="Support a charity instead"
            class="mt-4 rounded-lg border border-default bg-elevated/50 px-5 py-4 text-sm leading-relaxed text-muted"
          >
            <div class="flex items-start gap-3">
              <UIcon
                name="lucide:heart"
                class="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p>
                My articles and apps are 100% free and ad-free. I have a good day job—if something here saved you hours, consider donating €5 to
                <ULink
                  to="https://www.msf.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-medium text-highlighted underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >Doctors Without Borders</ULink>,
                <ULink
                  to="https://www.givedirectly.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-medium text-highlighted underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >GiveDirectly</ULink>,
                or a local food bank instead.
              </p>
            </div>
          </aside>

          <div class="flex items-center justify-end gap-2 text-sm text-muted">
            <UButton
              size="sm"
              variant="link"
              color="neutral"
              label="Copy link"
              @click="copyToClipboard(articleLink, 'Article link copied to clipboard')"
            />
          </div>
      <UContentSurround :surround />
    </div>
  </UPage>
</template>
