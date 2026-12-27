import React, { useEffect, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { SubjectView } from './components/SubjectView';
import { LessonReader } from './components/LessonReader';
import { DuolingoPath } from './components/DuolingoPath';
import { ExerciseSession } from './components/ExerciseSession';
import { AiTutorView } from './components/AiTutorView';
import { ProfileSettingsView } from './components/ProfileSettingsView';
import { loadProgress, resetProgress, saveProgress } from './services/progressStore';
import type {
  AiContext,
  AppTab,
  ExerciseNode,
  Lesson,
  SubjectId,
  UserProgress,
} from './types/curriculum';

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [activeSubject, setActiveSubject] = useState<SubjectId | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [practiceSubject, setPracticeSubject] = useState<SubjectId>('islamic');
  const [activeQuizNode, setActiveQuizNode] = useState<ExerciseNode | null>(null);
  const [aiContext, setAiContext] = useState<AiContext | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab, activeSubject, activeLesson, activeQuizNode]);

  const handleToggleLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedLessons.includes(lessonId);
      if (alreadyDone) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        xp: prev.xp + 15,
        todayXp: prev.todayXp + 15,
      };
    });
  };

  const handleLoseHeart = () => {
    setProgress((prev) => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1),
    }));
  };

  const handleRefillHearts = () => {
    setProgress((prev) => ({
      ...prev,
      hearts: prev.maxHearts,
    }));
  };

  const handleCompleteNode = ({
    nodeId,
    xpEarned,
    stars,
  }: {
    nodeId: string;
    xpEarned: number;
    stars: number;
    accuracy: number;
  }) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + xpEarned,
      todayXp: prev.todayXp + xpEarned,
      completedNodes: prev.completedNodes.includes(nodeId)
        ? prev.completedNodes
        : [...prev.completedNodes, nodeId],
      nodeStars: {
        ...prev.nodeStars,
        [nodeId]: Math.max(prev.nodeStars[nodeId] || 0, stars),
      },
    }));
  };

  const handleAskAi = (ctx: AiContext) => {
    setAiContext(ctx);
    setActiveQuizNode(null);
    setActiveLesson(null);
    setActiveSubject(null);
    setActiveTab('ai');
  };

  const handleSelectTab = (tab: AppTab) => {
    setActiveTab(tab);
    setActiveLesson(null);
    setActiveQuizNode(null);
    if (tab !== 'home') {
      setActiveSubject(null);
    }
  };

  // Full-screen Duolingo quiz session
  if (activeQuizNode) {
    return (
      <div className="mx-auto min-h-screen w-full max-w-md bg-white shadow-xl">
        <ExerciseSession
          node={activeQuizNode}
          hearts={progress.hearts}
          onExit={() => setActiveQuizNode(null)}
          onLoseHeart={handleLoseHeart}
          onComplete={handleCompleteNode}
          onAskAi={handleAskAi}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-slate-50 shadow-2xl">
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {activeTab === 'home' && activeLesson && (
            <LessonReader
              lesson={activeLesson}
              isCompleted={progress.completedLessons.includes(activeLesson.id)}
              onBack={() => setActiveLesson(null)}
              onToggleComplete={handleToggleLessonComplete}
              onAskAi={handleAskAi}
              onStartQuizNode={(node) => {
                setPracticeSubject(node.subjectId);
                setActiveQuizNode(node);
              }}
            />
          )}

          {activeTab === 'home' && !activeLesson && activeSubject && (
            <SubjectView
              subjectId={activeSubject}
              progress={progress}
              onBack={() => setActiveSubject(null)}
              onOpenLesson={(lesson) => setActiveLesson(lesson)}
              onPracticeSubject={(subjectId) => {
                setPracticeSubject(subjectId);
                setActiveSubject(null);
                setActiveTab('practice');
              }}
              onAskAiForSubject={(subjectId) =>
                handleAskAi({ subjectId, lessonTitle: undefined })
              }
            />
          )}

          {activeTab === 'home' && !activeLesson && !activeSubject && (
            <HomeView
              progress={progress}
              onOpenSubject={(subjectId) => setActiveSubject(subjectId)}
              onGoToPractice={(subjectId) => {
                if (subjectId) setPracticeSubject(subjectId);
                setActiveTab('practice');
              }}
              onOpenAi={() => handleSelectTab('ai')}
            />
          )}

          {activeTab === 'practice' && (
            <DuolingoPath
              selectedSubject={practiceSubject}
              progress={progress}
              onSelectSubject={setPracticeSubject}
              onStartNode={(node) => setActiveQuizNode(node)}
              onRefillHearts={handleRefillHearts}
            />
          )}

          {activeTab === 'ai' && (
            <AiTutorView
              apiKey={progress.geminiApiKey}
              initialContext={aiContext}
              onClearContext={() => setAiContext(null)}
              onOpenSettings={() => handleSelectTab('profile')}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileSettingsView
              progress={progress}
              onUpdateApiKey={(key) =>
                setProgress((prev) => ({ ...prev, geminiApiKey: key }))
              }
              onUpdateDailyGoal={(goal) =>
                setProgress((prev) => ({ ...prev, dailyGoalXp: goal }))
              }
              onResetProgress={() => setProgress(resetProgress(true))}
            />
          )}
        </div>

        {!activeLesson && (
          <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
        )}
      </div>
    </div>
  );
}

export default App;
