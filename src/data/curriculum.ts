import type { IconName } from './ui';

export type GradeNumber = 1 | 2 | 3 | 4 | 5 | 6;

export type SubjectId =
  | 'bahasa-indonesia'
  | 'matematika'
  | 'pendidikan-pancasila'
  | 'ipas'
  | 'bahasa-inggris';

export interface Subject {
  id: SubjectId;
  name: string;
  description: string;
  icon: IconName;
  minGrade: GradeNumber;
}

export interface Grade {
  grade: GradeNumber;
  label: string;
  subjects: SubjectId[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Chapter {
  id: string;
  grade: GradeNumber;
  subjectId: SubjectId;
  number: number;
  title: string;
  videoUrl: string;
  summary: string;
  bookPath: string;
  questions: QuizQuestion[];
}

export const SUBJECT_ORDER: SubjectId[] = [
  'bahasa-indonesia',
  'matematika',
  'pendidikan-pancasila',
  'ipas',
  'bahasa-inggris',
];

export const SUBJECTS: Record<SubjectId, Subject> = {
  'bahasa-indonesia': {
    id: 'bahasa-indonesia',
    name: 'Bahasa Indonesia',
    description: 'Membaca, menulis, dan bercerita dengan percaya diri.',
    icon: 'book',
    minGrade: 1,
  },
  matematika: {
    id: 'matematika',
    name: 'Matematika',
    description: 'Berhitung, mengenal angka, dan memecahkan soal.',
    icon: 'calculator',
    minGrade: 1,
  },
  'pendidikan-pancasila': {
    id: 'pendidikan-pancasila',
    name: 'Pendidikan Pancasila',
    description: 'Mengenal aturan, sikap baik, dan cinta tanah air.',
    icon: 'shield-star',
    minGrade: 1,
  },
  ipas: {
    id: 'ipas',
    name: 'IPAS',
    description: 'Menjelajah alam dan dunia di sekitar kita.',
    icon: 'leaf',
    minGrade: 3,
  },
  'bahasa-inggris': {
    id: 'bahasa-inggris',
    name: 'Bahasa Inggris',
    description: 'Belajar kata dan kalimat sederhana dalam bahasa Inggris.',
    icon: 'globe',
    minGrade: 3,
  },
};

export const GRADE_NUMBERS: GradeNumber[] = [1, 2, 3, 4, 5, 6];

export const GRADES: Grade[] = GRADE_NUMBERS.map((grade) => ({
  grade,
  label: `Kelas ${grade}`,
  subjects: SUBJECT_ORDER.filter((id) => grade >= SUBJECTS[id].minGrade),
}));

export function getGrade(grade: GradeNumber): Grade {
  const found = GRADES.find((item) => item.grade === grade);
  if (!found) {
    throw new Error(`Kelas ${grade} tidak dikenal`);
  }
  return found;
}
