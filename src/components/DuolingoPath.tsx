import React from 'react';
import { Check, Flame, Heart, Lock, Play, Star, Zap } from 'lucide-react';
import { getNodesBySubject, SUBJECT_MAP, SUBJECTS } from '../data';
import type { ExerciseNode, SubjectId, UserProgress } from '../types/curriculum';

interface DuolingoPathProps {
  selectedSubject: SubjectId;
  progress: UserProgress;
  onSelectSubject: (subjectId: SubjectId) => void;
  onStartNode: (node: ExerciseNode) => void;
  onRefillHearts: () => void;
}

const OFFSET_PATTERN = [0, 34, 0, -34];

export const DuolingoPath: React.FC<DuolingoPathProps> = ({
  selectedSubject,
  progress,
  onSelectSubject,
  onStartNode,
  onRefillHearts,
}) => {
  const subject = SUBJECT_MAP[selectedSubject];
  const nodes = getNodesBySubject(selectedSubject);
  const isRtl = subject.direction === 'rtl';

  return (
    <div className="min-h-full pb-12">
      {/* Sticky Top Gamification Header */}
      <div className="sticky top-0 z-20 border-b-2 border-slate-200 bg-white/95 px-4 pb-3 pt-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-2xl border-2 border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-black text-orange-600">
              <Flame className="h-4 w-4 fill-orange-500 text-orange-500" />
              {progress.streak}
            </span>
            <span className="flex items-center gap-1 rounded-2xl border-2 border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-black text-amber-600">
              <Zap className="h-4 w-4 fill-amber-400 text-amber-500" />
              {progress.xp} XP
            </span>
          </div>

          <button
            type="button"
            onClick={progress.hearts < progress.maxHearts ? onRefillHearts : undefined}
            className="flex items-center gap-1 rounded-2xl border-2 border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-black text-rose-600"
            title={progress.hearts < progress.maxHearts ? 'Tap to refill hearts' : 'Full hearts'}
          >
            <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
            {progress.hearts}/{progress.maxHearts}
            {progress.hearts < progress.maxHearts && (
              <span className="ms-1 rounded-full bg-rose-500 px-1.5 py-0.5 text-[9px] text-white">
                +
              </span>
            )}
          </button>
        </div>

        {/* Subject Switcher Pills */}
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          {SUBJECTS.map((s) => {
            const active = s.id === selectedSubject;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectSubject(s.id)}
                className={`duo-btn flex items-center justify-center gap-1.5 rounded-2xl border-2 px-2 py-2 text-[11px] font-extrabold transition-all ${
                  active ? 'text-white' : 'border-slate-200 bg-white text-slate-600'
                }`}
                style={
                  active
                    ? {
                        backgroundColor: s.color,
                        borderColor: s.darkColor,
                        boxShadow: `0 3px 0 ${s.darkColor}`,
                      }
                    : undefined
                }
              >
                <span>{s.icon}</span>
                <span className={`truncate ${s.direction === 'rtl' ? 'font-arabic' : 'font-latin'}`}>
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Unit Banner */}
      <div className="px-4 pt-4">
        <div
          dir={subject.direction}
          className="rounded-3xl p-4 text-white"
          style={{
            background: `linear-gradient(135deg, ${subject.color}, ${subject.darkColor})`,
            boxShadow: `0 5px 0 ${subject.darkColor}AA`,
          }}
        >
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/80">
            {isRtl ? 'مسار التمارين التفاعلي' : 'PARCOURS INTERACTIF'}
          </p>
          <h1
            className={`mt-0.5 text-xl font-black ${isRtl ? 'font-arabic' : 'font-latin'}`}
          >
            {subject.icon} {subject.title}
          </h1>
          <p className={`mt-0.5 text-xs font-semibold text-white/90 ${isRtl ? 'font-arabic' : 'font-latin'}`}>
            {subject.subtitle}
          </p>
        </div>
      </div>

      {/* Winding Duolingo-Style Learning Path */}
      <div className="relative mx-auto mt-6 flex max-w-sm flex-col items-center px-4">
        {/* Decorative background stepping dots */}
        {nodes.map((node, index) => {
          const isCompleted = progress.completedNodes.includes(node.id);
          const prevCompleted = index === 0 || progress.completedNodes.includes(nodes[index - 1].id);
          const isUnlocked = true; // Allow learners to jump freely while visually highlighting the next active node
          const isCurrent = !isCompleted && prevCompleted;
          const stars = progress.nodeStars[node.id] || 0;
          const offsetX = OFFSET_PATTERN[index % OFFSET_PATTERN.length];

          return (
            <div
              key={node.id}
              className="relative flex w-full flex-col items-center"
              style={{ marginBottom: index < nodes.length - 1 ? '1.75rem' : '0' }}
            >
              {/* Connecting dashed curve indicator */}
              {index > 0 && (
                <div
                  className="mb-3 h-7 w-1.5 rounded-full"
                  style={{
                    backgroundColor: prevCompleted ? '#58CC02' : '#CBD5E1',
                  }}
                />
              )}

              {/* Active floating bubble */}
              {isCurrent && (
                <div
                  className="animate-float mb-2 rounded-xl border-2 border-slate-200 bg-white px-3 py-1 text-[11px] font-black shadow-sm"
                  style={{ color: subject.darkColor }}
                >
                  {isRtl ? 'ابدأ هنا!' : 'COMMENCER !'}
                </div>
              )}

              <div
                className="flex flex-col items-center"
                style={{ transform: `translateX(${offsetX}px)` }}
              >
                <button
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => onStartNode(node)}
                  className="duo-node relative flex h-[84px] w-[84px] items-center justify-center rounded-full text-3xl text-white focus:outline-none"
                  style={{
                    backgroundColor: isCompleted
                      ? '#58CC02'
                      : isCurrent
                      ? subject.color
                      : '#94A3B8',
                    boxShadow: isCompleted
                      ? '0 7px 0 #46A302'
                      : isCurrent
                      ? `0 7px 0 ${subject.darkColor}`
                      : '0 7px 0 #64748B',
                  }}
                >
                  {/* Inner highlight ring */}
                  <span className="pointer-events-none absolute inset-1.5 rounded-full border-2 border-white/25" />

                  {isCompleted ? (
                    <span className="flex flex-col items-center">
                      <Check className="h-9 w-9 stroke-[3.5]" />
                    </span>
                  ) : isUnlocked ? (
                    <span>{node.icon}</span>
                  ) : (
                    <Lock className="h-8 w-8 text-white/80" />
                  )}

                  {/* Small play badge for current node */}
                  {isCurrent && (
                    <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#FFC800] text-slate-900 shadow-sm">
                      <Play className="h-3.5 w-3.5 fill-slate-900" />
                    </span>
                  )}
                </button>

                {/* Stars row */}
                <div className="mt-2.5 flex items-center gap-0.5">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${
                        s <= stars
                          ? 'fill-[#FFC800] text-[#E5B400]'
                          : 'fill-slate-200 text-slate-300'
                      }`}
                    />
                  ))}
                </div>

                {/* Label card */}
                <div
                  dir={subject.direction}
                  className={`mt-1 max-w-[190px] rounded-2xl border border-slate-200 bg-white px-3 py-1.5 text-center shadow-sm ${
                    isRtl ? 'font-arabic' : 'font-latin'
                  }`}
                >
                  <p className="text-xs font-black text-slate-900 leading-snug">{node.title}</p>
                  <p className="text-[10px] font-bold text-slate-400">+{node.xpReward} XP</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
