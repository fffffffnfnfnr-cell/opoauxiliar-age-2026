import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Crown,
  Flame,
  Gauge,
  GraduationCap,
  Layers,
  Lightbulb,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import { AppState, ProfileId, TabId, Topic } from '../types';
import { ALL_FLASHCARDS, ALL_QUESTIONS, ALL_TOPICS } from '../data';
import { calculateStreak, loadAllProfilesStates, PROFILES } from '../utils/storage';
import { isCardDue, todayISO } from '../utils/sm2';
import { computeProfileMetrics, getDailyQuote } from '../utils/motivation';

interface DashboardViewProps {
  state: AppState;
  activeProfile: ProfileId;
  onNavigate: (tab: TabId, opts?: { topicId?: string; testMode?: string }) => void;
  onTogglePlanTask: (taskId: string) => void;
  onLogMinutes: (minutes: number) => void;
}

function daysBetween(fromISO: string, toISO: string): number {
  const [y1, m1, d1] = fromISO.split('-').map(Number);
  const [y2, m2, d2] = toISO.split('-').map(Number);
  const a = new Date(y1, m1 - 1, d1).getTime();
  const b = new Date(y2, m2 - 1, d2).getTime();
  return Math.ceil((b - a) / (1000 * 60 * 60 * 24));
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  activeProfile,
  onNavigate,
  onTogglePlanTask,
  onLogMinutes,
}) => {
  const [rivalPoints, setRivalPoints] = useState<number | null>(null);
  const profileMeta = PROFILES[activeProfile];
  const rivalId: ProfileId = activeProfile === 'hugo' ? 'alba' : 'hugo';
  const rivalMeta = PROFILES[rivalId];
  const myMetrics = computeProfileMetrics(state, activeProfile);
  const dailyQuote = getDailyQuote(activeProfile);

  useEffect(() => {
    let cancelled = false;
    loadAllProfilesStates(ALL_TOPICS).then((all) => {
      if (cancelled) return;
      const rMetrics = computeProfileMetrics(all[rivalId], rivalId);
      setRivalPoints(rMetrics.opoPoints);
    });
    return () => {
      cancelled = true;
    };
  }, [activeProfile, rivalId, state.lastUpdated]);

  const today = todayISO();
  const daysLeft = Math.max(0, daysBetween(today, state.planConfig.examDate));
  const streak = calculateStreak(state.studyMinutesByDate);
  const todayMinutes = state.studyMinutesByDate[today] ?? 0;
  const dailyGoal = Math.max(30, state.planConfig.hoursPerDay * 60);
  const goalPct = Math.min(100, Math.round((todayMinutes / dailyGoal) * 100));

  const todayTasks = state.planTasks.filter((t) => t.date === today);
  const nextTasks =
    todayTasks.length > 0
      ? todayTasks
      : state.planTasks.filter((t) => t.date > today && !t.completed).slice(0, 4);

  const dueFlashcards = ALL_FLASHCARDS.filter((fc) => isCardDue(state.flashcardSM2[fc.id], today)).length;
  const errorNotebookCount = Object.values(state.questionStats).filter((s) => s.inErrorNotebook).length;

  const blockProgress = (block: 'B1' | 'B2') => {
    const topics = ALL_TOPICS.filter((t) => t.block === block);
    const mastered = topics.filter((t) => state.topicStatus[t.id] === 'dominado').length;
    const reviewing = topics.filter((t) => state.topicStatus[t.id] === 'repasando').length;
    const inProgress = topics.filter((t) => state.topicStatus[t.id] === 'en_curso').length;
    const score = Math.round(((mastered * 1 + reviewing * 0.65 + inProgress * 0.3) / topics.length) * 100);
    return { total: topics.length, mastered, reviewing, inProgress, score };
  };

  const b1 = blockProgress('B1');
  const b2 = blockProgress('B2');

  // Identify weakest practiced topics
  const weakTopics: { topic: Topic; accuracy: number; attempts: number }[] = ALL_TOPICS.map((topic) => {
    const qs = ALL_QUESTIONS.filter((q) => q.topicId === topic.id);
    let attempts = 0;
    let correct = 0;
    qs.forEach((q) => {
      const st = state.questionStats[q.id];
      if (st) {
        attempts += st.seen;
        correct += st.correct;
      }
    });
    return { topic, accuracy: attempts > 0 ? Math.round((correct / attempts) * 100) : -1, attempts };
  })
    .filter((item) => item.attempts > 0 && item.accuracy < 75)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 4);

  const lastSimulacro = state.simulacroHistory[0];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div
        className={`relative overflow-hidden rounded-2xl p-6 text-white shadow-sm ${
          activeProfile === 'alba'
            ? 'bg-gradient-to-br from-violet-800 via-purple-700 to-indigo-800'
            : 'bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800'
        }`}
      >
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
              <GraduationCap className="h-3.5 w-3.5" />
              Sesión de {profileMeta.name} · BOE 26/11/2026 · 1.450 plazas · 110 min
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              ¡A por la plaza, {profileMeta.name}!
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-white/90">
              «{dailyQuote}»
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-2xl bg-white/10 p-4 backdrop-blur-xs">
            <div className="text-center">
              <div className="text-3xl font-extrabold tabular-nums">{daysLeft}</div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-white/80">
                Días al examen
              </div>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div className="text-left text-xs text-white/90">
              <div className="font-semibold">Fecha objetivo</div>
              <div className="mt-0.5 font-mono text-sm font-bold text-white">
                {state.planConfig.examDate.split('-').reverse().join('/')}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('planner')}
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-200 underline-offset-2 hover:underline"
              >
                Ajustar fecha y horas <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ¿Cómo vas? + Ranking Hugo vs Alba Live Strip */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs lg:col-span-7 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Gauge className="h-4 w-4 text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                ¿Cómo vas, {profileMeta.name}?
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
              {myMetrics.rankEmoji} {myMetrics.rankTitle} · {myMetrics.readinessPct}% preparación
            </span>
          </div>
          <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-stone-100 dark:bg-slate-700">
            <div
              className={`h-full rounded-full transition-all ${
                activeProfile === 'alba' ? 'bg-violet-600' : 'bg-emerald-600'
              }`}
              style={{ width: `${Math.max(4, myMetrics.readinessPct)}%` }}
            />
          </div>
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950 dark:bg-amber-950/25 dark:text-amber-100">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <strong>Consejo para hoy:</strong> {myMetrics.smartAdvice}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/80 via-white to-stone-50 p-5 shadow-xs lg:col-span-5 dark:border-amber-900/60 dark:from-amber-950/25 dark:via-slate-800 dark:to-slate-800">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
              <Trophy className="h-4 w-4" /> Ranking Hugo vs Alba
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900 dark:bg-amber-900/60 dark:text-amber-200">
              <Sparkles className="h-3 w-3" /> {myMetrics.opoPoints.toLocaleString('es-ES')} pts
            </span>
          </div>

          <div className="my-3 text-xs text-slate-700 dark:text-slate-200">
            {rivalPoints === null ? (
              <span>Cargando marcador en directo...</span>
            ) : myMetrics.opoPoints > rivalPoints ? (
              <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300">
                <Crown className="h-4 w-4 shrink-0 text-amber-500" />
                <span>
                  ¡Vas ganando a {rivalMeta.name} por{' '}
                  {(myMetrics.opoPoints - rivalPoints).toLocaleString('es-ES')} OpoPoints! No bajes el ritmo.
                </span>
              </div>
            ) : myMetrics.opoPoints < rivalPoints ? (
              <div className="flex items-center gap-2 font-bold text-violet-800 dark:text-violet-300">
                <Crown className="h-4 w-4 shrink-0 text-amber-500" />
                <span>
                  {rivalMeta.name} va delante por{' '}
                  {(rivalPoints - myMetrics.opoPoints).toLocaleString('es-ES')} OpoPoints. ¡Con un par de tests remontas!
                </span>
              </div>
            ) : (
              <div className="font-bold text-amber-800 dark:text-amber-300">
                ¡Empate técnico con {rivalMeta.name}! El siguiente test decide el #1.
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('ranking')}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400"
          >
            <Trophy className="h-3.5 w-3.5" /> Ver Ranking completo y medallas
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Estudio de hoy
            </span>
            <Clock className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {Math.floor(todayMinutes / 60)}h {todayMinutes % 60}m
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Meta: {state.planConfig.hoursPerDay}h ({goalPct}%)
            </span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-stone-100 dark:bg-slate-700">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all"
              style={{ width: `${goalPct}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Añadir tiempo manual:</span>
            <div className="flex gap-1">
              {[15, 30, 60].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onLogMinutes(m)}
                  className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-emerald-100 hover:text-emerald-800 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-emerald-900/50"
                >
                  +{m}m
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Racha activa
            </span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {streak} {streak === 1 ? 'día' : 'días'}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            La constancia diaria vale más que los maratones aislados. Usa el Pomodoro superior para sumar minutos automáticamente.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('flashcards')}
          className="rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-xs transition hover:border-emerald-300 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:hover:border-emerald-700"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Flashcards SM-2 hoy
            </span>
            <Layers className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">{dueFlashcards}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">pendientes de {ALL_FLASHCARDS.length}</span>
          </div>
          <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Repasar ahora <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('tests', { testMode: 'errors' })}
          className="rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-xs transition hover:border-rose-300 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:hover:border-rose-700"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Cuaderno de Fallos
            </span>
            <AlertTriangle className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">{errorNotebookCount}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">preguntas por dominar</span>
          </div>
          <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
            {errorNotebookCount > 0 ? 'Repasar fallos' : 'Sin fallos acumulados'} <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>
      </div>

      {/* Main Grid: Today's Plan + Block Mastery & Quick Actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Today's Study Plan */}
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs lg:col-span-2 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3 dark:border-slate-700">
            <div>
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                <Calendar className="h-4 w-4 text-emerald-600" />
                {todayTasks.length > 0 ? 'Sesión programada para hoy' : 'Próximas sesiones del plan'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Marca las tareas al terminar para llevar el control exacto de tus vueltas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('planner')}
              className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Pauta diaria y calendario
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            {nextTasks.length === 0 ? (
              <div className="rounded-xl bg-stone-50 p-6 text-center text-sm text-slate-500 dark:bg-slate-900/40 dark:text-slate-400">
                ¡Todas las tareas del plan están completadas o no hay tareas generadas! Configura un nuevo calendario en el Planificador.
              </div>
            ) : (
              nextTasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 transition ${
                    task.completed
                      ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                      : 'border-stone-200 bg-stone-50/40 hover:border-stone-300 dark:border-slate-700 dark:bg-slate-900/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onTogglePlanTask(task.id)}
                    className="mt-0.5 shrink-0 text-emerald-600 hover:scale-110 transition"
                    aria-label="Marcar tarea"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-400" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          task.completed
                            ? 'text-slate-500 line-through dark:text-slate-400'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {task.title}
                      </span>
                      <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase text-slate-600 ring-1 ring-stone-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-600">
                        Vuelta {task.vuelta} · {task.durationMinutes} min
                      </span>
                      {todayTasks.length === 0 && (
                        <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                          {task.date.split('-').reverse().join('/')}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{task.description}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {task.topicId && (
                        <button
                          type="button"
                          onClick={() => onNavigate('syllabus', { topicId: task.topicId })}
                          className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-50 dark:bg-slate-800 dark:text-emerald-300 dark:ring-emerald-800"
                        >
                          <BookOpen className="h-3 w-3" /> Abrir PDF del tema
                        </button>
                      )}
                      {task.type === 'test' && task.topicId && (
                        <button
                          type="button"
                          onClick={() => onNavigate('tests', { topicId: task.topicId })}
                          className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700"
                        >
                          <Target className="h-3 w-3" /> Hacer test del tema
                        </button>
                      )}
                      {task.type === 'psicotecnicos' && (
                        <button
                          type="button"
                          onClick={() => onNavigate('psychotech')}
                          className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-indigo-700"
                        >
                          <Brain className="h-3 w-3" /> Entrenar psicotécnicos
                        </button>
                      )}
                      {task.type === 'simulacro' && (
                        <button
                          type="button"
                          onClick={() => onNavigate('simulacros')}
                          className="inline-flex items-center gap-1 rounded-md bg-amber-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-amber-700"
                        >
                          <Zap className="h-3 w-3" /> Lanzar simulacro
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right column: Mastery & Weak Topics */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Dominio del Temario (28 temas)</h2>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-200">Bloque I · Organización Pública</span>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {b1.mastered}/{b1.total} dominados ({b1.score}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-stone-100 dark:bg-slate-700">
                  <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${b1.score}%` }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-200">Bloque II · Actividad Adm. y Ofimática</span>
                  <span className="text-teal-700 dark:text-teal-400">
                    {b2.mastered}/{b2.total} dominados ({b2.score}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-stone-100 dark:bg-slate-700">
                  <div className="h-full rounded-full bg-teal-600 transition-all" style={{ width: `${b2.score}%` }} />
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onNavigate('simulacros')}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                <Zap className="h-3.5 w-3.5" /> Simulacro AGE
              </button>
              <button
                type="button"
                onClick={() => onNavigate('psychotech')}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-xs font-semibold text-slate-800 transition hover:bg-stone-100 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
              >
                <Brain className="h-3.5 w-3.5" /> Psicotécnicos
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {weakTopics.length > 0 ? 'Temas prioritarios a reforzar' : 'Último simulacro y recomendaciones'}
            </h2>
            {weakTopics.length > 0 ? (
              <div className="mt-3 space-y-2">
                {weakTopics.map(({ topic, accuracy }) => (
                  <div
                    key={topic.id}
                    className="flex items-center justify-between rounded-xl bg-rose-50/70 px-3 py-2 text-xs dark:bg-rose-950/30"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="truncate font-semibold text-slate-900 dark:text-white">
                        {topic.id} · {topic.shortTitle}
                      </div>
                      <div className="text-[11px] text-rose-700 dark:text-rose-300">Acierto: {accuracy}%</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('tests', { topicId: topic.id })}
                      className="shrink-0 rounded-lg bg-white px-2.5 py-1 font-semibold text-rose-700 ring-1 ring-rose-200 hover:bg-rose-100 dark:bg-slate-800 dark:text-rose-300 dark:ring-rose-800"
                    >
                      Repasar
                    </button>
                  </div>
                ))}
              </div>
            ) : lastSimulacro ? (
              <div className="mt-3 rounded-xl bg-stone-50 p-3 text-xs dark:bg-slate-900/40">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Modo {lastSimulacro.mode === 'completo' ? 'Completo' : lastSimulacro.mode === 'parte1' ? '1ª Parte' : '2ª Parte'}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      lastSimulacro.passed
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'
                    }`}
                  >
                    {lastSimulacro.passed ? 'APTO' : 'NO APTO'}
                  </span>
                </div>
                <div className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                  {lastSimulacro.totalScore.toFixed(2)} / {lastSimulacro.maxScore} pts
                </div>
              </div>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Empieza estudiando el tema de hoy en el <strong>Temario Interactivo</strong> y realiza su test al
                acabar. En cuanto respondas preguntas, aquí verás automáticamente los temas que necesitan más refuerzo.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
