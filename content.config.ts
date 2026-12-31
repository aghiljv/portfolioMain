import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const isSafeUrl = (val: string) => {
  const trimmed = val.trim()
  if (!trimmed || trimmed.startsWith('//')) return false
  if (/^(https?:\/\/|mailto:)/i.test(trimmed)) return true
  return trimmed.startsWith('/')
}

const isSafeMediaSrc = (val: string) => {
  const trimmed = val.trim()
  if (!trimmed || trimmed.startsWith('//')) return false
  if (/^[a-z][a-z\d+\-.]*:/i.test(trimmed)) {
    return /^https?:\/\//i.test(trimmed)
  }
  return true
}

const isJpgTitleImageSrc = (val: string) => {
  if (!isSafeMediaSrc(val)) return false
  return /\.jpg(?:[?#]|$)/i.test(val.trim())
}

const safeUrlSchema = z.string().refine(isSafeUrl, 'Unsafe URL protocol or protocol-relative URL')

const createBaseSchema = () => z.object({
  title: z.string(),
  description: z.string()
})

const createButtonSchema = () => z.object({
  label: z.string(),
  icon: z.string().optional(),
  to: safeUrlSchema.optional(),
  color: z.enum(['primary', 'secondary', 'neutral', 'success', 'warning', 'error', 'info']).optional(),
  size: z.enum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
  variant: z.enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link']).optional(),
  target: z.enum(['_blank', '_self']).optional()
})

const createImageSchema = () => z.object({
  src: z.string().editor({ input: 'media' }).refine(isSafeMediaSrc, 'Unsafe media URL'),
  alt: z.string()
})

const createAuthorSchema = () => z.object({
  name: z.string(),
  description: z.string().optional(),
  username: z.string().optional(),
  twitter: z.string().optional(),
  to: safeUrlSchema.optional(),
  avatar: createImageSchema().optional()
})

const createTestimonialSchema = () => z.object({
  quote: z.string(),
  author: createAuthorSchema()
})

export default defineContentConfig({
  collections: {
    index: defineCollection({
      type: 'page',
      source: 'index.yml',
      schema: z.object({
        hero: z.object({
          links: z.array(createButtonSchema()),
          images: z.array(createImageSchema()).optional()
        }),
        about: createBaseSchema(),
        experience: createBaseSchema().extend({
          items: z.array(z.object({
            date: z.string(),
            position: z.string(),
            company: z.object({
              name: z.string(),
              url: safeUrlSchema,
              color: z.string(),
              darkColor: z.string().optional()
            })
          }))
        }),
        testimonials: z.array(createTestimonialSchema()),
        blog: createBaseSchema(),
        faq: createBaseSchema().extend({
          categories: z.array(
            z.object({
              title: z.string().nonempty(),
              questions: z.array(
                z.object({
                  label: z.string().nonempty(),
                  content: z.string().nonempty()
                })
              )
            }))
        })
      })
    }),
    projects: defineCollection({
      type: 'data',
      source: 'projects/*.yml',
      schema: z.object({
        slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase kebab-case'),
        title: z.string().nonempty(),
        description: z.string().nonempty(),
        summary: z.array(z.string().nonempty()).min(1),
        image: z.string().nonempty().editor({ input: 'media' }).refine(isJpgTitleImageSrc, 'Title image must be a valid .jpg URL'),
        technologies: z.array(z.string().nonempty()).min(1),
        tags: z.array(z.string()),
        githubRepos: z.array(z.object({
          label: z.string().nonempty(),
          url: safeUrlSchema
        })).optional(),
        websiteUrl: safeUrlSchema.optional(),
        playStoreUrl: safeUrlSchema.optional(),
        url: safeUrlSchema.optional(),
        date: z.string(),
        sortOrder: z.number().optional()
      })
    }),
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        minRead: z.number(),
        date: z.date(),
        image: z.string().nonempty().editor({ input: 'media' }).refine(isJpgTitleImageSrc, 'Title image must be a valid .jpg URL'),
        author: createAuthorSchema()
      })
    }),
    pages: defineCollection({
      type: 'page',
      source: [
        { include: 'projects.yml' },
        { include: 'blog.yml' }
      ],
      schema: z.object({
        links: z.array(createButtonSchema()).optional()
      })
    }),
    about: defineCollection({
      type: 'page',
      source: 'about.yml',
      schema: z.object({
        content: z.string(),
        images: z.array(createImageSchema()).optional()
      })
    })
  }
})
