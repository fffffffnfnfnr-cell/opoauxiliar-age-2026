import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Filter,
  Lightbulb,
  ListChecks,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import { AppState, BlockId, Question, TabId } from '../types';
import { ALL_QUESTIONS, ALL_TOPICS, TOPICS_BY_ID } from '../data';
import {
  TopicTestBlock,
  getTestsForTopic,
  getTopicTestProgress,
  shuffleQuestionOptions,
} from '../utils/topicTests';
import { getTestFeedback } from '../utils/motivation';

interface TestsViewProps {
  state: AppState;
  profileName: string;
  initialTopicId?: string;
  initialMode?: string;
  initialTestNumber?: number;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onSaveTopicTestResult: (testId: string, scoreOver10: number) => void;
  onNavigate: (tab: TabId, opts?: { topicId?: string; testNumber?: number }) => void;
}

type SourceMode = 'topic' | 'block' | 'all' | 'errors' | 'unseen';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const TestsView: React.FC<TestsViewProps> = ({
  state,
  profileName,
  initialTopicId,
  initialMode,
  initialTestNumber,
  onRecordAnswer,
  onSaveTopicTestResult,
  onNavigate,
}) => {
  const [source, setSource] = useState<SourceMode>(
    initialMode === 'errors' ? 'errors' : initialTopicId ? 'topic' : 'topic'
  );
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopicId || ALL_TOPICS[0].id);
  const [selectedBlock, setSelectedBlock] = useState<BlockId>('B1');
  const [count, setCount] = useState<number>(10);
  const [immediateFeedback, setImmediateFeedback] = useState<boolean>(true);
  const [applyPenalty, setApplyPenalty] = useState<boolean>(true);
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(true);
  const [topicTestFilter, setTopicTestFilter] = useState<'all' | 'pending' | 'done' | 'low'>('all');

  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [sessionLabel, setSessionLabel] = useState<string>('');
  const [activeTopicTest, setActiveTopicTest] = useState<TopicTestBlock | null>(null);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [phase, setPhase] = useState<'setup' | 'running' | 'results'>('setup');

  // Precompute all topic tests across all 28 topics
  const allTopicTestsMap = useMemo(() => {
    const map: Record<string, TopicTestBlock[]> = {};
    for (const t of ALL_TOPICS) {
      map[t.id] = getTestsForTopic(t.id, ALL_QUESTIONS);
    }
    return map;
  }, []);

  const totalStructuredTests = useMemo(
    () => Object.values(allTopicTestsMap).reduce((acc, arr) => acc + arr.length, 0),
    [allTopicTestsMap]
  );

  const selectedTopicTests = allTopicTestsMap[selectedTopic] ?? [];

  const prepareQuestions = (qs: Question[]): Question[] => {
    const shuffled = shuffle(qs);
    return shuffleOptions ? shuffled.map(shuffleQuestionOptions) : shuffled;
  };

  const startSpecificTopicTest = (block: TopicTestBlock) => {
    setActiveTopicTest(block);
    setSessionLabel(`${block.topicId} · ${block.title}`);
    setSessionQuestions(prepareQuestions(block.questions));
    setAnswers({});
    setCurrentIdx(0);
    setPhase('running');
  };

  useEffect(() => {
    if (initialMode === 'errors') {
      setSource('errors');
      setActiveTopicTest(null);
      setPhase('setup');
    } else if (initialTopicId) {
      setSource('topic');
      setSelectedTopic(initialTopicId);
      if (initialTestNumber) {
        const tests = getTestsForTopic(initialTopicId, ALL_QUESTIONS);
        const target = tests.find((t) => t.testNumber === initialTestNumber);
        if (target) {
          startSpecificTopicTest(target);
          return;
        }
      }
      setActiveTopicTest(null);
      setPhase('setup');
    }
  }, [initialTopicId, initialMode, initialTestNumber]);

  const availablePool = useMemo(() => {
    if (source === 'topic') return ALL_QUESTIONS.filter((q) => q.topicId === selectedTopic);
    if (source === 'block') return ALL_QUESTIONS.filter((q) => q.block === selectedBlock);
    if (source === 'errors') {
      return ALL_QUESTIONS.filter((q) => state.questionStats[q.id]?.inErrorNotebook);
    }
    if (source === 'unseen') {
      return ALL_QUESTIONS.filter((q) => !state.questionStats[q.id]?.seen);
    }
    return ALL_QUESTIONS;
  }, [source, selectedTopic, selectedBlock, state.questionStats]);

  const startCustomPool = (pool: Question[], label: string, limit?: number) => {
    if (pool.length === 0) return;
    const n = limit ? Math.min(limit, pool.length) : Math.min(count, pool.length);
    setActiveTopicTest(null);
    setSessionLabel(label);
    setSessionQuestions(prepareQuestions(pool).slice(0, n));
    setAnswers({});
    setCurrentIdx(0);
    setPhase('running');
  };

  const startTest = () => {
    if (availablePool.length === 0) return;
    const label =
      source === 'topic'
        ? `${selectedTopic} · Test mezclado`
        : source === 'block'
        ? selectedBlock === 'B1'
          ? 'Bloque I · Mezcla aleatoria'
          : 'Bloque II · Mezcla aleatoria'
        : source === 'errors'
        ? 'Cuaderno de Fallos'
        : source === 'unseen'
        ? 'Preguntas no vistas'
        : 'Test Global AGE 2026';
    startCustomPool(availablePool, label, count);
  };

  const currentQuestion = sessionQuestions[currentIdx];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;
  const hasAnsweredCurrent = currentAnswer !== undefined && currentAnswer !== null;

  const selectOption = (optIdx: number) => {
    if (!currentQuestion) return;
    if (immediateFeedback && hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIdx }));
    if (immediateFeedback) {
      onRecordAnswer(currentQuestion.id, optIdx === currentQuestion.correctIndex);
    }
  };

  const leaveBlank = () => {
    if (!currentQuestion) return;
    if (immediateFeedback && hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: null }));
    if (currentIdx < sessionQuestions.length - 1) {
      setCurrentIdx((i) => i + 1);
    }
  };

  const finishTest = () => {
    let correct = 0;
    let wrong = 0;
    sessionQuestions.forEach((q) => {
      const ans = answers[q.id];
      if (ans !== undefined && ans !== null) {
        if (!immediateFeedback) {
          onRecordAnswer(q.id, ans === q.correctIndex);
        }
        if (ans === q.correctIndex) correct++;
        else wrong++;
      }
    });

    if (activeTopicTest && sessionQuestions.length > 0) {
      const rawNet = applyPenalty ? Math.max(0, correct - wrong / 3) : correct;
      const scoreOver10 = Number(((rawNet / sessionQuestions.length) * 10).toFixed(2));
      onSaveTopicTestResult(activeTopicTest.id, scoreOver10);
    }

    setPhase('results');
  };

  // Keyboard shortcuts during quiz
  useEffect(() => {
    if (phase !== 'running' || !currentQuestion) return;
    const handler = (e: KeyboardEvent) => {
      if (['1', '2', '3', '4'].includes(e.key)) {
        selectOption(Number(e.key) - 1);
      } else if (e.key === 'Enter') {
        if (currentIdx < sessionQuestions.length - 1) {
          setCurrentIdx((i) => i + 1);
        } else {
          finishTest();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  if (phase === 'setup') {
    const errorCount = Object.values(state.questionStats).filter((s) => s.inErrorNotebook).length;
    const unseenCount = ALL_QUESTIONS.filter((q) => !state.questionStats[q.id]?.seen).length;
    const topicProgress = getTopicTestProgress(selectedTopicTests, state.topicTestResults);
    const topicErrors = ALL_QUESTIONS.filter(
      (q) => q.topicId === selectedTopic && state.questionStats[q.id]?.inErrorNotebook
    );
    const topicUnseen = ALL_QUESTIONS.filter(
      (q) => q.topicId === selectedTopic && !state.questionStats[q.id]?.seen
    );
    const activeTopicObj = TOPICS_BY_ID[selectedTopic];

    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                <Target className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Banco oficial 2026 · {totalStructuredTests} tests por tema
                </span>
              </div>
              <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                Tests por Tema y Generador de Examen
              </h1>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-right dark:border-emerald-900 dark:bg-emerald-950/30">
              <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                {ALL_QUESTIONS.length.toLocaleString('es-ES')} preguntas
              </div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                {totalStructuredTests} tests estructurados en los 28 temas
              </div>
            </div>
          </div>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Repasa cada tema con bloques independientes de 10 preguntas sin repeticiones (incluyendo preguntas reales INAP 2025), orden de opciones A–D aleatorio, penalización oficial −1/3 y Cuaderno de Fallos automático.
          </p>

          {/* Source Selection */}
          <div className="mt-6">
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
              <Filter className="h-3.5 w-3.5" /> Modalidad de repaso
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {[
                { id: 'topic', label: `Por tema (${totalStructuredTests} tests)` },
                { id: 'all', label: `Global (${ALL_QUESTIONS.length})` },
                { id: 'block', label: 'Por bloque' },
                { id: 'errors', label: `Fallos (${errorCount})` },
                { id: 'unseen', label: `No vistas (${unseenCount})` },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSource(opt.id as SourceMode)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    source === opt.id
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                      : 'border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Correction Settings (shared across topic tests and custom tests) */}
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-stone-200 bg-stone-50/70 px-4 py-2.5 dark:border-slate-700 dark:bg-slate-900/40">
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={immediateFeedback}
                onChange={(e) => setImmediateFeedback(e.target.checked)}
                className="h-4 w-4 rounded accent-emerald-600"
              />
              Corrección inmediata con explicación
            </label>
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={applyPenalty}
                onChange={(e) => setApplyPenalty(e.target.checked)}
                className="h-4 w-4 rounded accent-emerald-600"
              />
              Penalización oficial AGE (−1/3 por error, blanco 0)
            </label>
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={shuffleOptions}
                onChange={(e) => setShuffleOptions(e.target.checked)}
                className="h-4 w-4 rounded accent-emerald-600"
              />
              Mezclar orden A–D (evita memorizar por letra)
            </label>
          </div>

          {/* BY TOPIC: STRUCTURED MULTI-TEST GRID */}
          {source === 'topic' && (
            <div className="mt-5 space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="flex-1">
                  <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                    Selecciona el tema a repasar
                  </label>
                  <select
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  >
                    <optgroup label="Bloque I — Organización Pública (16 temas)">
                      {ALL_TOPICS.filter((t) => t.block === 'B1').map((t) => {
                        const tests = allTopicTestsMap[t.id] ?? [];
                        const prog = getTopicTestProgress(tests, state.topicTestResults);
                        const qTotal = tests.reduce((s, b) => s + b.questions.length, 0);
                        return (
                          <option key={t.id} value={t.id}>
                            {t.id} — {t.title} ({tests.length} tests · {qTotal} preg. · {prog.completed}/{tests.length} hechos)
                          </option>
                        );
                      })}
                    </optgroup>
                    <optgroup label="Bloque II — Actividad Administrativa y Ofimática (12 temas)">
                      {ALL_TOPICS.filter((t) => t.block === 'B2').map((t) => {
                        const tests = allTopicTestsMap[t.id] ?? [];
                        const prog = getTopicTestProgress(tests, state.topicTestResults);
                        const qTotal = tests.reduce((s, b) => s + b.questions.length, 0);
                        return (
                          <option key={t.id} value={t.id}>
                            {t.id} — {t.title} ({tests.length} tests · {qTotal} preg. · {prog.completed}/{tests.length} hechos)
                          </option>
                        );
                      })}
                    </optgroup>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('syllabus', { topicId: selectedTopic })}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-stone-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                >
                  <BookOpen className="h-3.5 w-3.5 text-emerald-600" /> Abrir PDF del tema
                </button>
              </div>

              {/* Topic Test Progress Summary */}
              {(() => {
                const nextPendingTest = selectedTopicTests.find(
                  (tb) => !(state.topicTestResults?.[tb.id]?.attempts > 0)
                );
                const pendingCount = selectedTopicTests.length - topicProgress.completed;
                const lowCount = selectedTopicTests.filter((tb) => {
                  const r = state.topicTestResults?.[tb.id];
                  return r && r.attempts > 0 && r.bestScore < 7;
                }).length;
                const visibleTests =
                  selectedTopicTests.length <= 6 || topicTestFilter === 'all'
                    ? selectedTopicTests
                    : selectedTopicTests.filter((tb) => {
                        const r = state.topicTestResults?.[tb.id];
                        const done = Boolean(r && r.attempts > 0);
                        if (topicTestFilter === 'pending') return !done;
                        if (topicTestFilter === 'done') return done;
                        if (topicTestFilter === 'low') return done && (r?.bestScore ?? 0) < 7;
                        return true;
                      });

                return (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-900/40">
                      <div className="flex items-center gap-2.5">
                        <ListChecks className="h-5 w-5 text-emerald-600" />
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            {selectedTopic} · {activeTopicObj?.title}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {selectedTopicTests.length} tests independientes sin preguntas repetidas ·{' '}
                            <strong>{availablePool.length} preguntas totales</strong> en este tema
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                          {topicProgress.completed} / {topicProgress.total} tests hechos
                        </span>
                        {nextPendingTest && selectedTopicTests.length > 6 && (
                          <button
                            type="button"
                            onClick={() => startSpecificTopicTest(nextPendingTest)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                          >
                            <Play className="h-3.5 w-3.5" />
                            Siguiente pendiente: Test {nextPendingTest.testNumber}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Filter tabs when topic has >6 tests (e.g. 30 tests) */}
                    {selectedTopicTests.length > 6 && (
                      <div className="flex flex-wrap items-center gap-2">
                        {[
                          { id: 'all', label: `Todos (${selectedTopicTests.length})` },
                          { id: 'pending', label: `Pendientes (${pendingCount})` },
                          { id: 'done', label: `Hechos (${topicProgress.completed})` },
                          { id: 'low', label: `A reforzar <7 (${lowCount})` },
                        ].map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setTopicTestFilter(f.id as 'all' | 'pending' | 'done' | 'low')}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                              topicTestFilter === f.id
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-stone-200 bg-white text-slate-600 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Cards for Test 1, Test 2, ..., Test 30 */}
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                      {visibleTests.map((tBlock) => {
                        const res = state.topicTestResults?.[tBlock.id];
                        const hasDone = Boolean(res && res.attempts > 0);
                        const passed = Boolean(res && res.bestScore >= 5);
                        return (
                          <div
                            key={tBlock.id}
                            className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                              passed
                                ? 'border-emerald-300 bg-emerald-50/40 dark:border-emerald-800 dark:bg-emerald-950/20'
                                : 'border-stone-200 bg-white hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900/50'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="rounded-lg bg-emerald-600 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white">
                                  TEST {tBlock.testNumber}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  {tBlock.hasOfficialInap && (
                                    <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                                      INAP 2025
                                    </span>
                                  )}
                                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                    {tBlock.questions.length} preg.
                                  </span>
                                </div>
                              </div>

                              <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                                {tBlock.title.replace(/^Test \d+\s*·\s*/, '')}
                              </h3>
                              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                {tBlock.subtitle}
                              </p>
                            </div>

                            <div className="mt-4 space-y-2.5 border-t border-stone-100 pt-3 dark:border-slate-800">
                              {hasDone && res ? (
                                <div className="flex items-center justify-between text-xs">
                                  <span
                                    className={`inline-flex items-center gap-1 font-bold ${
                                      passed
                                        ? 'text-emerald-700 dark:text-emerald-400'
                                        : 'text-rose-600 dark:text-rose-400'
                                    }`}
                                  >
                                    <Award className="h-3.5 w-3.5" />
                                    Mejor: {res.bestScore.toFixed(2)}/10
                                  </span>
                                  <span className="text-[11px] text-slate-400">
                                    {res.attempts} {res.attempts === 1 ? 'intento' : 'intentos'}
                                  </span>
                                </div>
                              ) : (
                                <div className="text-[11px] font-medium text-slate-400">
                                  Pendiente de realizar
                                </div>
                              )}

                              <button
                                type="button"
                                onClick={() => startSpecificTopicTest(tBlock)}
                                className={`flex w-full items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                                  hasDone
                                    ? 'border border-emerald-600 bg-white text-emerald-700 hover:bg-emerald-50 dark:bg-slate-800 dark:text-emerald-300 dark:hover:bg-emerald-950/40'
                                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                                }`}
                              >
                                <Play className="h-3.5 w-3.5" />
                                {hasDone
                                  ? `Repetir Test ${tBlock.testNumber}`
                                  : `Empezar Test ${tBlock.testNumber}`}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {visibleTests.length === 0 && (
                      <div className="rounded-xl border border-stone-200 bg-stone-50 p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
                        No hay tests en este filtro para {selectedTopic}.
                      </div>
                    )}
                  </>
                );
              })()}

              {/* Extra mixed / focused review options for this topic */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-stone-300 bg-stone-50/50 p-3.5 dark:border-slate-700 dark:bg-slate-900/30">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Repaso libre de {selectedTopic}:
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      startCustomPool(availablePool, `${selectedTopic} · Mezcla completa (${availablePool.length} preg.)`, availablePool.length)
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-emerald-600" />
                    Todas mezcladas ({availablePool.length})
                  </button>
                  <button
                    type="button"
                    disabled={topicUnseen.length === 0}
                    onClick={() =>
                      startCustomPool(topicUnseen, `${selectedTopic} · No vistas`, topicUnseen.length)
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Solo no vistas ({topicUnseen.length})
                  </button>
                  <button
                    type="button"
                    disabled={topicErrors.length === 0}
                    onClick={() =>
                      startCustomPool(topicErrors, `${selectedTopic} · Falladas`, topicErrors.length)
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
                  >
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Solo falladas ({topicErrors.length})
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* OTHER MODES: BLOCK / ALL / ERRORS / UNSEEN */}
          {source !== 'topic' && (
            <>
              {source === 'block' && (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {(['B1', 'B2'] as BlockId[]).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setSelectedBlock(b)}
                      className={`rounded-xl border p-3 text-left text-xs font-semibold ${
                        selectedBlock === b
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'border-stone-200 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      <div className="font-bold">
                        {b === 'B1'
                          ? 'Bloque I · Organización Pública'
                          : 'Bloque II · Actividad Adm. y Ofimática'}
                      </div>
                      <div className="mt-0.5 text-[11px] opacity-80">
                        {ALL_QUESTIONS.filter((q) => q.block === b).length} preguntas disponibles
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-5">
                <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                  Número de preguntas
                </label>
                <div className="mt-2 flex max-w-md gap-2">
                  {[10, 20, 30, 50].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setCount(n)}
                      className={`flex-1 rounded-xl border py-2 text-xs font-bold ${
                        count === n
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-stone-200 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5 dark:border-slate-700">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Preguntas disponibles en esta selección:{' '}
                  <strong className="text-slate-900 dark:text-white">{availablePool.length}</strong>
                </div>
                <button
                  type="button"
                  disabled={availablePool.length === 0}
                  onClick={startTest}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Play className="h-4 w-4" /> Comenzar Test ({Math.min(count, availablePool.length)} preg.)
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    sessionQuestions.forEach((q) => {
      const a = answers[q.id];
      if (a === undefined || a === null) blank++;
      else if (a === q.correctIndex) correct++;
      else wrong++;
    });
    const rawNet = applyPenalty ? Math.max(0, correct - wrong / 3) : correct;
    const scoreOver10 = sessionQuestions.length > 0 ? (rawNet / sessionQuestions.length) * 10 : 0;

    // Check if there is a next numbered test for the same topic
    const topicTestsForRes = activeTopicTest ? allTopicTestsMap[activeTopicTest.topicId] ?? [] : [];
    const nextTopicTest = activeTopicTest
      ? topicTestsForRes.find((t) => t.testNumber === activeTopicTest.testNumber + 1)
      : undefined;
    const topicProgForRes = activeTopicTest
      ? getTopicTestProgress(topicTestsForRes, state.topicTestResults)
      : null;

    const feedback = getTestFeedback({
      profileName,
      scoreOver10,
      correct,
      wrong,
      blank,
      total: sessionQuestions.length,
      applyPenalty,
      topicId: activeTopicTest?.topicId,
      topicCompletedTests: topicProgForRes?.completed,
      topicTotalTests: topicProgForRes?.total,
    });

    const tierStyles: Record<typeof feedback.tier, string> = {
      elite:
        'border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50 dark:border-emerald-800 dark:from-emerald-950/40 dark:to-teal-950/30',
      great:
        'border-sky-300 bg-gradient-to-r from-sky-50 to-emerald-50 dark:border-sky-800 dark:from-sky-950/40 dark:to-emerald-950/30',
      pass:
        'border-amber-300 bg-gradient-to-r from-amber-50 to-stone-50 dark:border-amber-800 dark:from-amber-950/30 dark:to-slate-800',
      grow:
        'border-indigo-200 bg-gradient-to-r from-indigo-50 to-violet-50 dark:border-indigo-900 dark:from-indigo-950/40 dark:to-violet-950/30',
    };

    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {sessionLabel || 'Resultado del test'}
              </span>
              <h1 className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                {scoreOver10.toFixed(2)} / 10
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {applyPenalty
                  ? `Puntuación neta con penalización −1/3: ${rawNet.toFixed(2)} / ${sessionQuestions.length}`
                  : `Aciertos sin penalización: ${correct} / ${sessionQuestions.length}`}
              </p>
            </div>

            <div className="flex gap-3 text-center">
              <div className="rounded-xl bg-emerald-50 px-4 py-2.5 dark:bg-emerald-950/40">
                <div className="text-xl font-bold text-emerald-700 dark:text-emerald-300">{correct}</div>
                <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-400">Aciertos</div>
              </div>
              <div className="rounded-xl bg-rose-50 px-4 py-2.5 dark:bg-rose-950/40">
                <div className="text-xl font-bold text-rose-700 dark:text-rose-300">{wrong}</div>
                <div className="text-[11px] font-semibold text-rose-800 dark:text-rose-400">Fallos</div>
              </div>
              <div className="rounded-xl bg-stone-100 px-4 py-2.5 dark:bg-slate-700">
                <div className="text-xl font-bold text-slate-700 dark:text-slate-200">{blank}</div>
                <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Blanco</div>
              </div>
            </div>
          </div>

          {/* Motivational Coach & Tactical Advice Banner */}
          <div className={`mt-5 rounded-2xl border p-4 ${tierStyles[feedback.tier]}`}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{feedback.emoji}</span>
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {feedback.headline}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900 dark:bg-amber-900/60 dark:text-amber-200">
                <Sparkles className="h-3 w-3" /> +{feedback.earnedOpoPoints} OpoPoints
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              {feedback.message}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl bg-white/80 p-3 text-xs text-slate-700 dark:bg-slate-900/50 dark:text-slate-200">
                <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300">
                  <Lightbulb className="h-3.5 w-3.5" /> Estrategia de examen (−1/3)
                </div>
                <p className="mt-1 leading-relaxed">{feedback.penaltyTip}</p>
              </div>
              <div className="rounded-xl bg-white/80 p-3 text-xs text-slate-700 dark:bg-slate-900/50 dark:text-slate-200">
                <div className="flex items-center gap-1.5 font-bold text-indigo-800 dark:text-indigo-300">
                  <Target className="h-3.5 w-3.5" /> ¿Cómo vas y qué toca ahora?
                </div>
                <p className="mt-1 leading-relaxed">{feedback.nextActionTip}</p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {nextTopicTest && (
              <button
                type="button"
                onClick={() => startSpecificTopicTest(nextTopicTest)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                Siguiente: Test {nextTopicTest.testNumber} de {nextTopicTest.topicId}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
            {activeTopicTest && (
              <button
                type="button"
                onClick={() => startSpecificTopicTest(activeTopicTest)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Repetir Test {activeTopicTest.testNumber}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (activeTopicTest) {
                  setSelectedTopic(activeTopicTest.topicId);
                  setSource('topic');
                }
                setPhase('setup');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-stone-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
            >
              <ListChecks className="h-3.5 w-3.5" />
              {activeTopicTest ? `Ver todos los tests de ${activeTopicTest.topicId}` : 'Volver a Tests'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ranking')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
            >
              <Trophy className="h-3.5 w-3.5" /> Ver Ranking Hugo vs Alba
            </button>
            <button
              type="button"
              onClick={() => {
                setSource('errors');
                setPhase('setup');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <AlertTriangle className="h-3.5 w-3.5" /> Ir al Cuaderno de Fallos
            </button>
          </div>
        </div>

        {/* Review list */}
        <div className="space-y-3">
          {sessionQuestions.map((q, idx) => {
            const ans = answers[q.id];
            const isCorrect = ans === q.correctIndex;
            const isBlank = ans === undefined || ans === null;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                    #{idx + 1} · {q.topicId} ({TOPICS_BY_ID[q.topicId]?.shortTitle})
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      isBlank
                        ? 'bg-stone-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                        : isCorrect
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200'
                    }`}
                  >
                    {isBlank ? 'En blanco' : isCorrect ? 'Correcta' : 'Fallada (añadida a Fallos)'}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{q.question}</p>
                <div className="mt-3 space-y-1.5 text-xs">
                  {q.options.map((opt, oIdx) => {
                    const isRight = oIdx === q.correctIndex;
                    const isPicked = oIdx === ans;
                    return (
                      <div
                        key={oIdx}
                        className={`rounded-lg px-3 py-2 ${
                          isRight
                            ? 'bg-emerald-50 font-semibold text-emerald-900 ring-1 ring-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-200 dark:ring-emerald-800'
                            : isPicked
                            ? 'bg-rose-50 font-semibold text-rose-900 ring-1 ring-rose-300 dark:bg-rose-950/50 dark:text-rose-200 dark:ring-rose-800'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}) {opt}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-3 flex items-start justify-between gap-3 rounded-xl bg-stone-50 p-3 text-xs text-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
                  <div>
                    <strong className="text-emerald-700 dark:text-emerald-400">Explicación: </strong>
                    {q.explanation}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('syllabus', { topicId: q.topicId })}
                    className="shrink-0 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-800 dark:text-emerald-300"
                  >
                    <BookOpen className="mr-1 inline h-3 w-3" />
                    Ver tema
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Running phase
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {/* Progress Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
        <span>
          Pregunta {currentIdx + 1} de {sessionQuestions.length} ·{' '}
          <span className="font-mono text-emerald-700 dark:text-emerald-400">
            {sessionLabel || currentQuestion.topicId}
          </span>
        </span>
        <span className="text-[11px] text-slate-400">Atajos: teclas 1–4 para responder · Enter para avanzar</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-slate-700">
        <div
          className="h-full rounded-full bg-emerald-600 transition-all"
          style={{ width: `${((currentIdx + 1) / sessionQuestions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
            {TOPICS_BY_ID[currentQuestion.topicId]?.shortTitle}
          </span>
          {currentQuestion.tag && (
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
              {currentQuestion.tag}
            </span>
          )}
        </div>

        <h2 className="mt-3 text-base font-bold leading-snug text-slate-900 sm:text-lg dark:text-white">
          {currentQuestion.question}
        </h2>

        <div className="mt-5 space-y-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const isPicked = currentAnswer === idx;
            const isCorrect = idx === currentQuestion.correctIndex;
            const showOutcome = immediateFeedback && hasAnsweredCurrent;

            let style =
              'border-stone-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/40 dark:border-slate-700 dark:bg-slate-900/40 dark:hover:border-emerald-600';
            if (showOutcome) {
              if (isCorrect) {
                style =
                  'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-100';
              } else if (isPicked) {
                style =
                  'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-100';
              } else {
                style = 'border-stone-200 opacity-60 dark:border-slate-700';
              }
            } else if (isPicked) {
              style =
                'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600 dark:bg-emerald-950/40';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => selectOption(idx)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${style}`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-stone-100 font-mono text-xs font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1 text-slate-800 dark:text-slate-100">{opt}</span>
                {showOutcome && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />}
                {showOutcome && isPicked && !isCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate explanation */}
        {immediateFeedback && hasAnsweredCurrent && (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs leading-relaxed text-slate-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-slate-200">
            <strong className="text-emerald-800 dark:text-emerald-300">Justificación oficial 2026: </strong>
            {currentQuestion.explanation}
          </div>
        )}

        {/* Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-4 dark:border-slate-700">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-stone-50 dark:border-slate-600 dark:text-slate-300"
            >
              Salir
            </button>
            {!(immediateFeedback && hasAnsweredCurrent) && (
              <button
                type="button"
                onClick={leaveBlank}
                className="rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-stone-50 dark:border-slate-600 dark:text-slate-300"
              >
                Dejar en blanco (0 pts)
              </button>
            )}
          </div>

          <div className="flex gap-2">
            {currentIdx > 0 && (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => i - 1)}
                className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-50 dark:border-slate-600 dark:text-slate-200"
              >
                Anterior
              </button>
            )}
            {currentIdx < sessionQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                Siguiente <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={finishTest}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
              >
                Corregir y ver nota
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
