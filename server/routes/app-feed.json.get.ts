import { queryCollection } from '@nuxt/content/server'
import { inferBlogTags, minimarkToHtml, resolveAbsoluteUrl } from '../utils/appFeed'

const SITE_ORIGIN = 'https://aghiljose.com'

export default defineEventHandler(async (event) => {
  const [rawPosts, rawProjects, indexDoc] = await Promise.all([
    queryCollection(event, 'blog').order('date', 'DESC').all(),
    queryCollection(event, 'projects').all(),
    queryCollection(event, 'index').first()
  ])

  const posts = rawPosts.map((post) => {
    const path = post.path || '/'
    const slug = path.replace(/^\/blog\/?/, '').replace(/\/+$/, '')
    const dateValue = post.date ? new Date(post.date).toISOString().slice(0, 10) : ''
    const title = post.title || ''
    const description = post.description || ''

    return {
      id: slug || path,
      slug,
      title,
      description,
      date: dateValue,
      minRead: typeof post.minRead === 'number' && post.minRead > 0 ? post.minRead : 3,
      image: resolveAbsoluteUrl(post.image, SITE_ORIGIN),
      url: resolveAbsoluteUrl(path, SITE_ORIGIN),
      tags: inferBlogTags(title, description),
      html: minimarkToHtml(post.body, SITE_ORIGIN)
    }
  })

  const projects = [...rawProjects]
    .sort((a, b) => {
      const orderDiff = (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
      if (orderDiff !== 0) {
        return orderDiff
      }
      const dateDiff = (b.date || '').localeCompare(a.date || '')
      if (dateDiff !== 0) {
        return dateDiff
      }
      return (a.title || '').localeCompare(b.title || '')
    })
    .map(project => ({
      title: project.title,
      description: project.description,
      image: resolveAbsoluteUrl(project.image, SITE_ORIGIN),
      url: project.url ? resolveAbsoluteUrl(project.url, SITE_ORIGIN) : null,
      tags: Array.isArray(project.tags) ? project.tags : [],
      date: project.date || ''
    }))

  const experience = Array.isArray(indexDoc?.experience?.items)
    ? indexDoc.experience.items.map(item => ({
        position: item.position || '',
        company: item.company?.name || '',
        date: item.date || '',
        url: item.company?.url ? resolveAbsoluteUrl(item.company.url, SITE_ORIGIN) : ''
      }))
    : []

  setHeader(event, 'Content-Type', 'application/json; charset=utf-8')

  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    author: {
      name: 'Aghil Jose',
      email: 'career@aghiljose.com',
      bookingUrl: 'https://cal.com/aghiljosecareer/15min',
      bookingOptions: [
        {
          minutes: 15,
          label: '15 min',
          subtitle: 'Quick intro & chat',
          url: 'https://cal.com/aghiljosecareer/15min'
        },
        {
          minutes: 30,
          label: '30 min',
          subtitle: 'Role discussion & technical chat',
          url: 'https://cal.com/aghiljosecareer/30min'
        },
        {
          minutes: 60,
          label: '60 min',
          subtitle: 'Deep dive, architecture or mentoring',
          url: 'https://cal.com/aghiljosecareer/60min'
        }
      ],
      websiteUrl: SITE_ORIGIN,
      photographyUrl: 'https://photography.aghiljose.com',
      privacyPolicyUrl: 'https://photography.aghiljose.com/tech-blogger-privacy-policy/',
      githubUrl: 'https://github.com/aghiljv',
      linkedinUrl: 'https://www.linkedin.com/in/aghil-jose/',
      mediumUrl: 'https://medium.com/@aghiljv'
    },
    experience,
    posts,
    projects
  }
})
