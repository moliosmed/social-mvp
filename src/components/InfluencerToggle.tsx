import { useState } from 'react';
import { supabase } from '../utils/supabase';

// نوع البيانات ديال المستخدم
interface UserProfile {
  id: string;
  username: string;
  is_influencer: boolean;
  influencer_niche?: string;
}

// قائمة المجالات المتاحة
const NICHES = ['موضة', 'طبخ', 'تقنية', 'رياضة', 'سياحة', 'أخرى'];

export function InfluencerToggle({ user, onUpdate }: { user: UserProfile; onUpdate: () => void }) {
  const [isSaving, setIsSaving] = useState(false);
  const [niche, setNiche] = useState(user.influencer_niche || 'موضة');

  const toggleInfluencer = async () => {
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ 
          is_influencer: !user.is_influencer,
          influencer_niche: !user.is_influencer ? niche : null 
        })
        .eq('id', user.id);

      if (error) throw error;
      onUpdate(); // باش ن refresho الواجهة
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
          className={`px-3 py-1 rounded text-sm ${
            user.is_influencer ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
          }`}
        >
          {isSaving ? '...' : user.is_influencer ? 'إلغاء' : 'ترقية لمؤثر'}
        </button>
      </div>
      
      {user.is_influencer && (
        <select 
          value={niche} 
          onChange={(e) => setNiche(e.target.value)}
          className="text-sm p-1 border rounded"
        >
          {NICHES.map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      )}
    </div>
  );
}
