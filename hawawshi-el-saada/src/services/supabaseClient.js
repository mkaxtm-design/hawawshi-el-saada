// ============================================================
// عميل Supabase
// بيقرأ المفتاحين من متغيرات البيئة (ملف .env محلياً أو GitHub Secrets عند النشر).
// لو المفاتيح مش موجودة => supabase = null والموقع يشتغل تلقائياً على localStorage.
// ============================================================
import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// هل المفاتيح موجودة فعلاً؟
export const isSupabaseConfigured = Boolean(url && anonKey);

// العميل نفسه (أو null لو مش مضبوط)
export const supabase = isSupabaseConfigured ? createClient(url, anonKey) : null;
