import { h2, p, root, text, ul } from './lexical'

/**
 * KVKK aydınlatma metni (6698 s. Kanun md. 10): iletişim formu, bülten, tarayıcı bildirimi, yorumlar ve Google Analytics.
 * Sitenin gerçekte işlediği verilere göre yazıldı; yeni bir veri işleme eklenirse bu metin (ve panelde girilmiş metin)
 * güncellenmelidir. Canlı içerik panelden düzenlenir; bu dosya ilk kurulum ve hedefli veri migration'ı içindir.
 */

type Parca = { h: string } | { p: string } | { ul: string[] }
type Locale = 'tr' | 'en' | 'ar'

const EPOSTA = 'hattatsitkicoban@gmail.com'

const lexical = (parcalar: Parca[]) =>
  root(...parcalar.map((x) => ('h' in x ? h2(x.h) : 'p' in x ? p(text(x.p)) : ul(...x.ul))))

const METIN: Record<Locale, Parca[]> = {
  tr: [
    { p: 'Son güncelleme: 29 Kasım 2026' },
    {
      p: "Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun (KVKK) 10. maddesi uyarınca, sitkicoban.com üzerinden işlenen kişisel verileriniz hakkında sizi bilgilendirmek için hazırlanmıştır.",
    },
    { h: 'Veri sorumlusu' },
    {
      p: `Veri sorumlusu Hattat Sıtkı Çoban'dır. Bu metinle ilgili soru ve taleplerinizi ${EPOSTA} adresine ya da sitedeki iletişim formuna iletebilirsiniz.`,
    },
    { h: 'Hangi verileri, hangi amaçla işliyoruz?' },
    {
      ul: [
        "İletişim formu: adınız, e-posta adresiniz, seçtiğiniz konu, mesajınız ve isteğe bağlı olarak telefon numaranız. Yalnızca mesajınıza cevap vermek için kullanılır. Form bilgileri sitenin veritabanına kaydedilmez; e-posta olarak Sıtkı Çoban'a iletilir.",
        'Bülten: e-posta adresiniz, dil tercihiniz ve seçtiğiniz konular. Yeni eser, kitap, yazı ve videoları size duyurmak için kullanılır. Abonelik, e-posta adresinize gönderilen bağlantıyla onaylamadan başlamaz; her bülten e-postasındaki bağlantıyla aboneliğinizi istediğiniz an bitirebilirsiniz.',
        'Tarayıcı bildirimleri: tarayıcınızın oluşturduğu bildirim adresi ve anahtarları, dil tercihiniz ve seçtiğiniz konular. Yalnızca izin verdiğiniz bildirimleri göndermek için kullanılır; adınızı ya da e-posta adresinizi içermez. İzni tarayıcı ayarlarından kaldırarak aboneliği bitirebilirsiniz.',
        'Yorumlar: adınız, e-posta adresiniz ve yorumunuz. Adınız ve onaylanan yorumunuz yazının altında yayımlanır; e-posta adresiniz sitede hiçbir zaman gösterilmez. Kötüye kullanımı ve çok sık gönderimi önlemek için IP adresinizin kendisi değil, geri çevrilemeyen bir özeti saklanır.',
        "Ziyaret istatistikleri: siteyi nasıl kullandığınızı anlamak için Google Analytics kullanılır. Analiz çerezleri yalnızca çerez bildiriminden izin verirseniz yazılır; izin vermezseniz Google'a sizi tanımlamayan, çerezsiz ölçüm sinyalleri gider. Reklam amaçlı çerez kullanılmaz.",
        'Tarayıcınızda tutulanlar: tema (açık/koyu), galeri görünümü ve çerez tercihiniz yalnızca kendi tarayıcınızda saklanır, bize gönderilmez.',
      ],
    },
    { h: 'Hukuki sebepler' },
    {
      p: "Verileriniz KVKK'nın 5. maddesindeki şu hukuki sebeplere dayanılarak işlenir: iletişim formu ve yorumlar için, talebinize cevap verilebilmesi bakımından veri işlemenin zorunlu olması ve veri sorumlusunun meşru menfaati; bülten, tarayıcı bildirimleri ve analiz çerezleri için açık rızanız. Açık rızanızı dilediğiniz zaman geri alabilirsiniz.",
    },
    { h: 'Verilerin aktarılması' },
    {
      p: 'Site ve hizmetleri aşağıdaki hizmet sağlayıcılar aracılığıyla çalışır; verileriniz yalnızca yukarıdaki amaçlar için ve gerektiği ölçüde bu sağlayıcılarla paylaşılır:',
    },
    {
      ul: [
        'Vercel: sitenin barındırılması',
        "Neon: veritabanı (sunucular Almanya'da)",
        'Resend: iletişim formu ve bülten e-postalarının gönderimi, bülten abone listesi',
        'Google: Google Analytics ve e-posta hizmeti',
        'Tarayıcı bildirimleri, tarayıcınızın üreticisinin bildirim servisi (ör. Google, Mozilla, Apple) üzerinden iletilir.',
      ],
    },
    {
      p: 'Bu sağlayıcıların sunucularının bir kısmı yurt dışında bulunduğundan verileriniz yurt dışına aktarılmaktadır. Verileriniz, kanunen yetkili kamu kurum ve kuruluşlarının talepleri dışında üçüncü kişilerle paylaşılmaz ve satılmaz.',
    },
    { h: 'Saklama süresi' },
    {
      p: 'Verileriniz işlendikleri amaç için gereken süre boyunca saklanır: bülten ve bildirim kayıtları aboneliğiniz sürdükçe, yorumlar yayında kaldıkları sürece, iletişim mesajları yazışmanın gerektirdiği süre boyunca. Amaç ortadan kalktığında ya da siz istediğinizde silinir.',
    },
    { h: 'Haklarınız' },
    {
      p: "KVKK'nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi isteme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini ve bu işlemlerin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.",
    },
    {
      p: `Taleplerinizi ${EPOSTA} adresine ya da iletişim formuyla iletebilirsiniz. Talepleriniz en geç otuz gün içinde ücretsiz olarak sonuçlandırılır.`,
    },
  ],
  en: [
    { p: 'Last updated: 29 November 2026' },
    {
      p: 'This notice is provided under Article 10 of the Turkish Personal Data Protection Law No. 6698 (KVKK) to inform you about the personal data processed through sitkicoban.com.',
    },
    { h: 'Data controller' },
    {
      p: `The data controller is calligrapher Sıtkı Çoban. You can send any questions or requests about this notice to ${EPOSTA} or through the contact form on this site.`,
    },
    { h: 'What data we process and why' },
    {
      ul: [
        'Contact form: your name, e-mail address, chosen subject, message and, optionally, your phone number. Used only to reply to your message. Form details are not stored in the site database; they are forwarded to Sıtkı Çoban by e-mail.',
        'Newsletter: your e-mail address, language and chosen topics. Used to announce new works, books, writings and videos. Your subscription does not start until you confirm it through the link sent to your e-mail address; you can unsubscribe at any time through the link in every newsletter e-mail.',
        'Browser notifications: the notification address and keys created by your browser, your language and chosen topics. Used only to send the notifications you allowed; they do not include your name or e-mail address. You can unsubscribe by revoking the permission in your browser settings.',
        'Comments: your name, e-mail address and comment. Your name and approved comment are published below the article; your e-mail address is never shown on the site. To prevent abuse and excessive posting, only an irreversible hash of your IP address is stored, not the address itself.',
        'Visit statistics: Google Analytics is used to understand how the site is used. Analytics cookies are set only if you allow them in the cookie notice; if you decline, Google receives only cookieless signals that do not identify you. No advertising cookies are used.',
        'Stored in your browser: your theme (light/dark), gallery view and cookie preference are kept only in your own browser and are not sent to us.',
      ],
    },
    { h: 'Legal grounds' },
    {
      p: 'Your data is processed on the following grounds under Article 5 of the KVKK: for the contact form and comments, processing being necessary to respond to your request and the legitimate interest of the data controller; for the newsletter, browser notifications and analytics cookies, your explicit consent. You may withdraw your consent at any time.',
    },
    { h: 'Data transfers' },
    {
      p: 'The site and its services run on the service providers below; your data is shared with them only for the purposes above and only as far as necessary:',
    },
    {
      ul: [
        'Vercel: hosting of the site',
        'Neon: database (servers in Germany)',
        'Resend: sending contact form and newsletter e-mails, newsletter subscriber list',
        'Google: Google Analytics and e-mail service',
        "Browser notifications are delivered through your browser maker's push service (e.g. Google, Mozilla, Apple).",
      ],
    },
    {
      p: 'Because some of these providers have servers outside Türkiye, your data is transferred abroad. Your data is not shared with third parties, other than at the request of legally authorised public authorities, and is never sold.',
    },
    { h: 'Retention' },
    {
      p: 'Your data is kept only as long as its purpose requires: newsletter and notification records while you remain subscribed, comments while they remain published, and contact messages for as long as the correspondence requires. It is deleted once the purpose no longer applies or when you ask.',
    },
    { h: 'Your rights' },
    {
      p: 'Under Article 11 of the KVKK you have the right to learn whether your personal data is processed and to request information about it; to learn the purpose of processing and whether it is used accordingly; to know the third parties in Türkiye or abroad to whom it is transferred; to request correction of incomplete or inaccurate data; to request erasure or destruction under the conditions of Article 7 of the KVKK and notification of these actions to the third parties concerned; to object to a result against you arising solely from automated analysis; and to claim compensation for damage caused by unlawful processing.',
    },
    {
      p: `You can send your requests to ${EPOSTA} or through the contact form. Requests are answered free of charge within thirty days at the latest.`,
    },
  ],
  ar: [
    { p: 'آخر تحديث: 29 نوفمبر 2026' },
    {
      p: 'أُعدّ هذا الإشعار وفقًا للمادة العاشرة من قانون حماية البيانات الشخصية التركي رقم 6698 (KVKK) لإعلامكم بالبيانات الشخصية التي تُعالَج عبر موقع sitkicoban.com.',
    },
    { h: 'المسؤول عن البيانات' },
    {
      p: `المسؤول عن البيانات هو الخطاط سيتكي تشوبان. يمكنكم إرسال أسئلتكم وطلباتكم المتعلقة بهذا الإشعار إلى ${EPOSTA} أو عبر نموذج الاتصال في الموقع.`,
    },
    { h: 'البيانات التي نعالجها والغرض منها' },
    {
      ul: [
        'نموذج الاتصال: الاسم والبريد الإلكتروني والموضوع المختار والرسالة، ورقم الهاتف اختياريًا. تُستخدم فقط للرد على رسالتكم، ولا تُحفظ في قاعدة بيانات الموقع، بل تُرسَل إلى سيتكي تشوبان بالبريد الإلكتروني.',
        'النشرة البريدية: البريد الإلكتروني واللغة والموضوعات المختارة. تُستخدم لإعلامكم بالأعمال والكتب والمقالات ومقاطع الفيديو الجديدة. لا يبدأ الاشتراك إلا بعد تأكيده عبر الرابط المرسَل إلى بريدكم، ويمكنكم إلغاؤه في أي وقت عبر الرابط الموجود في كل رسالة.',
        'إشعارات المتصفح: عنوان الإشعارات ومفاتيحه التي ينشئها متصفحكم، واللغة والموضوعات المختارة. تُستخدم فقط لإرسال الإشعارات التي سمحتم بها، ولا تتضمن اسمكم أو بريدكم الإلكتروني. يمكنكم إلغاء الاشتراك بسحب الإذن من إعدادات المتصفح.',
        'التعليقات: الاسم والبريد الإلكتروني ونص التعليق. يُنشر الاسم والتعليق المعتمد أسفل المقال، ولا يُعرض البريد الإلكتروني في الموقع أبدًا. ولمنع إساءة الاستخدام والإرسال المتكرر يُحفظ ملخّص لا يمكن عكسه لعنوان IP، لا العنوان نفسه.',
        'إحصاءات الزيارة: يُستخدم Google Analytics لفهم كيفية استخدام الموقع. لا تُحفظ ملفات تعريف الارتباط التحليلية إلا إذا سمحتم بها في إشعار ملفات تعريف الارتباط؛ وإذا رفضتم تتلقى Google إشارات قياس دون ملفات تعريف ارتباط لا تحدد هويتكم. لا تُستخدم ملفات تعريف ارتباط إعلانية.',
        'ما يُحفظ في متصفحكم: السمة (فاتحة/داكنة) وطريقة عرض المعرض وتفضيل ملفات تعريف الارتباط تُحفظ في متصفحكم فقط ولا تُرسَل إلينا.',
      ],
    },
    { h: 'الأسس القانونية' },
    {
      p: 'تُعالَج بياناتكم استنادًا إلى الأسس القانونية الواردة في المادة الخامسة من القانون: بالنسبة إلى نموذج الاتصال والتعليقات، ضرورة المعالجة للرد على طلبكم والمصلحة المشروعة للمسؤول عن البيانات؛ وبالنسبة إلى النشرة البريدية وإشعارات المتصفح وملفات تعريف الارتباط التحليلية، موافقتكم الصريحة. ويمكنكم سحب موافقتكم في أي وقت.',
    },
    { h: 'نقل البيانات' },
    {
      p: 'يعمل الموقع وخدماته عبر مزوّدي الخدمة التالية أسماؤهم، ولا تُشارَك بياناتكم معهم إلا للأغراض المذكورة أعلاه وبالقدر اللازم:',
    },
    {
      ul: [
        'Vercel: استضافة الموقع',
        'Neon: قاعدة البيانات (الخوادم في ألمانيا)',
        'Resend: إرسال رسائل نموذج الاتصال والنشرة البريدية، وقائمة المشتركين في النشرة',
        'Google: خدمة Google Analytics والبريد الإلكتروني',
        'تُرسَل إشعارات المتصفح عبر خدمة الإشعارات التابعة للشركة المصنّعة لمتصفحكم (مثل Google وMozilla وApple).',
      ],
    },
    {
      p: 'ولأن بعض خوادم هؤلاء المزوّدين تقع خارج تركيا، فإن بياناتكم تُنقل إلى الخارج. ولا تُشارَك بياناتكم مع أطراف ثالثة إلا بطلب من الجهات العامة المخوّلة قانونًا، ولا تُباع أبدًا.',
    },
    { h: 'مدة الحفظ' },
    {
      p: 'تُحفظ بياناتكم طوال المدة التي يقتضيها الغرض من معالجتها: سجلات النشرة والإشعارات ما دام اشتراككم قائمًا، والتعليقات ما دامت منشورة، ورسائل الاتصال طوال المدة التي تقتضيها المراسلة. وتُحذف عند زوال الغرض أو بناءً على طلبكم.',
    },
    { h: 'حقوقكم' },
    {
      p: 'وفقًا للمادة الحادية عشرة من القانون، يحق لكم: معرفة ما إذا كانت بياناتكم الشخصية تُعالَج وطلب المعلومات بشأنها؛ ومعرفة غرض المعالجة ومدى استخدامها وفقًا له؛ ومعرفة الأطراف الثالثة التي نُقلت إليها داخل تركيا أو خارجها؛ وطلب تصحيحها إن كانت ناقصة أو غير صحيحة؛ وطلب حذفها أو إتلافها وفق شروط المادة السابعة من القانون وإبلاغ الأطراف الثالثة المعنية بذلك؛ والاعتراض على أي نتيجة ضدكم ناتجة حصرًا عن التحليل الآلي؛ والمطالبة بالتعويض عن الضرر الناجم عن المعالجة غير القانونية.',
    },
    {
      p: `يمكنكم إرسال طلباتكم إلى ${EPOSTA} أو عبر نموذج الاتصال، ويُبَتّ فيها مجانًا خلال ثلاثين يومًا على الأكثر.`,
    },
  ],
}

export const AYDINLATMA: Record<Locale, ReturnType<typeof root>> = {
  tr: lexical(METIN.tr),
  en: lexical(METIN.en),
  ar: lexical(METIN.ar),
}

/** İlk kurulumdaki yer tutucu metinler: migration yalnızca bunlardan biri duruyorsa gerçek metni yazar. */
export const AYDINLATMA_YER_TUTUCU: Record<Locale, string> = {
  tr: 'Hukuki metin girilecek. Bu sayfa, aydınlatma metni yönetim panelinden girilene kadar yer tutucudur; bir hukuki metin değildir.',
  en: 'Legal text to be added. This page is a placeholder until the privacy notice is entered in the admin panel; it is not a legal text.',
  ar: 'سيُضاف النص القانوني. هذه الصفحة نصّ مؤقّت إلى أن يُدخَل إشعار الخصوصية من لوحة الإدارة، وليست نصًّا قانونيًّا.',
}
