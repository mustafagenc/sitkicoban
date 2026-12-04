import Link from 'next/link'
import { localizedPath } from '@/i18n/config'
import { pushHazir } from '@/lib/bulten/push'
import { getBulten } from '@/lib/data'

import { BildirimDaveti } from './BildirimDaveti'

import { CerezIzni } from './CerezIzni'
import { GoogleTag } from './GoogleTag'
import { navLinks } from './navLinks'
import { LOGO_SRC } from './logo'
import type { LayoutProps } from './types'

const CREDIT_NAME = 'Mustafa Genç'
const CREDIT_URL = 'https://mustafagenc.com'

/** "Tasarım ve geliştirme: Mustafa Genç" metnindeki adı bağlantıya çevirir. */
function Credit({ text }: { text: string }) {
  const i = text.indexOf(CREDIT_NAME)
  if (i < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <a href={CREDIT_URL} target="_blank" rel="noopener" lang="tr">
        {CREDIT_NAME}
      </a>
      {text.slice(i + CREDIT_NAME.length)}
    </>
  )
}

/**
 * Alt bilgi: imza, bağlantılar (sonda Bülten), sosyal medya, telif ve emeği geçen. Bülten bağlantısının metni
 * `bulten` global'inden okunur (önbellekli; `bulten` etiketi her sayfayı ısıtır).
 */
export async function Footer({ locale, ui, ayarlar }: Omit<LayoutProps, 'activeKey'>) {
  const m = (await getBulten(locale)).metinler ?? {}
  const bultenEtiket = m.altBilgiBaglanti
  // Bildirim daveti: VAPID anahtarları (derleme anında) ve davet metinleri girilmişse.
  const davet = pushHazir() && !!m.davetMetin && !!m.pushAc && !!m.davetSonra
  return (
    <footer>
      {ayarlar.gaOlcumKimligi && <GoogleTag id={ayarlar.gaOlcumKimligi} />}
      {davet && (
        <BildirimDaveti
          locale={locale}
          vapidKey={process.env.VAPID_PUBLIC_KEY!}
          bultenYolu={localizedPath('bulten', locale)}
          metin={m.davetMetin!}
          evet={m.pushAc!}
          sonra={m.davetSonra!}
          bekle={m.pushBekle ?? ''}
          acik={m.pushAcik ?? ''}
          hata={m.pushHata ?? ''}
        />
      )}
      <div className="wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO_SRC} alt="" />
        <div className="links">
          {navLinks(locale, ui).map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          {bultenEtiket && <Link href={localizedPath('bulten', locale)}>{bultenEtiket}</Link>}
        </div>
        <div className="side">
          <div className="social-ic">
            {ayarlar.instagram && (
              <a href={ayarlar.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
                </svg>
              </a>
            )}
            {ayarlar.facebook && (
              <a href={ayarlar.facebook} target="_blank" rel="noopener" aria-label="Facebook">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                >
                  <path d="M14.5 21v-7.5h2.6l.4-3.2h-3V8.4c0-.9.3-1.6 1.6-1.6h1.6V4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.4H8.9v3.2h2.6V21" />
                </svg>
              </a>
            )}
            {ayarlar.youtube && (
              <a href={ayarlar.youtube} target="_blank" rel="noopener" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                  <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                  <path d="M10.2 9.4v5.2l4.5-2.6z" fill="currentColor" />
                </svg>
              </a>
            )}
            {ayarlar.pinterest && (
              <a href={ayarlar.pinterest} target="_blank" rel="noopener" aria-label="Pinterest">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.988c0 5.079 3.163 9.426 7.627 11.196-.105-.949-.2-2.406.042-3.442.219-.938 1.407-5.963 1.407-5.963s-.359-.719-.359-1.782c0-1.669.967-2.916 2.171-2.916 1.024 0 1.518.769 1.518 1.69 0 1.03-.656 2.57-.994 3.996-.283 1.195.6 2.17 1.777 2.17 2.133 0 3.772-2.25 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.413 0-5.418 2.56-5.418 5.204 0 1.031.397 2.138.893 2.74a.36.36 0 0 1 .083.345c-.091.38-.294 1.195-.334 1.362-.053.22-.174.266-.401.16-1.49-.694-2.42-2.875-2.42-4.624 0-3.764 2.735-7.22 7.882-7.22 4.14 0 7.36 2.95 7.36 6.89 0 4.11-2.59 7.42-6.19 7.42-1.21 0-2.35-.63-2.74-1.38l-.75 2.86c-.27 1.04-1 2.34-1.49 3.14A12.006 12.006 0 1 0 12.017 0z" />
                </svg>
              </a>
            )}
          </div>
          <small className="telif">
            {/* Telif satırı, görsellerin kullanım koşullarına (JSON-LD `license`) bağlanır. */}
            <Link href={localizedPath('telif', locale)}>{ui.footerTelif}</Link>
            {/* Ölçüm kimliği girilmemişse ne etiket ne bağlantı ne bildirim olur. */}
            {ayarlar.gaOlcumKimligi && (
              <>
                {' · '}
                <CerezIzni
                  metin={ayarlar.cerez?.metin ?? ''}
                  kabul={ayarlar.cerez?.kabul ?? ''}
                  reddet={ayarlar.cerez?.reddet ?? ''}
                  aydinlatma={ayarlar.cerez?.aydinlatma ?? ''}
                  aydinlatmaHref={localizedPath('aydinlatma', locale)}
                  tercihler={ayarlar.cerez?.tercihler ?? ''}
                />
              </>
            )}
          </small>
          <small className="credit">
            <Credit text={ui.footerNot ?? ''} />
          </small>
        </div>
      </div>
    </footer>
  )
}
