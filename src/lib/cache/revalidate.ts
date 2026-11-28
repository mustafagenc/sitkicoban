import { revalidateTag } from 'next/cache'
import { after } from 'next/server'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

import { LOCALES, eserPath, localizedPath, yaziPath, type PageKey } from '@/i18n/config'

import { siteUrl } from '@/lib/site'

import { TAGS_BY_SOURCE, yorumTag, type Tag } from './tags'

export { yorumTag }

const ALL_PAGES: PageKey[] = [
  'home',
  'eserler',
  'kitaplar',
  'yazilar',
  'videolar',
  'hayati',
  'iletisim',
  'aydinlatma',
  'telif',
  'bulten',
  'bultenOnay',
]

export const PAGES_BY_TAG: Record<Tag, PageKey[]> = {
  eserler: ['eserler', 'home'], // ana sayfa eser seçkisi
  kitaplar: ['kitaplar', 'yazilar', 'home'], // yazı listesi ilgili kitap adlarını (?kitap= süzgeci) gösterir
  anasayfa: ['home', 'hayati'], // hayatı sayfası da getAnasayfa() okur
  ayarlar: ALL_PAGES,
  ui: ALL_PAGES,
  turler: ['eserler', 'home'],
  media: ALL_PAGES,
  dersler: ['home'],
  yazilar: ['yazilar', 'home', 'kitaplar'],
  hayati: ['hayati', 'home'],
  videolar: ['videolar', 'home'],
  videoMetinleri: ['videolar', 'home'],
  iletisim: ['iletisim', 'aydinlatma', 'telif'],
  bulten: ALL_PAGES, // alt bilgideki "Bülten" bağlantısı her sayfada; ana sayfada bülten şeridi
  // Yorumlar ve metinleri yalnızca yazı detay sayfalarında (YAZI_DETAIL_TAGS); liste sayfası yok.
  yorumlar: [],
  yorumMetinleri: [],
}

/**
 * Tags whose data `/llms.txt` renders: home description, biography summary and teachers, books, lessons,
 * script types and writings (getAnasayfa, getHayati, getHocalar, getKitaplar, getDersler, getYaziTurleri, getYazilar).
 */
export const LLMS_TAGS: Tag[] = ['anasayfa', 'yazilar', 'media', 'kitaplar', 'hayati', 'dersler', 'turler']

/** Tags whose data `/llms-full.txt` renders: everything in `/llms.txt` plus works, videos, writing bodies, site settings. */
export const LLMS_FULL_TAGS: Tag[] = [...LLMS_TAGS, 'eserler', 'videolar', 'ayarlar']

/** Tags whose data `/ajan.json` (WebMCP tools) renders: works, books, writings, lessons, settings. */
export const AJAN_TAGS: Tag[] = ['eserler', 'turler', 'media', 'kitaplar', 'yazilar', 'dersler', 'ayarlar']

/** Tags whose data `/sitemap.xml` renders: published writing slugs/covers, works, books, portrait. */
export const SITEMAP_TAGS: Tag[] = ['yazilar', 'eserler', 'turler', 'kitaplar', 'hayati', 'media']

/** Public paths that render data behind the given tags (deduplicated). */
export function pathsForTags(tags: Tag[]): string[] {
  const paths = new Set<string>()
  for (const tag of tags) {
    for (const page of PAGES_BY_TAG[tag]) {
      for (const locale of LOCALES) paths.add(localizedPath(page, locale))
    }
  }
  return [...paths]
}

/**
 * Tag paths plus yazı and eser detail pages: for `yazilar` / `eserler`, the changed doc's current and
 * previous slug, plus every slug in `publishedSlugs` / `eserSlugs`.
 */
export function pathsForChange(
  source: string,
  doc?: { slug?: unknown } | null,
  previousDoc?: { slug?: unknown } | null,
  publishedSlugs: string[] = [],
  eserSlugs: string[] = [],
): string[] {
  const paths = new Set(pathsForTags(TAGS_BY_SOURCE[source] ?? []))
  // Site haritası yazı ve eser adreslerini, ayrıca eser/kitap/portre/yazı kapak görsellerini listeler.
  if ((TAGS_BY_SOURCE[source] ?? []).some((t) => SITEMAP_TAGS.includes(t))) paths.add('/sitemap.xml')
  if ((TAGS_BY_SOURCE[source] ?? []).some((t) => LLMS_TAGS.includes(t))) paths.add('/llms.txt')
  if ((TAGS_BY_SOURCE[source] ?? []).some((t) => LLMS_FULL_TAGS.includes(t))) paths.add('/llms-full.txt')
  if ((TAGS_BY_SOURCE[source] ?? []).some((t) => AJAN_TAGS.includes(t))) paths.add('/ajan.json')
  const ySlugs = [...publishedSlugs]
  if (source === 'yazilar') {
    for (const d of [doc, previousDoc]) if (typeof d?.slug === 'string' && d.slug) ySlugs.push(d.slug)
  }
  for (const slug of ySlugs) for (const locale of LOCALES) paths.add(yaziPath(slug, locale))

  const eSlugs = [...eserSlugs]
  if (source === 'eserler') {
    for (const d of [doc, previousDoc]) if (typeof d?.slug === 'string' && d.slug) eSlugs.push(d.slug)
  }
  for (const slug of eSlugs) for (const locale of LOCALES) paths.add(eserPath(slug, locale))
  return [...paths]
}

/**
 * Tags whose data every yazı detail page renders (layout, UI strings, images, posts/categories, related books,
 * footer newsletter link, comments and their texts). Comments are also tagged per yazı (`yorumTag`), and a
 * comment save invalidates only that tag, so `yorumlar` itself is never revalidated as a whole.
 */
export const YAZI_DETAIL_TAGS: Tag[] = ['ayarlar', 'ui', 'media', 'yazilar', 'kitaplar', 'bulten', 'yorumlar', 'yorumMetinleri']

/** Tags whose data every eser detail page (`/eserler/[slug]`) renders. */
export const ESER_DETAIL_TAGS: Tag[] = ['ayarlar', 'ui', 'media', 'eserler', 'turler', 'bulten']

/** Whether a save to this source changes data shown on every published yazı detail page. */
export function rendersYaziDetail(source: string): boolean {
  return (TAGS_BY_SOURCE[source] ?? []).some((t) => YAZI_DETAIL_TAGS.includes(t))
}

/** Whether a save to this source changes data shown on every eser detail page. */
export function rendersEserDetail(source: string): boolean {
  return (TAGS_BY_SOURCE[source] ?? []).some((t) => ESER_DETAIL_TAGS.includes(t))
}

/**
 * Published yazı slugs, read inside the save's own request/transaction (admin context, so the
 * DB is already awake). Never fails a save.
 */
async function publishedYaziSlugs(req: PayloadRequest | undefined): Promise<string[]> {
  if (!req?.payload?.collections?.yazilar) return []
  try {
    const res = await req.payload.find({
      collection: 'yazilar',
      where: { yayinda: { equals: true } },
      select: { slug: true },
      depth: 0,
      pagination: false,
      limit: 0,
      req,
    })
    return res.docs.map((d) => d.slug).filter((s): s is string => typeof s === 'string' && s.length > 0)
  } catch {
    return []
  }
}

/**
 * Eser slugs, read inside the save's own request/transaction when shared layout/UI/taxonomy tags change.
 * When saving a single `eserler` doc (`source === 'eserler'`), only that work's old/new slug needs warming
 * unless its neighbours in prev/next navigation changed; warming all works keeps prev/next titles fresh too.
 */
async function allEserSlugs(req: PayloadRequest | undefined): Promise<string[]> {
  if (!req?.payload?.collections?.eserler) return []
  try {
    const res = await req.payload.find({
      collection: 'eserler',
      select: { slug: true },
      depth: 0,
      pagination: false,
      limit: 0,
      req,
    })
    return res.docs.map((d) => d.slug).filter((s): s is string => typeof s === 'string' && s.length > 0)
  } catch {
    return []
  }
}

async function invalidate(
  source: string,
  req: PayloadRequest | undefined,
  doc?: { slug?: unknown } | null,
  previousDoc?: { slug?: unknown } | null,
): Promise<void> {
  const tags = TAGS_BY_SOURCE[source] ?? []
  for (const tag of tags) {
    try {
      // Immediate expiry: the warm-up fetch below must see fresh data.
      revalidateTag(tag, { expire: 0 })
    } catch {
      // Outside a Next request context (scripts, tests): nothing to invalidate.
    }
  }

  const published = rendersYaziDetail(source) ? await publishedYaziSlugs(req) : []
  const eserler = rendersEserDetail(source) ? await allEserSlugs(req) : []
  const paths = pathsForChange(source, doc, previousDoc, published, eserler)
  if (paths.length === 0) return

  // Ordering matters: the hook runs before Payload commits its DB transaction, and
  // revalidateTag only queues the invalidation until the route handler returns.
  // Warming now would read the old row and hit a still-valid cache. So defer the
  // warm-up until after the response (by then the commit is done and the pending
  // revalidates are applied).
  const warm = () => warmUp(paths)
  try {
    after(warm)
  } catch {
    // Outside a Next request context (scripts, tests): defer on the event loop instead.
    setTimeout(warm, 250)
  }
}

function warmUp(paths: string[]): void {
  console.log(`[yenile] ${paths.join(',')}`)

  const base = siteUrl()
  for (const path of paths) {
    // Fire-and-forget; must never fail a save.
    try {
      fetch(new URL(path, base).toString()).catch(() => {})
    } catch {
      // ignore
    }
  }
}

type YorumDoc = { durum?: unknown; yazi?: unknown } | null | undefined

const yaziIdOf = (v: unknown): number | string | null =>
  typeof v === 'number' || typeof v === 'string' ? v : v && typeof v === 'object' && 'id' in v ? (v as { id: number }).id : null

/** Whether a comment save changes public output: only approved comments are rendered. */
export function yorumGorunurDegisti(doc: YorumDoc, previousDoc?: YorumDoc): boolean {
  return doc?.durum === 'onaylandi' || previousDoc?.durum === 'onaylandi'
}

/**
 * Comment hooks: when an approved comment changes (approved, withdrawn, edited, deleted), invalidate only its
 * yazı's comment tag and warm that yazı's detail page in every locale (comments show in all languages).
 * New pending submissions and edits of unapproved comments touch nothing.
 */
export function yorumRevalidateHooks(): {
  afterChange: CollectionAfterChangeHook
  afterDelete: CollectionAfterDeleteHook
} {
  const run = async (req: PayloadRequest, docs: YorumDoc[]) => {
    const ids = [...new Set(docs.map((d) => yaziIdOf(d?.yazi)).filter((v): v is number | string => v !== null))]
    const paths = new Set<string>()
    for (const id of ids) {
      try {
        revalidateTag(yorumTag(id), { expire: 0 })
      } catch {
        // Outside a Next request context (scripts, tests): nothing to invalidate.
      }
      try {
        const yazi = await req.payload.findByID({ collection: 'yazilar', id, select: { slug: true }, depth: 0, req })
        if (typeof yazi?.slug === 'string' && yazi.slug) for (const l of LOCALES) paths.add(yaziPath(yazi.slug, l))
      } catch {
        // Yazı silinmiş: ısıtılacak sayfa yok.
      }
    }
    if (paths.size === 0) return
    const warm = () => warmUp([...paths])
    try {
      after(warm)
    } catch {
      setTimeout(warm, 250)
    }
  }
  return {
    afterChange: async ({ doc, previousDoc, context, req }) => {
      if (!context?.disableRevalidate && yorumGorunurDegisti(doc, previousDoc)) await run(req, [doc, previousDoc])
      return doc
    },
    afterDelete: async ({ doc, context, req }) => {
      if (!context?.disableRevalidate && yorumGorunurDegisti(doc)) await run(req, [doc])
      return doc
    },
  }
}

export function revalidateHooks(source: string): {
  afterChange: CollectionAfterChangeHook & GlobalAfterChangeHook
  afterDelete: CollectionAfterDeleteHook
} {
  return {
    afterChange: async ({ doc, previousDoc, context, req }) => {
      if (!context?.disableRevalidate) await invalidate(source, req, doc, previousDoc)
      return doc
    },
    afterDelete: async ({ doc, context, req }) => {
      if (!context?.disableRevalidate) await invalidate(source, req, doc)
      return doc
    },
  }
}
