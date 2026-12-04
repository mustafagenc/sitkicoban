import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ContactForm } from '@/components/ContactForm'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { isLocale, localizedPath } from '@/i18n/config'
import { getIletisim, getSiteAyarlari, getUi } from '@/lib/data'

import '../../styles/iletisim.css'
import { sayfaMeta } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [ui, iletisim] = await Promise.all([getUi(locale), getIletisim(locale)])
  return sayfaMeta({ locale, yol: (l) => localizedPath('iletisim', l), baslik: ui.navIletisim, aciklama: iletisim.aciklama })
}

export default async function IletisimPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const [ui, ayarlar, iletisim] = await Promise.all([getUi(locale), getSiteAyarlari(locale), getIletisim(locale)])
  const m = iletisim.metinler ?? {}
  const maddeler = iletisim.maddeler ?? []
  const konular = (iletisim.konular ?? []).map((k) => ({ ad: k.ad, anahtar: k.anahtar }))

  return (
    <>
      <Header locale={locale} ui={ui} activeKey="iletisim" />
      <div className="page-head wrap">
        <div className="orn">❖</div>
        <h1>{ui.navIletisim}</h1>
        {iletisim.aciklama && <p>{iletisim.aciklama}</p>}
      </div>
      <main className="wrap iletisim">
        <div className="contact">
          <aside className="side">
            <h2>{m.iletisimNeIcin}</h2>
            {m.iletisimNot && <p>{m.iletisimNot}</p>}
            {maddeler.length > 0 && (
              <ul className="topics">
                {maddeler.map((m, i) => (
                  <li key={m.id ?? i}>
                    <span className="ic" aria-hidden="true">
                      ❖
                    </span>
                    <div>
                      <b>{m.baslik}</b>
                      <span>{m.metin}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <div className="social">
              {ayarlar.instagram && (
                <a href={ayarlar.instagram} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
                  </svg>
                  Instagram
                </a>
              )}
              {ayarlar.facebook && (
                <a href={ayarlar.facebook} target="_blank" rel="noopener">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14.5 21v-7.5h2.6l.4-3.2h-3V8.4c0-.9.3-1.6 1.6-1.6h1.6V4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.4H8.9v3.2h2.6V21" />
                  </svg>
                  Facebook
                </a>
              )}
              {ayarlar.youtube && (
                <a href={ayarlar.youtube} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                    <path d="M10.2 9.4v5.2l4.5-2.6z" fill="currentColor" />
                  </svg>
                  YouTube
                </a>
              )}
              {ayarlar.pinterest && (
                <a href={ayarlar.pinterest} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.988c0 5.079 3.163 9.426 7.627 11.196-.105-.949-.2-2.406.042-3.442.219-.938 1.407-5.963 1.407-5.963s-.359-.719-.359-1.782c0-1.669.967-2.916 2.171-2.916 1.024 0 1.518.769 1.518 1.69 0 1.03-.656 2.57-.994 3.996-.283 1.195.6 2.17 1.777 2.17 2.133 0 3.772-2.25 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.413 0-5.418 2.56-5.418 5.204 0 1.031.397 2.138.893 2.74a.36.36 0 0 1 .083.345c-.091.38-.294 1.195-.334 1.362-.053.22-.174.266-.401.16-1.49-.694-2.42-2.875-2.42-4.624 0-3.764 2.735-7.22 7.882-7.22 4.14 0 7.36 2.95 7.36 6.89 0 4.11-2.59 7.42-6.19 7.42-1.21 0-2.35-.63-2.74-1.38l-.75 2.86c-.27 1.04-1 2.34-1.49 3.14A12.006 12.006 0 1 0 12.017 0z" />
                  </svg>
                  Pinterest
                </a>
              )}
              {ayarlar.eposta && (
                <a href={`mailto:${ayarlar.eposta}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3.5 6l8.5 7 8.5-7" />
                  </svg>
                  {m.iletisimEposta}
                </a>
              )}
            </div>
          </aside>

          <ContactForm
            m={m}
            locale={locale}
            konular={konular}
            aydinlatmaHref={localizedPath('aydinlatma', locale)}
          />
        </div>
      </main>
      <Footer locale={locale} ui={ui} ayarlar={ayarlar} />
    </>
  )
}
