import type { UserProgress } from '../types/curriculum';

const STORAGE_KEY = 'baciup_1bac_progress_v1';

const todayStr = () => new Date().toISOString().slice(0, 10);

export const DEFAULT_PROGRESS: UserProgress = {
  xp: 40,
  streak: 1,
  lastActiveDate: todayStr(),
  hearts: 5,
  maxHearts: 5,
  dailyGoalXp: 60,
  todayXp: 20,
  completedLessons: [],
  completedNodes: [],
  nodeStars: {},
  geminiApiKey: '',
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = todayStr();
    const isNewDay = parsed.lastActiveDate !== today;

    let streak = typeof parsed.streak === 'number' ? parsed.streak : 1;
    if (isNewDay && parsed.lastActiveDate) {
      const last = new Date(parsed.lastActiveDate).getTime();
      const now = new Date(today).getTime();
      const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        streak = streak + 1;
      } else if (diffDays > 1) {
        streak = 1;
      }
    }

    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      streak,
      lastActiveDate: today,
      todayXp: isNewDay ? 0 : (parsed.todayXp ?? 0),
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedNodes: Array.isArray(parsed.completedNodes) ? parsed.completedNodes : [],
      nodeStars: parsed.nodeStars && typeof parsed.nodeStars === 'object' ? parsed.nodeStars : {},
      geminiApiKey: typeof parsed.geminiApiKey === 'string' ? parsed.geminiApiKey : '',
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota issues in restricted webviews
  }
}

export function resetProgress(keepApiKey = true): UserProgress {
  const current = loadProgress();
  const next: UserProgress = {
    ...DEFAULT_PROGRESS,
    lastActiveDate: todayStr(),
    geminiApiKey: keepApiKey ? current.geminiApiKey : '',
  };
  saveProgress(next);
  return next;
}
