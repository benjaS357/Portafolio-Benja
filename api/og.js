import fs from 'node:fs'
import path from 'node:path'

// ============================================
// Vercel Serverless Function — Open Graph dinámico para "/" y "/proyecto/:id"
// Devuelve el index.html real de la SPA con las meta tags Open Graph y Twitter
// personalizadas (título, descripción e imagen del proyecto o del portafolio)
// para que WhatsApp, LinkedIn, X, Telegram, Discord, etc. muestren una tarjeta
// rica y al abrir el enlace cargue directamente el proyecto en la app Vue.
// ============================================

const DEFAULT_TITLE = 'MastersLogic — Benjamín Velazco · Full Stack, Automatización & IA'
const DEFAULT_DESC = 'Portafolio de Benjamín Velazco (MastersLogic). Desarrollo Full Stack, automatización empresarial (n8n), integraciones SAP Business One, agentes de IA y software a medida.'

let cachedIndexHtml = null
let cachedLocalProjects = null

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function truncate(text = '', max = 200) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, max - 1).trimEnd()}…`
}

function slugify(value = '') {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function getOrigin(req) {
  const protoHeader = req.headers['x-forwarded-proto'] || 'https'
  const proto = String(protoHeader).split(',')[0].trim() || 'https'
  const hostHeader = req.headers['x-forwarded-host'] || req.headers.host || ''
  const host = String(hostHeader).split(',')[0].trim()
  if (host) return `${proto}://${host}`

  const fromEnv = (process.env.VITE_SITE_URL || '').trim()
  if (fromEnv) return fromEnv.replace(/\/+$/, '')

  const vercelUrl = (process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || '').trim()
  return vercelUrl ? `https://${vercelUrl}` : ''
}

function localizeMediaUrl(url = '') {
  return String(url || '')
    .replace('https://1000.masterslogic.com/media/', '/media/')
    .replace('http://1000.masterslogic.com/media/', '/media/')
    .replace('https://masterslogic.com/media/', '/media/')
    .replace('http://127.0.0.1:8000/media/', '/media/')
}

function resolveAbsoluteImage(imageUrl, origin) {
  const raw = localizeMediaUrl(imageUrl).trim()
  if (!raw) return null
  if (/^https?:\/\//i.test(raw)) return raw
  const normalizedPath = raw.startsWith('/') ? raw : `/${raw}`
  const encodedPath = encodeURI(normalizedPath)
  return origin ? `${origin}${encodedPath}` : encodedPath
}

function guessImageMime(url = '') {
  const clean = String(url).split('?')[0].toLowerCase()
  if (clean.endsWith('.jpg') || clean.endsWith('.jpeg')) return 'image/jpeg'
  if (clean.endsWith('.webp')) return 'image/webp'
  if (clean.endsWith('.gif')) return 'image/gif'
  return 'image/png'
}

function readJsonSafe(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback
    return JSON.parse(fs.readFileSync(filePath, 'utf8'))
  } catch {
    return fallback
  }
}

function getLocalProjects() {
  if (cachedLocalProjects) return cachedLocalProjects
  const root = process.cwd()
  const base = readJsonSafe(path.join(root, 'src', 'data', 'proyectos.json'), [])
  const edits = readJsonSafe(path.join(root, 'public', 'data', 'proyectos-edit.json'), [])

  const list = Array.isArray(base) ? base.map(p => ({ ...p })) : []
  const byId = new Map(list.map(p => [String(p.id), p]))

  if (Array.isArray(edits)) {
    for (const e of edits) {
      if (!e || e.id == null) continue
      const existing = byId.get(String(e.id))
      if (existing) Object.assign(existing, e)
      else {
        const copy = { ...e }
        list.push(copy)
        byId.set(String(copy.id), copy)
      }
    }
  }

  cachedLocalProjects = list.filter(p => !p._eliminado && !p.hidden)
  return cachedLocalProjects
}

async function fetchProjectFromSupabase(id) {
  const supabaseUrl = (process.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '')
  const supabaseKey = (process.env.VITE_SUPABASE_ANON_KEY || '').trim()
  if (!supabaseUrl || !supabaseKey || !id) return null

  try {
    const endpoint = `${supabaseUrl}/rest/v1/projects?id=eq.${encodeURIComponent(id)}&select=id,title,short_description,description,image_url,category,tech_stack,hidden&limit=1`
    const res = await fetch(endpoint, {
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`
      },
      signal: AbortSignal.timeout(2500)
    })
    if (!res.ok) return null
    const rows = await res.json()
    const row = Array.isArray(rows) ? rows[0] : null
    if (!row || row.hidden) return null
    return row
  } catch {
    return null
  }
}

async function findProject(rawId) {
  if (!rawId) return null
  const needle = String(rawId).trim()
  if (!needle) return null

  const localList = getLocalProjects()
  const byExactId = localList.find(p => String(p.id) === needle)
  if (byExactId) return byExactId

  const needleSlug = slugify(needle)
  const bySlug = localList.find(p => slugify(p.title) === needleSlug)
  if (bySlug) return bySlug

  return fetchProjectFromSupabase(needle)
}

async function loadIndexHtml(origin) {
  if (cachedIndexHtml) return cachedIndexHtml

  const distPath = path.join(process.cwd(), 'dist', 'index.html')
  if (fs.existsSync(distPath)) {
    cachedIndexHtml = fs.readFileSync(distPath, 'utf8')
    return cachedIndexHtml
  }

  if (origin) {
    try {
      const res = await fetch(`${origin}/index.html`, { signal: AbortSignal.timeout(3000) })
      if (res.ok) {
        cachedIndexHtml = await res.text()
        return cachedIndexHtml
      }
    } catch { /* fallback below */ }
  }

  return null
}

function replaceMetaContent(html, attrName, attrValue, newContent) {
  const escapedAttr = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const safeVal = escapeHtml(newContent)
  const pattern = new RegExp(
    `(<meta\\s+[^>]*${attrName}=["']${escapedAttr}["'][^>]*content=["'])([^"']*)(["'][^>]*>)`,
    'i'
  )
  if (pattern.test(html)) {
    return html.replace(pattern, (_m, p1, _old, p3) => `${p1}${safeVal}${p3}`)
  }
  const tag = `<meta ${attrName}="${attrValue}" content="${safeVal}" />`
  return html.replace(/<\/head>/i, () => `    ${tag}\n  </head>`)
}

function removeMetaTag(html, attrName, attrValue) {
  const escapedAttr = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(`\\s*<meta\\s+[^>]*${attrName}=["']${escapedAttr}["'][^>]*>\\r?\\n?`, 'gi')
  return html.replace(pattern, '\n')
}

function injectCanonical(html, url) {
  if (!url) return html
  const safeUrl = escapeHtml(url)
  const pattern = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i
  const tag = `<link rel="canonical" href="${safeUrl}" />`
  if (pattern.test(html)) {
    return html.replace(pattern, () => tag)
  }
  return html.replace(/<\/head>/i, () => `    ${tag}\n  </head>`)
}

function buildFallbackHtml(meta) {
  const e = escapeHtml
  const dimTags = meta.isDefaultImage
    ? `\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`
    : ''
  return `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>${e(meta.title)}</title>
    <meta name="description" content="${e(meta.description)}" />
    <link rel="canonical" href="${e(meta.url)}" />
    <meta property="og:type" content="${e(meta.type)}" />
    <meta property="og:site_name" content="MastersLogic" />
    <meta property="og:url" content="${e(meta.url)}" />
    <meta property="og:title" content="${e(meta.title)}" />
    <meta property="og:description" content="${e(meta.description)}" />
    <meta property="og:image" content="${e(meta.image)}" />
    <meta property="og:image:secure_url" content="${e(meta.image)}" />
    <meta property="og:image:type" content="${e(meta.imageType)}" />${dimTags}
    <meta property="og:image:alt" content="${e(meta.imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${e(meta.title)}" />
    <meta name="twitter:description" content="${e(meta.description)}" />
    <meta name="twitter:image" content="${e(meta.image)}" />
    <meta name="twitter:image:alt" content="${e(meta.imageAlt)}" />
  </head>
  <body></body>
</html>`
}

export default async function handler(req, res) {
  const origin = getOrigin(req)
  const rawId = req.query?.id || req.query?.proyecto || ''
  const project = rawId ? await findProject(rawId) : null

  const defaultImage = origin ? `${origin}/og-image.png` : '/og-image.png'
  const projectImage = project ? resolveAbsoluteImage(project.image_url, origin) : null
  const finalImage = projectImage || defaultImage
  const isDefaultImage = !projectImage

  const stackPreview = Array.isArray(project?.tech_stack) && project.tech_stack.length
    ? ` · ${project.tech_stack.slice(0, 4).join(', ')}`
    : ''

  const meta = project
    ? {
        type: 'article',
        title: `${project.title} — MastersLogic`,
        description: truncate(
          (project.short_description || project.description || DEFAULT_DESC) +
          (project.short_description && stackPreview ? stackPreview : ''),
          200
        ),
        url: origin
          ? `${origin}/proyecto/${encodeURIComponent(String(project.id))}`
          : `/proyecto/${encodeURIComponent(String(project.id))}`,
        image: finalImage,
        imageType: isDefaultImage ? 'image/png' : guessImageMime(finalImage),
        imageAlt: `${project.title} — Benjamín Velazco (MastersLogic)`,
        isDefaultImage
      }
    : {
        type: 'website',
        title: DEFAULT_TITLE,
        description: DEFAULT_DESC,
        url: origin ? `${origin}/` : '/',
        image: defaultImage,
        imageType: 'image/png',
        imageAlt: DEFAULT_TITLE,
        isDefaultImage: true
      }

  const baseHtml = await loadIndexHtml(origin)
  let html

  if (!baseHtml) {
    html = buildFallbackHtml(meta)
  } else {
    html = baseHtml
    html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(meta.title)}</title>`)
    html = injectCanonical(html, meta.url)
    html = replaceMetaContent(html, 'name', 'description', meta.description)
    html = replaceMetaContent(html, 'property', 'og:type', meta.type)
    html = replaceMetaContent(html, 'property', 'og:url', meta.url)
    html = replaceMetaContent(html, 'property', 'og:title', meta.title)
    html = replaceMetaContent(html, 'property', 'og:description', meta.description)
    html = replaceMetaContent(html, 'property', 'og:image', meta.image)
    html = replaceMetaContent(html, 'property', 'og:image:secure_url', meta.image)
    html = replaceMetaContent(html, 'property', 'og:image:type', meta.imageType)
    html = replaceMetaContent(html, 'property', 'og:image:alt', meta.imageAlt)

    if (!meta.isDefaultImage) {
      // Si es captura propia del proyecto, quitamos las dimensiones fijas de og-image.png
      html = removeMetaTag(html, 'property', 'og:image:width')
      html = removeMetaTag(html, 'property', 'og:image:height')
    }

    html = replaceMetaContent(html, 'name', 'twitter:card', 'summary_large_image')
    html = replaceMetaContent(html, 'name', 'twitter:title', meta.title)
    html = replaceMetaContent(html, 'name', 'twitter:description', meta.description)
    html = replaceMetaContent(html, 'name', 'twitter:image', meta.image)
    html = replaceMetaContent(html, 'name', 'twitter:image:alt', meta.imageAlt)
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400')
  return res.status(200).send(html)
}
