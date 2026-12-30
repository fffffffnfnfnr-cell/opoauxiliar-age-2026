import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  BookMarked,
  BookOpen,
  Brain,
  Calendar,
  Cloud,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Menu,
  Moon,
  Sun,
  Target,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import {
  AppState,
  PlanConfig,
  ProfileId,
  PsychotechCategory,
  SimulacroResult,
  TabId,
  TopicStatus,
} from './types';
import { ALL_TOPICS } from './data';
import {
  computeActivityScore,
  createDefaultState,
  flushProgressBeacon,
  getSavedActiveProfile,
  hasLocalStorageState,
  loadProgressFromCloud,
  loadProgressFromDisk,
  loadState,
  mergeWithDefaults,
  PROFILE_LIST,
  PROFILES,
  reconcileStates,
  saveProgressEverywhere,
  saveState,
  setSavedActiveProfile,
} from './utils/storage';
import { generateStudyPlan } from './utils/planner';
import { SM2Quality, calculateSM2, todayISO } from './utils/sm2';
import { PomodoroWidget } from './components/PomodoroWidget';
import { DashboardView } from './components/DashboardView';
import { RankingView } from './components/RankingView';
import { PlannerView } from './components/PlannerView';
import { SyllabusView } from './components/SyllabusView';
import { CheatSheetView } from './components/CheatSheetView';
import { TestsView } from './components/TestsView';
import { SimulacroView } from './components/SimulacroView';
import { PsychotechView } from './components/PsychotechView';
import { FlashcardsView } from './components/FlashcardsView';
import { StatsView } from './components/StatsView';

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Panel Principal', icon: LayoutDashboard },
  { id: 'ranking', label: 'Ranking Hugo vs Alba', icon: Trophy },
  { id: 'planner', label: 'Planificador y Pauta', icon: Calendar },
  { id: 'syllabus', label: 'Temario PDF (28)', icon: BookOpen },
  { id: 'cheatsheet', label: 'Chuleta Maestra 2026', icon: BookMarked },
  { id: 'tests', label: 'Tests Examen', icon: Target },
  { id: 'simulacros', label: 'Simulacros AGE', icon: Zap },
  { id: 'psychotech', label: 'Psicotécnicos', icon: Brain },
  { id: 'flashcards', label: 'Flashcards SM-2', icon: Layers },
  { id: 'stats', label: 'Estadísticas y Fallos', icon: BarChart3 },
];

function formatClockNow(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

export function App() {
  const [activeProfile, setActiveProfile] = useState<ProfileId>(() => getSavedActiveProfile());
  const activeProfileRef = useRef<ProfileId>(activeProfile);
  const [state, setState] = useState<AppState>(() => loadState(ALL_TOPICS, activeProfile));
  const stateRef = useRef<AppState>(state);
  const diskHydratedRef = useRef<boolean>(false);
  const skipNextSaveRef = useRef<boolean>(false);
  const [syncStatus, setSyncStatus] = useState<'syncing' | 'cloud' | 'disk' | 'local-only'>('syncing');
  const [lastSavedClock, setLastSavedClock] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [navContext, setNavContext] = useState<{
    topicId?: string;
    testMode?: string;
    testNumber?: number;
  }>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Bidirectional sync with Firebase Cloud + local disk (when on localhost) whenever activeProfile loads
  useEffect(() => {
    let cancelled = false;
    activeProfileRef.current = activeProfile;
    setSavedActiveProfile(activeProfile);
    diskHydratedRef.current = false;
    setSyncStatus('syncing');

    const hadLocal = hasLocalStorageState(activeProfile);
    const localState = loadState(ALL_TOPICS, activeProfile);
    skipNextSaveRef.current = true;
    stateRef.current = localState;
    setState(localState);

    (async () => {
      const [diskRes, cloudRes] = await Promise.all([
        loadProgressFromDisk(ALL_TOPICS, activeProfile),
        loadProgressFromCloud(ALL_TOPICS, activeProfile),
      ]);
      if (cancelled) return;

      const candidates: AppState[] = [];
      if (hadLocal) candidates.push(localState);
      if (diskRes?.exists && diskRes.state) candidates.push(diskRes.state);
      if (cloudRes?.exists && cloudRes.state) candidates.push(cloudRes.state);

      if (candidates.length === 0) {
        diskHydratedRef.current = true;
        setSyncStatus(cloudRes !== null ? 'cloud' : diskRes !== null ? 'disk' : 'local-only');
        setLastSavedClock(formatClockNow());
        return;
      }

      const merged = reconcileStates(candidates, ALL_TOPICS);
      const mergedScore = computeActivityScore(merged);
      const cloudScore = cloudRes?.state ? computeActivityScore(cloudRes.state) : -1;
      const diskScore = diskRes?.state ? computeActivityScore(diskRes.state) : -1;

      skipNextSaveRef.current = true;
      stateRef.current = merged;
      saveState(merged, activeProfile);
      setState(merged);

      // Push merged progress up to Cloud / Disk if either was missing or had less progress
      const needCloudPush =
        cloudRes !== null &&
        (mergedScore > 0 || Boolean(merged.explicitResetAt)) &&
        (!cloudRes.exists ||
          cloudScore < mergedScore ||
          (cloudRes.state?.lastUpdated ?? 0) < (merged.lastUpdated ?? 0));
      const needDiskPush =
        diskRes !== null &&
        (mergedScore > 0 || Boolean(merged.explicitResetAt)) &&
        (!diskRes.exists ||
          diskScore < mergedScore ||
          (diskRes.state?.lastUpdated ?? 0) < (merged.lastUpdated ?? 0));

      let cloudOk = cloudRes !== null;
      let diskOk = diskRes !== null;
      if (needCloudPush || needDiskPush) {
        const stamped: AppState = { ...merged, lastUpdated: Math.max(merged.lastUpdated ?? 0, Date.now()) };
        stateRef.current = stamped;
        saveState(stamped, activeProfile);
        const res = await saveProgressEverywhere(stamped, activeProfile);
        if (needCloudPush) cloudOk = res.cloud;
        if (needDiskPush) diskOk = res.disk;
      }

      if (!cancelled) {
        diskHydratedRef.current = true;
        setSyncStatus(cloudOk ? 'cloud' : diskOk ? 'disk' : 'local-only');
        setLastSavedClock(formatClockNow());
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [activeProfile]);

  // Periodic background cloud sync (every 20s) so PC + mobile stay in sync automatically
  useEffect(() => {
    const interval = window.setInterval(async () => {
      if (!diskHydratedRef.current) return;
      const prof = activeProfileRef.current;
      const cloudRes = await loadProgressFromCloud(ALL_TOPICS, prof);
      if (!cloudRes?.exists || !cloudRes.state) return;
      const cur = stateRef.current;
      const cloudTs = cloudRes.state.lastUpdated ?? 0;
      const curTs = cur.lastUpdated ?? 0;
      if (
        cloudTs > curTs ||
        computeActivityScore(cloudRes.state) > computeActivityScore(cur)
      ) {
        const merged = reconcileStates([cur, cloudRes.state], ALL_TOPICS);
        if (activeProfileRef.current === prof) {
          skipNextSaveRef.current = true;
          stateRef.current = merged;
          saveState(merged, prof);
          setState(merged);
          setSyncStatus('cloud');
          setLastSavedClock(formatClockNow());
        }
      }
    }, 20000);
    return () => window.clearInterval(interval);
  }, []);

  // Sync dark mode class on <html>, persist to localStorage immediately, and auto-save to Cloud + Disk
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);

    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      stateRef.current = state;
      return;
    }

    const currentProfile = activeProfileRef.current;
    const stamped: AppState = { ...state, lastUpdated: Date.now() };
    stateRef.current = stamped;
    saveState(stamped, currentProfile);

    if (!diskHydratedRef.current) return;

    const timer = window.setTimeout(async () => {
      const res = await saveProgressEverywhere(stateRef.current, currentProfile);
      if (activeProfileRef.current === currentProfile) {
        setSyncStatus(res.cloud ? 'cloud' : res.disk ? 'disk' : 'local-only');
        if (res.cloud || res.disk) setLastSavedClock(formatClockNow());
      }
    }, 450);

    return () => window.clearTimeout(timer);
  }, [state]);

  // Flush latest progress to Cloud + Disk even if user closes tab right after a change
  useEffect(() => {
    const handleUnload = () => {
      if (diskHydratedRef.current) {
        flushProgressBeacon(stateRef.current, activeProfileRef.current);
      }
    };
    window.addEventListener('pagehide', handleUnload);
    window.addEventListener('beforeunload', handleUnload);
    return () => {
      window.removeEventListener('pagehide', handleUnload);
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, []);

  const handleSwitchProfile = useCallback((nextProfile: ProfileId) => {
    if (nextProfile === activeProfileRef.current) return;
    // Immediately flush outgoing profile before switching
    if (diskHydratedRef.current) {
      const outgoing = activeProfileRef.current;
      const stamped: AppState = { ...stateRef.current, lastUpdated: Date.now() };
      saveState(stamped, outgoing);
      void saveProgressEverywhere(stamped, outgoing);
    }
    setActiveProfile(nextProfile);
    setMobileMenuOpen(false);
  }, []);

  const handleNavigate = useCallback(
    (tab: TabId, opts?: { topicId?: string; testMode?: string; testNumber?: number }) => {
      setNavContext(opts ?? {});
      setActiveTab(tab);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleLogMinutes = useCallback((minutes: number) => {
    const today = todayISO();
    setState((prev) => ({
      ...prev,
      studyMinutesByDate: {
        ...prev.studyMinutesByDate,
        [today]: (prev.studyMinutesByDate[today] ?? 0) + minutes,
      },
    }));
  }, []);

  const handleTogglePlanTask = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      planTasks: prev.planTasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  }, []);

  const handleUpdatePlanConfig = useCallback(
    (config: PlanConfig, rescheduleFromToday: boolean) => {
      setState((prev) => {
        const preserved = rescheduleFromToday
          ? prev.planTasks.filter((t) => t.completed)
          : [];
        return {
          ...prev,
          planConfig: config,
          planTasks: generateStudyPlan(config, ALL_TOPICS, preserved),
        };
      });
    },
    []
  );

  const handleSetTopicStatus = useCallback((topicId: string, status: TopicStatus) => {
    setState((prev) => ({
      ...prev,
      topicStatus: { ...prev.topicStatus, [topicId]: status },
    }));
  }, []);

  const handleSetTopicNotes = useCallback((topicId: string, notes: string) => {
    setState((prev) => ({
      ...prev,
      topicNotes: { ...prev.topicNotes, [topicId]: notes },
    }));
  }, []);

  const handleSetTopicPage = useCallback((topicId: string, page: number) => {
    setState((prev) => ({
      ...prev,
      topicLastPage: { ...prev.topicLastPage, [topicId]: page },
    }));
  }, []);

  const handleSaveTopicTestResult = useCallback((testId: string, scoreOver10: number) => {
    const today = todayISO();
    setState((prev) => {
      const cur = prev.topicTestResults?.[testId];
      return {
        ...prev,
        topicTestResults: {
          ...(prev.topicTestResults ?? {}),
          [testId]: {
            bestScore: cur ? Math.max(cur.bestScore, scoreOver10) : scoreOver10,
            lastScore: scoreOver10,
            attempts: (cur?.attempts ?? 0) + 1,
            lastDate: today,
          },
        },
      };
    });
  }, []);

  const handleRecordAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    const today = todayISO();
    setState((prev) => {
      const cur = prev.questionStats[questionId] ?? {
        seen: 0,
        correct: 0,
        wrong: 0,
        inErrorNotebook: false,
      };
      return {
        ...prev,
        questionStats: {
          ...prev.questionStats,
          [questionId]: {
            seen: cur.seen + 1,
            correct: cur.correct + (isCorrect ? 1 : 0),
            wrong: cur.wrong + (isCorrect ? 0 : 1),
            inErrorNotebook: isCorrect ? false : true,
            lastAnswered: today,
          },
        },
      };
    });
  }, []);

  const handleClearError = useCallback((questionId: string) => {
    setState((prev) => {
      const cur = prev.questionStats[questionId];
      if (!cur) return prev;
      return {
        ...prev,
        questionStats: {
          ...prev.questionStats,
          [questionId]: { ...cur, inErrorNotebook: false },
        },
      };
    });
  }, []);

  const handleSaveSimulacro = useCallback((result: SimulacroResult) => {
    setState((prev) => ({
      ...prev,
      simulacroHistory: [result, ...prev.simulacroHistory],
    }));
  }, []);

  const handleRecordPsychotech = useCallback(
    (category: PsychotechCategory, isCorrect: boolean) => {
      setState((prev) => {
        const cur = prev.psychotechStats[category];
        return {
          ...prev,
          psychotechStats: {
            ...prev.psychotechStats,
            [category]: {
              attempted: cur.attempted + 1,
              correct: cur.correct + (isCorrect ? 1 : 0),
            },
          },
        };
      });
    },
    []
  );

  const handleRateFlashcard = useCallback((cardId: string, quality: SM2Quality) => {
    setState((prev) => ({
      ...prev,
      flashcardSM2: {
        ...prev.flashcardSM2,
        [cardId]: calculateSM2(prev.flashcardSM2[cardId], quality),
      },
    }));
  }, []);

  const handleImportState = useCallback((jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr) as Partial<AppState>;
      if (!parsed || typeof parsed !== 'object' || !parsed.planConfig) return false;
      const merged = mergeWithDefaults(parsed, ALL_TOPICS);
      merged.lastUpdated = Date.now();
      setState(merged);
      return true;
    } catch {
      return false;
    }
  }, []);

  const handleResetAll = useCallback(() => {
    const fresh = createDefaultState(ALL_TOPICS);
    const now = Date.now();
    fresh.lastUpdated = now;
    fresh.explicitResetAt = now;
    setState(fresh);
  }, []);

  const errorCount = Object.values(state.questionStats).filter((s) => s.inErrorNotebook).length;
  const activeProfileMeta = PROFILES[activeProfile];
  const isAlba = activeProfile === 'alba';

  const renderProfileSwitcher = (compact = false) => (
    <div
      className={`rounded-xl border border-stone-200 bg-stone-100/80 p-1 dark:border-slate-700 dark:bg-slate-800/80 ${
        compact ? 'inline-flex items-center gap-1' : 'grid grid-cols-2 gap-1'
      }`}
    >
      {PROFILE_LIST.map((p) => {
        const selected = p.id === activeProfile;
        const activeBtnStyle =
          p.id === 'alba'
            ? 'bg-violet-600 text-white shadow-xs'
            : 'bg-emerald-600 text-white shadow-xs';
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => handleSwitchProfile(p.id)}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-extrabold transition ${
              selected
                ? activeBtnStyle
                : 'text-slate-600 hover:bg-white/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white'
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black ${
                selected
                  ? 'bg-white/25 text-white'
                  : p.id === 'alba'
                  ? 'bg-violet-100 text-violet-800 dark:bg-violet-900/60 dark:text-violet-200'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
              }`}
            >
              {p.initial}
            </span>
            <span>{p.name}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-stone-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-stone-200 bg-white lg:flex dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5 border-b border-stone-100 px-5 py-4 dark:border-slate-800">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-xs ${
              isAlba ? 'bg-violet-600' : 'bg-emerald-600'
            }`}
          >
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              OpoAuxiliar AGE
            </div>
            <div
              className={`text-[11px] font-semibold ${
                isAlba
                  ? 'text-violet-700 dark:text-violet-400'
                  : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              Convocatoria 2026
            </div>
          </div>
        </div>

        {/* Hugo / Alba Profile Switcher */}
        <div className="border-b border-stone-100 px-3 py-3 dark:border-slate-800">
          <div className="mb-1.5 flex items-center justify-between px-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <span>¿Quién estudia ahora?</span>
          </div>
          {renderProfileSwitcher(false)}
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                  isActive
                    ? isAlba
                      ? 'bg-violet-600 text-white shadow-xs'
                      : 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-stone-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.id === 'stats' && errorCount > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-200'
                    }`}
                  >
                    {errorCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-stone-100 p-4 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <div className="font-semibold text-slate-700 dark:text-slate-300">
            Sesión de {activeProfileMeta.name}
          </div>
          <div className="mt-0.5">Temario Persevera 2026 · 28 temas</div>
          <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-[10px] font-semibold dark:border-slate-700 dark:bg-slate-800/60">
            <Cloud
              className={`h-3.5 w-3.5 shrink-0 ${
                syncStatus === 'cloud' || syncStatus === 'disk'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-500'
              }`}
            />
            {syncStatus === 'cloud' ? (
              <span className="text-emerald-800 dark:text-emerald-300">
                Nube en vivo · {activeProfileMeta.name}
                {lastSavedClock ? ` (${lastSavedClock})` : ''}
              </span>
            ) : syncStatus === 'disk' ? (
              <span className="text-emerald-800 dark:text-emerald-300">
                progreso_{activeProfile}.json{lastSavedClock ? ` (${lastSavedClock})` : ''}
              </span>
            ) : syncStatus === 'syncing' ? (
              <span className="text-slate-600 dark:text-slate-300">Sincronizando nube...</span>
            ) : (
              <span className="text-slate-600 dark:text-slate-300">Guardado en navegador</span>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-64 flex-col bg-white p-4 shadow-xl dark:bg-slate-900">
            <div className="flex items-center justify-between pb-3">
              <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                OpoAuxiliar AGE 2026
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mb-3">{renderProfileSwitcher(false)}</div>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold ${
                      activeTab === item.id
                        ? isAlba
                          ? 'bg-violet-600 text-white'
                          : 'bg-emerald-600 text-white'
                        : 'text-slate-700 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-stone-200 bg-stone-50/90 px-4 py-2.5 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-slate-950/90">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl border border-stone-200 bg-white p-2 text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              aria-label="Abrir menú"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">{renderProfileSwitcher(true)}</div>
            <PomodoroWidget onLogMinutes={handleLogMinutes} />
            <button
              type="button"
              onClick={() => setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
              title="Alternar modo claro / oscuro"
              className="rounded-xl border border-stone-200 bg-white p-2 text-slate-600 shadow-xs transition hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300"
            >
              {state.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Active View */}
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
          {activeTab === 'dashboard' && (
            <DashboardView
              state={state}
              activeProfile={activeProfile}
              onNavigate={handleNavigate}
              onTogglePlanTask={handleTogglePlanTask}
              onLogMinutes={handleLogMinutes}
            />
          )}
          {activeTab === 'ranking' && (
            <RankingView
              activeProfile={activeProfile}
              activeState={state}
              onSwitchProfile={handleSwitchProfile}
              onNavigate={handleNavigate}
            />
          )}
          {activeTab === 'planner' && (
            <PlannerView
              state={state}
              onUpdatePlanConfig={handleUpdatePlanConfig}
              onTogglePlanTask={handleTogglePlanTask}
              onNavigate={handleNavigate}
            />
          )}
          {activeTab === 'syllabus' && (
            <SyllabusView
              state={state}
              initialTopicId={navContext.topicId}
              onSetTopicStatus={handleSetTopicStatus}
              onSetTopicNotes={handleSetTopicNotes}
              onSetTopicPage={handleSetTopicPage}
              onNavigate={handleNavigate}
            />
          )}
          {activeTab === 'cheatsheet' && <CheatSheetView onNavigate={handleNavigate} />}
          {activeTab === 'tests' && (
            <TestsView
              key={activeProfile}
              state={state}
              profileName={activeProfileMeta.name}
              initialTopicId={navContext.topicId}
              initialMode={navContext.testMode}
              initialTestNumber={navContext.testNumber}
              onRecordAnswer={handleRecordAnswer}
              onSaveTopicTestResult={handleSaveTopicTestResult}
              onNavigate={handleNavigate}
            />
          )}
          {activeTab === 'simulacros' && (
            <SimulacroView
              key={activeProfile}
              state={state}
              profileName={activeProfileMeta.name}
              onSaveSimulacro={handleSaveSimulacro}
              onRecordAnswer={handleRecordAnswer}
            />
          )}
          {activeTab === 'psychotech' && (
            <PsychotechView state={state} onRecordPsychotech={handleRecordPsychotech} />
          )}
          {activeTab === 'flashcards' && (
            <FlashcardsView
              key={activeProfile}
              state={state}
              initialTopicId={navContext.topicId}
              onRateFlashcard={handleRateFlashcard}
            />
          )}
          {activeTab === 'stats' && (
            <StatsView
              state={state}
              activeProfile={activeProfile}
              onImportState={handleImportState}
              onResetAll={handleResetAll}
              onClearErrorFromNotebook={handleClearError}
              onNavigate={handleNavigate}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
