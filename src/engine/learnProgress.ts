import type { LearnProgressState } from '../types/learn';

const LEARN_STORAGE_KEY = 'onyxcoach_learn_progress_v1';

const DEFAULT_LEARN_PROGRESS: LearnProgressState = {
  completedPartIds: [],
  completedLessonIds: [],
  activeLessonId: 'rook'
};

export function loadLearnProgress(): LearnProgressState {
  try {
    const raw = localStorage.getItem(LEARN_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_LEARN_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<LearnProgressState>;
    return {
      completedPartIds: Array.isArray(parsed.completedPartIds)
        ? parsed.completedPartIds.filter((s) => typeof s === 'string')
        : [],
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds.filter((s) => typeof s === 'string')
        : [],
      activeLessonId:
        typeof parsed.activeLessonId === 'string' && parsed.activeLessonId
          ? parsed.activeLessonId
          : DEFAULT_LEARN_PROGRESS.activeLessonId
    };
  } catch {
    return { ...DEFAULT_LEARN_PROGRESS };
  }
}

export function saveLearnProgress(state: LearnProgressState): void {
  try {
    localStorage.setItem(LEARN_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordLearnPartComplete(
  state: LearnProgressState,
  lessonId: string,
  partId: string,
  totalPartsInLesson: number,
  lessonPartIds: string[],
  nextLessonId: string | null
): { nextState: LearnProgressState; lessonCompleted: boolean } {
  const partSet = new Set(state.completedPartIds);
  partSet.add(partId);
  const doneCount = lessonPartIds.filter((id) => partSet.has(id)).length;
  const lessonSet = new Set(state.completedLessonIds);
  let lessonCompleted = false;
  if (doneCount >= totalPartsInLesson && !lessonSet.has(lessonId)) {
    lessonSet.add(lessonId);
    lessonCompleted = true;
  }
  const nextState: LearnProgressState = {
    completedPartIds: Array.from(partSet),
    completedLessonIds: Array.from(lessonSet),
    activeLessonId: lessonCompleted && nextLessonId ? nextLessonId : lessonId
  };
  saveLearnProgress(nextState);
  return { nextState, lessonCompleted };
}

export function resetLearnProgress(): LearnProgressState {
  const fresh = { ...DEFAULT_LEARN_PROGRESS };
  saveLearnProgress(fresh);
  return fresh;
}
