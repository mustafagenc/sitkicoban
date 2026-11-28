import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

import { METINLER, TELIF } from '../seed/iletisim'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "iletisim_locales" ADD COLUMN "metinler_telif_baslik" varchar;
  ALTER TABLE "iletisim_locales" ADD COLUMN "telif_metni" jsonb;`)

  // Telif sayfasının başlığı ve metni üç dilde varsayılanla dolar; panelden girilmiş değer varsa korunur.
  for (const locale of ['tr', 'en', 'ar'] as const) {
    await db.execute(sql`
      UPDATE "iletisim_locales" SET
        "metinler_telif_baslik" = COALESCE("metinler_telif_baslik", ${METINLER.telifBaslik[locale]}),
        "telif_metni" = COALESCE("telif_metni", ${JSON.stringify(TELIF[locale])}::jsonb)
      WHERE "_locale" = ${locale}::"_locales";`)
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "iletisim_locales" DROP COLUMN "metinler_telif_baslik";
  ALTER TABLE "iletisim_locales" DROP COLUMN "telif_metni";`)
}
