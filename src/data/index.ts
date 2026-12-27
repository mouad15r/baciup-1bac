import { SUBJECTS, SUBJECT_MAP } from './subjects';
import { ISLAMIC_LESSONS, ISLAMIC_UNITS } from './islamicEducation';
import { ARABIC_LESSONS, ARABIC_UNITS } from './arabicLanguage';
import { FRENCH_LESSONS, FRENCH_UNITS } from './frenchLanguage';
import { HISTGEO_LESSONS, HISTGEO_UNITS } from './historyGeography';
import { EXERCISE_NODES, QUIZ_QUESTIONS } from './exercises';
import type { ExerciseNode, Lesson, QuizQuestion, SubjectId, SubjectUnit } from '../types/curriculum';

export { SUBJECTS, SUBJECT_MAP, EXERCISE_NODES, QUIZ_QUESTIONS };

export const ALL_UNITS: SubjectUnit[] = [
  ...ISLAMIC_UNITS,
  ...ARABIC_UNITS,
  ...FRENCH_UNITS,
  ...HISTGEO_UNITS,
];

export const ALL_LESSONS: Lesson[] = [
  ...ISLAMIC_LESSONS,
  ...ARABIC_LESSONS,
  ...FRENCH_LESSONS,
  ...HISTGEO_LESSONS,
];

export function getUnitsBySubject(subjectId: SubjectId): SubjectUnit[] {
  return ALL_UNITS.filter((u) => u.subjectId === subjectId).sort((a, b) => a.order - b.order);
}

export function getLessonsBySubject(subjectId: SubjectId): Lesson[] {
  return ALL_LESSONS.filter((l) => l.subjectId === subjectId);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === lessonId);
}

export function getNodesBySubject(subjectId: SubjectId): ExerciseNode[] {
  return EXERCISE_NODES.filter((n) => n.subjectId === subjectId).sort((a, b) => a.order - b.order);
}

export function getQuestionsByNode(nodeId: string): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((q) => q.nodeId === nodeId);
}
