import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock,
  Lightbulb,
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
  const [mode, setMode] = useState<'libre' | 'sprint' | 'guia_ecuaciones'>('libre');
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
            Entrena los 8 bloques oficiales de la 1ª Parte del examen (30 preguntas): series numéricas, alfabéticas con Ñ,
            cálculo rápido, ecuaciones de 1.er grado, tablas administrativas, verbal, códigos y archivo.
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
            onClick={() => setMode('guia_ecuaciones')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              mode === 'guia_ecuaciones'
                ? 'bg-emerald-600 text-white'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" /> Guía Ecuaciones 1.er grado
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
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
                {PSYCHOTECH_CATEGORIES.find((c) => c.id === freeQuestion.category)?.name}
              </span>
              {freeQuestion.category === 'ecuaciones' && (
                <button
                  type="button"
                  onClick={() => setMode('guia_ecuaciones')}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                >
                  <BookOpen className="h-3 w-3" /> ¿Cómo se hacen? Ver guía paso a paso
                </button>
              )}
            </div>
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
            <div className="mt-5 whitespace-pre-line rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 text-xs leading-relaxed text-slate-800 dark:border-indigo-900 dark:bg-indigo-950/30 dark:text-slate-200">
              <strong className="mb-1 block text-indigo-800 dark:text-indigo-300">Resolución paso a paso:</strong>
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

      {/* Mode 3: Complete Visual Guide for First-Degree Equations */}
      {mode === 'guia_ecuaciones' && (
        <div className="mx-auto max-w-4xl space-y-5">
          {/* Intro + Golden Rule */}
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-xs dark:border-emerald-900 dark:bg-slate-800">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                  <BookOpen className="h-3.5 w-3.5" /> Manual rápido Psicotécnicos AGE
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
                  Cómo resolver ecuaciones de 1.er grado paso a paso
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Una ecuación de primer grado es simplemente una <strong>balanza en equilibrio</strong> con una
                  incógnita (<code>x</code>). Tu único objetivo es <strong>dejar la <code>x</code> completamente sola</strong> a un lado del signo <code>=</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedCat('ecuaciones');
                  setMode('libre');
                  nextFreeQuestion('ecuaciones');
                }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                Practicar ecuaciones ahora <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Crossing the = sign table */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { from: 'Sumando (+)', to: 'Pasa restando (−)', ex: 'x + 4 = 10 → x = 10 − 4' },
                { from: 'Restando (−)', to: 'Pasa sumando (+)', ex: 'x − 3 = 7 → x = 7 + 3' },
                { from: 'Multiplicando (×)', to: 'Pasa dividiendo (/)', ex: '3x = 15 → x = 15 / 3' },
                { from: 'Dividiendo (/)', to: 'Pasa multiplicando (×)', ex: 'x / 2 = 6 → x = 6 × 2' },
              ].map((rule) => (
                <div
                  key={rule.from}
                  className="rounded-xl border border-stone-200 bg-stone-50/80 p-3 dark:border-slate-700 dark:bg-slate-900/50"
                >
                  <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Si está {rule.from}</div>
                  <div className="mt-0.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">{rule.to}</div>
                  <div className="mt-1.5 rounded-lg bg-white px-2 py-1 font-mono text-[11px] text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    {rule.ex}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* The 4 Infallible Steps */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-800">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-800 dark:text-slate-100">
              Los 4 pasos infalibles (siempre en este orden)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  n: '1',
                  title: 'Quitar paréntesis',
                  text: 'Multiplica el número de delante por TODOS los términos de dentro. Ej.: 3(2x − 4) = 6x − 12. Si hay un signo «−» solo delante, cambia TODOS los signos de dentro: −(x − 5) = −x + 5.',
                },
                {
                  n: '2',
                  title: 'Quitar denominadores (si hay fracciones)',
                  text: 'Si solo hay una fracción a un lado, pasa el denominador multiplicando al otro lado. Si hay varias fracciones, multiplica toda la ecuación por el mínimo común múltiplo (m.c.m.).',
                },
                {
                  n: '3',
                  title: 'Agrupar las x a un lado y números al otro',
                  text: 'Pasa todos los términos con x a la izquierda (o al lado donde queden positivos) y todos los números sueltos al otro lado, cambiando su signo al cruzar el «=».',
                },
                {
                  n: '4',
                  title: 'Despejar la x y comprobar',
                  text: 'El número que queda pegado a la x pasa dividiendo (¡manteniendo su signo!). Al final sustituye el valor en la ecuación original para confirmar en 3 segundos que ambos lados dan igual.',
                },
              ].map((step) => (
                <div
                  key={step.n}
                  className="flex gap-3 rounded-xl border border-stone-200 bg-stone-50/60 p-3.5 dark:border-slate-700 dark:bg-slate-900/40"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 font-mono text-xs font-extrabold text-white">
                    {step.n}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{step.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Progressive Worked Examples */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-800">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-800 dark:text-slate-100">
              4 ejemplos resueltos paso a paso (de básico a nivel examen INAP)
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                {
                  level: 'Nivel 1 · Básica',
                  eq: '3x + 5 = 20',
                  steps: [
                    '1) El +5 pasa al otro lado restando:  3x = 20 − 5',
                    '2) Operamos:  3x = 15',
                    '3) El 3 pasa dividiendo:  x = 15 / 3 = 5',
                    '✓ Comprobación: 3×5 + 5 = 15 + 5 = 20',
                  ],
                },
                {
                  level: 'Nivel 2 · x en los dos lados',
                  eq: '5x − 4 = 2x + 11',
                  steps: [
                    '1) Pasamos 2x restando a la izq. y −4 sumando a la der.:  5x − 2x = 11 + 4',
                    '2) Operamos cada lado:  3x = 15',
                    '3) Despejamos x:  x = 15 / 3 = 5',
                    '✓ Comprobación: 5×5 − 4 = 21  y  2×5 + 11 = 21',
                  ],
                },
                {
                  level: 'Nivel 3 · Con paréntesis (muy típica INAP)',
                  eq: '3(2x − 4) = 2x + 8',
                  steps: [
                    '1) Multiplicamos el 3 por todo el paréntesis:  6x − 12 = 2x + 8',
                    '2) Agrupamos x a la izq. y números a la der.:  6x − 2x = 8 + 12',
                    '3) Operamos:  4x = 20',
                    '4) Despejamos:  x = 20 / 4 = 5  ✓',
                  ],
                },
                {
                  level: 'Nivel 4 · Con denominador (fracción)',
                  eq: '(x + 2) / 3 = 4',
                  steps: [
                    '1) El 3 que divide pasa multiplicando al 4:  x + 2 = 4 × 3',
                    '2) Operamos:  x + 2 = 12',
                    '3) El +2 pasa restando:  x = 12 − 2 = 10',
                    '✓ Comprobación: (10 + 2) / 3 = 12 / 3 = 4',
                  ],
                },
              ].map((ex) => (
                <div
                  key={ex.level}
                  className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/20"
                >
                  <div className="text-[11px] font-bold uppercase text-indigo-700 dark:text-indigo-300">
                    {ex.level}
                  </div>
                  <div className="mt-1 rounded-lg bg-white px-3 py-1.5 font-mono text-sm font-extrabold text-slate-900 shadow-2xs dark:bg-slate-900 dark:text-white">
                    {ex.eq}
                  </div>
                  <ul className="mt-2.5 space-y-1 font-mono text-[11px] leading-relaxed text-slate-700 dark:text-slate-200">
                    {ex.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Classic Mistakes + Exam Pro Tip */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 dark:border-rose-900/60 dark:bg-rose-950/20">
              <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-rose-800 dark:text-rose-300">
                <AlertTriangle className="h-4 w-4" /> Los 3 errores típicos donde más se falla
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-rose-950 dark:text-rose-100">
                <li>
                  <strong>1) Olvidar el segundo término del paréntesis:</strong> <code>2(x + 3)</code> es{' '}
                  <strong><code>2x + 6</code></strong> (NO <code>2x + 3</code>).
                </li>
                <li>
                  <strong>2) Signo menos delante de paréntesis:</strong> <code>10 − (x − 2)</code> es{' '}
                  <strong><code>10 − x + 2</code></strong> (menos por menos da <strong>más</strong>).
                </li>
                <li>
                  <strong>3) Cambiar el signo al dividir por un negativo:</strong> en <code>−2x = 6</code>, el{' '}
                  <code>−2</code> pasa dividiendo con su signo: <strong><code>x = 6 / (−2) = −3</code></strong> (NO <code>+3</code>).
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-900/60 dark:bg-amber-950/25">
              <div>
                <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-amber-800 dark:text-amber-300">
                  <Lightbulb className="h-4 w-4" /> Truco ninja de examen AGE (tipo test)
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                  En el examen real tienes 4 respuestas cerradas (A, B, C, D). Si una ecuación con paréntesis o
                  fracciones se te atasca por los nervios, <strong>prueba a meter directamente las opciones en la <code>x</code></strong>{' '}
                  empezando por el número más sencillo: la opción que haga que izquierda y derecha den lo mismo es la correcta al 100% (y ahorras tiempo).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedCat('ecuaciones');
                  setMode('libre');
                  nextFreeQuestion('ecuaciones');
                }}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                ¡Entendido! Ir a practicar ecuaciones de 1.er grado <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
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
                <div className="mt-1 whitespace-pre-line text-slate-600 dark:text-slate-400">{q.explanation}</div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};
