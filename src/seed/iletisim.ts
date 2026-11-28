import { METIN_KEYS, type MetinKey } from '@/globals/Iletisim'

import { h2, p, root, text } from './lexical'

/** tasarim/iletisim.html metinleri (Türkçe, tasarımla birebir); İngilizce ve Arapça yeni yazıldı. */

type S = { tr: string; en: string; ar: string }

/** Sayfanın arayüz metinleri (iletisim.metinler): Türkçe tasarımla birebir, İngilizce ve Arapça yeni yazıldı. */
export const METINLER: Record<MetinKey, S> = {
  iletisimNeIcin: {
    tr: 'Ne için yazabilirsiniz?',
    en: 'What can you write about?',
    ar: 'فيمَ يمكنكم الكتابة؟',
  },
  iletisimNot: {
    tr: 'Mesajlarınız okunur ve en kısa zamanda cevaplanır.',
    en: 'Your messages are read and answered as soon as possible.',
    ar: 'تُقرأ رسائلكم ويُردّ عليها في أقرب وقت.',
  },
  iletisimEposta: {
    tr: 'E-posta',
    en: 'E-mail',
    ar: 'البريد الإلكتروني',
  },
  formBaslik: {
    tr: 'Mesaj gönderin',
    en: 'Send a message',
    ar: 'أرسلوا رسالة',
  },
  formAciklama: {
    tr: 'Alanların hepsi zorunludur, telefon hariç.',
    en: 'All fields are required, except the phone number.',
    ar: 'جميع الحقول مطلوبة، عدا الهاتف.',
  },
  formAd: {
    tr: 'Adınız',
    en: 'Your name',
    ar: 'الاسم',
  },
  formEposta: {
    tr: 'E-posta',
    en: 'E-mail',
    ar: 'البريد الإلكتروني',
  },
  formKonu: {
    tr: 'Konu',
    en: 'Subject',
    ar: 'الموضوع',
  },
  formKonuSec: {
    tr: 'Seçin…',
    en: 'Choose…',
    ar: 'اختاروا…',
  },
  formTelefon: {
    tr: 'Telefon',
    en: 'Phone',
    ar: 'الهاتف',
  },
  formIstegeBagli: {
    tr: '(isteğe bağlı)',
    en: '(optional)',
    ar: '(اختياري)',
  },
  formMesaj: {
    tr: 'Mesajınız',
    en: 'Your message',
    ar: 'رسالتكم',
  },
  formAdHata: {
    tr: 'Adınızı yazın.',
    en: 'Please enter your name.',
    ar: 'يرجى كتابة الاسم.',
  },
  formEpostaHata: {
    tr: 'Geçerli bir e-posta adresi yazın.',
    en: 'Please enter a valid e-mail address.',
    ar: 'يرجى كتابة بريد إلكتروني صحيح.',
  },
  formKonuHata: {
    tr: 'Bir konu seçin.',
    en: 'Please choose a subject.',
    ar: 'يرجى اختيار موضوع.',
  },
  formMesajHata: {
    tr: 'Mesajınızı yazın.',
    en: 'Please write your message.',
    ar: 'يرجى كتابة الرسالة.',
  },
  formOnayHata: {
    tr: 'Göndermek için metni okuyup onaylayın.',
    en: 'Please read and accept the notice to send.',
    ar: 'يرجى قراءة النص والموافقة عليه للإرسال.',
  },
  formSayac: {
    tr: '{n} / {max}',
    en: '{n} / {max}',
    ar: '{n} / {max}',
  },
  formOnay: {
    tr: 'Bilgilerimin yalnızca bu mesaja cevap vermek için kullanılacağını okudum, kabul ediyorum.',
    en: 'I have read and accept that my details will be used only to answer this message.',
    ar: 'قرأتُ وأوافق على أن تُستخدم بياناتي للردّ على هذه الرسالة فقط.',
  },
  formAydinlatma: {
    tr: 'Aydınlatma metni',
    en: 'Privacy notice',
    ar: 'إشعار الخصوصية',
  },
  formGonder: {
    tr: 'Gönder',
    en: 'Send',
    ar: 'إرسال',
  },
  formGonderiliyor: {
    tr: 'Gönderiliyor…',
    en: 'Sending…',
    ar: 'جارٍ الإرسال…',
  },
  formBasariBaslik: {
    tr: 'Mesajınız ulaştı',
    en: 'Your message has arrived',
    ar: 'وصلت رسالتكم',
  },
  formBasariMetin: {
    tr: 'Teşekkür ederiz, {ad}. En kısa zamanda {eposta} adresine cevap verilecek.',
    en: 'Thank you, {ad}. A reply will be sent to {eposta} as soon as possible.',
    ar: 'شكرًا لكم يا {ad}. سيُرسَل الردّ إلى {eposta} في أقرب وقت.',
  },
  formYeniMesaj: {
    tr: 'Yeni mesaj yaz',
    en: 'Write a new message',
    ar: 'اكتبوا رسالة جديدة',
  },
  formHata: {
    tr: 'Mesajınız gönderilemedi. Bilgileri kontrol edip tekrar deneyin.',
    en: 'Your message could not be sent. Please check the details and try again.',
    ar: 'تعذّر إرسال الرسالة. يرجى التحقق من البيانات والمحاولة مرة أخرى.',
  },
  formKullanilamaz: {
    tr: 'Mesaj şu an gönderilemiyor. Lütfen daha sonra tekrar deneyin.',
    en: 'Messages cannot be sent at the moment. Please try again later.',
    ar: 'لا يمكن إرسال الرسائل حاليًا. يرجى المحاولة لاحقًا.',
  },
  eserHakkinda: {
    tr: '"{eser}" adlı eser hakkında bilgi almak istiyorum.',
    en: 'I would like to ask about the work "{eser}".',
    ar: 'أودّ الاستفسار عن العمل «{eser}».',
  },
  aydinlatmaBaslik: {
    tr: 'Aydınlatma metni',
    en: 'Privacy notice',
    ar: 'إشعار الخصوصية',
  },
  iletisimeDon: {
    tr: 'İletişim sayfasına dön',
    en: 'Back to the contact page',
    ar: 'العودة إلى صفحة الاتصال',
  },
  telifBaslik: {
    tr: 'Telif hakları',
    en: 'Copyright',
    ar: 'حقوق النشر',
  },
}

const aydinlatma = (tr: string, en: string, ar: string) => ({
  tr: root(p(text(tr))),
  en: root(p(text(en))),
  ar: root(p(text(ar))),
})

const AYDINLATMA = aydinlatma(
  'Hukuki metin girilecek. Bu sayfa, aydınlatma metni yönetim panelinden girilene kadar yer tutucudur; bir hukuki metin değildir.',
  'Legal text to be added. This page is a placeholder until the privacy notice is entered in the admin panel; it is not a legal text.',
  'سيُضاف النص القانوني. هذه الصفحة نصّ مؤقّت إلى أن يُدخَل إشعار الخصوصية من لوحة الإدارة، وليست نصًّا قانونيًّا.',
)

/** Eserlerin ve görsellerin kullanım koşulları; JSON-LD'de görsellerin `license` adresi bu sayfadır. */
export const TELIF: Record<keyof S, ReturnType<typeof root>> = {
  tr: root(
    p(text("Bu sitedeki hat eserleri, eserlerin fotoğrafları ve diğer görseller Hattat Sıtkı Çoban'a aittir ve telif hakkıyla korunur. Tüm hakları saklıdır.")),
    h2('Görsellerin kullanımı'),
    p(text('Görseller yazılı izin alınmadan çoğaltılamaz, basılamaz, değiştirilemez, satılamaz ve ticari amaçla kullanılamaz.')),
    p(text('Haber, eleştiri, eğitim ya da tanıtım amacıyla yapılan alıntılarda eserin adı ile "Hattat Sıtkı Çoban" kaynak olarak belirtilmeli ve bu siteye bağlantı verilmelidir.')),
    h2('İzin ve lisans'),
    p(text('Bir eserin görselini kullanmak, basmak ya da eserin kendisini edinmek için iletişim sayfasındaki formdan yazabilirsiniz.')),
  ),
  en: root(
    p(text('The calligraphy works, photographs of the works and other images on this site belong to calligrapher Sıtkı Çoban and are protected by copyright. All rights reserved.')),
    h2('Use of images'),
    p(text('The images may not be reproduced, printed, altered, sold or used for commercial purposes without written permission.')),
    p(text('Quotations for news, criticism, education or promotion must credit the title of the work and "Calligrapher Sıtkı Çoban" as the source, with a link to this site.')),
    h2('Permission and licensing'),
    p(text('To use or print an image of a work, or to acquire the work itself, please write through the form on the contact page.')),
  ),
  ar: root(
    p(text('الأعمال الخطية وصورها وسائر الصور المنشورة في هذا الموقع ملكٌ للخطاط سيتكي تشوبان، وهي محمية بحقوق النشر. جميع الحقوق محفوظة.')),
    h2('استخدام الصور'),
    p(text('لا يجوز نسخ الصور أو طباعتها أو تعديلها أو بيعها أو استخدامها لأغراض تجارية دون إذن خطي.')),
    p(text('عند الاقتباس لأغراض إخبارية أو نقدية أو تعليمية أو تعريفية يجب ذكر اسم العمل و«الخطاط سيتكي تشوبان» مصدرًا، مع وضع رابط إلى هذا الموقع.')),
    h2('الإذن والترخيص'),
    p(text('لاستخدام صورة عمل أو طباعتها، أو لاقتناء العمل نفسه، يمكنكم الكتابة عبر النموذج في صفحة الاتصال.')),
  ),
}

const metinler = (l: keyof S) => Object.fromEntries(METIN_KEYS.map((k) => [k, METINLER[k][l]]))

export const SEED_ILETISIM = {
  tr: {
    aciklama: "Bir eser, meşk ya da söyleşi için yazabilirsiniz; mesajınız doğrudan Sıtkı Çoban'a ulaşır.",
    maddeler: [
      { baslik: 'Eser talebi', metin: 'Sergilenen bir eser ya da size özel bir levha hakkında bilgi.' },
      { baslik: 'Meşk', metin: 'Hat sanatına başlamak ve klasik usulle meşk etmek isteyenler için.' },
      { baslik: 'Söyleşi ve davet', metin: 'Konferans, sergi, okul ve program davetleri.' },
      { baslik: 'Kitaplar ve yazılar', metin: 'Kitaplar, yayınlar ve yazılar hakkında sorular.' },
    ],
    konular: [{ ad: 'Eser talebi', anahtar: 'eser' }, { ad: 'Meşk', anahtar: 'mesk' }, { ad: 'Söyleşi ve davet', anahtar: 'soylesi' }, { ad: 'Kitaplar ve yazılar', anahtar: 'kitaplar' }, { ad: 'Diğer', anahtar: 'diger' }],
    aydinlatmaMetni: AYDINLATMA.tr,
    telifMetni: TELIF.tr,
    metinler: metinler('tr'),
  },
  en: {
    aciklama: 'Write to ask about a work, meşk lessons or an interview; your message reaches Sıtkı Çoban directly.',
    maddeler: [
      { baslik: 'Request about a work', metin: 'Information about a work on show, or about a panel made especially for you.' },
      { baslik: 'Meşk', metin: 'For those who wish to begin calligraphy and practise meşk in the classical manner.' },
      { baslik: 'Talks and invitations', metin: 'Invitations to conferences, exhibitions, schools and programmes.' },
      { baslik: 'Books and articles', metin: 'Questions about books, publications and articles.' },
    ],
    konular: [
      { ad: 'Request about a work', anahtar: 'eser' },
      { ad: 'Meşk', anahtar: 'mesk' },
      { ad: 'Talks and invitations', anahtar: 'soylesi' },
      { ad: 'Books and articles', anahtar: 'kitaplar' },
      { ad: 'Other', anahtar: 'diger' },
    ],
    aydinlatmaMetni: AYDINLATMA.en,
    telifMetni: TELIF.en,
    metinler: metinler('en'),
  },
  ar: {
    aciklama: 'يمكنكم الكتابة بشأن عمل فني أو دروس المَشْق أو حوار؛ وتصل رسالتكم مباشرةً إلى سيتكي تشوبان.',
    maddeler: [
      { baslik: 'طلب بشأن عمل', metin: 'معلومات عن عمل معروض أو عن لوحة تُنفَّذ خصيصًا لكم.' },
      { baslik: 'المَشْق', metin: 'لمن يرغب في بدء تعلّم الخط وممارسة المَشْق على الطريقة الكلاسيكية.' },
      { baslik: 'الحوارات والدعوات', metin: 'دعوات المؤتمرات والمعارض والمدارس والبرامج.' },
      { baslik: 'الكتب والمقالات', metin: 'أسئلة عن الكتب والمنشورات والمقالات.' },
    ],
    konular: [
      { ad: 'طلب بشأن عمل', anahtar: 'eser' },
      { ad: 'المَشْق', anahtar: 'mesk' },
      { ad: 'الحوارات والدعوات', anahtar: 'soylesi' },
      { ad: 'الكتب والمقالات', anahtar: 'kitaplar' },
      { ad: 'أخرى', anahtar: 'diger' },
    ],
    aydinlatmaMetni: AYDINLATMA.ar,
    telifMetni: TELIF.ar,
    metinler: metinler('ar'),
  },
}
