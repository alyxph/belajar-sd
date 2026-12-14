import { getCollection, type CollectionEntry } from 'astro:content';
import { SUBJECT_ORDER, type GradeNumber, type SubjectId } from './curriculum';

export type ChapterEntry = CollectionEntry<'chapters'>;

export function chapterUrl(entry: ChapterEntry): string {
  return `/kelas/${entry.data.grade}/${entry.data.subjectId}/${entry.data.slug}/`;
}

export function subjectUrl(grade: GradeNumber, subjectId: SubjectId): string {
  return `/kelas/${grade}/${subjectId}/`;
}

export async function allChapters(): Promise<ChapterEntry[]> {
  const entries = await getCollection('chapters');
  return entries.sort((a, b) => {
    if (a.data.grade !== b.data.grade) return a.data.grade - b.data.grade;
    if (a.data.subjectId !== b.data.subjectId) {
      return (
        SUBJECT_ORDER.indexOf(a.data.subjectId) - SUBJECT_ORDER.indexOf(b.data.subjectId)
      );
    }
    return a.data.number - b.data.number;
  });
}

export async function chaptersFor(
  grade: GradeNumber,
  subjectId: SubjectId,
): Promise<ChapterEntry[]> {
  const entries = await allChapters();
  return entries.filter(
    (entry) => entry.data.grade === grade && entry.data.subjectId === subjectId,
  );
}
