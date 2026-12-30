import React, { useEffect, useState } from 'react';
import {
  Award,
  Clock,
  FileCheck2,
  Flag,
  Play,
  RotateCcw,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { AppState, SimulacroPartScore, SimulacroResult, TablePayload } from '../types';
import { ALL_QUESTIONS } from '../data';
import { OFFICIAL_EXAM_2025_MODELO_A } from '../data/officialExam2025';
import { generatePsychotechBatch } from '../utils/psychotech';
import { getSimulacroFeedback } from '../utils/motivation';

interface SimulacroViewProps {
  state: AppState;
  profileName: string;
  onSaveSimulacro: (result: SimulacroResult) => void;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
}

interface SimItem {
  id: string;
  label?: string;
  part: 1 | 2;
  kind: 'B1' | 'PSICO' | 'B2';
  isReserve?: boolean;
  question: string;
  context?: string;
  tableData?: TablePayload;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  isSyllabusQuestion: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function calcPartScore(
  items: SimItem[],
  answers: Record<string, number | null>
): SimulacroPartScore {
  // Exclude reserve questions from base denominator (scored on the 60 / 50 titular questions per official BOE rules)
  const titular = items.filter((i) => !i.isReserve);
  const scored = titular.length > 0 ? titular : items;

  let correct = 0;
  let wrong = 0;
  let blank = 0;
  let b1Correct = 0;
  let psicoCorrect = 0;

  scored.forEach((it) => {
    const a = answers[it.id];
    if (a === undefined || a === null) {
      blank++;
    } else if (a === it.correctIndex) {
      correct++;
      if (it.kind === 'B1') b1Correct++;
      if (it.kind === 'PSICO') psicoCorrect++;
    } else {
      wrong++;
    }
  });

  const netCorrect = Math.max(0, correct - wrong / 3);
  const scoreOver50 = scored.length > 0 ? Number(((netCorrect / scored.length) * 50).toFixed(2)) : 0;
  return {
    correct,
    wrong,
    blank,
    total: scored.length,
    netCorrect: Number(netCorrect.toFixed(2)),
    scoreOver50,
    passed: scoreOver50 >= 25,
    b1Correct,
    psicoCorrect,
  };
}

export const SimulacroView: React.FC<SimulacroViewProps> = ({
  state,
  profileName,
  onSaveSimulacro,
  onRecordAnswer,
}) => {
  const [phase, setPhase] = useState<'lobby' | 'running' | 'results'>('lobby');
  const [mode, setMode] = useState<'completo' | 'parte1' | 'parte2' | 'oficial2025'>('completo');
  const [items, setItems] = useState<SimItem[]>([]);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [idx, setIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(110 * 60);
  const [totalTime, setTotalTime] = useState(110 * 60);
  const [lastResult, setLastResult] = useState<SimulacroResult | null>(null);

  const launchSimulacro = (selectedMode: 'completo' | 'parte1' | 'parte2' | 'oficial2025') => {
    const list: SimItem[] = [];

    if (selectedMode === 'oficial2025') {
      OFFICIAL_EXAM_2025_MODELO_A.forEach((q) =>
        list.push({
          id: q.id,
          label: q.numberLabel,
          part: q.part,
          kind: q.kind,
          isReserve: q.isReserve,
          question: q.question,
          tableData: q.tableData,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          isSyllabusQuestion: false,
        })
      );
    } else {
      const b1Pool = shuffle(ALL_QUESTIONS.filter((q) => q.block === 'B1'));
      const b2Pool = shuffle(ALL_QUESTIONS.filter((q) => q.block === 'B2'));
      const psicoPool = generatePsychotechBatch(30);

      if (selectedMode === 'completo' || selectedMode === 'parte1') {
        b1Pool.slice(0, 30).forEach((q) =>
          list.push({
            id: q.id,
            part: 1,
            kind: 'B1',
            question: q.question,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
            isSyllabusQuestion: true,
          })
        );
        psicoPool.forEach((p) =>
          list.push({
            id: p.id,
            part: 1,
            kind: 'PSICO',
            question: p.question,
            context: p.context,
            tableData: p.tableData,
            options: p.options,
            correctIndex: p.correctIndex,
            explanation: p.explanation,
            isSyllabusQuestion: false,
          })
        );
      }

      if (selectedMode === 'completo' || selectedMode === 'parte2') {
        b2Pool.slice(0, 50).forEach((q) =>
          list.push({
            id: q.id,
            part: 2,
            kind: 'B2',
            question: q.question,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
            isSyllabusQuestion: true,
          })
        );
      }
    }

    // Official 2026 BOE time: 110 min for full exam (60 min Part 1, 50 min Part 2)
    const duration =
      selectedMode === 'completo' || selectedMode === 'oficial2025'
        ? 110 * 60
        : selectedMode === 'parte1'
        ? 60 * 60
        : 50 * 60;

    setMode(selectedMode);
    setItems(list);
    setAnswers({});
    setFlagged({});
    setIdx(0);
    setTotalTime(duration);
    setSecondsLeft(duration);
    setPhase('running');
  };

  const finishSimulacro = () => {
    items.forEach((it) => {
      if (it.isSyllabusQuestion) {
        const a = answers[it.id];
        if (a !== undefined && a !== null) {
          onRecordAnswer(it.id, a === it.correctIndex);
        }
      }
    });

    const p1Items = items.filter((i) => i.part === 1);
    const p2Items = items.filter((i) => i.part === 2);

    const parte1 = p1Items.length > 0 ? calcPartScore(p1Items, answers) : undefined;
    const parte2 = p2Items.length > 0 ? calcPartScore(p2Items, answers) : undefined;

    const totalScore = Number(((parte1?.scoreOver50 ?? 0) + (parte2?.scoreOver50 ?? 0)).toFixed(2));
    const maxScore = (parte1 ? 50 : 0) + (parte2 ? 50 : 0);
    const passed = (parte1 ? parte1.passed : true) && (parte2 ? parte2.passed : true);

    const res: SimulacroResult = {
      id: `sim-${Date.now()}`,
      date: new Date().toISOString(),
      mode,
      durationSeconds: Math.max(1, totalTime - secondsLeft),
      parte1,
      parte2,
      totalScore,
      maxScore,
      passed,
    };

    onSaveSimulacro(res);
    setLastResult(res);
    setPhase('results');
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0) {
      finishSimulacro();
    }
  }, [secondsLeft, phase]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  if (phase === 'lobby') {
    return (
      <div className="space-y-6">
        {/* Official BOE 2026 Banner + Real 2025 Exam Highlight */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
            <Zap className="h-3.5 w-3.5" /> BOE 26/11/2026 · Tiempo oficial ampliado a 110 minutos · 1.450 plazas
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            Simulacros Cronometrados Oficiales AGE 2026
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Según el Anexo I de la Convocatoria 2026 (BOE-A-2026-24839): ejercicio único de <strong>110 minutos</strong> con
            dos partes eliminatorias valoradas de 0 a 50 puntos cada una (mínimo 25 pts en cada parte),{' '}
            <strong>−1/3 por error</strong>, blanco 0, sobre Windows 11 y Microsoft 365 versión de escritorio.
          </p>

          {/* Featured REAL INAP 2025 Exam */}
          <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border-2 border-indigo-500 bg-gradient-to-r from-indigo-50 to-emerald-50/60 p-5 sm:flex-row sm:items-center dark:from-indigo-950/40 dark:to-emerald-950/30">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-md bg-indigo-600 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                <FileCheck2 className="h-3 w-3" /> Examen Real INAP · Modelo A (Íntegro)
              </div>
              <h2 className="mt-2 text-base font-extrabold text-slate-900 dark:text-white">
                Examen Oficial Real Auxiliar del Estado 2025 (110 + 10 reserva)
              </h2>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                Las 120 preguntas reales literales del último examen oficial (30 Bloque I + 30 Psicotécnicos con las tablas reales{' '}
                <em>Préstamos</em> y <em>Desplazamientos</em> + 50 Bloque II + 5 y 5 de reserva), adaptadas al reloj de 110 min.
              </p>
            </div>
            <button
              type="button"
              onClick={() => launchSimulacro('oficial2025')}
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700"
            >
              <Play className="h-4 w-4" /> Hacer Examen Real 2025
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border-2 border-emerald-500 bg-emerald-50/40 p-5 dark:bg-emerald-950/20">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                    Simulacro 2026
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300">110 min</span>
                </div>
                <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  Simulacro Completo (110 preg.)
                </h2>
                <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  <li>• <strong>1ª Parte (60 preg.):</strong> 30 Bloque I (2026) + 30 Psicotécnicos</li>
                  <li>• <strong>2ª Parte (50 preg.):</strong> 50 Bloque II (Actividad Adm. y Ofimática)</li>
                  <li>• Puntuación sobre 100 pts (50 + 50 independientes)</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => launchSimulacro('completo')}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <Play className="h-4 w-4" /> Iniciar Completo (110m)
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900/40">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                    Parcial
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">60 min</span>
                </div>
                <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  Solo 1ª Parte (60 preg.)
                </h2>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  30 preguntas de Bloque I (actualizado 2026) + 30 psicotécnicos (incluye ecuaciones y tablas). Valorada sobre 50 puntos.
                </p>
              </div>
              <button
                type="button"
                onClick={() => launchSimulacro('parte1')}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-600 px-4 py-2.5 text-xs font-bold text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950/40"
              >
                <Play className="h-4 w-4" /> Iniciar 1ª Parte (60m)
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900/40">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                    Parcial
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">50 min</span>
                </div>
                <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  Solo 2ª Parte (50 preg.)
                </h2>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  50 preguntas de Bloque II (Atención al público, Adm. electrónica, Windows 11, Word, Excel, Access, Outlook e IA 2026). Sobre 50 puntos.
                </p>
              </div>
              <button
                type="button"
                onClick={() => launchSimulacro('parte2')}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-600 px-4 py-2.5 text-xs font-bold text-sky-700 hover:bg-sky-50 dark:text-sky-300 dark:hover:bg-sky-950/40"
              >
                <Play className="h-4 w-4" /> Iniciar 2ª Parte (50m)
              </button>
            </div>
          </div>
        </div>

        {/* History */}
        {state.simulacroHistory.length > 0 && (
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Award className="h-4 w-4 text-emerald-600" /> Historial de simulacros realizados
            </h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-[11px] uppercase text-slate-400">
                  <tr className="border-b border-stone-100 dark:border-slate-700">
                    <th className="py-2 pr-3">Fecha</th>
                    <th className="py-2 pr-3">Modalidad</th>
                    <th className="py-2 pr-3">1ª Parte</th>
                    <th className="py-2 pr-3">2ª Parte</th>
                    <th className="py-2 pr-3">Total</th>
                    <th className="py-2">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-slate-700">
                  {state.simulacroHistory.slice(0, 10).map((s) => (
                    <tr key={s.id}>
                      <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">
                        {new Date(s.date).toLocaleDateString('es-ES')}
                      </td>
                      <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">
                        {s.mode === 'oficial2025'
                          ? 'Oficial Real INAP 2025'
                          : s.mode === 'completo'
                          ? 'Completo 2026 (110)'
                          : s.mode === 'parte1'
                          ? '1ª Parte (60)'
                          : '2ª Parte (50)'}
                      </td>
                      <td className="py-2.5 pr-3 font-mono">
                        {s.parte1 ? `${s.parte1.scoreOver50.toFixed(2)}/50` : '—'}
                      </td>
                      <td className="py-2.5 pr-3 font-mono">
                        {s.parte2 ? `${s.parte2.scoreOver50.toFixed(2)}/50` : '—'}
                      </td>
                      <td className="py-2.5 pr-3 font-mono font-bold text-slate-900 dark:text-white">
                        {s.totalScore.toFixed(2)}/{s.maxScore}
                      </td>
                      <td className="py-2.5">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            s.passed
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200'
                          }`}
                        >
                          {s.passed ? 'APTO' : 'NO APTO'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (phase === 'results' && lastResult) {
    const simFb = getSimulacroFeedback({
      profileName,
      passed: lastResult.passed,
      totalScore: lastResult.totalScore,
      maxScore: lastResult.maxScore,
      parte1: lastResult.parte1,
      parte2: lastResult.parte2,
    });
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                  lastResult.passed
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {lastResult.passed ? 'APTO — Corte superado en todas las partes' : 'NO APTO — Requiere ≥25 pts en cada parte'}
              </span>
              <h1 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
                {lastResult.totalScore.toFixed(2)} / {lastResult.maxScore} puntos
              </h1>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Tiempo empleado: {Math.floor(lastResult.durationSeconds / 60)} min {lastResult.durationSeconds % 60} s ·
                Las preguntas de reserva se corrigen aparte y no distorsionan el cómputo base 60/50.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPhase('lobby')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <RotateCcw className="h-4 w-4" /> Volver a Simulacros
            </button>
          </div>

          {/* Motivational & Tactical Simulacro Feedback */}
          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs dark:border-amber-900/60 dark:bg-amber-950/25">
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">{simFb.headline}</div>
            <p className="mt-1 text-slate-700 dark:text-slate-200">{simFb.message}</p>
            <p className="mt-2 font-semibold text-amber-900 dark:text-amber-300">💡 Consejo: {simFb.tip}</p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {lastResult.parte1 && (
              <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/40">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-slate-500">1ª Parte (Bloque I + Psico)</span>
                  <span className={`text-xs font-bold ${lastResult.parte1.passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {lastResult.parte1.scoreOver50.toFixed(2)} / 50 pts
                  </span>
                </div>
                <div className="mt-2 text-xs text-slate-700 dark:text-slate-300">
                  Aciertos: <strong>{lastResult.parte1.correct}</strong> (B1: {lastResult.parte1.b1Correct}, Psico: {lastResult.parte1.psicoCorrect}) ·
                  Fallos: <strong>{lastResult.parte1.wrong}</strong> · Blanco: <strong>{lastResult.parte1.blank}</strong>
                </div>
              </div>
            )}
            {lastResult.parte2 && (
              <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/40">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-slate-500">2ª Parte (Bloque II Ofimática)</span>
                  <span className={`text-xs font-bold ${lastResult.parte2.passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {lastResult.parte2.scoreOver50.toFixed(2)} / 50 pts
                  </span>
                </div>
                <div className="mt-2 text-xs text-slate-700 dark:text-slate-300">
                  Aciertos: <strong>{lastResult.parte2.correct}</strong> · Fallos: <strong>{lastResult.parte2.wrong}</strong> · Blanco:{' '}
                  <strong>{lastResult.parte2.blank}</strong>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Review wrong/blank items */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Revisión de respuestas erróneas y en blanco
          </h2>
          {items
            .map((it, i) => ({ it, i, ans: answers[it.id] }))
            .filter(({ it, ans }) => ans !== it.correctIndex)
            .slice(0, 50)
            .map(({ it, i, ans }) => (
              <div
                key={it.id}
                className="rounded-xl border border-stone-200 bg-white p-4 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="font-bold text-slate-500">
                  {it.label ?? `Pregunta #${i + 1}`} · {it.part === 1 ? '1ª Parte' : '2ª Parte'} ({it.kind}) ·{' '}
                  {ans === undefined || ans === null ? 'En blanco' : 'Error'}
                </div>
                <p className="mt-1 whitespace-pre-line text-sm font-semibold text-slate-900 dark:text-white">
                  {it.question}
                </p>
                <div className="mt-2 text-emerald-700 dark:text-emerald-400">
                  <strong>Correcta ({String.fromCharCode(65 + it.correctIndex)}): </strong>
                  {it.options[it.correctIndex]}
                </div>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{it.explanation}</p>
              </div>
            ))}
        </div>
      </div>
    );
  }

  // Running phase
  const current = items[idx];
  const answeredCount = Object.values(answers).filter((v) => v !== undefined && v !== null).length;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Main Question Panel */}
      <div className="space-y-4 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white px-5 py-3 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
              {current.label ?? `${current.part === 1 ? '1ª Parte' : '2ª Parte'} · ${current.kind}`}
            </span>
            {current.isReserve && (
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                Reserva
              </span>
            )}
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {idx + 1} / {items.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold ${
                secondsLeft < 300
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  : 'bg-stone-100 text-slate-800 dark:bg-slate-700 dark:text-white'
              }`}
            >
              <Clock className="h-4 w-4" />
              {mins}:{secs}
            </div>
            <button
              type="button"
              onClick={finishSimulacro}
              className="rounded-xl bg-emerald-700 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
            >
              Entregar examen
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-start justify-between gap-2">
            <h2 className="whitespace-pre-line text-base font-bold text-slate-900 sm:text-lg dark:text-white">
              {current.question}
            </h2>
            <button
              type="button"
              onClick={() => setFlagged((f) => ({ ...f, [current.id]: !f[current.id] }))}
              title="Marcar para revisar"
              className={`shrink-0 rounded-lg p-2 transition ${
                flagged[current.id]
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'
                  : 'text-slate-400 hover:bg-stone-100 dark:hover:bg-slate-700'
              }`}
            >
              <Flag className="h-4 w-4" />
            </button>
          </div>

          {current.context && (
            <pre className="mt-3 overflow-x-auto rounded-xl bg-stone-100 p-3 font-mono text-xs font-semibold text-slate-800 dark:bg-slate-900 dark:text-slate-200">
              {current.context}
            </pre>
          )}

          {current.tableData && (
            <div className="mt-4 overflow-x-auto rounded-xl border border-stone-200 dark:border-slate-700">
              <div className="bg-stone-100 px-3 py-1.5 text-[11px] font-bold text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                {current.tableData.title}
              </div>
              <table className="w-full text-left text-[11px]">
                <thead className="bg-stone-50 font-bold text-slate-600 dark:bg-slate-900/60 dark:text-slate-300">
                  <tr>
                    {current.tableData.headers.map((h) => (
                      <th key={h} className="whitespace-nowrap border-b border-stone-200 px-2.5 py-1.5 dark:border-slate-700">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-slate-700">
                  {current.tableData.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-stone-50 dark:hover:bg-slate-700/30">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="whitespace-nowrap px-2.5 py-1 text-slate-800 dark:text-slate-200">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {current.tableData.footnote && (
                <div className="border-t border-stone-200 bg-stone-50 px-3 py-1 text-[10px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900/50">
                  {current.tableData.footnote}
                </div>
              )}
            </div>
          )}

          <div className="mt-5 space-y-2.5">
            {current.options.map((opt, oIdx) => {
              const picked = answers[current.id] === oIdx;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [current.id]: prev[current.id] === oIdx ? null : oIdx,
                    }))
                  }
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
                    picked
                      ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600 dark:bg-emerald-950/40'
                      : 'border-stone-200 hover:border-emerald-400 dark:border-slate-700'
                  }`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-stone-100 font-mono text-xs font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                    {String.fromCharCode(65 + oIdx)}
                  </span>
                  <span className="text-slate-800 dark:text-slate-100">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-slate-700">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => setAnswers((p) => ({ ...p, [current.id]: null }))}
              className="text-xs font-semibold text-slate-500 hover:underline dark:text-slate-400"
            >
              Limpiar respuesta (blanco)
            </button>
            <button
              type="button"
              disabled={idx === items.length - 1}
              onClick={() => setIdx((i) => Math.min(items.length - 1, i + 1))}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>

      {/* Question Navigator Grid */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs lg:col-span-4 dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
          <span>Mapa del examen</span>
          <span>
            {answeredCount}/{items.length} contestadas
          </span>
        </div>
        <div className="mt-3 grid max-h-[60vh] grid-cols-6 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-8 lg:grid-cols-6">
          {items.map((it, i) => {
            const hasAns = answers[it.id] !== undefined && answers[it.id] !== null;
            const isFlag = flagged[it.id];
            const isCurr = i === idx;
            return (
              <button
                key={it.id}
                type="button"
                onClick={() => setIdx(i)}
                className={`relative rounded-lg py-1.5 font-mono text-xs font-bold transition ${
                  isCurr
                    ? 'bg-slate-900 text-white ring-2 ring-emerald-500 dark:bg-white dark:text-slate-900'
                    : hasAns
                    ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
                    : it.isReserve
                    ? 'bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-200'
                    : 'bg-stone-100 text-slate-600 hover:bg-stone-200 dark:bg-slate-700 dark:text-slate-300'
                }`}
              >
                {i + 1}
                {isFlag && (
                  <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-amber-500" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
