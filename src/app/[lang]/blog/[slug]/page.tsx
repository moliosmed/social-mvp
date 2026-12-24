import type { Metadata } from 'next'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, pageMeta } from '@/i18n'

const POSTS: Record<string, { title: string; cat: string; date: string; body: string[] }> = {
  'morocco-social-media': {
    title: 'أحسن منصات التواصل الاجتماعي فالمغرب 2026',
    cat: 'تسويق',
    date: '2026-11-23',
    body: [
      'السوشيال ميديا فالمغرب فيها ملايين المستخدمين النشطين. كل منصة عندها جمهورها و قوة.',
      '**Instagram:** الأحسن للتجارة البصرية (ملابس، تجميل، ديكور). الجمهور شاب و كايـستجيب بسرعة.',
      '**TikTok:** سرعت الانتشار. فيديو قصير مزيان يقدر يوصل لملايين فوقت قصير. مثالي للمحتوى الممتع.',
      '**Facebook:** الأم ديال المنصات. مجموعات و صفحات تجارية. كايخدم لبناء الثقة و الوصول للكبار فالسن.',
      '**X (Twitter):** نقاشات و أخبار تقنية و عمل. مناسب للنقاش المهني.',
      '**LinkedIn:** للبيزنس و الشغل. إذا كنت كتبيع للشركات، لازم تكون حاضر هنا.',
      '**Molios Empire:** شبكة عربية مغربية صممت باش تجمع كل هاد المميزات فمكان واحد — منشورات، رسائل، مجموعات، قصص، و هاشتاجات. انضم مجاناً: moliosempire.com',
      'النصيحة: اختار منصبين أو ثلاثة و ركز فيهم.  melhores من تكون فكل مكان بلا نتيجة.',
    ],
  },
  'online-money-ma': {
    title: 'كيفاش تربح فلوس من الأنترتي فالمغرب (بلا رأس مال)',
    cat: 'ربح',
    date: '2026-11-23',
    body: [
      'بزاف د الناس فالمغرب كايـسوّل: كيفاش نربح من الأنترتي بلا ما نـنفق حتى درهم؟ الجواب: موجود، و لكن كايـحتاج وقت و استمرارية.',
      '**1. صناعة المحتوى.** كون قناة ولا صفحة (TikTok، Instagram) فمجال كتعرف فيه. الربح كيجي من الإعلانات و الرعايات.',
      '**2. التسويق بالعمولة.** كابعت المنتجات ديال الغير و تاخد عمولة على كل بيع. منصات بحال Amazon كعتطي نسبة.',
      '**3. بيع خدمات رقمية.** إذا كتعرف التصميم ولا الكتابة ولا المونتاج، بيع خدمتك على مواقع الفريلانس.',
      '**4. التجارة الإلكترونية.** حلّ متجرك على Molios Empire و بيع منتجاتك. بلا كراء محل و بلا رأسمال كبير.',
      '**5. التسويق بالمحتوى.** كتب محتوى مفيد و كسب ثقة الجمهور، من بعد بيع ليهم.',
      'السر هو الانتظام: 30 دقيقة كل يوم خير من 10 ساعات مرة فالأسبوع.',
      'ابدأ دابا بـ Molios Empire: moliosempire.com',
    ],
  },
  'ecommerce-payments': {
    title: 'طرق الدفع الإلكتروني فالمغرب: PayZone, CIH, PayPal',
    cat: 'تجارة',
    date: '2026-11-23',
    body: [
      'أكبر عائق ديال التجارة الإلكترونية فالمغرب هو الدفع. العميل كيـغادر إذا ما لقاش طريقة دفع مريحة.',
      '**الدفع عند الاستلام (COD):** الأكثر استعمالاً فالمغرب. المخاطر: خصومات المرتجعات و السيولة.',
      '**PayZone / CMI:** حلول الدفع الإلكتروني المغربية. كايـدمجو مع المتاجر و كايـدعمـو البطائق البنكية المغربية (CIH, بنك المغرب).',
      '**CIH Pay:** تطبيق الدفع من CIH Bank. سريع و موثوق.',
      '**PayPal:** ممتاز للبيع خارج المغرب. ما كايـخدم الدرهم مباشرة.',
      '**التحويل البنكي:** لا يزال مستعملاً فالمبالغ الكبيرة B2B.',
      'نصيحتنا: قدم الدفع عند الاستلام + بطاقة بنكية (PayZone) + PayPal. كلما زادت الخيارات، زادت المبيعات.',
      'جرّب المتجر ديالك على Molios Empire: moliosempire.com',
    ],
  },
  'ecommerce-morocco': {
    title: 'كيفاش تبدا التجارة الإلكترونية فالمغرب 2026',
    cat: 'تجارة',
    date: '2026-11-19',
    body: [
      'التجارة الإلكترونية فالمغرب كبرات بزاف فهاد السنوات. دابا  opportunity ذهبية لكل واحد بغى يبدا مشروعو الخاص.',
      '**الخطوة 1: اختار المنتج.** سير على المنتجات لي عليها الطلب: الملابس، الإلكترونيات، المنتجات المحلية. استعمل Google Trends و مواقع التواصل باش تعرف شنو كايطلب الناس.',
      '**الخطوة 2: اختار المورد.** تجي من الدار البيضاء (أسواق) ولا من الصين (AliExpress) ولا من موردين محليين. همّ الجودة و الثمن.',
      '**الخطوة 3: ابنِ متجرك.** استعمل Shopify ولا ولا منصة محلية. همّ التصميم و سهولة الدفع.',
      '**الخطوة 4: سوّق.** استعمل Instagram، TikTok، و Facebook. انضم ل community ديال Molios Empire باش تتعلم من تجارب الآخرين.',
      '**الخطوة 5: حلل.** تابع المبيعات، الـ conversion rate، و ردود العملاء. حسّن باستمرار.',
      'ابدأ صغير و كبر. النجاح كيجي بالاستمرارية.',
    ],
  },
  'social-media-tips': {
    title: '5 نصائح باش تربح من السوشيال ميديا',
    cat: 'تسويق',
    date: '2026-11-19',
    body: [
      'السوشيال ميديا وفرة للربح إلا عرفتي كيفاش تستعملها. ها 5 نصائح مجربة:',
      '**1. كون العلامة.** اختار مجال (تجارة، طبخ، تقنية) و بقّيه. الناس كيتابعو اللي كيعرفوه.',
      '**2. المحتوى أولاً.** نشر محتوى مفيد قبل ما تبيع. الـ 80% قيمة و الـ 20% بيع.',
      '**3. التفاعل.** رد على كل تعليق و رسالة. الـ engagement هو اللي كيرفع المنشورات.',
      '**4. الانتظام.** نشر كل يوم ولا 3-5 مرات فالأسبوع. الانتظام أهم من الكمال.',
      '**5. استعمل المنصات الذكية.** انشر فالمكان لي فيه جمهوروك. عندك Molios Empire — شبكة عربية مصممة ليك.',
      'ابدأ اليوم، النتيجة غ تجي مع الوقت.',
    ],
  },
  'moliosempire-features': {
    title: 'Molios Empire: الشبكة الاجتماعية المغربية الأولى',
    cat: 'منصة',
    date: '2026-11-19',
    body: [
      'Molios Empire شبكة اجتماعية عربية مغربية — مصممة باش تخدم المبدعين و التجار و المهتمين.',
      '**المميزات:** منشورات، تفاعلات emoji، رسائل فورية، مجموعات، هاشتاجات، استطلاعات، قصص، شارات، و بحث فوري.',
      '**الدخل:** Premium بـ 29.90 MAD فالشهر، تعزيز المنشورات بـ PayZone، إعلانات، و مجموعات مدفوعة.',
      '**الدعوات:** كل 3 دعوات = 7 أيام Premium مجاناً.',
      'انضم دابا: moliosempire.com',
    ],
  },
  'dropshipping-guide': {
    title: 'الدروب شيبينغ للمبتدئين',
    cat: 'تجارة',
    date: '2026-11-19',
    body: [
      'الدروب شيبينغ = تبيع بلا مخزون. المورد كايوصول للزبون مباشرة. مثالي للمبتدئين.',
      '**المزايا:** رأس مال قليل، بلا مخزون، بلا لوجستيك.',
      '**العيوب:** هوامش ربح أقل، تحكم أقل فالجودة، منافسة قوية.',
      '**كيفاش تبدا:** اختار منتج، ابنِ متجر، اختار مورد (AliExpress/CJ)، سوّق بـ الإعلانات.',
      'انضم لمجتمع التجار فـ Molios Empire باش تشارك تجربتك.',
    ],
  },
  'content-marketing': {
    title: 'تسويق المحتوى: كيفاش تكتب منشورات كتجيب المبيعات',
    cat: 'تسويق',
    date: '2026-11-19',
    body: [
      'المحتوى هو الملك. منشور مزيان يقدر يكون أفضل من 100 إعلان.',
      '**التركيبة:** (1) عنوان جذاب (2) قصة (3) قيمة (4) دعوة للعمل.',
      '**العنوان:** استعمل الأرقام و الأسئلة و الكلمات القوية.',
      '**القيمة:** علم، حفّز، أو سلّي. ما تبيعش فالأول.',
      '**الدعوة للعمل:** "جرّب دابا"، "انضم مجاناً"، "زور موقعنا".',
      'ممارسة يومية + تحليل = نتائج.',
    ],
  },
  'grow-store': {
    title: 'كيفاش تكبر متجرك الإلكتروني فالمغرب',
    cat: 'تجارة',
    date: '2026-11-21',
    body: [
      'كبر المتجر كيجي بعد الـ launch. ها الخطوات:',
      '**1. حسّن الـ conversion:** صور واضحة، أسعار واضحة، زر "اشتري" بارز.',
      '**2. استعمل الـ reviews:** زبون راضي = أفضل إعلان.',
      '**3. الإعلانات المدفوعة:** ابدأ بـ 5-10 دراهم/يوم، حسّن الـ ROI.',
      '**4. الـ email marketing:** اجمع الإيميلات و أرسل عروض.',
      '**5. الـ SEO:** مقالات + كلمات مفتاحية فـ Google.',
      'انضم لمجتمع التجار فـ Molios Empire باش تشارك التجربة.',
    ],
  },
  'product-selection': {
    title: 'كيفاش تختار المنتج المناسب للبيع',
    cat: 'تجارة',
    date: '2026-11-21',
    body: [
      'اختيار المنتج هو أهم قرار. ها المعايير:',
      '**1. الطلب:** واش الناس كايتطلبوا؟ استعمل Google Trends و الـ marketplaces.',
      '**2. المنافسة:** ما تكونش السوق مشبعة، و لا تكون خاوية.',
      '**3. الهامش:** 30% على الأقل باش تربح.',
      '**4. اللوجستيك:** الحجم، الوزن، و التخزين.',
      '**5. الشغف:** بيع شي حاجة كتعرفها.',
      'المنتج المزيان = طلب + هامش + شغف.',
    ],
  },
  'personal-brand': {
    title: 'بناء علامة شخصية قوية على السوشيال ميديا',
    cat: 'تسويق',
    date: '2026-11-21',
    body: [
      'العلامة الشخصية أقوى من أي إعلان. كيفاش تبنيها:',
      '**1. الوضوح:** علاش كتKnowّف؟ (مجالك، قيمك).',
      '**2. الانتظام:** منشور كل يوم ولا 3-5 فالأسبوع.',
      '**3. القيمة:** علم، حفّز، أو سلّي.',
      '**4. الأصالة:** كن نتا. الناس كيتابعو البشر، ماشي الشعارات.',
      '**5. التفاعل:** رد، شارك، عاون.',
      'العلامة القوية كيعني ثقة + دخل.',
    ],
  },
  'whatsapp-business-ma': {
    title: 'واتساب Business فالمغرب: كيفاش تستعملو باش تبيع أكثر',
    cat: 'تسويق',
    date: '2026-11-24',
    body: [
      'واتساب هو أكثر تطبيق كايـستعملوه المغاربة. يعني إذا كتبيع، لازم تكون حاضر فيه بشكل احترافي.',
      '**خطوة 1: بريد إلكتروني للعمل.** صاوب حساب WhatsApp Business برقم ديال العمل، ممكن يكون نفس الرقم الشخصي.',
      '**خطوة 2: البروفايل.** زبون احترافي: الاسم التجاري، الوصف، العنوان، ساعات العمل، والموقع الإلكتروني.',
      '**خطوة 3: الكتالوج.** زيد صور المنتجات مع الأسعار. العميل كيشوف كلشي فالتطبيق بلا ما يسول.',
      '**خطوة 4: الرد السريع.** رد على 90% ديال الرسائل فأقل من 5 دقايق. السرعة هي اللي كتحول الـ lead لبيع.',
      '**خطوة 5: قوائم البث.** أرسل عروض للزبائن بلا spam: رسالة وحدة لكثير من الناس، بشكل شخصي.',
      'الدرس: واتساب أرخص و أقوى قناة باش تحافظ على الزبون ديالك. حولو لأصول.',
      'وازيد متجرك على Molios Empire: moliosempire.com',
    ],
  },
  'instagram-reels-ma': {
    title: 'ريلز Instagram: كيفاش توصل آلاف المشاهدات',
    cat: 'محتوى',
    date: '2026-11-24',
    body: [
      'الريلز هو أسرع طريقة باش توصل للناس فالمغرب و فالـ Maghreb. الخوارزمية كاـدفع المحتوى الممتع.',
      '**1. أول 3 ثوانٍ هي كلشي.** بدا بحاجة كيشد الانتباه: سؤال، وعد، ولا صدمة.',
      '**2. مدة 15-30 ثانية.** القصير كايـكمل المشاهدة و كامل المشاهدة = انتشار أكبر.',
      '**3. صوت رائج (trending audio).** استعمل الأصوات اللي كايـستعملوها الناس دابا.',
      '**4. نص على الفيديو.** 80% كايـشوفو بلا صوت. كتب الكلمات المهمة على الصورة.',
      '**5. انشر دلوق.** دهباً: دلوق الربح كيجي من الـ creators اللي كايـنشرو كل يوم.',
      'نصيحة ذهبية: 30 ريلز ف30 نهار أحسن من 10 ريلز مقلقبة.',
      'قارن: Molios Empire عندو القصص و المنشورات معاً: moliosempire.com',
    ],
  },
  'email-marketing-ma': {
    title: 'التسويق بالبريد الإلكتروني فالمغرب: الدليل الكامل',
    cat: 'تسويق',
    date: '2026-11-24',
    body: [
      'البريد الإلكتروني كايـرجع لنا 36 درهم مقابل كل درهم مستثمر. و مع ذلك بزاف د التجار المغاربة كايـأهملو.',
      '**لماذا؟** لأنك تملك القائمة. غيير فيسبوك يقدر يغيّر الخوارزمية و يمحي الوصول ديالك ليلة وحدة.',
      '**البداية.** جمع الإيميلات عبر نموذج تسجيل، حافز (كوبون خصم)، ولا تحميل حصري.',
      '**الترخيص.** الـ RGPD و قانون المغرب 09-08: لازم موافقة صريحة قبل أي رسالة تجارية.',
      '**التردد.** رسالة أو جوج فالأسبوع. كثر من هكذا = spam، قل = الناس تنسى.',
      '**المحتوى.** 80% قيمة (نصائح، قصص) و 20% عرض (بيع). هكذا كايـبني الثقة.',
      'ابدأ بقائمة صغيرة (100 إيميل) و صحيح: send يدوي، من بعد أتمتت.',
      'Molios Empire عنده مقالات و حملة: moliosempire.com',
    ],
  },
  'google-my-business-ma': {
    title: 'Google My Business فالمغرب: دليل مجاني 2026',
    cat: 'تجارة',
    date: '2026-11-24',
    body: [
      'كايتسولو الناس: "كيفاش نظهر فـ Google Maps فالمغرب؟" الجواب: Google Business Profile، مجاني 100%.',
      '**لماذا ضروري؟** كايظهر فالبحث المحلي و فالخرائط. الزبون اللي كايـقلّب قرب منك كيلقاك أولاً.',
      '**الخطوات.** افتح business.google.com → زيد الاسم، الفئة، العنوان، الهاتف، ساعات العمل.',
      '**الصور.** صور حقيقية للمحل و المنتجات. البروفايل بالصور كايـجيب 4 مرات أكثر زيارات.',
      '**التقييمات.** طلب من كل زبون سعيد يكتب تقييم 5 نجوم. الرد على التقييمات (حتى السلبية).',
      '**المشاركات.** نشر العروض و الأخبار بانتظام. النشاط = ترتيب أعلى.',
      'انتبه: المعلومات لازم تكون طبق الأصل فكل المنصات (NAP). الاختلاف كايـضر الـ SEO.',
      'جرّب متجرك على Molios Empire: moliosempire.com',
    ],
  },
  'freelance-morocco': {
    title: 'الفريلانس فالمغرب: من الصفر حتى الدولار',
    cat: 'ربح',
    date: '2026-11-24',
    body: [
      'الفريلانس فالمغرب كايـكبر: التصميم، الكتابة، المونتاج، البرمجة و التسويق الرقمي. ولكن البداية صعيبة.',
      '**المهنة الأولى.** اختار مهارة وحدة و تعلّمها بعمق. مثلاً: تصميم الهوية البصرية ولا تطوير الويب.',
      '**البورتفوليو.** حتى لو معندكش زباين، صاوب مشاريع شخصية و مضروبة كأمثلة. العمل خير من الكلام.',
      '**المنصات.** Khamsat، Mostaql، Upwork، Fiverr، Malt. ابدأ بالمنصات العربية باش تبني التقييمات.',
      '**الثمن.** ما تبيعش رخيص. السعر المنخفض = زباين صعياب و تعب. حدد ثمن بالساعة ولا بالمشروع.',
      '**الدفع.** استعمل PayPal ولا Payoneer ولا Wise. طالب بـ 50% مقدم قبل البدء.',
      '**الضريبة.** الفريلانسير كايـحتاج يوماً شهادة المهنة و التسجيل الضريبي (RC). وثّق أوراقك و راقب القانون.',
      'السر: التخصص + الانتظام + الجودة. هادو لكانو كايـربحو بالدولار من دارهم.',
      'زيد مهاراتك على Molios Empire: moliosempire.com',
    ],
  },
  'social-income': {
    title: 'الربح من السوشيال ميديا: 7 طرق مجربة',
    cat: 'ربح',
    date: '2026-11-21',
    body: [
      'السوشيال ميديا مصدر دخل حقيقي. 7 طرق:',
      '**1. الإعلانات المدفوعة** — تروّج لمنتجات الغير.',
      '**2. المنتجات الخاصة** — بيع ديالك.',
      '**3. الـ affiliate** — روّج و اخد عمولة.',
      '**4. الخدمات** — فريلانس (تصميم، كتابة، تسويق).',
      '**5. الدورات** — علم الناس شي حاجة كتعرفها.',
      '**6. الرعايات** — تعاون مع العلامات.',
      '**7. الـ Premium** — مولوس إمباير فيه Premium باش تربح.',
      'ابدأ بـ 1-2 و وسّع.',
    ],
  },
}

/** Articles written for international search intent; they have locale-specific OG cards. */
const GLOBAL_SLUGS = [
  'arabic-social-network-diaspora', 'social-network-moroccan-entrepreneurs',
  'personal-brand-moroccan-creator-abroad', 'arabic-community-building-global-brands',
  'arabic-first-community-platform', 'marketing-to-moroccan-diaspora',
  'localization-checklist-darija',
  '90-day-web-dev-challenge', 'developer-portfolio-that-gets-hired', 'learn-to-code-in-arabic',
] as const

export function generateStaticParams() {
  const extra = Object.keys(getDictionary('ar').blogPosts as Record<string, unknown>)
  return ['ar', 'en', 'fr', 'es'].flatMap((lang) =>
    [...new Set([...Object.keys(POSTS), ...extra])].map((slug) => ({ lang, slug }))
  )
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params
  const locale = hasLocale(lang) ? lang : 'ar'
  const p = POSTS[slug]
  const t = getDictionary(locale)
  const local = (t.blogPosts as Record<string, { title: string; excerpt: string; category: string; read: string; date: string }>)[slug]
  const title = local?.title ?? p?.title ?? t.meta.blogTitle
  const description = local?.excerpt ?? p?.body[0] ?? ''
  const image = GLOBAL_SLUGS.includes(slug as (typeof GLOBAL_SLUGS)[number]) && locale !== 'ar'
    ? `/og/${slug}-${locale}.png`
    : undefined
  return pageMeta(lang, `${title} | Molios Empire`, description, `/blog/${slug}`, image)
}

export default async function PostPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = hasLocale(lang) ? lang : 'ar'
  const t = getDictionary(locale)
  const local = (t.blogPosts as Record<string, { title: string; excerpt: string; category: string; read: string; date: string }>)[slug]
  const legacy = POSTS[slug]
  if (!legacy && !local) notFound()
  const bodies = (t.articleBodies as Record<string, string[]>)[slug] ?? legacy?.body ?? []
  const sourceDate = legacy?.date ?? local?.date ?? ''
  const title = local?.title ?? legacy?.title ?? t.meta.blogTitle
  const category = local?.category ?? legacy?.cat ?? t.blog.heading
  const isArabic = locale === 'ar'
  // International articles first, so every post passes link equity to the
  // pages that target global search intent. Locale-aware Link keeps hreflang.
  const allPosts = Object.entries(t.blogPosts as Record<string, { title: string }>)
    .filter(([key]) => key !== slug)
  const related = [
    ...allPosts.filter(([key]) => (GLOBAL_SLUGS as readonly string[]).includes(key)),
    ...allPosts.filter(([key]) => !(GLOBAL_SLUGS as readonly string[]).includes(key)),
  ].slice(0, 3)

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: title,
            description: local?.excerpt ?? legacy?.body[0] ?? '',
            inLanguage: locale === 'ar' ? 'ar-MA' : locale === 'fr' ? 'fr' : 'en',
            datePublished: sourceDate,
            author: { '@type': 'Organization', name: 'Molios Empire', url: 'https://www.moliosempire.com' },
            publisher: {
              '@type': 'Organization',
              name: 'Molios Empire',
              logo: { '@type': 'ImageObject', url: 'https://www.moliosempire.com/android-chrome-192x192.png' },
            },
            image: (GLOBAL_SLUGS as readonly string[]).includes(slug) && locale !== 'ar'
              ? `https://www.moliosempire.com/og/${slug}-${locale}.png`
              : 'https://www.moliosempire.com/og-image.png',
            mainEntityOfPage: `https://www.moliosempire.com/${locale}/blog/${slug}`,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Molios Empire', item: `https://www.moliosempire.com/${locale}` },
              { '@type': 'ListItem', position: 2, name: t.nav.blog, item: `https://www.moliosempire.com/${locale}/blog` },
              { '@type': 'ListItem', position: 3, name: title, item: `https://www.moliosempire.com/${locale}/blog/${slug}` },
            ],
          }),
        }}
      />
      <article className="max-w-3xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-4 text-xs">
          <span className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full">{category}</span>
          <span className="text-gray-500">{local?.read ?? sourceDate}</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-8">{title}</h1>
        <div lang={locale} dir={isArabic ? 'rtl' : 'ltr'} className="space-y-5 text-lg text-gray-300 leading-relaxed">
          {bodies.map((para, i) => (
            <p key={i}>{para.replace(/\*\*(.+?)\*\*/g, '$1')}</p>
          ))}
        </div>
        <div className="mt-12 bg-blue-600/20 rounded-2xl p-8 border border-blue-500/30 text-center">
          <h2 className="text-2xl font-bold mb-4">{t.auth.joinToday}</h2>
          <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-full transition">
            {t.auth.signUpFree}
          </Link>
        </div>
        <div className="mt-8 text-center">
          <Link href="/blog" className="text-blue-400 hover:text-blue-300">→ {t.nav.blog}</Link>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-gray-700 pt-10">
            <h2 className="text-2xl font-bold mb-6">{t.blog.title}</h2>
            <div className="grid gap-4">
              {related.map(([key, post]) => (
                <Link key={key} href={`/blog/${key}`} className="rounded-xl border border-gray-700 bg-gray-800/40 p-5 hover:border-blue-500/50 transition">
                  <span className="font-semibold text-blue-300">{post.title}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  )
}
