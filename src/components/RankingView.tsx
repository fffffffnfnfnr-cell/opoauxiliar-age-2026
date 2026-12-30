import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Crown,
  Flame,
  Gauge,
  Lightbulb,
  RefreshCw,
  Share2,
  Sparkles,
  Swords,
  Target,
  Trophy,
  Upload,
  UserCheck,
} from 'lucide-react';
import { AppState, ProfileId, TabId } from '../types';
import { ALL_TOPICS } from '../data';
import {
  createDefaultState,
  loadAllProfilesStates,
  mergeWithDefaults,
  PROFILES,
  saveProgressEverywhere,
  saveState,
} from '../utils/storage';
import { computeProfileMetrics, ProfileMetrics } from '../utils/motivation';

interface RankingViewProps {
  activeProfile: ProfileId;
  activeState: AppState;
  onSwitchProfile: (profileId: ProfileId) => void;
  onNavigate: (tab: TabId) => void;
}

function formatHours(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function encodeRankingCode(profileId: ProfileId, state: AppState): string {
  // Compact snapshot with all metrics needed for exact Ranking calculation
  const compact = {
    v: 1,
    p: profileId,
    ts: Date.now(),
    sm: state.studyMinutesByDate,
    tsm: state.topicStatus,
    ttr: state.topicTestResults,
    qs: Object.fromEntries(
      Object.entries(state.questionStats ?? {}).map(([k, s]) => [
        k,
        [s.seen, s.correct, s.wrong, s.inErrorNotebook ? 1 : 0],
      ])
    ),
    sh: (state.simulacroHistory ?? []).map((s) => ({
      id: s.id,
      date: s.date,
      mode: s.mode,
      durationSeconds: s.durationSeconds,
      totalScore: s.totalScore,
      maxScore: s.maxScore,
      passed: s.passed,
    })),
    ps: state.psychotechStats,
    fc: Object.keys(state.flashcardSM2 ?? {}).length,
  };
  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return `OPO26-${profileId.toUpperCase()}:${btoa(bin)}`;
}

function decodeRankingCode(raw: string): { profileId: ProfileId; state: AppState } | null {
  try {
    const trimmed = raw.trim();
    const match = /^OPO26-(HUGO|ALBA):([A-Za-z0-9+/=]+)$/.exec(trimmed);
    if (!match) return null;
    const profileId = match[1].toLowerCase() as ProfileId;
    const bin = atob(match[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const data = JSON.parse(new TextDecoder().decode(bytes)) as {
      ts?: number;
      sm?: AppState['studyMinutesByDate'];
      tsm?: AppState['topicStatus'];
      ttr?: AppState['topicTestResults'];
      qs?: Record<string, [number, number, number, number]>;
      sh?: AppState['simulacroHistory'];
      ps?: AppState['psychotechStats'];
      fc?: number;
    };

    const base = createDefaultState(ALL_TOPICS);
    const questionStats: AppState['questionStats'] = {};
    Object.entries(data.qs ?? {}).forEach(([k, arr]) => {
      questionStats[k] = {
        seen: arr[0] ?? 0,
        correct: arr[1] ?? 0,
        wrong: arr[2] ?? 0,
        inErrorNotebook: Boolean(arr[3]),
      };
    });
    const flashcardSM2: AppState['flashcardSM2'] = {};
    const fcCount = Math.min(500, Math.max(0, Number(data.fc) || 0));
    for (let i = 0; i < fcCount; i++) {
      flashcardSM2[`sync-fc-${i}`] = {
        easeFactor: 2.5,
        interval: 1,
        repetitions: 1,
        nextReviewDate: '2027-01-01',
      };
    }

    const merged = mergeWithDefaults(
      {
        ...base,
        lastUpdated: data.ts ?? Date.now(),
        studyMinutesByDate: data.sm ?? {},
        topicStatus: data.tsm ?? {},
        topicTestResults: data.ttr ?? {},
        questionStats,
        simulacroHistory: data.sh ?? [],
        psychotechStats: data.ps ?? base.psychotechStats,
        flashcardSM2,
      },
      ALL_TOPICS
    );
    return { profileId, state: merged };
  } catch {
    return null;
  }
}

export const RankingView: React.FC<RankingViewProps> = ({
  activeProfile,
  activeState,
  onSwitchProfile,
  onNavigate,
}) => {
  const [allStates, setAllStates] = useState<Record<ProfileId, AppState> | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [syncMsg, setSyncMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleCopyMyCode = async () => {
    const code = encodeRankingCode(activeProfile, activeState);
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setSyncMsg({
        ok: true,
        text: `¡Código de ${PROFILES[activeProfile].name} copiado! Mándaselo por WhatsApp para que actualice el Ranking.`,
      });
      window.setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      setSyncMsg({ ok: true, text: `Copia manualmente este código: ${code.slice(0, 48)}...` });
    }
  };

  const handleImportCode = async () => {
    const decoded = decodeRankingCode(codeInput);
    if (!decoded) {
      setSyncMsg({
        ok: false,
        text: 'El código no es válido. Asegúrate de pegarlo entero (empieza por OPO26-HUGO: o OPO26-ALBA:).',
      });
      return;
    }
    saveState(decoded.state, decoded.profileId);
    void saveProgressEverywhere(decoded.state, decoded.profileId);
    setCodeInput('');
    setPasteOpen(false);
    setSyncMsg({
      ok: true,
      text: `¡Marcador de ${PROFILES[decoded.profileId].name} actualizado en el Ranking!`,
    });
    await fetchBoth();
  };

  const fetchBoth = async () => {
    setRefreshing(true);
    const loaded = await loadAllProfilesStates(ALL_TOPICS);
    // Always trust the live React state for whichever profile is currently active
    loaded[activeProfile] = activeState;
    setAllStates(loaded);
    setRefreshing(false);
  };

  useEffect(() => {
    fetchBoth();
    const interval = window.setInterval(fetchBoth, 25000);
    return () => window.clearInterval(interval);
  }, [activeProfile, activeState]);

  const metrics = useMemo(() => {
    if (!allStates) return null;
    const hugo = computeProfileMetrics(allStates.hugo, 'hugo');
    const alba = computeProfileMetrics(allStates.alba, 'alba');
    const ordered = [hugo, alba].sort((a, b) => b.opoPoints - a.opoPoints);
    const isTie = hugo.opoPoints === alba.opoPoints;
    const diff = Math.abs(hugo.opoPoints - alba.opoPoints);
    return { hugo, alba, ordered, isTie, diff };
  }, [allStates]);

  if (!metrics) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800">
        Cargando clasificación en directo de Hugo y Alba...
      </div>
    );
  }

  const { hugo, alba, ordered, isTie, diff } = metrics;
  const leader = ordered[0];
  const runnerUp = ordered[1];

  const comparisons: {
    label: string;
    hugoVal: number;
    albaVal: number;
    hugoText: string;
    albaText: string;
  }[] = [
    {
      label: 'Tiempo total estudiado',
      hugoVal: hugo.totalMinutes,
      albaVal: alba.totalMinutes,
      hugoText: `${formatHours(hugo.totalMinutes)} (hoy: ${formatHours(hugo.todayMinutes)})`,
      albaText: `${formatHours(alba.totalMinutes)} (hoy: ${formatHours(alba.todayMinutes)})`,
    },
    {
      label: 'Racha activa de constancia',
      hugoVal: hugo.streak,
      albaVal: alba.streak,
      hugoText: `${hugo.streak} ${hugo.streak === 1 ? 'día' : 'días'}`,
      albaText: `${alba.streak} ${alba.streak === 1 ? 'día' : 'días'}`,
    },
    {
      label: 'Tests de tema completados',
      hugoVal: hugo.testsCompleted,
      albaVal: alba.testsCompleted,
      hugoText: `${hugo.testsCompleted} hechos (media ${hugo.avgTestScore.toFixed(1)}/10)`,
      albaText: `${alba.testsCompleted} hechos (media ${alba.avgTestScore.toFixed(1)}/10)`,
    },
    {
      label: 'Precisión en preguntas de test',
      hugoVal: hugo.accuracyPct,
      albaVal: alba.accuracyPct,
      hugoText: `${hugo.accuracyPct}% (${hugo.totalCorrect}/${hugo.totalAnswered})`,
      albaText: `${alba.accuracyPct}% (${alba.totalCorrect}/${alba.totalAnswered})`,
    },
    {
      label: 'Dominio del Temario (B1 + B2)',
      hugoVal: Math.round((hugo.b1MasteryPct + hugo.b2MasteryPct) / 2),
      albaVal: Math.round((alba.b1MasteryPct + alba.b2MasteryPct) / 2),
      hugoText: `B1: ${hugo.b1MasteryPct}% · B2: ${hugo.b2MasteryPct}%`,
      albaText: `B1: ${alba.b1MasteryPct}% · B2: ${alba.b2MasteryPct}%`,
    },
    {
      label: 'Psicotécnicos acertados',
      hugoVal: hugo.psychotechCorrect,
      albaVal: alba.psychotechCorrect,
      hugoText: `${hugo.psychotechCorrect} (${hugo.psychotechAccuracyPct}%)`,
      albaText: `${alba.psychotechCorrect} (${alba.psychotechAccuracyPct}%)`,
    },
    {
      label: 'Mejor Simulacro AGE',
      hugoVal: hugo.bestSimulacroScore,
      albaVal: alba.bestSimulacroScore,
      hugoText: hugo.simulacrosDone > 0 ? `${hugo.bestSimulacroScore.toFixed(1)} pts` : 'Sin hacer',
      albaText: alba.simulacrosDone > 0 ? `${alba.bestSimulacroScore.toFixed(1)} pts` : 'Sin hacer',
    },
  ];

  const renderThermometerCard = (m: ProfileMetrics) => {
    const isHugo = m.profileId === 'hugo';
    const isCurrent = m.profileId === activeProfile;
    const accentBorder = isHugo
      ? 'border-emerald-200 dark:border-emerald-900'
      : 'border-violet-200 dark:border-violet-900';
    const accentBg = isHugo
      ? 'bg-emerald-600'
      : 'bg-violet-600';
    const accentPill = isHugo
      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
      : 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200';

    return (
      <div
        key={m.profileId}
        className={`rounded-2xl border bg-white p-5 shadow-xs dark:bg-slate-800 ${accentBorder}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-extrabold text-white shadow-xs ${accentBg}`}
            >
              {PROFILES[m.profileId].initial}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{m.name}</h2>
                {isCurrent && (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${accentPill}`}>
                    Sesión activa
                  </span>
                )}
              </div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {m.rankEmoji} {m.rankTitle} · <strong>{m.opoPoints.toLocaleString('es-ES')} OpoPoints</strong>
              </div>
            </div>
          </div>

          {!isCurrent && (
            <button
              type="button"
              onClick={() => onSwitchProfile(m.profileId)}
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold text-white transition hover:opacity-90 ${accentBg}`}
            >
              <UserCheck className="h-3.5 w-3.5" /> Entrar como {m.name}
            </button>
          )}
        </div>

        {/* Readiness Thermometer */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
              <Gauge className="h-4 w-4 text-emerald-600" />
              Termómetro de preparación para la plaza
            </span>
            <span className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
              {m.readinessPct}%
            </span>
          </div>
          <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-stone-100 dark:bg-slate-700">
            <div
              className={`h-full rounded-full transition-all duration-500 ${accentBg}`}
              style={{ width: `${Math.max(4, m.readinessPct)}%` }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>
              {m.pointsToNextRank > 0
                ? `A ${m.pointsToNextRank} pts de «${m.nextRankTitle}»`
                : '¡Rango máximo alcanzado!'}
            </span>
            <span>{m.errorNotebookCount} fallos por limpiar</span>
          </div>
        </div>

        {/* Personalized Coach Advice */}
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-100">
          <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
            <Lightbulb className="h-3.5 w-3.5" />
            ¿Cómo va {m.name}? Consejo personalizado:
          </div>
          <p className="mt-1">{m.smartAdvice}</p>
        </div>

        {/* Mini Badges */}
        <div className="mt-4">
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Medallas ({m.achievements.filter((a) => a.unlocked).length}/{m.achievements.length})
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {m.achievements.map((a) => (
              <div
                key={a.id}
                title={a.desc}
                className={`flex items-center justify-between gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] ${
                  a.unlocked
                    ? 'border-emerald-200 bg-emerald-50/70 font-bold text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : 'border-stone-200 bg-stone-50 text-slate-400 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-500'
                }`}
              >
                <span className="truncate">
                  {a.emoji} {a.title}
                </span>
                <span className="shrink-0 font-mono text-[10px] opacity-80">{a.progressText}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Podium Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-violet-950 p-6 text-white shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <Swords className="h-3.5 w-3.5 text-amber-300" />
              En vivo automático · Duelo por la plaza AGE 2026
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Ranking Hugo vs Alba
            </h1>
            <p className="mt-1 max-w-2xl text-xs text-slate-200 sm:text-sm">
              {isTie
                ? '¡Empate exacto en OpoPoints! El siguiente test o bloque Pomodoro decide quién se pone en cabeza.'
                : `${leader.name} va en cabeza con ${leader.opoPoints.toLocaleString('es-ES')} OpoPoints (+${diff.toLocaleString('es-ES')} pts sobre ${runnerUp.name}). ¡Cada minuto, test y psicotécnico cuenta!`}
            </p>
          </div>

          <button
            type="button"
            onClick={fetchBoth}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/25"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            Actualizar marcador
          </button>
        </div>

        {/* Podium Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ordered.map((p, idx) => {
            const isFirst = idx === 0 && !isTie;
            const isHugo = p.profileId === 'hugo';
            return (
              <div
                key={p.profileId}
                className={`relative rounded-2xl border p-5 backdrop-blur-xs ${
                  isFirst
                    ? 'border-amber-300/60 bg-amber-400/15'
                    : 'border-white/15 bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-extrabold text-white shadow-sm ${
                        isHugo ? 'bg-emerald-500' : 'bg-violet-500'
                      }`}
                    >
                      {PROFILES[p.profileId].initial}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-extrabold">{p.name}</span>
                        {isFirst && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
                            <Crown className="h-3 w-3" /> #1 Líder
                          </span>
                        )}
                        {!isFirst && (
                          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                            {isTie ? 'Empate #1' : '#2 Remontando'}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-200">
                        {p.rankEmoji} {p.rankTitle} · Preparación: <strong>{p.readinessPct}%</strong>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-black tabular-nums text-amber-300">
                      {p.opoPoints.toLocaleString('es-ES')}
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-200">
                      OpoPoints
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-xl bg-black/20 px-2 py-2">
                    <div className="font-bold">{formatHours(p.totalMinutes)}</div>
                    <div className="text-[10px] text-slate-300">Estudio</div>
                  </div>
                  <div className="rounded-xl bg-black/20 px-2 py-2">
                    <div className="font-bold">{p.testsCompleted} tests</div>
                    <div className="text-[10px] text-slate-300">Acierto {p.accuracyPct}%</div>
                  </div>
                  <div className="rounded-xl bg-black/20 px-2 py-2">
                    <div className="font-bold">
                      <Flame className="mr-0.5 inline h-3.5 w-3.5 text-amber-400" />
                      {p.streak}d
                    </div>
                    <div className="text-[10px] text-slate-300">Racha</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ¿Cómo vamos? Thermometers + Personalized Advice + Badges */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {renderThermometerCard(hugo)}
        {renderThermometerCard(alba)}
      </div>

      {/* Head-to-Head Comparison Bars */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Trophy className="h-5 w-5 text-amber-500" />
              Comparativa cara a cara · Hugo vs Alba
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cada barra compara el rendimiento real guardado en sus perfiles independientes.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" /> Hugo
            </span>
            <span className="flex items-center gap-1.5 text-violet-700 dark:text-violet-400">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-600" /> Alba
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {comparisons.map((row) => {
            const maxVal = Math.max(1, row.hugoVal, row.albaVal);
            const hPct = Math.round((row.hugoVal / maxVal) * 100);
            const aPct = Math.round((row.albaVal / maxVal) * 100);
            return (
              <div key={row.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
                  <span>{row.label}</span>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {row.hugoVal > row.albaVal
                      ? 'Gana Hugo'
                      : row.albaVal > row.hugoVal
                      ? 'Gana Alba'
                      : 'Empate'}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <div className="mb-1 flex justify-between text-[11px]">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">Hugo</span>
                      <span className="text-slate-600 dark:text-slate-300">{row.hugoText}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-stone-100 dark:bg-slate-700">
                      <div
                        className="h-full rounded-full bg-emerald-600 transition-all"
                        style={{ width: `${row.hugoVal > 0 ? Math.max(6, hPct) : 0}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[11px]">
                      <span className="font-bold text-violet-700 dark:text-violet-400">Alba</span>
                      <span className="text-slate-600 dark:text-slate-300">{row.albaText}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-stone-100 dark:bg-slate-700">
                      <div
                        className="h-full rounded-full bg-violet-600 transition-all"
                        style={{ width: `${row.albaVal > 0 ? Math.max(6, aPct) : 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick WhatsApp Ranking Sync (for GitHub Pages / 2 separate devices) */}
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 dark:border-indigo-900/60 dark:bg-indigo-950/20">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-900 dark:text-indigo-200">
              <Share2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Sincronizar Ranking entre dos ordenadores o móviles (por WhatsApp)
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Si estudiáis cada uno desde vuestra casa en la web de GitHub, copia tu código en 1 clic, mándaselo por WhatsApp y el otro lo pega aquí para actualizar el marcador al instante.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopyMyCode}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              {copiedCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedCode
                ? '¡Código copiado!'
                : `Copiar código de ${PROFILES[activeProfile].name}`}
            </button>
            <button
              type="button"
              onClick={() => setPasteOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-white px-3.5 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-800 dark:text-indigo-200"
            >
              <Upload className="h-3.5 w-3.5" />
              Pegar código de {activeProfile === 'hugo' ? 'Alba' : 'Hugo'}
            </button>
          </div>
        </div>

        {pasteOpen && (
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder={`Pega aquí el código OPO26-${activeProfile === 'hugo' ? 'ALBA' : 'HUGO'}:...`}
              className="flex-1 rounded-xl border border-indigo-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-indigo-800 dark:bg-slate-900 dark:text-white"
            />
            <button
              type="button"
              onClick={handleImportCode}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              Actualizar Ranking
            </button>
          </div>
        )}

        {syncMsg && (
          <div
            className={`mt-3 rounded-xl px-3 py-2 text-xs font-semibold ${
              syncMsg.ok
                ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200'
                : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200'
            }`}
          >
            {syncMsg.text}
          </div>
        )}
      </div>

      {/* How OpoPoints Work + Quick CTA */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-50/70 p-5 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-800/60">
        <div className="text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
            <Award className="h-4 w-4 text-amber-500" />
            ¿Cómo se ganan OpoPoints en el Ranking?
          </div>
          <p className="mt-1">
            +1 pt/min estudiado · +5 pts/pregunta acertada · +25 pts/test aprobado (+15 extra si sacas ≥8) ·
            +40 pts/tema dominado · +100 pts/simulacro apto · +2 pts/psicotécnico · +3 pts/flashcard · +20 pts/día de racha.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('tests')}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
        >
          <Target className="h-4 w-4" />
          Sumar puntos con un Test
          <Sparkles className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
