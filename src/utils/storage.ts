import { AppState, ProfileId, ProfileMeta, PsychotechCategory, Topic } from '../types';
import { generateStudyPlan, getDefaultPlanConfig } from './planner';
import { addDaysISO, todayISO } from './sm2';

export const STORAGE_KEY = 'opoauxiliar_age_2026_v1';
export const ACTIVE_PROFILE_KEY = 'opoauxiliar_age_2026_active_profile';
export const CLOUD_DB_BASE =
  'https://opoauxiliar-hugo-alba-default-rtdb.europe-west1.firebasedatabase.app/salas/sala_hugo_alba_2026_age';

export const PROFILES: Record<ProfileId, ProfileMeta> = {
  hugo: {
    id: 'hugo',
    name: 'Hugo',
    initial: 'H',
    accent: 'emerald',
    tagline: 'A por la plaza AGE 2026',
  },
  alba: {
    id: 'alba',
    name: 'Alba',
    initial: 'A',
    accent: 'violet',
    tagline: 'A por la plaza AGE 2026',
  },
};

export const PROFILE_LIST: ProfileMeta[] = [PROFILES.hugo, PROFILES.alba];

export function getStorageKey(profileId: ProfileId): string {
  // Keep Hugo on the original key so all his existing progress is preserved seamlessly
  return profileId === 'hugo' ? STORAGE_KEY : `${STORAGE_KEY}_${profileId}`;
}

export function getSavedActiveProfile(): ProfileId {
  try {
    const raw = localStorage.getItem(ACTIVE_PROFILE_KEY);
    return raw === 'alba' ? 'alba' : 'hugo';
  } catch {
    return 'hugo';
  }
}

export function setSavedActiveProfile(profileId: ProfileId): void {
  try {
    localStorage.setItem(ACTIVE_PROFILE_KEY, profileId);
  } catch {
    // Ignore storage errors
  }
}

export function getEmptyPsychotechStats(): Record<
  PsychotechCategory,
  { attempted: number; correct: number }
> {
  return {
    series_numericas: { attempted: 0, correct: 0 },
    series_alfabeticas: { attempted: 0, correct: 0 },
    calculo: { attempted: 0, correct: 0 },
    ecuaciones: { attempted: 0, correct: 0 },
    tablas_datos: { attempted: 0, correct: 0 },
    verbal_ortografia: { attempted: 0, correct: 0 },
    codigos_atencion: { attempted: 0, correct: 0 },
    ordenacion_archivo: { attempted: 0, correct: 0 },
  };
}

export function createDefaultState(topics: Topic[]): AppState {
  const planConfig = getDefaultPlanConfig();
  return {
    version: 1,
    lastUpdated: 0,
    darkMode: false,
    dailyGoalMinutes: 180,
    topicStatus: {},
    topicNotes: {},
    topicLastPage: {},
    topicTestResults: {},
    questionStats: {},
    flashcardSM2: {},
    planConfig,
    planTasks: generateStudyPlan(planConfig, topics),
    studyMinutesByDate: {},
    simulacroHistory: [],
    psychotechStats: getEmptyPsychotechStats(),
  };
}

export function mergeWithDefaults(parsed: Partial<AppState>, topics: Topic[]): AppState {
  const defaults = createDefaultState(topics);
  // Safe normalization (Firebase Realtime Database omits empty objects/arrays)
  return {
    ...defaults,
    ...parsed,
    topicStatus: { ...(parsed.topicStatus ?? {}) },
    topicNotes: { ...(parsed.topicNotes ?? {}) },
    topicLastPage: { ...(parsed.topicLastPage ?? {}) },
    topicTestResults: { ...(parsed.topicTestResults ?? {}) },
    questionStats: { ...(parsed.questionStats ?? {}) },
    flashcardSM2: { ...(parsed.flashcardSM2 ?? {}) },
    studyMinutesByDate: { ...(parsed.studyMinutesByDate ?? {}) },
    simulacroHistory: Array.isArray(parsed.simulacroHistory) ? parsed.simulacroHistory : [],
    planConfig: {
      ...defaults.planConfig,
      ...(parsed.planConfig ?? {}),
      studyDays:
        Array.isArray(parsed.planConfig?.studyDays) && parsed.planConfig.studyDays.length > 0
          ? parsed.planConfig.studyDays
          : defaults.planConfig.studyDays,
    },
    planTasks:
      Array.isArray(parsed.planTasks) && parsed.planTasks.length > 0
        ? parsed.planTasks
        : defaults.planTasks,
    psychotechStats: {
      ...getEmptyPsychotechStats(),
      ...(parsed.psychotechStats ?? {}),
    },
  };
}

export function hasLocalStorageState(profileId: ProfileId = 'hugo'): boolean {
  try {
    return Boolean(localStorage.getItem(getStorageKey(profileId)));
  } catch {
    return false;
  }
}

export function loadState(topics: Topic[], profileId: ProfileId = 'hugo'): AppState {
  try {
    const raw = localStorage.getItem(getStorageKey(profileId));
    if (!raw) return createDefaultState(topics);
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return mergeWithDefaults(parsed, topics);
  } catch {
    return createDefaultState(topics);
  }
}

export function saveState(state: AppState, profileId: ProfileId = 'hugo'): void {
  try {
    localStorage.setItem(getStorageKey(profileId), JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function computeActivityScore(state: AppState): number {
  const studyMinutes = Object.values(state.studyMinutesByDate ?? {}).reduce((a, b) => a + b, 0);
  const qSeen = Object.values(state.questionStats ?? {}).reduce((a, s) => a + (s.seen || 0), 0);
  const testAttempts = Object.values(state.topicTestResults ?? {}).reduce(
    (a, r) => a + (r.attempts || 0),
    0
  );
  const tasksDone = (state.planTasks ?? []).filter((t) => t.completed).length;
  const notesCount = Object.values(state.topicNotes ?? {}).filter((n) => n.trim().length > 0).length;
  const pagesRead = Object.values(state.topicLastPage ?? {}).filter((p) => p > 1).length;
  const topicsStarted = Object.values(state.topicStatus ?? {}).filter((s) => s !== 'pendiente').length;
  const sims = (state.simulacroHistory ?? []).length;
  const psicos = Object.values(state.psychotechStats ?? {}).reduce(
    (a, s) => a + (s.attempted || 0),
    0
  );
  const fc = Object.keys(state.flashcardSM2 ?? {}).length;

  return (
    studyMinutes * 2 +
    qSeen * 3 +
    testAttempts * 10 +
    tasksDone * 5 +
    notesCount * 5 +
    pagesRead * 2 +
    topicsStarted * 5 +
    sims * 25 +
    psicos +
    fc
  );
}

export function pickNewestState(candidates: AppState[]): AppState {
  return candidates.reduce((best, cur) => {
    const bTs = best.lastUpdated ?? 0;
    const cTs = cur.lastUpdated ?? 0;
    if (cTs > bTs) return cur;
    if (bTs > cTs) return best;
    return computeActivityScore(cur) > computeActivityScore(best) ? cur : best;
  });
}

function isLocalServerHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

export async function loadProgressFromDisk(
  topics: Topic[],
  profileId: ProfileId = 'hugo'
): Promise<{ exists: boolean; state: AppState | null } | null> {
  if (!isLocalServerHost()) return null;
  try {
    const res = await fetch(`/api/progress?profile=${encodeURIComponent(profileId)}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { exists?: boolean; state?: Partial<AppState> | null };
    if (data.exists && data.state && typeof data.state === 'object' && data.state.planConfig) {
      return { exists: true, state: mergeWithDefaults(data.state, topics) };
    }
    return { exists: false, state: null };
  } catch {
    return null;
  }
}

export async function saveProgressToDisk(
  state: AppState,
  profileId: ProfileId = 'hugo'
): Promise<boolean> {
  if (!isLocalServerHost()) return false;
  try {
    const res = await fetch(`/api/progress?profile=${encodeURIComponent(profileId)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function loadProgressFromCloud(
  topics: Topic[],
  profileId: ProfileId = 'hugo'
): Promise<{ exists: boolean; state: AppState | null } | null> {
  try {
    const res = await fetch(`${CLOUD_DB_BASE}/${profileId}.json`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<AppState> | null;
    if (data && typeof data === 'object' && data.planConfig) {
      return { exists: true, state: mergeWithDefaults(data, topics) };
    }
    return { exists: false, state: null };
  } catch {
    return null;
  }
}

export async function saveProgressToCloud(
  state: AppState,
  profileId: ProfileId = 'hugo'
): Promise<boolean> {
  try {
    const res = await fetch(`${CLOUD_DB_BASE}/${profileId}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function saveProgressEverywhere(
  state: AppState,
  profileId: ProfileId = 'hugo'
): Promise<{ disk: boolean; cloud: boolean }> {
  const [disk, cloud] = await Promise.all([
    saveProgressToDisk(state, profileId),
    saveProgressToCloud(state, profileId),
  ]);
  return { disk, cloud };
}

export async function loadAllProfilesStates(
  topics: Topic[]
): Promise<Record<ProfileId, AppState>> {
  const localHugo = loadState(topics, 'hugo');
  const localAlba = loadState(topics, 'alba');

  const [diskData, cloudData] = await Promise.all([
    isLocalServerHost()
      ? fetch('/api/profiles/all', { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null)
      : Promise.resolve(null),
    fetch(`${CLOUD_DB_BASE}.json`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
  ]);

  const resolveProfile = (profileId: ProfileId, local: AppState): AppState => {
    const candidates: AppState[] = [];
    if (hasLocalStorageState(profileId)) candidates.push(local);

    const diskRaw = diskData?.[profileId] as Partial<AppState> | null | undefined;
    if (diskRaw && typeof diskRaw === 'object' && diskRaw.planConfig) {
      candidates.push(mergeWithDefaults(diskRaw, topics));
    }

    const cloudRaw = cloudData?.[profileId] as Partial<AppState> | null | undefined;
    if (cloudRaw && typeof cloudRaw === 'object' && cloudRaw.planConfig) {
      candidates.push(mergeWithDefaults(cloudRaw, topics));
    }

    if (candidates.length === 0) return local;
    return pickNewestState(candidates);
  };

  return {
    hugo: resolveProfile('hugo', localHugo),
    alba: resolveProfile('alba', localAlba),
  };
}

export function flushProgressBeacon(state: AppState, profileId: ProfileId = 'hugo'): void {
  try {
    if (
      isLocalServerHost() &&
      typeof navigator !== 'undefined' &&
      typeof navigator.sendBeacon === 'function'
    ) {
      const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
      navigator.sendBeacon(`/api/progress?profile=${encodeURIComponent(profileId)}`, blob);
    }
    // Also flush to Firebase Realtime Database using keepalive fetch
    fetch(`${CLOUD_DB_BASE}/${profileId}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Ignore unload errors
  }
}

export function calculateStreak(studyMinutesByDate: Record<string, number>): number {
  const today = todayISO();
  let streak = 0;
  let cursor = today;

  // If no study yet today, check if yesterday had study so streak isn't broken mid-day
  if ((studyMinutesByDate[cursor] ?? 0) <= 0) {
    cursor = addDaysISO(today, -1);
  }

  while ((studyMinutesByDate[cursor] ?? 0) > 0) {
    streak++;
    cursor = addDaysISO(cursor, -1);
    if (streak > 3650) break;
  }
  return streak;
}

export function exportStateJSON(state: AppState, profileId: ProfileId = 'hugo'): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `OpoAuxiliar_AGE_2026_${profileId.toUpperCase()}_${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
