# الدفع اليدوي — دليل المالك (Premium 29.90 MAD)
تاريخ: 2026-12-12 — الطريقة: تحويل بنكي / PayPal.Me + تفعيل يدوي في Supabase

## شنو تركّب فالموقع
- صفحة Pricing (`src/components/PricingClient.tsx`) فيها دابا قسم "الدفع اليدوي" تحت الـ Premium card:
  - 3 خطوات (حوّل → صيفط الإيصال → فعّلوا في أقل من 24 ساعة) بـ AR/EN/FR/ES
  - صندوق فيه: Bank transfer (RIB)، PayPal.Me، Amount 29.90 MAD، Reference
  - زر كيفتح إيميل جاهز إلى `mohamedbennah1@gmail.com` فيه موضوع + إيميل الحساب معمّر مسبقاً
- مازال خاصك تركّب جوج قيم فالكود (بلاصات TODO_OWNER):
  1. رقم **RIB** ديال الحساب البنكي
  2. رابط **PayPal.Me** ديالك
  - الملف: `src/components/PricingClient.tsx` (داخل صندوق الدفع اليدوي)

## كيفاش كتفعّل زبون خلّص
1. تأكد من وصول 29.90 MAD (كشف الحساب / PayPal)
2. افتح Supabase Dashboard → SQL Editor
3. شغّل `ACTIVATE_PREMIUM_MANUAL.sql` بعد تبديل `USER_EMAIL_OR_UUID` بإيميل الزبون
4. تحقق من ناتج الخطوة 3 (premium=true + status=active)
5. الزبون كيشوف "أنت Premium ✓" فصفحة الأسعار، والإعلانات كتختفي من الـ Feed

## انتهاء الاشتراك
- `current_period_end = now() + 30 days` — من بعد 30 يوم، شغّل سطور الإلغاء اللي فآخر الملف
- بلا renew تلقائي فاليدوي (كل شهر = تحويل + تفعيل جديد)

## الأرقام
- 29.90 MAD × 100 = 2,990 MAD/شهر
- 29.90 MAD × 1,000 = 29,900 MAD/شهر
- عمولات البنك على التحويل المحلي ~0-5 درهم — هامش ممتاز بلا عمولة بوابة

## ملي تبغي ترجع للدفع الأوتوماتيكي
- PayZone: Originator ID + Password من PayZone.ma → `vercel env add` + redeploy
- أو PayPal: Client ID + Plan ID + Webhook ID
- قسم الدفع اليدوي كيبقى ظاهر حتى للـ Premium (كيخفي من بعد التفعيل)

## نشر نهائي (2026-12-12)
- RIB BENNAH MOHAMED 230 010 3083661211000200 89 + IBAN MA64 2300 1030 8366 1211 0002 0089 + SWIFT CIHMMAMC — live على /ar/pricing, /en/pricing, /fr/pricing
- PayPal.Me https://paypal.me/mohamedbennah1 — live (href + text), 200 OK
- الدفع اليدوي كامل جاهز للاستقبال: تحويل بنكي أو PayPal → إيصال بالإيميل → ACTIVATE_PREMIUM_MANUAL.sql
