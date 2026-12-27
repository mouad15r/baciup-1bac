import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Sparkles,
  Zap,
} from 'lucide-react';
import { EXERCISE_NODES, SUBJECT_MAP } from '../data';
import type { AiContext, ExerciseNode, Lesson } from '../types/curriculum';

interface LessonReaderProps {
  lesson: Lesson;
  isCompleted: boolean;
  onBack: () => void;
  onToggleComplete: (lessonId: string) => void;
  onAskAi: (context: AiContext) => void;
  onStartQuizNode: (node: ExerciseNode) => void;
}

export const LessonReader: React.FC<LessonReaderProps> = ({
  lesson,
  isCompleted,
  onBack,
  onToggleComplete,
  onAskAi,
  onStartQuizNode,
}) => {
  const subject = SUBJECT_MAP[lesson.subjectId];
  const isRtl = subject.direction === 'rtl';
  const linkedNode = EXERCISE_NODES.find((n) => n.lessonId === lesson.id);

  return (
    <div dir={subject.direction} className={`min-h-full pb-12 ${isRtl ? 'font-arabic' : 'font-latin'}`}>
      {/* Top Bar */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b-2 border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md">
        <button
          type="button"
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          aria-label="Back"
        >
          {isRtl ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
        </button>

        <span
          className="rounded-full px-3 py-1 text-xs font-extrabold"
          style={{ backgroundColor: subject.softBg, color: subject.badgeText }}
        >
          {subject.icon} {subject.title}
        </span>

        <button
          type="button"
          onClick={() =>
            onAskAi({
              subjectId: lesson.subjectId,
              lessonTitle: lesson.title,
            })
          }
          className="flex h-10 items-center gap-1 rounded-2xl bg-sky-50 px-3 text-xs font-extrabold text-sky-700 border-2 border-sky-200"
        >
          <Sparkles className="h-4 w-4" />
          {isRtl ? 'اسأل AI' : 'IA'}
        </button>
      </div>

      <div className="space-y-4 px-4 pt-4">
        {/* Title & Summary */}
        <div
          className="rounded-3xl p-5 text-white"
          style={{
            background: `linear-gradient(135deg, ${subject.color}, ${subject.darkColor})`,
            boxShadow: `0 4px 0 ${subject.darkColor}66`,
          }}
        >
          <p className="text-xs font-bold text-white/85">{lesson.subtitle}</p>
          <h1 className="mt-1 text-xl font-black leading-snug">{lesson.title}</h1>
          <p className="mt-2.5 rounded-2xl bg-white/15 p-3 text-sm font-semibold leading-relaxed text-white">
            {lesson.summary}
          </p>
        </div>

        {/* Lesson Sections */}
        {lesson.sections.map((section, idx) => (
          <article
            key={idx}
            className="rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-card"
          >
            <h2 className="flex items-center gap-2 text-base font-black text-slate-900">
              <span
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white"
                style={{ backgroundColor: subject.color }}
              >
                {idx + 1}
              </span>
              {section.heading}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {section.bullets.map((bullet, bIdx) => (
                <li
                  key={bIdx}
                  className="flex items-start gap-2 text-sm font-semibold leading-relaxed text-slate-700"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: subject.color }}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            {section.highlight && (
              <div
                className="mt-3 rounded-2xl border-2 p-3 text-sm font-bold leading-relaxed"
                style={{
                  backgroundColor: subject.softBg,
                  borderColor: `${subject.color}55`,
                  color: subject.badgeText,
                }}
              >
                {section.highlight}
              </div>
            )}
          </article>
        ))}

        {/* Glossary */}
        {lesson.glossary.length > 0 && (
          <section className="rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-card">
            <h2 className="text-base font-black text-slate-900">
              {isRtl ? 'المصطلحات المفتاحية' : 'Vocabulaire & notions clés'}
            </h2>
            <div className="mt-3 space-y-2">
              {lesson.glossary.map((item, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-slate-50 p-3 border border-slate-100"
                >
                  <span className="text-sm font-black text-slate-900">{item.term} : </span>
                  <span className="text-sm font-semibold text-slate-600">{item.definition}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Exam Tip */}
        <div className="flex items-start gap-3 rounded-3xl border-2 border-amber-200 bg-amber-50 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-white">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-amber-900">
              {isRtl ? 'نصيحة للامتحان الجهوي' : 'Astuce Examen Régional'}
            </h3>
            <p className="mt-0.5 text-sm font-semibold leading-relaxed text-amber-800">
              {lesson.examTip}
            </p>
          </div>
        </div>

        {/* External References */}
        {lesson.references && lesson.references.length > 0 && (
          <section className="rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-card">
            <h2 className="flex items-center gap-2 text-sm font-black text-slate-900">
              <BookMarked className="h-4 w-4 text-sky-600" />
              {isRtl ? 'المصادر والمراجع للتحميل والمراجعة' : 'Références & ressources externes'}
            </h2>
            <div className="mt-2.5 space-y-2">
              {lesson.references.map((ref, rIdx) => (
                <a
                  key={rIdx}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 transition-colors hover:border-sky-300 hover:bg-sky-50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold text-slate-800">
                      {ref.title}
                    </p>
                    <p className="text-[10px] font-bold text-sky-700">{ref.source}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Actions */}
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`duo-btn flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-black text-white ${
              isCompleted
                ? 'bg-emerald-500 shadow-[0_4px_0_#059669]'
                : 'bg-[#58CC02] shadow-[0_4px_0_#46A302]'
            }`}
          >
            <CheckCircle2 className="h-5 w-5" />
            {isCompleted
              ? isRtl
                ? 'تم إتمام الدرس ✓ (+15 XP)'
                : 'Leçon terminée ✓ (+15 XP)'
              : isRtl
                ? 'أنهيت قراءة الدرس (+15 XP)'
                : 'Marquer comme terminée (+15 XP)'}
          </button>

          {linkedNode && (
            <button
              type="button"
              onClick={() => onStartQuizNode(linkedNode)}
              className="duo-btn flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-sky-300 bg-sky-50 px-4 py-3.5 text-sm font-black text-sky-700 shadow-[0_4px_0_#7DD3FC]"
            >
              <Zap className="h-5 w-5 fill-sky-500 text-sky-500" />
              {isRtl ? 'تدرّب الآن على هذا الدرس (Duolingo)' : 'S’entraîner maintenant (Quiz Duolingo)'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
