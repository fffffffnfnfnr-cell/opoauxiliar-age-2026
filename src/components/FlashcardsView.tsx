import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Layers, RotateCw, Sparkles } from 'lucide-react';
import { AppState, BlockId } from '../types';
import { ALL_FLASHCARDS, ALL_TOPICS, TOPICS_BY_ID } from '../data';
import { SM2Quality, isCardDue, previewIntervals, todayISO } from '../utils/sm2';

interface FlashcardsViewProps {
  state: AppState;
  initialTopicId?: string;
  onRateFlashcard: (cardId: string, quality: SM2Quality) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  state,
  initialTopicId,
  onRateFlashcard,
}) => {
  const [filterMode, setFilterMode] = useState<'due' | 'all' | 'block' | 'topic'>(
    initialTopicId ? 'topic' : 'due'
  );
  const [block, setBlock] = useState<BlockId>('B1');
  const [topicId, setTopicId] = useState<string>(initialTopicId || ALL_TOPICS[0].id);
  const [flipped, setFlipped] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    if (initialTopicId) {
      setFilterMode('topic');
      setTopicId(initialTopicId);
      setCursor(0);
      setFlipped(false);
    }
  }, [initialTopicId]);

  const today = todayISO();

  const deck = useMemo(() => {
    if (filterMode === 'due') {
      return ALL_FLASHCARDS.filter((c) => isCardDue(state.flashcardSM2[c.id], today));
    }
    if (filterMode === 'block') {
      return ALL_FLASHCARDS.filter((c) => c.block === block);
    }
    if (filterMode === 'topic') {
      return ALL_FLASHCARDS.filter((c) => c.topicId === topicId);
    }
    return ALL_FLASHCARDS;
  }, [filterMode, block, topicId, state.flashcardSM2, today]);

  const safeIdx = deck.length > 0 ? cursor % deck.length : 0;
  const currentCard = deck[safeIdx];
  const currentSM2 = currentCard ? state.flashcardSM2[currentCard.id] : undefined;
  const intervals = previewIntervals(currentSM2);

  const handleRate = (q: SM2Quality) => {
    if (!currentCard) return;
    onRateFlashcard(currentCard.id, q);
    setFlipped(false);
    setSessionReviewed((n) => n + 1);
    if (filterMode !== 'due') {
      setCursor((c) => c + 1);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!currentCard) return;
      if (e.code === 'Space' && !flipped) {
        e.preventDefault();
        setFlipped(true);
      } else if (flipped) {
        if (e.key === '1') handleRate(1);
        else if (e.key === '2') handleRate(3);
        else if (e.key === '3') handleRate(4);
        else if (e.key === '4') handleRate(5);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const dueCount = ALL_FLASHCARDS.filter((c) => isCardDue(state.flashcardSM2[c.id], today)).length;
  const learnedCount = Object.values(state.flashcardSM2).filter((s) => s.repetitions >= 2).length;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <Layers className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              Flashcards con Repaso Espaciado (SM-2)
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {ALL_FLASHCARDS.length} tarjetas de alto rendimiento (plazos, mayorías, novedades 2026 y atajos) ·{' '}
              <strong>{dueCount} pendientes hoy</strong> · {learnedCount} consolidadas
            </p>
          </div>

          <div className="rounded-xl bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200">
            Repasadas en esta sesión: {sessionReviewed}
          </div>
        </div>

        {/* Deck Filters */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {[
            { id: 'due', label: `Pendientes hoy (${dueCount})` },
            { id: 'all', label: `Todo el mazo (${ALL_FLASHCARDS.length})` },
            { id: 'block', label: 'Por bloque' },
            { id: 'topic', label: 'Por tema' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setFilterMode(opt.id as 'due' | 'all' | 'block' | 'topic');
                setCursor(0);
                setFlipped(false);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                filterMode === opt.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-stone-100 text-slate-700 hover:bg-stone-200 dark:bg-slate-700 dark:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}

          {filterMode === 'block' && (
            <select
              value={block}
              onChange={(e) => {
                setBlock(e.target.value as BlockId);
                setCursor(0);
                setFlipped(false);
              }}
              className="rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            >
              <option value="B1">Bloque I · Organización Pública</option>
              <option value="B2">Bloque II · Actividad Adm. y Ofimática</option>
            </select>
          )}

          {filterMode === 'topic' && (
            <select
              value={topicId}
              onChange={(e) => {
                setTopicId(e.target.value);
                setCursor(0);
                setFlipped(false);
              }}
              className="max-w-xs rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            >
              {ALL_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.id} · {t.shortTitle}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Flashcard Stage */}
      {!currentCard ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-10 text-center dark:border-emerald-900 dark:bg-emerald-950/20">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
          <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
            ¡Mazo al día! No te quedan tarjetas pendientes hoy
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            El algoritmo SM-2 volverá a programarlas justo antes de que las olvides. Si quieres repasar más, cambia el filtro a «Por tema» o «Todo el mazo».
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              Tarjeta {safeIdx + 1} de {deck.length} ·{' '}
              <strong className="font-mono text-indigo-700 dark:text-indigo-400">
                {currentCard.topicId} ({TOPICS_BY_ID[currentCard.topicId]?.shortTitle})
              </strong>
            </span>
            <span>Espacio: girar · Teclas 1–4: calificar</span>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFlipped((f) => !f);
            }}
            className="flex min-h-[270px] cursor-pointer flex-col justify-between rounded-3xl border border-stone-200 bg-white p-8 shadow-sm transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-indigo-600"
          >
            <div className="flex items-center justify-between">
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  flipped
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                    : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200'
                }`}
              >
                {flipped ? 'Respuesta oficial 2026' : 'Pregunta'}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
                <RotateCw className="h-3.5 w-3.5" /> Clic para voltear
              </span>
            </div>

            <div className="my-6 text-center">
              {!flipped ? (
                <p className="text-lg font-bold leading-relaxed text-slate-900 sm:text-xl dark:text-white">
                  {currentCard.front}
                </p>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-slate-400">{currentCard.front}</p>
                  <p className="text-base font-bold leading-relaxed text-emerald-900 sm:text-lg dark:text-emerald-200">
                    {currentCard.back}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-center text-xs text-slate-400">
              {!flipped ? (
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5" /> Intenta recordar el dato exacto antes de girar
                </span>
              ) : (
                <span>¿Con qué facilidad la recordaste?</span>
              )}
            </div>
          </div>

          {flipped && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { q: 1 as SM2Quality, label: '1 · Otra vez', sub: `${intervals[1]} día`, cls: 'border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200' },
                { q: 3 as SM2Quality, label: '2 · Difícil', sub: `${intervals[3]} d`, cls: 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200' },
                { q: 4 as SM2Quality, label: '3 · Bien', sub: `${intervals[4]} d`, cls: 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200' },
                { q: 5 as SM2Quality, label: '4 · Fácil', sub: `${intervals[5]} d`, cls: 'border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-200' },
              ].map((btn) => (
                <button
                  key={btn.q}
                  type="button"
                  onClick={() => handleRate(btn.q)}
                  className={`rounded-2xl border p-3 text-center transition ${btn.cls}`}
                >
                  <div className="text-xs font-extrabold">{btn.label}</div>
                  <div className="mt-0.5 text-[11px] opacity-80">Próximo: {btn.sub}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
