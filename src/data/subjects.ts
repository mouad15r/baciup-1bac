import type { SubjectMeta } from '../types/curriculum';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'islamic',
    title: 'التربية الإسلامية',
    englishLabel: 'Islamic Education',
    subtitle: 'سورة يوسف والمداخل الخمسة',
    direction: 'rtl',
    color: '#10B981',
    darkColor: '#059669',
    softBg: '#ECFDF5',
    badgeText: '#047857',
    icon: '🕌',
    coefficient: 'معامل 2',
    sourceNote: 'AlloSchool • 9rayti.com • Scola.ma',
  },
  {
    id: 'arabic',
    title: 'اللغة العربية',
    englishLabel: 'Arabic Language',
    subtitle: 'علوم اللغة، النصوص، والتعبير والإنشاء',
    direction: 'rtl',
    color: '#F59E0B',
    darkColor: '#D97706',
    softBg: '#FFFBEB',
    badgeText: '#B45309',
    icon: '📖',
    coefficient: 'معامل 2',
    sourceNote: 'AlloSchool • 9rayti.com • Scola.ma',
  },
  {
    id: 'french',
    title: 'Français',
    englishLabel: 'French Language',
    subtitle: 'Œuvres intégrales, Langue & Production écrite',
    direction: 'ltr',
    color: '#3B82F6',
    darkColor: '#2563EB',
    softBg: '#EFF6FF',
    badgeText: '#1D4ED8',
    icon: '🗼',
    coefficient: 'Coeff. 4',
    sourceNote: 'AlloSchool • 9rayti.com • Scola.ma',
  },
  {
    id: 'histgeo',
    title: 'التاريخ والجغرافيا',
    englishLabel: 'History & Geography',
    subtitle: 'العالم المعاصر، المغرب، والقوى الكبرى',
    direction: 'rtl',
    color: '#F97316',
    darkColor: '#EA580C',
    softBg: '#FFF7ED',
    badgeText: '#C2410C',
    icon: '🌍',
    coefficient: 'معامل 2',
    sourceNote: 'AlloSchool • 9rayti.com • Scola.ma',
  },
];

export const SUBJECT_MAP: Record<string, SubjectMeta> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s])
);
