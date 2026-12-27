import React, { useState } from 'react';
import {
  CheckCircle2,
  Flame,
  KeyRound,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Trophy,
  Zap,
} from 'lucide-react';
import { ALL_LESSONS, EXERCISE_NODES } from '../data';
import type { UserProgress } from '../types/curriculum';

interface ProfileSettingsViewProps {
  progress: UserProgress;
  onUpdateApiKey: (key: string) => void;
  onUpdateDailyGoal: (goal: number) => void;
  onResetProgress: () => void;
}

export const ProfileSettingsView: React.FC<ProfileSettingsViewProps> = ({
  progress,
  onUpdateApiKey,
  onUpdateDailyGoal,
  onResetProgress,
}) => {
  const [keyInput, setKeyInput] = useState(progress.geminiApiKey);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateApiKey(keyInput.trim());
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div dir="rtl" className="font-arabic space-y-5 px-4 pb-10 pt-4">
      {/* Header Card */}
      <div className="flex items-center gap-3.5 rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-amber-400 to-orange-500 p-4 text-white shadow-[0_5px_0_#C2410C88]">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/25 text-3xl">
          🎓
        </div>
        <div>
          <h1 className="text-xl font-black">تلميذ الأولى باكالوريا</h1>
          <p className="text-xs font-bold text-white/90">
            BaciUp • التحضير للامتحان الجهوي الموحد
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-3xl border-2 border-slate-200 bg-white p-4">
          <div className="flex items-center gap-1.5 text-orange-500">
            <Flame className="h-5 w-5 fill-orange-500" />
            <span className="text-xl font-black text-slate-900">{progress.streak}</span>
          </div>
          <p className="mt-0.5 text-xs font-bold text-slate-500">أيام متتالية</p>
        </div>
        <div className="rounded-3xl border-2 border-slate-200 bg-white p-4">
          <div className="flex items-center gap-1.5 text-amber-500">
            <Zap className="h-5 w-5 fill-amber-400" />
            <span className="text-xl font-black text-slate-900">{progress.xp}</span>
          </div>
          <p className="mt-0.5 text-xs font-bold text-slate-500">مجموع النقاط XP</p>
        </div>
        <div className="rounded-3xl border-2 border-slate-200 bg-white p-4">
          <div className="flex items-center gap-1.5 text-emerald-500">
            <CheckCircle2 className="h-5 w-5" />
            <span className="text-xl font-black text-slate-900">
              {progress.completedLessons.length}/{ALL_LESSONS.length}
            </span>
          </div>
          <p className="mt-0.5 text-xs font-bold text-slate-500">دروس مكتملة</p>
        </div>
        <div className="rounded-3xl border-2 border-slate-200 bg-white p-4">
          <div className="flex items-center gap-1.5 text-sky-500">
            <Trophy className="h-5 w-5" />
            <span className="text-xl font-black text-slate-900">
              {progress.completedNodes.length}/{EXERCISE_NODES.length}
            </span>
          </div>
          <p className="mt-0.5 text-xs font-bold text-slate-500">تمارين مكتملة</p>
        </div>
      </div>

      {/* Daily Goal Picker */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-4">
        <h2 className="text-sm font-black text-slate-900">الهدف اليومي (XP)</h2>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[30, 60, 100].map((goal) => (
            <button
              key={goal}
              type="button"
              onClick={() => onUpdateDailyGoal(goal)}
              className={`duo-btn rounded-2xl border-2 py-2.5 text-sm font-black ${
                progress.dailyGoalXp === goal
                  ? 'border-[#46A302] bg-[#58CC02] text-white shadow-[0_3px_0_#46A302]'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              {goal} XP
            </button>
          ))}
        </div>
      </section>

      {/* Gemini API Key Settings */}
      <section className="rounded-3xl border-2 border-sky-200 bg-white p-4">
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-sky-600" />
          <h2 className="text-sm font-black text-slate-900">
            إعداد المساعد الذكي (Gemini API)
          </h2>
        </div>
        <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-500">
          يستخدم التطبيق نموذج <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px]">gemini-helium</code>.
          يُحفظ المفتاح محلياً في متصفحك فقط، ويعمل الوضع المحلي مباشرة حتى بدون مفتاح.
        </p>

        <form onSubmit={handleSaveKey} className="mt-3 space-y-2.5">
          <input
            type="password"
            dir="ltr"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="AIza..."
            className="h-11 w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-3.5 font-mono text-xs font-bold text-slate-800 focus:border-sky-400 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="duo-btn w-full rounded-2xl bg-[#1CB0F6] py-2.5 text-sm font-black text-white shadow-[0_3px_0_#1899D6]"
          >
            {savedNotice ? 'تم الحفظ بنجاح ✓' : 'حفظ مفتاح Gemini'}
          </button>
        </form>
        <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          آمن محلياً — لا يُرسل المفتاح إلا إلى Google Gemini API.
        </div>
      </section>

      {/* Capacitor Android Info */}
      <section className="rounded-3xl border-2 border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-slate-700" />
          <h2 className="text-sm font-black text-slate-900">جاهز للتحويل إلى تطبيق Android</h2>
        </div>
        <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-600">
          التطبيق مهيأ بملف <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">capacitor.config.ts</code>.
          بعد تثبيت JDK و Android SDK يمكنك تشغيل الأمر التالي لبناء ملف APK:
        </p>
        <pre
          dir="ltr"
          className="mt-2 overflow-x-auto rounded-2xl bg-slate-900 p-3 text-[11px] font-semibold text-emerald-300"
        >
          npm run build && npx cap add android && npx cap open android
        </pre>
      </section>

      {/* Reset Progress */}
      <button
        type="button"
        onClick={onResetProgress}
        className="duo-btn flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-rose-200 bg-rose-50 py-3 text-sm font-black text-rose-600 shadow-[0_3px_0_#FECDD3]"
      >
        <RotateCcw className="h-4 w-4" />
        إعادة ضبط التقدم
      </button>
    </div>
  );
};
