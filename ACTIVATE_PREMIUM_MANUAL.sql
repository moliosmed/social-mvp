-- ============================================================
-- Molios Empire — تفعيل Premium يدوياً (الدفع اليدوي)
-- الاستعمال: Supabase Dashboard → SQL Editor → شغّل هاد الملف
-- من بعد ما يوصلك إيصال التحويل/ PayPal من الزبون (29.90 MAD)
-- ============================================================

-- ⚠️ بدّل USER_EMAIL_OR_UUID بـ إيميل المستخدم أو الـ UUID ديالو
-- جلب الـ UUID من الإيميل:
-- SELECT id, email FROM auth.users WHERE email = 'CLIENT@EMAIL.COM';

-- 1) تفعيل Premium على البروفايل
UPDATE profiles
SET premium = true,
    premium_since = now()
WHERE id = (
  SELECT id FROM auth.users WHERE email = 'USER_EMAIL_OR_UUID'
);

-- 2) تسجيل الاشتراك (manual = دفع يدوي، بلا بوابة)
INSERT INTO premium_subscriptions (
  user_id, status, merchant_token, subscription_id,
  amount, currency, interval, current_period_end
)
SELECT
  id, 'active', 'manual', 'manual_' || to_char(now(), 'YYYYMMDDHH24MISS'),
  29.90, 'MAD', 'month', now() + interval '30 days'
FROM auth.users
WHERE email = 'USER_EMAIL_OR_UUID'
ON CONFLICT (user_id) DO UPDATE SET
  status = 'active',
  merchant_token = 'manual',
  current_period_end = now() + interval '30 days',
  updated_at = now();

-- 3) التحقق
SELECT p.id, p.username, p.premium, p.premium_since, s.status, s.current_period_end
FROM profiles p
LEFT JOIN premium_subscriptions s ON s.user_id = p.id
WHERE p.id = (SELECT id FROM auth.users WHERE email = 'USER_EMAIL_OR_UUID');

-- ============================================================
-- إلغاء Premium (عند انتهاء الشهر بلا تجديد):
-- UPDATE profiles SET premium = false WHERE id = 'USER_UUID';
-- UPDATE premium_subscriptions SET status = 'expired' WHERE user_id = 'USER_UUID';
-- ============================================================
