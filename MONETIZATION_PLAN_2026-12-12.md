# خطة الربح — Molios Empire Premium (SaaS، المغرب MAD)
تاريخ: 2026-12-12 — القرار: Molios Empire أولاً، اشتراك شهري، الجمهور المغرب (MAD)

## الوضع الحالي (موثق من الكود + Vercel + الموقع الحي)

### جاهز فالكود
- صفحة Pricing: Free (0 MAD) مقابل Premium **29.90 MAD/شهر** — `src/components/PricingClient.tsx` + القواميس AR/EN/FR/ES
- Premium features: علامة التوثيق ✓، بلا إعلانات، أولوية ظهور، إحصائيات متقدمة، دعم أولوية
- الدفع:
  - **PayZone** (المغرب): `/api/payzone/create-payment` + `/api/payzone/callback` — كارت بنكي مغربي / CMI
  - **PayPal**: `/api/paypal/activate` + `/api/paypal/webhook` — عملة MAD فـ SDK، plan_id من env
- قاعدة البيانات: `supabase/01_premium.sql` + `02_manual_premium.sql` (profiles.premium, premium_since, premium_subscriptions)
- Feed كيخفي الإعلانات على Premium (`!profile?.premium`) وكيقرا `profiles.premium`
- boosts + paid groups + referrals موجودة كقنوات دخل إضافية (08_boosts.sql, 10_paid_groups.sql, 11_referrals.sql)

### الناقص (سبب عدم الربح دابا)
1. **Vercel Production فيه غير 3 env vars**: GEMINI_API_KEY, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_SUPABASE_URL
   - ناقصين: `PAYZONE_ORIGINATOR_ID`, `PAYZONE_PASSWORD`, `NEXT_PUBLIC_PAYPAL_CLIENT_ID`, `NEXT_PUBLIC_PAYPAL_PLAN_ID`, `PAYPAL_WEBHOOK_ID`, `SUPABASE_SERVICE_ROLE_KEY`
   - بلا هادو: زر PayZone كيرجع "PayZone غير مُعد"، وزر PayPal ما كيترندرش أصلاً (code: `if (!clientId) return`)
2. صفحة `/en/pricing` الحية فيها PayPal text ولكن بلا PayZone (grep: 0 PayZone) — يعني حتى النص ما كيتبدلش على حسب الإعداد

## خطة التنفيذ (بالتسلسل)

### الخطوة 1 — تجهيز مفاتيح الدفع (انت، المستخدم)
- **PayZone**: افتح حساب تاجر عند PayZone.ma (كيطلبوا سجل تجاري/شركة أو auto-entrepreneur) — خد Originator ID + Password
- **PayPal** (اختياري كبداية، الـ MAD كيخدم): صاوب Plan بـ 29.90 MAD/شهر فـ PayPal Developer → خد Client ID + Plan ID + Webhook ID
- **Supabase**: خد SERVICE_ROLE_KEY من Dashboard → Settings → API (سرّي، Production فقط)

### الخطوة 2 — إضافة الـ env vars في Vercel (أنا)
```
vercel env add PAYZONE_ORIGINATOR_ID production
vercel env add PAYZONE_PASSWORD production
vercel env add NEXT_PUBLIC_PAYPAL_CLIENT_ID production
vercel env add NEXT_PUBLIC_PAYPAL_PLAN_ID production
vercel env add PAYPAL_WEBHOOK_ID production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel --prod --yes
```
ملاحظة: NEXT_PUBLIC_* كتتبنى وقت الـ build — خاص redeploy مورا الإضافة.

### الخطوة 3 — التحقق (أنا)
- curl `/en/pricing` → خاص يبان PayZone + PayPal
- تجربة شراء حقيقية بـ 29.90 MAD (أو test mode ديال PayZone) → تأكيد `profiles.premium = true` + `premium_subscriptions` row
- التأكد أن الإعلانات كتختفي على حساب Premium فـ Feed

### الخطوة 4 — الترويج للـ Premium (أنا، نفس حملة LinkedIn/Instagram)
- منشورات EN/FR/AR: "29.90 درهم/شهر — توثيق ✓، بلا إعلانات، أولوية ظهور"
- روابط: https://www.moliosempire.com/ar/pricing (و /en/pricing، /fr/pricing)
- صور من public/social/global + جديدة للـ Premium

### الخطوة 5 — قنوات دخل إضافية (من بعد أول اشتراك)
- Boosts مدفوعة (08_boosts.sql جاهز)
- Paid Groups (10_paid_groups.sql)
- Referrals (11_referrals.sql)

## الأرقام المستهدفة (المغرب)
- 29.90 MAD × 100 مشترك = 2,990 MAD/شهر
- 29.90 MAD × 1,000 مشترك = 29,900 MAD/شهر
- PayZone كياخد عمولة ~2-3% على الكارت المغربي (أرخص من PayPal للـ MAD المحلي)

## شنو خاصك تدير دابا
1. افتح حساب PayZone.ma وجيب Originator ID + Password
2. (اختياري) PayPal Developer Plan
3. قوليا "المفاتيح واجدة" — نضيفهم فـ Vercel ونعمل redeploy ونتحقق

## تحديث 2026-12-12 — محاولة "ديرهوم نتا" (بلا مفاتيح)
- Vercel Production verified by `vercel env ls/pull`: only GEMINI_API_KEY, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_SUPABASE_URL. No SUPABASE_SERVICE_ROLE_KEY, no PAYZONE_*, no PAYPAL_*.
- Supabase REST with local anon key returns 401 Invalid API key (local key stale vs production project wpkuvayglacdavdioesv) — cannot verify DB state from here.
- Manual premium path exists in SQL (02_manual_premium.sql: profiles.premium=true + premium_subscriptions manual 29.90 MAD) but needs Supabase Dashboard (owner login) or SERVICE_ROLE_KEY in Vercel.
- Conclusion: code-side work is DONE. Remaining blocker is owner-only credentials: (1) Supabase SERVICE_ROLE_KEY from Dashboard → Settings → API, (2) PayZone Originator+Password or PayPal Client/Plan ID. Cannot be created by agent.
- Interim (no gateway): owner collects via bank transfer / PayPal.Me, then runs 02_manual_premium.sql per user UUID in Supabase SQL Editor. Zero code change needed.
