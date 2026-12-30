import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  RefreshCw,
  Timer,
  XCircle,
  Zap,
} from 'lucide-react';
import { AppState, PsychotechCategory, PsychotechQuestion } from '../types';
import {
  PSYCHOTECH_CATEGORIES,
  generatePsychotechBatch,
  generatePsychotechQuestion,
} from '../utils/psychotech';

interface PsychotechViewProps {
  state: AppState;
  onRecordPsychotech: (category: PsychotechCategory, isCorrect: boolean) => void;
}

export const PsychotechView: React.FC<PsychotechViewProps> = ({
  state,
  onRecordPsychotech,
}) => {
  const [mode, setMode] = useState<'libre' | 'sprint'>('libre');
  const [selectedCat, setSelectedCat] = useState<PsychotechCategory | 'mix'>('mix');
  const [freeQuestion, setFreeQuestion] = useState<PsychotechQuestion>(() =>
    generatePsychotechQuestion()
  );
  const [freeChoice, setFreeChoice] = useState<number | null>(null);

  // Sprint state (30 questions / 20 minutes)
  const [sprintQuestions, setSprintQuestions] = useState<PsychotechQuestion[]>([]);
  const [sprintIdx, setSprintIdx] = useState(0);
  const [sprintAnswers, setSprintAnswers] = useState<Record<string, number | null>>({});
  const [sprintSecLeft, setSprintSecLeft] = useState(20 * 60);
  const [sprintFinished, setSprintFinished] = useState(false);

  const nextFreeQuestion = (cat: PsychotechCategory | 'mix' = selectedCat) => {
    setFreeQuestion(generatePsychotechQuestion(cat === 'mix' ? undefined : cat));
    setFreeChoice(null);
  };

  const handleFreeSelect = (idx: number) => {
    if (freeChoice !== null) return;
    setFreeChoice(idx);
    onRecordPsychotech(freeQuestion.category, idx === freeQuestion.correctIndex);
  };

  const startSprint = () => {
    const batch = generatePsychotechBatch(30);
    setSprintQuestions(batch);
    setSprintIdx(0);
    setSprintAnswers({});
    setSprintSecLeft(20 * 60);
    setSprintFinished(false);
    setMode('sprint');
  };

  useEffect(() => {
    if (mode !== 'sprint' || sprintFinished) return;
    const id = window.setInterval(() => {
      setSprintSecLeft((prev) => {
        if (prev <= 1) {
          setSprintFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, sprintFinished]);

  const finishSprint = () => {
    sprintQuestions.forEach((q) => {
      const a = sprintAnswers[q.id];
      if (a !== undefined && a !== null) {
        onRecordPsychotech(q.category, a === q.correctIndex);
      }
    });
    setSprintFinished(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-800">
        <div>
          <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
            <Brain className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            Entrenador de Psicotécnicos AGE (Generador Infinito)
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Entrena los 6 bloques oficiales de la 1ª Parte del examen (30 preguntas): series numéricas, alfabéticas con Ñ,
            cálculo rápido, verbal/ortografía, códigos administrativos y ordenación de archivo.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode('libre')}
            className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              mode === 'libre'
                ? 'bg-indigo-600 text-white'
                : 'border border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200'
            }`}
          >
            Práctica libre
          </button>
          <button
            type="button"
            onClick={startSprint}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              mode === 'sprint'
                ? 'bg-amber-600 text-white'
                : 'bg-amber-500 text-white hover:bg-amber-600'
            }`}
          >
            <Zap className="h-3.5 w-3.5 shrink-0" /> Sprint Examen (30 preg · 20 min)
          </button>
        </div>
      </div>

      {/* Category Stats Strip */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {PSYCHOTECH_CATEGORIES.map((cat) => {
          const st = state.psychotechStats[cat.id];
          const pct = st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : null;
          const active = mode === 'libre' && selectedCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setMode('libre');
                setSelectedCat(cat.id);
                nextFreeQuestion(cat.id);
              }}
              className={`rounded-xl border p-3 text-left transition ${
                active
                  ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600 dark:bg-indigo-950/40'
                  : 'border-stone-200 bg-white hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800'
              }`}
            >
              <div className="text-xs font-bold text-slate-900 dark:text-white">{cat.shortName}</div>
              <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {pct !== null ? `${pct}% (${st.attempted})` : 'Sin intentos'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Mode 1: Free Practice */}
      {mode === 'libre' && (
        <div className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
              {PSYCHOTECH_CATEGORIES.find((c) => c.id === freeQuestion.category)?.name}
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedCat('mix');
                nextFreeQuestion('mix');
              }}
              className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Modo mezclado (todos los tipos)
            </button>
          </div>

          <h2 className="mt-4 whitespace-pre-line text-base font-bold text-slate-900 sm:text-lg dark:text-white">
            {freeQuestion.question}
          </h2>

          {freeQuestion.context && (
            <pre className="mt-3 overflow-x-auto rounded-xl bg-stone-100 p-4 font-mono text-sm font-semibold text-slate-900 dark:bg-slate-900 dark:text-slate-100">
              {freeQuestion.context}
            </pre>
          )}

          {freeQuestion.tableData && (
            <div className="mt-3 overflow-x-auto rounded-xl border border-stone-200 dark:border-slate-700">
              <div className="bg-stone-100 px-3 py-1.5 text-[11px] font-bold text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                {freeQuestion.tableData.title}
              </div>
              <table className="w-full text-left text-[11px]">
                <thead className="bg-stone-50 font-bold text-slate-600 dark:bg-slate-900/60 dark:text-slate-300">
                  <tr>
                    {freeQuestion.tableData.headers.map((h) => (
                      <th key={h} className="whitespace-nowrap border-b border-stone-200 px-2.5 py-1.5 dark:border-slate-700">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-slate-700">
                  {freeQuestion.tableData.rows.map((row, rIdx) => (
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
              {freeQuestion.tableData.footnote && (
                <div className="border-t border-stone-200 bg-stone-50 px-3 py-1 text-[10px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900/50">
                  {freeQuestion.tableData.footnote}
                </div>
              )}
            </div>
          )}

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {freeQuestion.options.map((opt, idx) => {
              const picked = freeChoice === idx;
              const isRight = idx === freeQuestion.correctIndex;
              let cls =
                'border-stone-200 bg-white hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900/40';
              if (freeChoice !== null) {
                if (isRight) {
                  cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50';
                } else if (picked) {
                  cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50';
                } else {
                  cls = 'border-stone-200 opacity-55 dark:border-slate-700';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleFreeSelect(idx)}
                  className={`flex items-center justify-between gap-2 rounded-xl border p-3.5 text-left text-sm font-semibold transition ${cls}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-stone-100 font-mono text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-slate-900 dark:text-white">{opt}</span>
                  </div>
                  {freeChoice !== null && isRight && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
                  {freeChoice !== null && picked && !isRight && <XCircle className="h-5 w-5 text-rose-600" />}
                </button>
              );
            })}
          </div>

          {freeChoice !== null && (
            <div className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 text-xs leading-relaxed text-slate-800 dark:border-indigo-900 dark:bg-indigo-950/30 dark:text-slate-200">
              <strong className="text-indigo-800 dark:text-indigo-300">Resolución paso a paso: </strong>
              {freeQuestion.explanation}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => nextFreeQuestion()}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Nueva pregunta
            </button>
          </div>
        </div>
      )}

      {/* Mode 2: Timed Sprint */}
      {mode === 'sprint' && !sprintFinished && sprintQuestions[sprintIdx] && (
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-5 py-3 dark:border-slate-700 dark:bg-slate-800">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
              Sprint Psicotécnico · Pregunta {sprintIdx + 1} / {sprintQuestions.length}
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 font-mono text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
                <Clock className="h-3.5 w-3.5" />
                {String(Math.floor(sprintSecLeft / 60)).padStart(2, '0')}:
                {String(sprintSecLeft % 60).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={finishSprint}
                className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                Finalizar Sprint
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
            <h2 className="whitespace-pre-line text-base font-bold text-slate-900 dark:text-white">
              {sprintQuestions[sprintIdx].question}
            </h2>
            {sprintQuestions[sprintIdx].context && (
              <pre className="mt-3 overflow-x-auto rounded-xl bg-stone-100 p-4 font-mono text-sm font-semibold text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                {sprintQuestions[sprintIdx].context}
              </pre>
            )}
            {sprintQuestions[sprintIdx].tableData && (
              <div className="mt-3 overflow-x-auto rounded-xl border border-stone-200 dark:border-slate-700">
                <div className="bg-stone-100 px-3 py-1.5 text-[11px] font-bold text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  {sprintQuestions[sprintIdx].tableData.title}
                </div>
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-stone-50 font-bold text-slate-600 dark:bg-slate-900/60 dark:text-slate-300">
                    <tr>
                      {sprintQuestions[sprintIdx].tableData.headers.map((h) => (
                        <th key={h} className="whitespace-nowrap border-b border-stone-200 px-2.5 py-1.5 dark:border-slate-700">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 dark:divide-slate-700">
                    {sprintQuestions[sprintIdx].tableData.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="whitespace-nowrap px-2.5 py-1 text-slate-800 dark:text-slate-200">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {sprintQuestions[sprintIdx].options.map((opt, oIdx) => {
                const picked = sprintAnswers[sprintQuestions[sprintIdx].id] === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() =>
                      setSprintAnswers((prev) => ({
                        ...prev,
                        [sprintQuestions[sprintIdx].id]: prev[sprintQuestions[sprintIdx].id] === oIdx ? null : oIdx,
                      }))
                    }
                    className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-left text-sm font-semibold ${
                      picked
                        ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 dark:bg-indigo-950/40'
                        : 'border-stone-200 hover:border-indigo-400 dark:border-slate-700'
                    }`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-stone-100 font-mono text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span className="text-slate-900 dark:text-white">{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-slate-700">
              <button
                type="button"
                disabled={sprintIdx === 0}
                onClick={() => setSprintIdx((i) => i - 1)}
                className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-600"
              >
                Anterior
              </button>
              {sprintIdx < sprintQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setSprintIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  Siguiente <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishSprint}
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Corregir Sprint
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {mode === 'sprint' && sprintFinished && (
        <div className="mx-auto max-w-3xl space-y-4">
          {(() => {
            let correct = 0;
            let wrong = 0;
            let blank = 0;
            sprintQuestions.forEach((q) => {
              const a = sprintAnswers[q.id];
              if (a === undefined || a === null) blank++;
              else if (a === q.correctIndex) correct++;
              else wrong++;
            });
            const net = Math.max(0, correct - wrong / 3);
            return (
              <div className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-indigo-600">
                  <Timer className="h-4 w-4" /> Resultado Sprint 30 Psicotécnicos
                </div>
                <div className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
                  {net.toFixed(2)} / 30 netas
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Aciertos: {correct} · Fallos: {wrong} (penalización −1/3) · En blanco: {blank}
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={startSprint}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                  >
                    Repetir otro Sprint
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('libre')}
                    className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-bold text-slate-700 dark:border-slate-600 dark:text-slate-200"
                  >
                    Volver a práctica libre
                  </button>
                </div>
              </div>
            );
          })()}

          {sprintQuestions
            .filter((q) => sprintAnswers[q.id] !== q.correctIndex)
            .map((q) => (
              <div
                key={q.id}
                className="rounded-xl border border-stone-200 bg-white p-4 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="whitespace-pre-line font-semibold text-slate-900 dark:text-white">{q.question}</div>
                <div className="mt-1.5 font-bold text-emerald-700 dark:text-emerald-400">
                  Solución: {q.options[q.correctIndex]}
                </div>
                <div className="mt-1 text-slate-600 dark:text-slate-400">{q.explanation}</div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};
