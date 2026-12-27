export type SubjectId = 'islamic' | 'arabic' | 'french' | 'histgeo';

export type Direction = 'rtl' | 'ltr';

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface LessonSection {
  heading: string;
  bullets: string[];
  highlight?: string;
}

export interface LessonReference {
  title: string;
  source: 'AlloSchool' | '9rayti.com' | 'Scola.ma' | 'Moutamadris';
  url: string;
}

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  unitId: string;
  title: string;
  subtitle: string;
  readMinutes: number;
  summary: string;
  sections: LessonSection[];
  glossary: GlossaryTerm[];
  examTip: string;
  references?: LessonReference[];
}

export interface SubjectUnit {
  id: string;
  subjectId: SubjectId;
  title: string;
  description: string;
  order: number;
}

export interface SubjectMeta {
  id: SubjectId;
  title: string;
  englishLabel: string;
  subtitle: string;
  direction: Direction;
  color: string;
  darkColor: string;
  softBg: string;
  badgeText: string;
  icon: string;
  coefficient: string;
  sourceNote: string;
}

export type QuestionType = 'mcq' | 'true_false' | 'fill_blank' | 'match';

export interface MatchPair {
  left: string;
  right: string;
}

export interface QuizQuestion {
  id: string;
  nodeId: string;
  subjectId: SubjectId;
  type: QuestionType;
  prompt: string;
  context?: string;
  options?: string[];
  correctAnswer?: string;
  /** Word bank tokens for fill_blank */
  wordBank?: string[];
  /** Pairs for match questions */
  pairs?: MatchPair[];
  explanation: string;
}

export interface ExerciseNode {
  id: string;
  subjectId: SubjectId;
  unitId: string;
  title: string;
  subtitle: string;
  xpReward: number;
  order: number;
  icon: string;
  lessonId?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  subjectId?: SubjectId;
  source?: 'gemini' | 'offline';
}

export interface AiContext {
  subjectId?: SubjectId;
  lessonTitle?: string;
  questionPrompt?: string;
  userAnswer?: string;
  correctAnswer?: string;
}

export interface UserProgress {
  xp: number;
  streak: number;
  lastActiveDate: string;
  hearts: number;
  maxHearts: number;
  dailyGoalXp: number;
  todayXp: number;
  completedLessons: string[];
  completedNodes: string[];
  nodeStars: Record<string, number>;
  geminiApiKey: string;
}

export type AppTab = 'home' | 'practice' | 'ai' | 'profile';
