import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Sparkles,
} from 'lucide-react';
import { getLessonsBySubject, getUnitsBySubject, SUBJECT_MAP } from '../data';
import type { Lesson, SubjectId, UserProgress } from '../types/curriculum';

interface SubjectViewProps {
  subjectId: SubjectId;
  progress: UserProgress;
  onBack: () => void;
  onOpenLesson: (lesson: Lesson) => void;
  onPracticeSubject: (subjectId: SubjectId) => void;
  onAskAiForSubject: (subjectId: SubjectId) => void;
}

export const SubjectView: React.FC<SubjectViewProps> = ({
  subjectId,
  progress,
  onBack,
  onOpenLesson,
  onPracticeSubject,
  onAskAiForSubject,
}) => {
  const subject = SUBJECT_MAP[subjectId];
  const units = getUnitsBySubject(subjectId);
  const allLessons = getLessonsBySubject(subjectId);
  const isRtl = subject.direction === 'rtl';
  const doneCount = allLessons.filter((l) => progress.completedLessons.includes(l.id)).length;

  return (
    <div dir={subject.direction} className={`min-h-full pb-10 ${isRtl ? 'font-arabic' : 'font-latin'}`}>
      {/* Subject Hero Header */}
      <div
        className="sticky top-0 z-20 px-4 pb-5 pt-4 text-white"
        style={{
          background: `linear-gradient(135deg, ${subject.color}, ${subject.darkColor})`,
          boxShadow: `0 4px 0 ${subject.darkColor}88`,
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 text-white hover:bg-white/30"
            aria-label="Back"
          >
            {isRtl ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
          </button>

          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold">
            {subject.coefficient} • {doneCount}/{allLessons.length}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-2xl">
            {subject.icon}
          </div>
          <div className="min-w-0">
            <h1 className="text-xl font-black leading-tight">{subject.title}</h1>
            <p className="text-xs font-semibold text-white/90">{subject.subtitle}</p>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => onPracticeSubject(subjectId)}
            className="duo-btn flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-white px-3 py-2 text-xs font-black shadow-[0_3px_0_rgba(0,0,0,0.18)]"
            style={{ color: subject.darkColor }}
          >
            <Flame className="h-4 w-4" />
            {isRtl ? 'تمارين هذا القسم' : 'Exercices Duolingo'}
          </button>
          <button
            type="button"
            onClick={() => onAskAiForSubject(subjectId)}
            className="duo-btn flex items-center justify-center gap-1.5 rounded-2xl bg-black/20 px-3.5 py-2 text-xs font-black text-white shadow-[0_3px_0_rgba(0,0,0,0.2)]"
          >
            <Sparkles className="h-4 w-4" />
            {isRtl ? 'اسأل الذكاء' : 'Aide IA'}
          </button>
        </div>
      </div>

      {/* Units and Lessons */}
      <div className="space-y-5 px-4 pt-5">
        {units.map((unit) => {
          const unitLessons = allLessons.filter((l) => l.unitId === unit.id);
          return (
            <section key={unit.id} className="space-y-2.5">
              <div>
                <h2 className="text-base font-black text-slate-900">{unit.title}</h2>
                <p className="text-xs font-semibold text-slate-500">{unit.description}</p>
              </div>

              <div className="space-y-2.5">
                {unitLessons.map((lesson) => {
                  const isDone = progress.completedLessons.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onOpenLesson(lesson)}
                      className="duo-btn flex w-full items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-3.5 text-start shadow-[0_3px_0_rgba(148,163,184,0.35)] hover:border-slate-300"
                    >
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: isDone ? '#ECFDF5' : subject.softBg,
                          color: isDone ? '#059669' : subject.darkColor,
                        }}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-6 w-6" />
                        ) : (
                          <BookOpen className="h-5 w-5" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-black text-slate-900 leading-snug">
                          {lesson.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs font-semibold text-slate-500">
                          {lesson.subtitle}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-500">
                        <Clock className="h-3 w-3" />
                        {lesson.readMinutes}m
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
