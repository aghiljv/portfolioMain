// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/content',
    'nuxt-og-image',
    'motion-v/nuxt'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://aghiljose.com',
    name: 'Aghil Jose'
  },

  content: {
    build: {
      markdown: {
        rehypePlugins: {
          'rehype-external-links': false
        }
      }
    },
    experimental: {
      sqliteConnector: 'native'
    }
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    prerender: {
      routes: [
        '/',
        '/privacy-policy',
        '/app-feed.json'
      ],
      crawlLinks: true
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  icon: {
    clientBundle: {
      scan: true,
      icons: [
        'lucide:home',
        'lucide:folder',
        'lucide:file-text',
        'lucide:user',
        'lucide:sun',
        'lucide:moon',
        'lucide:chevron-left',
        'lucide:arrow-right',
        'lucide:globe',
        'lucide:external-link',
        'lucide:check-circle',
        'lucide:circle-alert',
        'simple-icons:medium',
        'simple-icons:linkedin',
        'simple-icons:github',
        'simple-icons:googleplay'
      ]
    }
  },

  ogImage: {
    zeroRuntime: true
  }
})
