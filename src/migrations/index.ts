import * as migration_20261107_173814_ilk from './20261107_173814_ilk';
import * as migration_20261107_174902_ui_ek from './20261107_174902_ui_ek';
import * as migration_20261107_190425_dersler from './20261107_190425_dersler';
import * as migration_20261107_205950_yazilar from './20261107_205950_yazilar';
import * as migration_20261107_210556_yazilar_ui from './20261107_210556_yazilar_ui';
import * as migration_20261107_212248_hayati from './20261107_212248_hayati';
import * as migration_20261107_213629_videolar from './20261107_213629_videolar';
import * as migration_20261107_215705_iletisim from './20261107_215705_iletisim';
import * as migration_20261107_221311_blob_anahtari from './20261107_221311_blob_anahtari';
import * as migration_20261107_221414_konu_anahtari from './20261107_221414_konu_anahtari';
import * as migration_20261108_020414_cerez from './20261108_020414_cerez';
import * as migration_20261110_122402_anasayfa_meta from './20261110_122402_anasayfa_meta';
import * as migration_20261110_142549_bulten from './20261110_142549_bulten';
import * as migration_20261110_172041_push from './20261110_172041_push';
import * as migration_20261110_173948_duyuru from './20261110_173948_duyuru';
import * as migration_20261110_194141_bildirim_daveti from './20261110_194141_bildirim_daveti';
import * as migration_20261110_195418_duyurular from './20261110_195418_duyurular';
import * as migration_20261110_202412_yorumlar from './20261110_202412_yorumlar';
import * as migration_20261122_191635_dua from './20261122_191635_dua';
import * as migration_20261122_211602_kitap_editor from './20261122_211602_kitap_editor';
import * as migration_20261124_160225_video_metinleri from './20261124_160225_video_metinleri';
import * as migration_20261128_213946_telif from './20261128_213946_telif';
import * as migration_20261129_120000_aydinlatma_metni from './20261129_120000_aydinlatma_metni';
import * as migration_20261205_011600_pinterest from './20261205_011600_pinterest';

export const migrations = [
  {
    up: migration_20261107_173814_ilk.up,
    down: migration_20261107_173814_ilk.down,
    name: '20261107_173814_ilk',
  },
  {
    up: migration_20261107_174902_ui_ek.up,
    down: migration_20261107_174902_ui_ek.down,
    name: '20261107_174902_ui_ek',
  },
  {
    up: migration_20261107_190425_dersler.up,
    down: migration_20261107_190425_dersler.down,
    name: '20261107_190425_dersler',
  },
  {
    up: migration_20261107_205950_yazilar.up,
    down: migration_20261107_205950_yazilar.down,
    name: '20261107_205950_yazilar',
  },
  {
    up: migration_20261107_210556_yazilar_ui.up,
    down: migration_20261107_210556_yazilar_ui.down,
    name: '20261107_210556_yazilar_ui',
  },
  {
    up: migration_20261107_212248_hayati.up,
    down: migration_20261107_212248_hayati.down,
    name: '20261107_212248_hayati',
  },
  {
    up: migration_20261107_213629_videolar.up,
    down: migration_20261107_213629_videolar.down,
    name: '20261107_213629_videolar',
  },
  {
    up: migration_20261107_215705_iletisim.up,
    down: migration_20261107_215705_iletisim.down,
    name: '20261107_215705_iletisim',
  },
  {
    up: migration_20261107_221311_blob_anahtari.up,
    down: migration_20261107_221311_blob_anahtari.down,
    name: '20261107_221311_blob_anahtari',
  },
  {
    up: migration_20261107_221414_konu_anahtari.up,
    down: migration_20261107_221414_konu_anahtari.down,
    name: '20261107_221414_konu_anahtari',
  },
  {
    up: migration_20261108_020414_cerez.up,
    down: migration_20261108_020414_cerez.down,
    name: '20261108_020414_cerez',
  },
  {
    up: migration_20261110_122402_anasayfa_meta.up,
    down: migration_20261110_122402_anasayfa_meta.down,
    name: '20261110_122402_anasayfa_meta',
  },
  {
    up: migration_20261110_142549_bulten.up,
    down: migration_20261110_142549_bulten.down,
    name: '20261110_142549_bulten',
  },
  {
    up: migration_20261110_172041_push.up,
    down: migration_20261110_172041_push.down,
    name: '20261110_172041_push',
  },
  {
    up: migration_20261110_173948_duyuru.up,
    down: migration_20261110_173948_duyuru.down,
    name: '20261110_173948_duyuru',
  },
  {
    up: migration_20261110_194141_bildirim_daveti.up,
    down: migration_20261110_194141_bildirim_daveti.down,
    name: '20261110_194141_bildirim_daveti',
  },
  {
    up: migration_20261110_195418_duyurular.up,
    down: migration_20261110_195418_duyurular.down,
    name: '20261110_195418_duyurular',
  },
  {
    up: migration_20261110_202412_yorumlar.up,
    down: migration_20261110_202412_yorumlar.down,
    name: '20261110_202412_yorumlar',
  },
  {
    up: migration_20261122_191635_dua.up,
    down: migration_20261122_191635_dua.down,
    name: '20261122_191635_dua',
  },
  {
    up: migration_20261122_211602_kitap_editor.up,
    down: migration_20261122_211602_kitap_editor.down,
    name: '20261122_211602_kitap_editor',
  },
  {
    up: migration_20261124_160225_video_metinleri.up,
    down: migration_20261124_160225_video_metinleri.down,
    name: '20261124_160225_video_metinleri',
  },
  {
    up: migration_20261128_213946_telif.up,
    down: migration_20261128_213946_telif.down,
    name: '20261128_213946_telif'
  },
  {
    up: migration_20261129_120000_aydinlatma_metni.up,
    down: migration_20261129_120000_aydinlatma_metni.down,
    name: '20261129_120000_aydinlatma_metni',
  },
  {
    up: migration_20261205_011600_pinterest.up,
    down: migration_20261205_011600_pinterest.down,
    name: '20261205_011600_pinterest',
  },
];
