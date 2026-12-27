import React from 'react';
import { ChevronLeft, ChevronRight, Flame, Heart, Sparkles, Trophy, Zap } from 'lucide-react';
import { ALL_LESSONS, EXERCISE_NODES, getLessonsBySubject, SUBJECTS } from '../data';
import type { SubjectId, UserProgress } from '../types/curriculum';

interface HomeViewProps {
  progress: UserProgress;
  onOpenSubject: (subjectId: SubjectId) => void;
  onGoToPractice: (subjectId?: SubjectId) => void;
  onOpenAi: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  onOpenSubject,
  onGoToPractice,
  onOpenAi,
}) => {
  const goalPercent = Math.min(100, Math.round((progress.todayXp / progress.dailyGoalXp) * 100));
  const totalLessons = ALL_LESSONS.length;
  const completedLessonsCount = progress.completedLessons.length;
  const totalNodes = EXERCISE_NODES.length;
  const completedNodesCount = progress.completedNodes.length;

  return (
    <div className="space-y-5 px-4 pb-8 pt-4">
      {/* Top Stats Strip */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-latin text-2xl font-black tracking-tight text-slate-900">
            Baci<span className="text-[#58CC02]">Up</span>
          </h1>
          <p className="font-arabic text-xs font-bold text-slate-500">
            الأولى باكالوريا • الامتحان الجهوي
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1 rounded-2xl border-2 border-orange-200 bg-orange-50 px-2.5 py-1.5 text-orange-600"
            title="Daily streak"
          >
            <Flame className="h-4 w-4 fill-orange-500 text-orange-500" />
            <span className="text-sm font-black">{progress.streak}</span>
          </div>
          <div
            className="flex items-center gap-1 rounded-2xl border-2 border-amber-200 bg-amber-50 px-2.5 py-1.5 text-amber-600"
            title="Total XP"
          >
            <Zap className="h-4 w-4 fill-amber-400 text-amber-500" />
            <span className="text-sm font-black">{progress.xp}</span>
          </div>
          <div
            className="flex items-center gap-1 rounded-2xl border-2 border-rose-200 bg-rose-50 px-2.5 py-1.5 text-rose-500"
            title="Hearts"
          >
            <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
            <span className="text-sm font-black">{progress.hearts}</span>
          </div>
        </div>
      </div>

      {/* Daily Goal Card */}
      <div className="rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-[#58CC02] to-[#3DA600] p-4 text-white shadow-[0_5px_0_#2F8200]">
        <div className="flex items-start justify-between gap-3">
          <div dir="rtl" className="font-arabic flex-1 text-right">
            <div className="mb-1 inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
              <Trophy className="h-3.5 w-3.5" />
              هدف اليوم: {progress.todayXp} / {progress.dailyGoalXp} XP
            </div>
            <h2 className="text-lg font-black leading-snug">
              كمّل المراجعة اليوم بخطوات بسيطة!
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-white/90">
              {completedLessonsCount}/{totalLessons} دروس • {completedNodesCount}/{totalNodes} تمارين
            </p>
          </div>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-2xl">
            🎯
          </div>
        </div>

        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-black/20">
          <div
            className="h-full rounded-full bg-[#FFC800] transition-all duration-500"
            style={{ width: `${Math.max(8, goalPercent)}%` }}
          />
        </div>

        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => onGoToPractice()}
            className="duo-btn font-arabic flex-1 rounded-2xl bg-white px-4 py-2.5 text-sm font-black text-[#3B8B00] shadow-[0_3px_0_rgba(0,0,0,0.18)]"
          >
            ابدأ التمارين ⚡
          </button>
          <button
            type="button"
            onClick={onOpenAi}
            className="duo-btn flex items-center justify-center gap-1.5 rounded-2xl bg-black/20 px-3.5 py-2.5 text-sm font-black text-white shadow-[0_3px_0_rgba(0,0,0,0.2)] hover:bg-black/25"
          >
            <Sparkles className="h-4 w-4" />
            <span className="font-arabic">اسأل الذكاء</span>
          </button>
        </div>
      </div>

      {/* 4 Separate Subject Sections */}
      <div>
        <div className="mb-3 flex items-center justify-between" dir="rtl">
          <h3 className="font-arabic text-base font-black text-slate-800">
            المواد الأربع للامتحان الجهوي
          </h3>
          <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
            4 أقسام مستقلة
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {SUBJECTS.map((subject) => {
            const lessons = getLessonsBySubject(subject.id);
            const doneCount = lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const pct = lessons.length > 0 ? Math.round((doneCount / lessons.length) * 100) : 0;
            const isRtl = subject.direction === 'rtl';

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onOpenSubject(subject.id)}
                dir={subject.direction}
                className="duo-btn group w-full rounded-3xl border-2 border-slate-200 bg-white p-4 text-start transition-colors hover:border-slate-300"
                style={{ boxShadow: `0 4px 0 ${subject.darkColor}33` }}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl shadow-inner"
                    style={{ backgroundColor: subject.softBg }}
                  >
                    {subject.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4
                        className={`truncate text-lg font-black text-slate-900 ${
                          isRtl ? 'font-arabic' : 'font-latin'
                        }`}
                      >
                        {subject.title}
                      </h4>
                      <span
                        className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold"
                        style={{
                          backgroundColor: subject.softBg,
                          color: subject.badgeText,
                        }}
                      >
                        {subject.coefficient}
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 truncate text-xs font-semibold text-slate-500 ${
                        isRtl ? 'font-arabic' : 'font-latin'
                      }`}
                    >
                      {subject.subtitle}
                    </p>

                    {/* Progress bar */}
                    <div className="mt-2.5 flex items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${Math.max(doneCount > 0 ? 12 : 0, pct)}%`, backgroundColor: subject.color }}
                        />
                      </div>
                      <span className="text-[11px] font-extrabold text-slate-500">
                        {doneCount}/{lessons.length}
                      </span>
                    </div>
                  </div>

                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: subject.color }}
                  >
                    {isRtl ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sources attribution pill */}
      <div className="rounded-2xl border border-slate-200 bg-white/80 px-3.5 py-2.5 text-center text-[11px] font-semibold text-slate-500">
        Curated for 1er Bac Régional from{' '}
        <span className="font-bold text-slate-700">AlloSchool</span>,{' '}
        <span className="font-bold text-slate-700">Scola.ma</span> &amp;{' '}
        <span className="font-bold text-slate-700">9rayti.com</span>
      </div>
    </div>
  );
};
