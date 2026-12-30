import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Brain,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Compass,
  Layers,
  ListChecks,
  RefreshCw,
  Settings2,
  SlidersHorizontal,
  Target,
  Zap,
} from 'lucide-react';
import { AppState, PlanConfig, PlanTask, TabId } from '../types';
import { ALL_TOPICS } from '../data';
import { todayISO } from '../utils/sm2';

interface PlannerViewProps {
  state: AppState;
  onUpdatePlanConfig: (config: PlanConfig, rescheduleFromToday: boolean) => void;
  onTogglePlanTask: (taskId: string) => void;
  onNavigate: (tab: TabId, opts?: { topicId?: string; testMode?: string }) => void;
}

const WEEKDAYS = [
  { id: 1, label: 'L' },
  { id: 2, label: 'M' },
  { id: 3, label: 'X' },
  { id: 4, label: 'J' },
  { id: 5, label: 'V' },
  { id: 6, label: 'S' },
  { id: 0, label: 'D' },
];

const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

export const PlannerView: React.FC<PlannerViewProps> = ({
  state,
  onUpdatePlanConfig,
  onTogglePlanTask,
  onNavigate,
}) => {
  const [viewMode, setViewMode] = useState<'pauta' | 'lista' | 'calendario' | 'vueltas'>('pauta');
  const [routineHours, setRoutineHours] = useState<2 | 3 | 4>(() =>
    state.planConfig.hoursPerDay <= 2 ? 2 : state.planConfig.hoursPerDay >= 4 ? 4 : 3
  );
  const [showConfig, setShowConfig] = useState(false);
  const [draft, setDraft] = useState<PlanConfig>(state.planConfig);
  const [filterVuelta, setFilterVuelta] = useState<0 | 1 | 2 | 3>(0);

  const today = todayISO();
  const [calYear, setCalYear] = useState(() => Number(today.slice(0, 4)));
  const [calMonth, setCalMonth] = useState(() => Number(today.slice(5, 7)) - 1);
  const [selectedDay, setSelectedDay] = useState<string>(today);

  const toggleWeekday = (dayId: number) => {
    const exists = draft.studyDays.includes(dayId);
    const next = exists
      ? draft.studyDays.filter((d) => d !== dayId)
      : [...draft.studyDays, dayId];
    if (next.length === 0) return;
    setDraft({ ...draft, studyDays: next });
  };

  const applyConfig = (fromToday: boolean) => {
    const cfg = fromToday ? { ...draft, startDate: today } : draft;
    onUpdatePlanConfig(cfg, fromToday);
    setShowConfig(false);
  };

  const tasksByDate = useMemo(() => {
    const map: Record<string, PlanTask[]> = {};
    for (const t of state.planTasks) {
      if (!map[t.date]) map[t.date] = [];
      map[t.date].push(t);
    }
    return map;
  }, [state.planTasks]);

  const completedCount = state.planTasks.filter((t) => t.completed).length;
  const totalCount = state.planTasks.length;
  const overallPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Group dates for list view (upcoming or filtered)
  const groupedDates = useMemo(() => {
    const filtered = state.planTasks.filter((t) =>
      filterVuelta === 0 ? true : t.vuelta === filterVuelta
    );
    const dateSet = Array.from(new Set(filtered.map((t) => t.date))).sort();
    // Show from 2 days ago onward by default so user sees immediate context
    const startIdx = Math.max(0, dateSet.findIndex((d) => d >= today) - 1);
    const slice = filterVuelta === 0 ? dateSet.slice(startIdx, startIdx + 21) : dateSet.slice(0, 40);
    return slice.map((date) => ({
      date,
      tasks: filtered.filter((t) => t.date === date),
    }));
  }, [state.planTasks, filterVuelta, today]);

  // Calendar grid days
  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(calYear, calMonth, 1);
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    // Monday-first offset (0=Mon .. 6=Sun)
    const startOffset = (firstOfMonth.getDay() + 6) % 7;
    const cells: (string | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(`${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
    }
    return cells;
  }, [calYear, calMonth]);

  const prevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const vueltaSummaries = ([1, 2, 3] as const)
    .filter((v) => v <= state.planConfig.vueltas)
    .map((v) => {
      const vt = state.planTasks.filter((t) => t.vuelta === v);
      const done = vt.filter((t) => t.completed).length;
      const dates = vt.map((t) => t.date).sort();
      return {
        vuelta: v,
        label:
          v === 1
            ? 'Vuelta 1 · Estudio en profundidad'
            : v === 2
            ? 'Vuelta 2 · Consolidación, tests y fallos'
            : 'Vuelta 3 · Sprint final y simulacros',
        start: dates[0] ?? '—',
        end: dates[dates.length - 1] ?? '—',
        total: vt.length,
        done,
        pct: vt.length > 0 ? Math.round((done / vt.length) * 100) : 0,
      };
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-800">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Planificador de Estudio Inteligente (28 Temas)
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Ponderado por extensión real (páginas) y dificultad · Alterna Bloque I + Bloque II + Psicotécnicos ·{' '}
            <strong>
              {completedCount}/{totalCount} tareas ({overallPct}%)
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setDraft(state.planConfig);
              setShowConfig((s) => !s);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            <Settings2 className="h-4 w-4" /> Configurar plan
          </button>
          <button
            type="button"
            onClick={() => onUpdatePlanConfig({ ...state.planConfig, startDate: today }, true)}
            title="Mantiene tus tareas completadas y reorganiza el resto desde hoy hasta tu fecha de examen"
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-100 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Reprogramar desde hoy
          </button>
        </div>
      </div>

      {/* Config Panel */}
      {showConfig && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900 dark:bg-emerald-950/20">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <SlidersHorizontal className="h-4 w-4 text-emerald-600" />
            Personaliza tu calendario de oposición
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Fecha de inicio
              </label>
              <input
                type="date"
                value={draft.startDate}
                onChange={(e) => setDraft({ ...draft, startDate: e.target.value })}
                className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Fecha objetivo del examen
              </label>
              <input
                type="date"
                value={draft.examDate}
                onChange={(e) => setDraft({ ...draft, examDate: e.target.value })}
                className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Horas de estudio al día: <span className="text-emerald-700 dark:text-emerald-400">{draft.hoursPerDay} h</span>
              </label>
              <input
                type="range"
                min={1}
                max={8}
                step={0.5}
                value={draft.hoursPerDay}
                onChange={(e) => setDraft({ ...draft, hoursPerDay: Number(e.target.value) })}
                className="mt-3 w-full accent-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Número de vueltas al temario
              </label>
              <div className="mt-1 grid grid-cols-2 gap-2">
                {([2, 3] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setDraft({ ...draft, vueltas: v })}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                      draft.vueltas === v
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-stone-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {v} vueltas
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Días de estudio por semana
              </span>
              <div className="mt-1.5 flex gap-1.5">
                {WEEKDAYS.map((d) => {
                  const active = draft.studyDays.includes(d.id);
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => toggleWeekday(d.id)}
                      className={`h-8 w-8 rounded-lg text-xs font-bold transition ${
                        active
                          ? 'bg-emerald-600 text-white'
                          : 'border border-stone-300 bg-white text-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <label className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={draft.includePsychotech}
                  onChange={(e) => setDraft({ ...draft, includePsychotech: e.target.checked })}
                  className="h-4 w-4 rounded accent-emerald-600"
                />
                Incluir psicotécnicos
              </label>
              <label className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={draft.includeSimulacros}
                  onChange={(e) => setDraft({ ...draft, includeSimulacros: e.target.checked })}
                  className="h-4 w-4 rounded accent-emerald-600"
                />
                Incluir simulacros periódicos
              </label>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowConfig(false)}
              className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => applyConfig(false)}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              Generar plan completo nuevo
            </button>
          </div>
        </div>
      )}

      {/* Vueltas overview cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {vueltaSummaries.map((vs) => (
          <div
            key={vs.vuelta}
            className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                {vs.label}
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-white">{vs.pct}%</span>
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              {vs.start !== '—' ? `${vs.start.split('-').reverse().join('/')} → ${vs.end.split('-').reverse().join('/')}` : 'Sin fechas'}
            </div>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-stone-100 dark:bg-slate-700">
              <div className="h-full rounded-full bg-emerald-600" style={{ width: `${vs.pct}%` }} />
            </div>
            <div className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              {vs.done} de {vs.total} sesiones completadas
            </div>
          </div>
        ))}
      </div>

      {/* View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap rounded-xl border border-stone-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
          {[
            { id: 'pauta', label: 'Pauta diaria', icon: Compass },
            { id: 'lista', label: 'Agenda próxima', icon: ListChecks },
            { id: 'calendario', label: 'Calendario mensual', icon: CalendarIcon },
            { id: 'vueltas', label: 'Carga por tema', icon: Target },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewMode(item.id as 'pauta' | 'lista' | 'calendario' | 'vueltas')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === item.id
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {viewMode === 'lista' && (
          <div className="flex items-center gap-1.5 text-xs">
            {([0, 1, 2, 3] as const)
              .filter((v) => v <= state.planConfig.vueltas)
              .map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setFilterVuelta(v)}
                  className={`rounded-lg px-2.5 py-1 font-semibold ${
                    filterVuelta === v
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'border border-stone-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {v === 0 ? 'Todas' : `Vuelta ${v}`}
                </button>
              ))}
          </div>
        )}
      </div>

      {/* View 0: Pauta de Estudio Diario Interactiva */}
      {viewMode === 'pauta' && (() => {
        const todayTopicTask =
          state.planTasks.find((t) => t.date === today && t.topicId) ??
          state.planTasks.find((t) => t.date >= today && t.topicId);

        const routines: Record<
          2 | 3 | 4,
          {
            subtitle: string;
            pomodoro: string;
            blocks: {
              step: string;
              title: string;
              minutes: number;
              desc: string;
              tip: string;
              actionLabel: string;
              onAction: () => void;
              color: string;
              icon: React.ComponentType<{ className?: string }>;
            }[];
          }
        > = {
          2: {
            subtitle: 'Ideal si trabajas a jornada completa (6 días/semana · 12 h semanales)',
            pomodoro: '4 bloques Pomodoro de 25/5 min',
            blocks: [
              {
                step: 'Paso 1',
                title: 'Calentamiento · Flashcards SM-2',
                minutes: 15,
                desc: 'Repasa las tarjetas pendientes del día antes de estudiar tema nuevo para consolidar memoria a largo plazo.',
                tip: 'No te saltes este paso: 15 min diarios evitan olvidar el Bloque I mientras avanzas el Bloque II.',
                actionLabel: 'Abrir Flashcards hoy',
                onAction: () => onNavigate('flashcards'),
                color: 'text-indigo-600 bg-indigo-50 border-indigo-200 dark:bg-indigo-950/30 dark:border-indigo-900',
                icon: Layers,
              },
              {
                step: 'Paso 2',
                title: 'Estudio del Temario Completo (PDF) + Ficha 2026',
                minutes: 60,
                desc: 'Lee tu PDF completo de Persevera dentro de la app, anota dudas y revisa la pestaña «Resumen, plazos y trampas 2026».',
                tip: todayTopicTask ? `Tema programado: ${todayTopicTask.title}` : 'Alterna un tema del Bloque I y otro del Bloque II.',
                actionLabel: todayTopicTask?.topicId ? `Abrir PDF ${todayTopicTask.topicId}` : 'Abrir Temario PDF',
                onAction: () => onNavigate('syllabus', { topicId: todayTopicTask?.topicId }),
                color: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900',
                icon: BookOpen,
              },
              {
                step: 'Paso 3',
                title: 'Test del Tema + Cuaderno de Fallos',
                minutes: 25,
                desc: 'Haz las 10 preguntas del tema con penalización −1/3 y repasa 5 preguntas de tu Cuaderno de Fallos.',
                tip: 'Aprende a dejar en blanco si dudas entre 3 opciones: cada fallo resta 1/3.',
                actionLabel: 'Hacer Test del tema',
                onAction: () => onNavigate('tests', { topicId: todayTopicTask?.topicId }),
                color: 'text-amber-700 bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-900',
                icon: Target,
              },
              {
                step: 'Paso 4',
                title: 'Entrenamiento diario de Psicotécnicos',
                minutes: 20,
                desc: '10–15 preguntas rotando: L/J (Series + Cálculo/Ecuaciones), M/V (Tablas administrativas), X/S (Ortografía/Verbal + Archivo).',
                tip: 'En el examen real 2025 hubo 12 preguntas de tablas administrativas: practícalas cada semana.',
                actionLabel: 'Entrenar Psicotécnicos',
                onAction: () => onNavigate('psychotech'),
                color: 'text-sky-700 bg-sky-50 border-sky-200 dark:bg-sky-950/30 dark:border-sky-900',
                icon: Brain,
              },
            ],
          },
          3: {
            subtitle: 'Pauta recomendada de alto rendimiento (6 días/semana · 18 h semanales)',
            pomodoro: '3 bloques Pomodoro de 50/10 min (o 6 de 25/5)',
            blocks: [
              {
                step: 'Paso 1',
                title: 'Calentamiento · Flashcards SM-2',
                minutes: 20,
                desc: 'Limpia tu cola de tarjetas pendientes hoy (plazos LPAC, mayorías CE, atajos Word/Excel y novedades 2026).',
                tip: 'Usa las teclas Espacio y 1–4 para ir muy ágil.',
                actionLabel: 'Repasar Flashcards hoy',
                onAction: () => onNavigate('flashcards'),
                color: 'text-indigo-600 bg-indigo-50 border-indigo-200 dark:bg-indigo-950/30 dark:border-indigo-900',
                icon: Layers,
              },
              {
                step: 'Paso 2',
                title: 'Bloque principal: Temario Completo (PDF) + Matices',
                minutes: 90,
                desc: 'Vuelta 1: lectura comprensiva del PDF completo integrado + revisar Matices 2026 y escribir tus apuntes. Vuelta 2–3: repaso activo directo sobre esquemas.',
                tip: todayTopicTask ? `Hoy toca: ${todayTopicTask.title}` : 'Cambia el estado del tema a «En estudio» o «Dominado» al terminar.',
                actionLabel: todayTopicTask?.topicId ? `Abrir PDF ${todayTopicTask.topicId}` : 'Abrir Temario PDF',
                onAction: () => onNavigate('syllabus', { topicId: todayTopicTask?.topicId }),
                color: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900',
                icon: BookOpen,
              },
              {
                step: 'Paso 3',
                title: 'Test del Tema + Cuaderno de Fallos',
                minutes: 40,
                desc: 'Realiza el test del tema recién estudiado y un bloque adicional de 10–15 preguntas de tu Cuaderno de Fallos o bloque global.',
                tip: 'Lee siempre la justificación oficial de cada error; es donde más se aprende.',
                actionLabel: 'Ir a Tests Examen',
                onAction: () => onNavigate('tests', { topicId: todayTopicTask?.topicId }),
                color: 'text-amber-700 bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-900',
                icon: Target,
              },
              {
                step: 'Paso 4',
                title: 'Psicotécnicos cronometrados',
                minutes: 30,
                desc: '15–20 preguntas diarias rotando las 8 categorías (incluyendo Tablas de datos, Ecuaciones y Ortografía RAE). Un día a la semana haz un Sprint de 30 preg. / 20 min.',
                tip: 'La velocidad sin cometer errores tontos marca la diferencia en la 1ª Parte.',
                actionLabel: 'Entrenar Psicotécnicos',
                onAction: () => onNavigate('psychotech'),
                color: 'text-sky-700 bg-sky-50 border-sky-200 dark:bg-sky-950/30 dark:border-sky-900',
                icon: Brain,
              },
            ],
          },
          4: {
            subtitle: 'Ritmo intensivo (6 días/semana · 24 h semanales · ideal a 4–6 meses del examen)',
            pomodoro: '4 bloques Pomodoro de 50/10 min (mañana + tarde)',
            blocks: [
              {
                step: 'Paso 1',
                title: 'Calentamiento · Flashcards SM-2',
                minutes: 25,
                desc: 'Repasa todas las tarjetas pendientes + refuerzo de un tema flojo por filtro.',
                tip: 'Al empezar con repaso espaciado multiplicas la retención semanal.',
                actionLabel: 'Abrir Flashcards',
                onAction: () => onNavigate('flashcards'),
                color: 'text-indigo-600 bg-indigo-50 border-indigo-200 dark:bg-indigo-950/30 dark:border-indigo-900',
                icon: Layers,
              },
              {
                step: 'Paso 2',
                title: 'Sesión principal: PDF Completo del Tema + Esquema',
                minutes: 110,
                desc: 'Estudia el PDF completo del tema asignado hoy y contrasta cada epígrafe con el cuadro de trampas 2026.',
                tip: todayTopicTask ? `Tema de hoy: ${todayTopicTask.title}` : 'Mantén el Pomodoro activo para registrar tus minutos.',
                actionLabel: todayTopicTask?.topicId ? `Abrir PDF ${todayTopicTask.topicId}` : 'Abrir Temario PDF',
                onAction: () => onNavigate('syllabus', { topicId: todayTopicTask?.topicId }),
                color: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900',
                icon: BookOpen,
              },
              {
                step: 'Paso 3',
                title: 'Práctica de Ofimática / Test + Cuaderno de Fallos',
                minutes: 60,
                desc: 'Realiza el test del tema + 20 preguntas globales/de fallos. Si toca Bloque II, practica los atajos y fórmulas en Word, Excel o Access reales.',
                tip: 'Probar las fórmulas (BUSCARX, SUMAR.SI.CONJUNTO, ENTERO) en Excel real fija los resultados.',
                actionLabel: 'Ir a Tests y Fallos',
                onAction: () => onNavigate('tests', { topicId: todayTopicTask?.topicId }),
                color: 'text-amber-700 bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-900',
                icon: Target,
              },
              {
                step: 'Paso 4',
                title: 'Psicotécnicos Sprint + Simulacro quincenal',
                minutes: 45,
                desc: 'Haz un Sprint completo de 30 psicotécnicos en 20 min y corrige paso a paso cada fallo (especialmente tablas y ecuaciones).',
                tip: 'Cada sábado/domingo de estudio alterno, sustituye la sesión por un Simulacro de 110 min o el Examen Real INAP 2025.',
                actionLabel: 'Lanzar Psicotécnicos / Sprint',
                onAction: () => onNavigate('psychotech'),
                color: 'text-sky-700 bg-sky-50 border-sky-200 dark:bg-sky-950/30 dark:border-sky-900',
                icon: Brain,
              },
            ],
          },
        };

        const activeRoutine = routines[routineHours];

        return (
          <div className="space-y-5">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Tu Pauta de Estudio Diario paso a paso
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {activeRoutine.subtitle} · <strong>{activeRoutine.pomodoro}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-xl bg-stone-100 p-1 dark:bg-slate-900">
                    {([2, 3, 4] as const).map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setRoutineHours(h)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                          routineHours === h
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                        }`}
                      >
                        {h} h/día{h === 3 ? ' ★' : ''}
                      </button>
                    ))}
                  </div>
                  {state.planConfig.hoursPerDay !== routineHours && (
                    <button
                      type="button"
                      onClick={() =>
                        onUpdatePlanConfig(
                          { ...state.planConfig, hoursPerDay: routineHours, startDate: today },
                          true
                        )
                      }
                      className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
                    >
                      Aplicar {routineHours}h a mi calendario
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {activeRoutine.blocks.map((blk) => {
                  const Icon = blk.icon;
                  return (
                    <div
                      key={blk.step}
                      className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50/50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${blk.color}`}>
                            <Icon className="h-3.5 w-3.5" />
                            {blk.step}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                            <Clock className="h-3.5 w-3.5 text-emerald-600" />
                            {blk.minutes} min
                          </span>
                        </div>
                        <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                          {blk.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {blk.desc}
                        </p>
                        <p className="mt-2 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-600 ring-1 ring-stone-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
                          💡 {blk.tip}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={blk.onAction}
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                      >
                        {blk.actionLabel}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Weekly Rhythm Box */}
              <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-xs md:grid-cols-3 dark:border-emerald-900 dark:bg-emerald-950/25">
                <div>
                  <div className="font-bold text-emerald-900 dark:text-emerald-200">Rotación semanal de Psicotécnicos</div>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">
                    <strong>L y J:</strong> Series + Cálculo y Ecuaciones · <strong>M y V:</strong> Tablas administrativas ·{' '}
                    <strong>X y S:</strong> Ortografía RAE, Verbal, Códigos y Archivo.
                  </p>
                </div>
                <div>
                  <div className="font-bold text-emerald-900 dark:text-emerald-200">Regla de los Simulacros (110 min)</div>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">
                    En <strong>Vuelta 1</strong> haz simulacros parciales cada 14 días. En <strong>Vuelta 2 y 3</strong> haz 1 simulacro completo (110 preg. / 110 min) cada semana y mide tu evolución con el <strong>Examen Real INAP 2025</strong>.
                  </p>
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="font-bold text-emerald-900 dark:text-emerald-200">Descanso obligatorio</div>
                    <p className="mt-1 text-slate-700 dark:text-slate-300">
                      Respeta <strong>1 día libre completo a la semana</strong> (domingo por defecto) para consolidar memoria y evitar agotamiento.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('simulacros')}
                    className="mt-2 inline-flex items-center gap-1 font-bold text-emerald-700 hover:underline dark:text-emerald-300"
                  >
                    <Zap className="h-3.5 w-3.5" /> Ir a Simulacros y Examen Real 2025 →
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* View 1: Agenda List */}
      {viewMode === 'lista' && (
        <div className="space-y-4">
          {groupedDates.map(({ date, tasks }) => {
            const isToday = date === today;
            const allDone = tasks.every((t) => t.completed);
            return (
              <div
                key={date}
                className={`rounded-2xl border bg-white p-4 shadow-xs dark:bg-slate-800 ${
                  isToday
                    ? 'border-emerald-500 ring-1 ring-emerald-500/30'
                    : 'border-stone-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between border-b border-stone-100 pb-2.5 dark:border-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {date.split('-').reverse().join('/')}
                    </span>
                    {isToday && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                        Hoy
                      </span>
                    )}
                    {allDone && (
                      <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-800 dark:bg-teal-900/50 dark:text-teal-200">
                        Día completado
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {tasks.reduce((acc, t) => acc + t.durationMinutes, 0)} min totales
                  </span>
                </div>

                <div className="mt-3 space-y-2">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-start justify-between gap-3 rounded-xl bg-stone-50/70 px-3 py-2.5 dark:bg-slate-900/40"
                    >
                      <div className="flex items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => onTogglePlanTask(task.id)}
                          className="mt-0.5 shrink-0 text-emerald-600"
                        >
                          {task.completed ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <Circle className="h-4 w-4 text-slate-400" />
                          )}
                        </button>
                        <div>
                          <div
                            className={`text-xs font-semibold sm:text-sm ${
                              task.completed
                                ? 'text-slate-400 line-through'
                                : 'text-slate-900 dark:text-white'
                            }`}
                          >
                            {task.title}
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                            {task.description}
                          </div>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-stone-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-600">
                          {task.durationMinutes}m
                        </span>
                        {task.topicId && (
                          <button
                            type="button"
                            onClick={() => onNavigate('syllabus', { topicId: task.topicId })}
                            className="rounded-lg p-1.5 text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
                            title="Abrir tema en Temario"
                          >
                            <BookOpen className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* View 2: Monthly Calendar */}
      {viewMode === 'calendario' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs lg:col-span-2 dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {MONTHS_ES[calMonth]} {calYear}
              </h3>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={prevMonth}
                  className="rounded-lg border border-stone-200 p-1.5 hover:bg-stone-50 dark:border-slate-600 dark:hover:bg-slate-700"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextMonth}
                  className="rounded-lg border border-stone-200 p-1.5 hover:bg-stone-50 dark:border-slate-600 dark:hover:bg-slate-700"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-bold uppercase text-slate-400">
              {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d) => (
                <div key={d} className="py-1">
                  {d}
                </div>
              ))}
            </div>

            <div className="mt-1 grid grid-cols-7 gap-1.5">
              {calendarDays.map((dateStr, idx) => {
                if (!dateStr) return <div key={`empty-${idx}`} className="h-16" />;
                const dayTasks = tasksByDate[dateStr] ?? [];
                const isExam = dateStr === state.planConfig.examDate;
                const isSelected = dateStr === selectedDay;
                const isToday = dateStr === today;
                const allDone = dayTasks.length > 0 && dayTasks.every((t) => t.completed);
                const hasSim = dayTasks.some((t) => t.type === 'simulacro');

                return (
                  <button
                    key={dateStr}
                    type="button"
                    onClick={() => setSelectedDay(dateStr)}
                    className={`flex h-16 flex-col items-start justify-between rounded-xl border p-1.5 text-left transition ${
                      isExam
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40'
                        : isSelected
                        ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600 dark:bg-emerald-950/40'
                        : 'border-stone-200 hover:bg-stone-50 dark:border-slate-700 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`text-xs font-bold ${
                          isToday
                            ? 'rounded-full bg-emerald-600 px-1.5 text-white'
                            : 'text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {Number(dateStr.slice(8, 10))}
                      </span>
                      {allDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                    </div>

                    {isExam ? (
                      <span className="w-full truncate rounded bg-amber-500 px-1 text-[9px] font-bold text-white">
                        EXAMEN
                      </span>
                    ) : dayTasks.length > 0 ? (
                      <div className="flex w-full items-center gap-1">
                        <span
                          className={`truncate rounded px-1 text-[9px] font-bold ${
                            hasSim
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                          }`}
                        >
                          {hasSim ? 'Simulacro' : `V${dayTasks[0].vuelta} · ${dayTasks.length}t`}
                        </span>
                      </div>
                    ) : (
                      <span className="text-[9px] text-slate-400">Descanso</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Day Detail */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Detalle del {selectedDay.split('-').reverse().join('/')}
            </h3>
            <div className="mt-3 space-y-2.5">
              {(tasksByDate[selectedDay] ?? []).length === 0 ? (
                <p className="rounded-xl bg-stone-50 p-4 text-xs text-slate-500 dark:bg-slate-900/40 dark:text-slate-400">
                  {selectedDay === state.planConfig.examDate
                    ? '¡Día objetivo del examen oficial AGE! Confía en tu preparación.'
                    : 'Día de descanso programado. Aprovecha para desconectar y consolidar memoria.'}
                </p>
              ) : (
                (tasksByDate[selectedDay] ?? []).map((task) => (
                  <div
                    key={task.id}
                    className="rounded-xl border border-stone-200 p-3 dark:border-slate-700"
                  >
                    <div className="flex items-start gap-2">
                      <button
                        type="button"
                        onClick={() => onTogglePlanTask(task.id)}
                        className="mt-0.5 text-emerald-600"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Circle className="h-4 w-4 text-slate-400" />
                        )}
                      </button>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {task.title}
                        </div>
                        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                          {task.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* View 3: Workload Table by Topic */}
      {viewMode === 'vueltas' && (
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-[11px] font-bold uppercase text-slate-500 dark:bg-slate-900/50 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3">Tema</th>
                  <th className="px-4 py-3">Bloque</th>
                  <th className="px-4 py-3">Extensión</th>
                  <th className="px-4 py-3">Dificultad</th>
                  <th className="px-4 py-3">Sesiones planificadas</th>
                  <th className="px-4 py-3">Completadas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-slate-700">
                {ALL_TOPICS.map((topic) => {
                  const topicTasks = state.planTasks.filter((t) => t.topicId === topic.id);
                  const done = topicTasks.filter((t) => t.completed).length;
                  return (
                    <tr key={topic.id} className="hover:bg-stone-50/70 dark:hover:bg-slate-700/30">
                      <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                        <button
                          type="button"
                          onClick={() => onNavigate('syllabus', { topicId: topic.id })}
                          className="text-left hover:text-emerald-700 hover:underline dark:hover:text-emerald-400"
                        >
                          {topic.id} · {topic.shortTitle}
                        </button>
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className={`inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            topic.block === 'B1'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
                              : 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200'
                          }`}
                        >
                          {topic.block === 'B1' ? 'Bloque I' : 'Bloque II'}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{topic.pages} págs.</td>
                      <td className="px-4 py-2.5">
                        {'●'.repeat(topic.difficulty)}
                        <span className="text-stone-300 dark:text-slate-600">{'●'.repeat(3 - topic.difficulty)}</span>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-slate-700 dark:text-slate-200">{topicTasks.length}</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                        {done}/{topicTasks.length}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
