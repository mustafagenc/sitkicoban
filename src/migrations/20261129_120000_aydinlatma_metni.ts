import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

import { AYDINLATMA, AYDINLATMA_YER_TUTUCU } from '../seed/aydinlatma'

/**
 * Veri migration'ı (şema değişmez): aydınlatma metni hâlâ ilk kurulumdaki yer tutucuysa KVKK metniyle değiştirilir.
 * Panelden gerçek bir metin girilmişse o dile dokunulmaz.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const locale of ['tr', 'en', 'ar'] as const) {
    await db.execute(sql`
      UPDATE "iletisim_locales"
      SET "aydinlatma_metni" = ${JSON.stringify(AYDINLATMA[locale])}::jsonb
      WHERE "_locale" = ${locale}::"_locales"
        AND position(${AYDINLATMA_YER_TUTUCU[locale]} in "aydinlatma_metni"::text) > 0;`)
  }
}

/** Geri alınmaz: yer tutucuyu geri yazmak gerçek metni silerdi. */
export async function down(_: MigrateDownArgs): Promise<void> {}
