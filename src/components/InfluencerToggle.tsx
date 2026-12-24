import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';

interface UserProfile {
  id: string;
  username: string;
  is_influencer: boolean;
  influencer_niche?: string;
}

export function InfluencerToggle({ user, onUpdate }: { user: UserProfile; onUpdate: () => void }) {
  const [isSaving, setIsSaving] = useState(false);

  const toggleInfluencer = async () => {
    setIsSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('profiles')
        .update({ 
          is_influencer: !user.is_influencer,
          influencer_niche: !user.is_influencer ? user.influencer_niche || 'غير مصنف' : null 
        })
        .eq('id', user.id);

      if (error) throw error;
      onUpdate();
    } catch (err) {
      console.error(err);
      alert('خطأ فالتحديث، حاول مرة أخرى');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 p-2 border rounded">
      <div className="flex items-center justify-between">
        <span className="font-medium text-sm">
          {user.is_influencer ? '✅ مؤثر' : '👤 مستخدم عادي'}
        </span>
        <button
          onClick={toggleInfluencer}
          disabled={isSaving}
          className={`px-3 py-1 rounded text-sm transition-colors ${
            user.is_influencer ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
          }`}
        >
          {isSaving ? 'جاري...' : user.is_influencer ? 'ألغِ التأثير' : 'اجعل مؤثراً'}
        </button>
      </div>
      
      {user.is_influencer && (
        <select 
          defaultValue={user.influencer_niche || 'موضة'} 
          onChange={(e) => {/* يمكننا إضافة حالة هنا إذا أردنا */}}
          className="text-sm p-1 border rounded"
        >
          <option value="موضة">موضة</option>
          <option value="طبخ">طبخ</option>
          <option value="تقنية">تقنية</option>
          <option value="رياضة">رياضة</option>
          <option value="سياحة">سياحة</option>
          <option value="أخرى">أخرى</option>
        </select>
      )}
    </div>
  );
}
