import { SM2State } from '../types';

export type SM2Quality = 1 | 3 | 4 | 5; // 1=Otra vez, 3=Difícil, 4=Bien, 5=Fácil

export function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysISO(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return formatDateISO(dt);
}

export function todayISO(): string {
  return formatDateISO(new Date());
}

export function getInitialSM2State(today = todayISO()): SM2State {
  return {
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReviewDate: today,
  };
}

export function calculateSM2(
  current: SM2State | undefined,
  quality: SM2Quality,
  today = todayISO()
): SM2State {
  const state = current ?? getInitialSM2State(today);
  let { easeFactor, interval, repetitions } = state;

  if (quality < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) {
      interval = quality === 5 ? 4 : quality === 4 ? 1 : 1;
    } else if (repetitions === 1) {
      interval = quality === 5 ? 8 : quality === 4 ? 6 : 3;
    } else {
      const mult = quality === 3 ? 1.2 : quality === 5 ? easeFactor * 1.25 : easeFactor;
      interval = Math.max(1, Math.round(interval * mult));
    }
    repetitions += 1;
  }

  easeFactor = Math.max(
    1.3,
    Number((easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2))
  );

  return {
    easeFactor,
    interval,
    repetitions,
    nextReviewDate: addDaysISO(today, interval),
    lastReviewed: today,
  };
}

export function isCardDue(state: SM2State | undefined, today = todayISO()): boolean {
  if (!state) return true;
  return state.nextReviewDate <= today;
}

export function previewIntervals(current: SM2State | undefined): Record<SM2Quality, number> {
  return {
    1: calculateSM2(current, 1).interval,
    3: calculateSM2(current, 3).interval,
    4: calculateSM2(current, 4).interval,
    5: calculateSM2(current, 5).interval,
  };
}
