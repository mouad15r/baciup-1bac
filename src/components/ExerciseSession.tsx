import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  Sparkles,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { getQuestionsByNode, SUBJECT_MAP } from '../data';
import type { AiContext, ExerciseNode } from '../types/curriculum';

interface ExerciseSessionProps {
  node: ExerciseNode;
  hearts: number;
  onExit: () => void;
  onLoseHeart: () => void;
  onComplete: (result: { nodeId: string; xpEarned: number; stars: number; accuracy: number }) => void;
  onAskAi: (context: AiContext) => void;
}

export const ExerciseSession: React.FC<ExerciseSessionProps> = ({
  node,
  hearts,
  onExit,
  onLoseHeart,
  onComplete,
  onAskAi,
}) => {
  const subject = SUBJECT_MAP[node.subjectId];
  const isRtl = subject.direction === 'rtl';
  const questions = useMemo(() => getQuestionsByNode(node.id), [node.id]);

  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [activeLeft, setActiveLeft] = useState<string | null>(null);

  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[index];

  const shuffledRight = useMemo(() => {
    if (!question?.pairs) return [];
    const items = question.pairs.map((p) => p.right);
    return [...items].sort((a, b) => a.localeCompare(b));
  }, [question]);

  if (!question) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center p-6 text-center">
        <p className="font-arabic text-base font-bold text-slate-700">
          لا توجد أسئلة متاحة حالياً.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="duo-btn mt-4 rounded-2xl bg-[#58CC02] px-6 py-3 font-black text-white shadow-[0_4px_0_#46A302]"
        >
          رجوع
        </button>
      </div>
    );
  }

  const canCheck = (() => {
    if (question.type === 'mcq' || question.type === 'true_false') {
      return selectedOption !== null;
    }
    if (question.type === 'fill_blank') {
      return selectedWords.length >= 2;
    }
    if (question.type === 'match' && question.pairs) {
      return Object.keys(matchedPairs).length === question.pairs.length;
    }
    return false;
  })();

  const checkAnswer = () => {
    let isCorrect = false;
    if (question.type === 'mcq' || question.type === 'true_false') {
      isCorrect = selectedOption === question.correctAnswer;
    } else if (question.type === 'fill_blank') {
      const built = selectedWords.join(' ').trim();
      isCorrect = built === (question.correctAnswer || '').trim();
    } else if (question.type === 'match' && question.pairs) {
      isCorrect = question.pairs.every((p) => matchedPairs[p.left] === p.right);
    }

    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setFeedback('correct');
    } else {
      onLoseHeart();
      setFeedback('wrong');
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      const accuracy = Math.round((correctCount / questions.length) * 100);
      const stars = accuracy >= 90 ? 3 : accuracy >= 60 ? 2 : 1;
      const xpEarned = Math.max(10, Math.round(node.xpReward * (accuracy / 100)) + 5);
      setFinished(true);
      onComplete({ nodeId: node.id, xpEarned, stars, accuracy });
      return;
    }
    setIndex((i) => i + 1);
    setSelectedOption(null);
    setSelectedWords([]);
    setMatchedPairs({});
    setActiveLeft(null);
    setFeedback('idle');
  };

  const handleMatchRight = (rightItem: string) => {
    if (!activeLeft || feedback !== 'idle') return;
    setMatchedPairs((prev) => {
      const next = { ...prev };
      // remove previous owner of rightItem
      for (const k of Object.keys(next)) {
        if (next[k] === rightItem) delete next[k];
      }
      next[activeLeft] = rightItem;
      return next;
    });
    setActiveLeft(null);
  };

  const progressPct = Math.round(((index + (feedback !== 'idle' ? 1 : 0)) / questions.length) * 100);

  if (finished) {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    const stars = accuracy >= 90 ? 3 : accuracy >= 60 ? 2 : 1;
    const xpEarned = Math.max(10, Math.round(node.xpReward * (accuracy / 100)) + 5);

    return (
      <div
        dir={subject.direction}
        className={`flex min-h-screen flex-col items-center justify-center bg-white px-6 py-10 text-center ${
          isRtl ? 'font-arabic' : 'font-latin'
        }`}
      >
        <div className="animate-pop-in flex flex-col items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-amber-100 text-5xl shadow-inner">
            <Trophy className="h-14 w-14 text-[#FFC800]" />
          </div>

          <h1 className="mt-5 text-2xl font-black text-slate-900">
            {isRtl ? 'أحسنت! أنهيت التمرين' : 'Bravo ! Exercice terminé'}
          </h1>
          <p className="mt-1 text-sm font-semibold text-slate-500">{node.title}</p>

          <div className="mt-4 flex gap-2 text-2xl">
            {[1, 2, 3].map((s) => (
              <span key={s} className={s <= stars ? 'opacity-100' : 'opacity-25'}>
                ⭐
              </span>
            ))}
          </div>

          <div className="mt-6 grid w-full max-w-xs grid-cols-2 gap-3">
            <div className="rounded-3xl border-2 border-amber-200 bg-amber-50 p-4">
              <div className="flex items-center justify-center gap-1 text-amber-600">
                <Zap className="h-5 w-5 fill-amber-400" />
                <span className="text-xl font-black">+{xpEarned}</span>
              </div>
              <p className="mt-0.5 text-xs font-bold text-amber-700">XP</p>
            </div>

            <div className="rounded-3xl border-2 border-lime-200 bg-lime-50 p-4">
              <p className="text-xl font-black text-[#46A302]">{accuracy}%</p>
              <p className="mt-0.5 text-xs font-bold text-[#46A302]">
                {isRtl ? 'الدقة' : 'Précision'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="duo-btn mt-8 w-full max-w-xs rounded-2xl bg-[#58CC02] px-6 py-4 text-base font-black text-white shadow-[0_5px_0_#46A302]"
          >
            {isRtl ? 'متابعة المسار' : 'Continuer le parcours'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      dir={subject.direction}
      className={`flex min-h-screen flex-col bg-white ${isRtl ? 'font-arabic' : 'font-latin'}`}
    >
      {/* Top Progress Header */}
      <header className="flex items-center gap-3 px-4 pb-3 pt-4">
        <button
          type="button"
          onClick={onExit}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Exit quiz"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-[#58CC02] transition-all duration-300"
            style={{ width: `${Math.max(8, progressPct)}%` }}
          />
        </div>

        <div className="flex shrink-0 items-center gap-1 font-black text-rose-500">
          <Heart className="h-5 w-5 fill-rose-500 text-rose-500" />
          <span className="text-sm">{hearts}</span>
        </div>
      </header>

      {/* Question Body */}
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col px-4 pt-3 pb-36">
        <span
          className="mb-2 inline-flex w-fit items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold"
          style={{ backgroundColor: subject.softBg, color: subject.badgeText }}
        >
          {subject.icon} {node.title} • {index + 1}/{questions.length}
        </span>

        <h2 className="text-xl font-black leading-snug text-slate-900">{question.prompt}</h2>

        {/* MCQ & TRUE/FALSE */}
        {(question.type === 'mcq' || question.type === 'true_false') && question.options && (
          <div className="mt-6 space-y-3">
            {question.options.map((opt) => {
              const isSelected = selectedOption === opt;
              let borderStyle = 'border-slate-200 bg-white text-slate-800 shadow-[0_3px_0_#CBD5E1]';
              if (feedback === 'idle' && isSelected) {
                borderStyle =
                  'border-sky-400 bg-sky-50 text-sky-900 shadow-[0_3px_0_#38BDF8]';
              } else if (feedback !== 'idle' && opt === question.correctAnswer) {
                borderStyle =
                  'border-[#58CC02] bg-lime-50 text-[#3B8B00] shadow-[0_3px_0_#46A302]';
              } else if (feedback === 'wrong' && isSelected) {
                borderStyle =
                  'border-[#FF4B4B] bg-rose-50 text-rose-700 shadow-[0_3px_0_#EA2B2B] animate-shake';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={feedback !== 'idle'}
                  onClick={() => setSelectedOption(opt)}
                  className={`duo-btn w-full rounded-2xl border-2 px-4 py-3.5 text-start text-sm font-extrabold leading-relaxed transition-all ${borderStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {/* FILL IN THE BLANK (Word Bank) */}
        {question.type === 'fill_blank' && question.wordBank && (
          <div className="mt-6 space-y-5">
            <div className="min-h-[64px] rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-3 flex flex-wrap gap-2 items-center">
              {selectedWords.length === 0 ? (
                <span className="text-xs font-bold text-slate-400">
                  {isRtl ? 'اضغط على الكلمات المناسبة بالأسفل...' : 'Appuie sur les mots ci-dessous...'}
                </span>
              ) : (
                selectedWords.map((w, idx) => (
                  <button
                    key={`${w}-${idx}`}
                    type="button"
                    disabled={feedback !== 'idle'}
                    onClick={() => setSelectedWords((prev) => prev.filter((_, i) => i !== idx))}
                    className="duo-btn rounded-xl border-2 border-sky-400 bg-sky-50 px-3.5 py-2 text-sm font-black text-sky-800 shadow-[0_2px_0_#38BDF8]"
                  >
                    {w}
                  </button>
                ))
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              {question.wordBank.map((word) => {
                const used = selectedWords.includes(word);
                return (
                  <button
                    key={word}
                    type="button"
                    disabled={used || feedback !== 'idle'}
                    onClick={() => setSelectedWords((prev) => [...prev, word])}
                    className={`duo-btn rounded-2xl border-2 px-4 py-2.5 text-sm font-black transition-all ${
                      used
                        ? 'border-slate-200 bg-slate-100 text-slate-300'
                        : 'border-slate-300 bg-white text-slate-800 shadow-[0_3px_0_#CBD5E1]'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* MATCH PAIRS */}
        {question.type === 'match' && question.pairs && (
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="space-y-2.5">
              {question.pairs.map((p) => {
                const paired = matchedPairs[p.left];
                const isActive = activeLeft === p.left;
                return (
                  <button
                    key={p.left}
                    type="button"
                    disabled={feedback !== 'idle'}
                    onClick={() => setActiveLeft(isActive ? null : p.left)}
                    className={`duo-btn w-full rounded-2xl border-2 px-3 py-3 text-xs font-extrabold leading-snug ${
                      isActive
                        ? 'border-sky-400 bg-sky-50 text-sky-800 shadow-[0_3px_0_#38BDF8]'
                        : paired
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 shadow-[0_3px_0_#34D399]'
                        : 'border-slate-200 bg-white text-slate-800 shadow-[0_3px_0_#CBD5E1]'
                    }`}
                  >
                    <div>{p.left}</div>
                    {paired && (
                      <div className="mt-1 truncate rounded-lg bg-white/80 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                        ← {paired}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              {shuffledRight.map((rightItem) => {
                const isUsed = Object.values(matchedPairs).includes(rightItem);
                return (
                  <button
                    key={rightItem}
                    type="button"
                    disabled={feedback !== 'idle' || !activeLeft}
                    onClick={() => handleMatchRight(rightItem)}
                    className={`duo-btn w-full rounded-2xl border-2 px-3 py-3 text-xs font-extrabold leading-snug ${
                      isUsed
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-700'
                        : activeLeft
                        ? 'border-amber-300 bg-amber-50 text-amber-900 shadow-[0_3px_0_#FBBF24]'
                        : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    {rightItem}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Action / Feedback Sheet */}
      <footer
        className={`sticky bottom-0 z-30 w-full border-t-2 px-4 pt-4 transition-colors ${
          feedback === 'correct'
            ? 'border-lime-300 bg-[#D7FFB8]'
            : feedback === 'wrong'
            ? 'border-rose-300 bg-[#FFDFE0]'
            : 'border-slate-200 bg-white'
        }`}
        style={{ paddingBottom: 'max(1rem, var(--safe-bottom))' }}
      >
        <div className="mx-auto max-w-lg">
          {feedback !== 'idle' && (
            <div className="mb-3 animate-pop-in">
              <div className="flex items-start gap-2.5">
                {feedback === 'correct' ? (
                  <CheckCircle2 className="h-7 w-7 shrink-0 text-[#46A302]" />
                ) : (
                  <XCircle className="h-7 w-7 shrink-0 text-[#EA2B2B]" />
                )}
                <div className="flex-1">
                  <p
                    className={`text-base font-black ${
                      feedback === 'correct' ? 'text-[#3B8B00]' : 'text-[#C81E1E]'
                    }`}
                  >
                    {feedback === 'correct'
                      ? isRtl
                        ? 'إجابة ممتازة!'
                        : 'Excellent !'
                      : isRtl
                      ? 'ليست الإجابة الصحيحة'
                      : 'Pas tout à fait !'}
                  </p>
                  <p className="mt-0.5 text-xs font-bold leading-relaxed text-slate-700">
                    {question.explanation}
                  </p>
                </div>
              </div>

              {feedback === 'wrong' && (
                <button
                  type="button"
                  onClick={() =>
                    onAskAi({
                      subjectId: node.subjectId,
                      lessonTitle: node.title,
                      questionPrompt: question.prompt,
                      userAnswer: selectedOption || selectedWords.join(' '),
                      correctAnswer: question.correctAnswer,
                    })
                  }
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-black text-sky-700 border border-sky-200 shadow-sm"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {isRtl ? 'اشرح لي أكثر مع الذكاء الاصطناعي' : 'Explique-moi avec l’IA'}
                </button>
              )}
            </div>
          )}

          {feedback === 'idle' ? (
            <button
              type="button"
              disabled={!canCheck}
              onClick={checkAnswer}
              className={`duo-btn w-full rounded-2xl px-6 py-3.5 text-base font-black transition-all ${
                canCheck
                  ? 'bg-[#58CC02] text-white shadow-[0_4px_0_#46A302]'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              {isRtl ? 'تحقّق' : 'VÉRIFIER'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className={`duo-btn w-full rounded-2xl px-6 py-3.5 text-base font-black text-white ${
                feedback === 'correct'
                  ? 'bg-[#58CC02] shadow-[0_4px_0_#46A302]'
                  : 'bg-[#FF4B4B] shadow-[0_4px_0_#EA2B2B]'
              }`}
            >
              {index + 1 >= questions.length
                ? isRtl
                  ? 'عرض النتيجة'
                  : 'VOIR LE RÉSULTAT'
                : isRtl
                ? 'التالي'
                : 'CONTINUER'}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
