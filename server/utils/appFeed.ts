const DEFAULT_ORIGIN = 'https://aghiljose.com'

const ALLOWED_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'p', 'br', 'hr',
  'strong', 'b', 'em', 'i', 'u', 's', 'del',
  'code', 'pre', 'blockquote',
  'ul', 'ol', 'li',
  'a', 'img',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'figure', 'figcaption',
  'span', 'div'
])

const VOID_TAGS = new Set(['br', 'hr', 'img'])

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll('\'', '&#39;')
}

export function resolveAbsoluteUrl(
  pathOrUrl: string | undefined | null,
  origin: string = DEFAULT_ORIGIN
): string {
  const trimmed = (pathOrUrl ?? '').trim()
  if (!trimmed || trimmed.startsWith('//')) {
    return ''
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed
  }
  if (/^[a-z][a-z\d+\-.]*:/i.test(trimmed)) {
    return ''
  }
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  return `${origin.replace(/\/+$/, '')}${normalizedPath}`
}

function serializeMinimarkNode(node: unknown, origin: string): string {
  if (typeof node === 'string') {
    return escapeHtml(node)
  }
  if (!Array.isArray(node) || node.length === 0) {
    return ''
  }

  const [rawTag, rawProps, ...children] = node
  if (typeof rawTag !== 'string') {
    return children.map(child => serializeMinimarkNode(child, origin)).join('')
  }

  const tag = rawTag.toLowerCase()
  const props = rawProps && typeof rawProps === 'object' && !Array.isArray(rawProps)
    ? rawProps as Record<string, unknown>
    : {}

  if (!ALLOWED_TAGS.has(tag)) {
    return children.map(child => serializeMinimarkNode(child, origin)).join('')
  }

  const attrs: string[] = []
  if (tag === 'a') {
    const rawHref = typeof props.href === 'string' ? props.href : ''
    const resolvedHref = /^mailto:/i.test(rawHref.trim())
      ? rawHref.trim()
      : resolveAbsoluteUrl(rawHref, origin)
    if (resolvedHref) {
      attrs.push(`href="${escapeHtml(resolvedHref)}"`)
    }
  } else if (tag === 'img') {
    const rawSrc = typeof props.src === 'string' ? props.src : ''
    const resolvedSrc = resolveAbsoluteUrl(rawSrc, origin)
    if (!resolvedSrc) {
      return ''
    }
    attrs.push(`src="${escapeHtml(resolvedSrc)}"`)
    if (typeof props.alt === 'string' && props.alt.trim()) {
      attrs.push(`alt="${escapeHtml(props.alt.trim())}"`)
    }
  } else if (tag === 'code') {
    const cls = typeof props.className === 'string'
      ? props.className
      : Array.isArray(props.className)
        ? props.className.filter((item): item is string => typeof item === 'string').join(' ')
        : ''
    if (cls.trim()) {
      attrs.push(`class="${escapeHtml(cls.trim())}"`)
    }
  }

  const attrStr = attrs.length > 0 ? ` ${attrs.join(' ')}` : ''
  if (VOID_TAGS.has(tag)) {
    return `<${tag}${attrStr}>`
  }

  const inner = children.map(child => serializeMinimarkNode(child, origin)).join('')
  return `<${tag}${attrStr}>${inner}</${tag}>`
}

export function minimarkToHtml(body: unknown, origin: string = DEFAULT_ORIGIN): string {
  if (!body || typeof body !== 'object') {
    return ''
  }
  const value = (body as { value?: unknown }).value
  if (!Array.isArray(value)) {
    return ''
  }
  return value.map(node => serializeMinimarkNode(node, origin)).join('\n')
}

interface TagRule {
  tag: string
  pattern: RegExp
}

const TAG_RULES: TagRule[] = [
  {
    tag: 'Autonomous Vehicles',
    pattern: /\b(autonomous|self[- ]driving|adas|lidar|sensor fusion|virtual test drive|digital twins?)\b/i
  },
  {
    tag: 'AI & ML',
    pattern: /\b(ai|machine vision|computer vision|natural language|nlp|ambient intelligence|brain computer|edge ai)\b/i
  },
  {
    tag: '3D & Graphics',
    pattern: /\b(unity|unreal|ray[- ]tracing|shaders?|physics engine|augmented reality|virtual reality|mixed reality|extended reality|game engine|point cloud|fluid dynamics)\b/i
  },
  {
    tag: 'Testing & QA',
    pattern: /\b(testing|unit test|e2e|bugs?|best practices|processes for better software)\b/i
  },
  {
    tag: 'Web & Mobile',
    pattern: /\b(javascript|front[- ]end|browser|micro frontend|seo|search engine|pwa|progressive web|webassembly|hybrid mobile|ux|user experience|semantic web|full stack)\b/i
  },
  {
    tag: 'Security & Cloud',
    pattern: /\b(cybersecurity|cryptography|blockchain|decentralized|serverless|edge computing|quantum|mongodb|iot|internet of things|internet of behaviours|smart home|cyber-physical|industry 4)\b/i
  },
  {
    tag: 'Architecture',
    pattern: /\b(solid|design pattern|mathematics|git|robotic process|architecture)\b/i
  }
]

export function inferBlogTags(title: string, description: string): string[] {
  const haystack = `${title} ${description}`
  const matched: string[] = []
  for (const rule of TAG_RULES) {
    if (rule.pattern.test(haystack)) {
      matched.push(rule.tag)
      if (matched.length === 2) {
        break
      }
    }
  }
  return matched.length > 0 ? matched : ['Engineering']
}
