import React, { useRef } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Download,
  RotateCcw,
  Target,
  Trash2,
  Upload,
} from 'lucide-react';
import { AppState, ProfileId, TabId } from '../types';
import { ALL_QUESTIONS, ALL_TOPICS } from '../data';
import { addDaysISO, todayISO } from '../utils/sm2';
import { exportStateJSON, PROFILES } from '../utils/storage';

interface StatsViewProps {
  state: AppState;
  activeProfile: ProfileId;
  onImportState: (jsonStr: string) => boolean;
  onResetAll: () => void;
  onClearErrorFromNotebook: (questionId: string) => void;
  onNavigate: (tab: TabId, opts?: { testMode?: string; topicId?: string }) => void;
}

export const StatsView: React.FC<StatsViewProps> = ({
  state,
  activeProfile,
  onImportState,
  onResetAll,
  onClearErrorFromNotebook,
  onNavigate,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = React.useState<string | null>(null);

  const today = todayISO();
  const last14Days = Array.from({ length: 14 }, (_, i) => {
    const date = addDaysISO(today, -(13 - i));
    return {
      date,
      label: date.slice(8, 10) + '/' + date.slice(5, 7),
      minutes: state.studyMinutesByDate[date] ?? 0,
    };
  });
  const maxMin = Math.max(60, ...last14Days.map((d) => d.minutes));
  const totalMinutes = Object.values(state.studyMinutesByDate).reduce((a, b) => a + b, 0);

  const errorQuestions = ALL_QUESTIONS.filter((q) => state.questionStats[q.id]?.inErrorNotebook);

  const topicMetrics = ALL_TOPICS.map((t) => {
    const qs = ALL_QUESTIONS.filter((q) => q.topicId === t.id);
    let seen = 0;
    let correct = 0;
    qs.forEach((q) => {
      const st = state.questionStats[q.id];
      if (st) {
        seen += st.seen;
        correct += st.correct;
      }
    });
    return {
      topic: t,
      seen,
      accuracy: seen > 0 ? Math.round((correct / seen) * 100) : null,
    };
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportState(String(reader.result ?? ''));
      setImportMsg(ok ? 'Copia de seguridad restaurada correctamente.' : 'El archivo JSON no tiene un formato válido.');
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* Header + Backup */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-800">
        <div>
          <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
            <BarChart3 className="h-5 w-5 text-emerald-600" />
            Estadísticas, Cuaderno de Fallos y Copias de Seguridad
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Perfil de <strong>{PROFILES[activeProfile].name}</strong> · Tiempo acumulado:{' '}
            <strong>{Math.floor(totalMinutes / 60)} h {totalMinutes % 60} min</strong> · Auto-guardado en{' '}
            <code>progreso_{activeProfile}.json</code>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => exportStateJSON(state, activeProfile)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
          >
            <Download className="h-3.5 w-3.5" /> Exportar JSON
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-stone-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200"
          >
            <Upload className="h-3.5 w-3.5" /> Importar JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => {
              if (window.confirm('¿Seguro que deseas reiniciar todo tu progreso, notas y planificador?')) {
                onResetAll();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reiniciar
          </button>
        </div>
      </div>

      {importMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
          {importMsg}
        </div>
      )}

      {/* 14-day study chart */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          Minutos de estudio — Últimos 14 días
        </h2>
        <div className="mt-4 flex h-40 items-end gap-1.5 sm:gap-2.5">
          {last14Days.map((d) => {
            const pct = Math.round((d.minutes / maxMin) * 100);
            return (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="text-[10px] font-semibold text-slate-500">
                  {d.minutes > 0 ? `${d.minutes}m` : ''}
                </span>
                <div className="flex h-28 w-full items-end rounded-lg bg-stone-100 p-0.5 dark:bg-slate-900">
                  <div
                    className="w-full rounded-md bg-emerald-600 transition-all"
                    style={{ height: `${Math.max(d.minutes > 0 ? 8 : 0, pct)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400">{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cuaderno de Fallos */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <AlertTriangle className="h-4 w-4 text-rose-500" />
            Cuaderno de Fallos ({errorQuestions.length} preguntas pendientes de dominar)
          </h2>
          {errorQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('tests', { testMode: 'errors' })}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
            >
              <Target className="h-3.5 w-3.5" /> Hacer test de mis fallos
            </button>
          )}
        </div>

        {errorQuestions.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Tu Cuaderno de Fallos está vacío. Cada vez que falles una pregunta en Tests o Simulacros aparecerá aquí automáticamente hasta que la aciertes.
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            {errorQuestions.map((q) => (
              <div
                key={q.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-rose-100 bg-rose-50/40 p-3.5 text-xs dark:border-rose-900/50 dark:bg-rose-950/20"
              >
                <div>
                  <span className="font-mono font-bold text-rose-700 dark:text-rose-400">{q.topicId}</span>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">{q.question}</p>
                  <p className="mt-1 text-emerald-800 dark:text-emerald-300">
                    <strong>Respuesta correcta: </strong>
                    {q.options[q.correctIndex]}
                  </p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-400">{q.explanation}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onClearErrorFromNotebook(q.id)}
                  title="Marcar como superada y quitar del Cuaderno"
                  className="shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-rose-600 dark:hover:bg-slate-800"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Accuracy by topic */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          Precisión en tests por tema (28 temas)
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {topicMetrics.map(({ topic, seen, accuracy }) => (
            <div key={topic.id} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('tests', { topicId: topic.id })}
                  className="truncate pr-2 text-left font-semibold text-slate-800 hover:text-emerald-700 hover:underline dark:text-slate-200"
                >
                  {topic.id} · {topic.shortTitle}
                </button>
                <span className="shrink-0 font-mono text-[11px] font-bold text-slate-600 dark:text-slate-400">
                  {accuracy !== null ? `${accuracy}% (${seen} resp.)` : 'Sin datos'}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-stone-100 dark:bg-slate-700">
                <div
                  className={`h-full rounded-full ${
                    accuracy === null
                      ? 'bg-stone-300'
                      : accuracy >= 80
                      ? 'bg-emerald-600'
                      : accuracy >= 55
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${accuracy ?? 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
