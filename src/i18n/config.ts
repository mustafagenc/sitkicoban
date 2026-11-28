export const LOCALES = ['tr', 'en', 'ar'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'tr'

export const dir = (l: Locale): 'ltr' | 'rtl' => (l === 'ar' ? 'rtl' : 'ltr')

export type PageKey =
  | 'home'
  | 'eserler'
  | 'kitaplar'
  | 'yazilar'
  | 'videolar'
  | 'hayati'
  | 'iletisim'
  | 'aydinlatma'
  | 'telif'
  | 'bulten'
  | 'bultenOnay'

export const ROUTES: Record<PageKey, Record<Locale, string>> = {
  home: { tr: '', en: '', ar: '' },
  eserler: { tr: 'eserler', en: 'works', ar: 'works' },
  kitaplar: { tr: 'kitaplar', en: 'books', ar: 'books' },
  yazilar: { tr: 'yazilar', en: 'writings', ar: 'writings' },
  videolar: { tr: 'videolar', en: 'videos', ar: 'videos' },
  hayati: { tr: 'hayati', en: 'biography', ar: 'biography' },
  iletisim: { tr: 'iletisim', en: 'contact', ar: 'contact' },
  aydinlatma: { tr: 'iletisim/aydinlatma', en: 'contact/privacy', ar: 'contact/privacy' },
  telif: { tr: 'iletisim/telif-haklari', en: 'contact/copyright', ar: 'contact/copyright' },
  bulten: { tr: 'bulten', en: 'newsletter', ar: 'newsletter' },
  bultenOnay: { tr: 'bulten/onay', en: 'newsletter/confirm', ar: 'newsletter/confirm' },
}

const SLUG_RE = /^[a-z0-9-]+$/

export const isLocale = (s: string): s is Locale => (LOCALES as readonly string[]).includes(s)

const keyFor = (segment: string, l: Locale): PageKey | null =>
  (Object.keys(ROUTES) as PageKey[]).find((k) => ROUTES[k][l] === segment) ?? null

/** Public URL path for a page in a locale (default locale has no prefix). */
export function localizedPath(key: PageKey, l: Locale): string {
  const seg = ROUTES[key][l]
  const prefix = l === DEFAULT_LOCALE ? '' : `/${l}`
  return `${prefix}/${seg}`.replace(/\/$/, '') || '/'
}

/** Public URL path of a single writing. */
export function yaziPath(slug: string, l: Locale): string {
  return `${localizedPath('yazilar', l)}/${slug}`
}

/** Public URL path of a single calligraphy work. */
export function eserPath(slug: string, l: Locale): string {
  return `${localizedPath('eserler', l)}/${slug}`
}

export type Resolved =
  | { locale: Locale; key: PageKey }
  | { locale: Locale; key: 'yazi' | 'eser'; slug: string }
  | { redirect: string }

/**
 * Matches the segments against pages and detail routes (writings and works). A default-locale
 * prefix (`/tr/...`) is only valid as a redirect to the bare canonical path.
 */
function match(segments: string[], l: Locale, prefixed: boolean): Resolved | null {
  const joined = segments.join('/')
  const key = keyFor(joined, l)
  const detailKey =
    segments.length === 2 && SLUG_RE.test(segments[1])
      ? segments[0] === ROUTES.yazilar[l]
        ? ('yazi' as const)
        : segments[0] === ROUTES.eserler[l]
          ? ('eser' as const)
          : null
      : null
  const slug = detailKey ? segments[1] : null
  if (!key && !detailKey) return null
  if (prefixed && l === DEFAULT_LOCALE) {
    return {
      redirect: key ? localizedPath(key, l) : detailKey === 'yazi' ? yaziPath(slug!, l) : eserPath(slug!, l),
    }
  }
  return key ? { locale: l, key } : { locale: l, key: detailKey!, slug: slug! }
}

/**
 * Maps a public pathname to its page, a canonical redirect, or null (404).
 * Trailing slashes are ignored.
 */
export function resolvePath(pathname: string): Resolved | null {
  const parts = pathname.split('/').filter(Boolean)
  const first = parts[0]
  if (first && isLocale(first)) return match(parts.slice(1), first, true)
  return match(parts, DEFAULT_LOCALE, false)
}

/** Internal (rewrite target) route of a resolved page. */
export function internalPath(r: { locale: Locale; key: PageKey | 'yazi' | 'eser'; slug?: string }): string {
  if (r.key === 'yazi') return `/${r.locale}/yazilar/${r.slug}`
  if (r.key === 'eser') return `/${r.locale}/eserler/${r.slug}`
  if (r.key === 'home') return `/${r.locale}`
  if (r.key === 'aydinlatma') return `/${r.locale}/iletisim/aydinlatma`
  if (r.key === 'telif') return `/${r.locale}/iletisim/telif`
  if (r.key === 'bultenOnay') return `/${r.locale}/bulten/onay`
  return `/${r.locale}/${r.key}`
}
