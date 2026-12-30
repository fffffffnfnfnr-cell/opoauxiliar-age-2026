import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  FolderOpen,
  Layers,
  Lightbulb,
  Scale,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import { AppState, BlockId, TabId, TopicStatus } from '../types';
import { ALL_FLASHCARDS, ALL_QUESTIONS, ALL_TOPICS } from '../data';
import { getTestsForTopic, getTopicTestProgress } from '../utils/topicTests';
import { loadAllPdfUrlsFromIndexedDB, savePdfBlobsToIndexedDB } from '../utils/pdfStore';

interface SyllabusViewProps {
  state: AppState;
  initialTopicId?: string;
  onSetTopicStatus: (topicId: string, status: TopicStatus) => void;
  onSetTopicNotes: (topicId: string, notes: string) => void;
  onSetTopicPage: (topicId: string, page: number) => void;
  onNavigate: (tab: TabId, opts?: { topicId?: string; testNumber?: number }) => void;
}

const STATUS_META: Record<TopicStatus, { label: string; badge: string }> = {
  pendiente: {
    label: 'Pendiente',
    badge: 'bg-stone-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  },
  en_curso: {
    label: 'En estudio',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200',
  },
  repasando: {
    label: 'Repasando',
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200',
  },
  dominado: {
    label: 'Dominado',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
  },
};

export const SyllabusView: React.FC<SyllabusViewProps> = ({
  state,
  initialTopicId,
  onSetTopicStatus,
  onSetTopicNotes,
  onSetTopicPage,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>(initialTopicId || ALL_TOPICS[0].id);
  const [blockFilter, setBlockFilter] = useState<'ALL' | BlockId>('ALL');
  const [query, setQuery] = useState('');
  const [contentTab, setContentTab] = useState<'pdf' | 'resumen'>('pdf');
  const [pdfJumpVersion, setPdfJumpVersion] = useState(0);
  const [serverPdfsAvailable, setServerPdfsAvailable] = useState<boolean>(true);
  const [localPdfMap, setLocalPdfMap] = useState<Record<string, string>>({});
  const [pdfImportStatus, setPdfImportStatus] = useState<string | null>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);
  const filesInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialTopicId) setSelectedId(initialTopicId);
  }, [initialTopicId]);

  // Detect whether local servir.mjs PDF streaming is available AND load any PDFs saved permanently in IndexedDB
  useEffect(() => {
    let cancelled = false;
    fetch('/pdfs/B1-T01.pdf', { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const ct = res.headers.get('content-type') || '';
        const ok = res.ok && ct.toLowerCase().includes('pdf');
        setServerPdfsAvailable(ok);
      })
      .catch(() => {
        if (!cancelled) setServerPdfsAvailable(false);
      });

    loadAllPdfUrlsFromIndexedDB().then((savedMap) => {
      if (!cancelled && Object.keys(savedMap).length > 0) {
        setLocalPdfMap((prev) => ({ ...savedMap, ...prev }));
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLoadLocalPdfs = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const nextUrls: Record<string, string> = { ...localPdfMap };
    const blobsToPersist: Record<string, Blob> = {};

    Array.from(files).forEach((file) => {
      if (!file.name.toLowerCase().endsWith('.pdf')) return;
      const rel = (file as File & { webkitRelativePath?: string }).webkitRelativePath || file.name;
      const norm = rel.replace(/\\/g, '/');

      // Direct match like B1-T01.pdf or B2-T12.pdf
      const direct = /(B[12]-T\d{2})/i.exec(file.name);
      if (direct) {
        const key = direct[1].toUpperCase();
        nextUrls[key] = URL.createObjectURL(file);
        blobsToPersist[key] = file;
        return;
      }

      // Persevera folder structure or filename match
      const numMatch = /^(\d{2})\s*[-_]/.exec(file.name);
      if (!numMatch) return;
      const topicNum = numMatch[1];
      let block: 'B1' | 'B2' | null = null;
      if (/01\s*-\s*Bloque\s*I\b/i.test(norm) || /Bloque\s*I\b(?!I)/i.test(norm)) {
        block = 'B1';
      } else if (/02\s*-\s*Bloque\s*II\b/i.test(norm) || /Bloque\s*II\b/i.test(norm)) {
        block = 'B2';
      } else {
        // Fallback: match by topic title keywords if user picked individual files without parent folder
        const lowerName = file.name.toLowerCase();
        const b1Hit = /constituci|tribunal|cortes|judicial|gobierno|transparencia|administraci.*general|territorial|uni.*europea|procedimiento|protecci.*datos|personal.*func|derechos.*deberes|presupuesto|igualdad|discapacidad/.test(lowerName);
        const b2Hit = /atenci.*p.*blico|informaci.*adm|documento.*registro|electr.*nica|inform.*tica|windows|explorador|word|excel|access|outlook|correo|internet/.test(lowerName);
        if (b1Hit) block = 'B1';
        else if (b2Hit) block = 'B2';
      }
      if (block) {
        const key = `${block}-T${topicNum}`;
        nextUrls[key] = URL.createObjectURL(file);
        blobsToPersist[key] = file;
      }
    });

    const count = Object.keys(blobsToPersist).length;
    setLocalPdfMap(nextUrls);
    setPdfJumpVersion((v) => v + 1);
    if (count > 0) {
      try {
        await savePdfBlobsToIndexedDB(blobsToPersist);
        setPdfImportStatus(`¡${count} PDFs guardados permanentemente en este navegador! Ya se abrirán solos siempre.`);
      } catch {
        setPdfImportStatus(`${count} PDFs cargados en esta sesión.`);
      }
    } else {
      setPdfImportStatus('No se reconocieron nombres de tema (ej. "01 - La Constitución..." o "B1-T01.pdf").');
    }
  };

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_TOPICS.filter((t) => {
      if (blockFilter !== 'ALL' && t.block !== blockFilter) return false;
      if (!q) return true;
      const hay = [
        t.id,
        t.title,
        t.summary,
        ...t.keyNorms,
        ...t.matices,
        ...t.keyData.map((k) => `${k.label} ${k.value}`),
        ...t.epigrafes.flatMap((e) => [e.title, ...e.points]),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [blockFilter, query]);

  const activeTopic =
    ALL_TOPICS.find((t) => t.id === selectedId) ?? filteredTopics[0] ?? ALL_TOPICS[0];

  const activeStatus: TopicStatus = state.topicStatus[activeTopic.id] ?? 'pendiente';
  const savedPage = Math.min(activeTopic.pages, Math.max(1, state.topicLastPage?.[activeTopic.id] ?? 1));
  const topicTests = useMemo(
    () => getTestsForTopic(activeTopic.id, ALL_QUESTIONS),
    [activeTopic.id]
  );
  const topicTestProgress = getTopicTestProgress(topicTests, state.topicTestResults);
  const topicQCount = topicTests.reduce((sum, b) => sum + b.questions.length, 0);
  const topicFCCount = ALL_FLASHCARDS.filter((f) => f.topicId === activeTopic.id).length;
  const localBlobUrl = localPdfMap[activeTopic.id];
  const hasPdfSource = Boolean(localBlobUrl) || serverPdfsAvailable;
  const pdfUrl = localBlobUrl || `/pdfs/${activeTopic.id}.pdf`;
  const pdfViewerSrc = `${pdfUrl}#page=${savedPage}&view=FitH`;
  const loadedLocalCount = Object.keys(localPdfMap).length;

  const updatePage = (nextPage: number, jumpNow = false) => {
    const clamped = Math.min(activeTopic.pages, Math.max(1, Math.round(nextPage) || 1));
    onSetTopicPage(activeTopic.id, clamped);
    if (jumpNow) setPdfJumpVersion((v) => v + 1);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Topic Navigator */}
      <div className="space-y-3 lg:col-span-4 xl:col-span-3">
        <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar tema, plazo, ley, atajo..."
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {(['ALL', 'B1', 'B2'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBlockFilter(b)}
                className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
                  blockFilter === b
                    ? 'bg-emerald-600 text-white'
                    : 'bg-stone-100 text-slate-600 hover:bg-stone-200 dark:bg-slate-700 dark:text-slate-300'
                }`}
              >
                {b === 'ALL' ? 'Todos (28)' : b === 'B1' ? 'Bloque I' : 'Bloque II'}
              </button>
            ))}
          </div>
        </div>

        <div className="max-h-[75vh] space-y-1.5 overflow-y-auto pr-1">
          {filteredTopics.map((topic) => {
            const st: TopicStatus = state.topicStatus[topic.id] ?? 'pendiente';
            const isSelected = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedId(topic.id)}
                className={`w-full rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50/70 shadow-xs dark:border-emerald-500 dark:bg-emerald-950/30'
                    : 'border-stone-200 bg-white hover:border-stone-300 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                    {topic.id}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${STATUS_META[st].badge}`}>
                    {STATUS_META[st].label}
                  </span>
                </div>
                <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                  {topic.title}
                </div>
                <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>
                    {state.topicLastPage?.[topic.id] && state.topicLastPage[topic.id] > 1
                      ? `Pág. ${state.topicLastPage[topic.id]}/${topic.pages}`
                      : `${topic.pages} págs. PDF`}
                  </span>
                  <span>Dif. {'★'.repeat(topic.difficulty)}</span>
                </div>
                {state.topicLastPage?.[topic.id] && state.topicLastPage[topic.id] > 1 && (
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-stone-200 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{
                        width: `${Math.min(100, Math.round((state.topicLastPage[topic.id] / topic.pages) * 100))}%`,
                      }}
                    />
                  </div>
                )}
              </button>
            );
          })}
          {filteredTopics.length === 0 && (
            <div className="rounded-xl border border-stone-200 bg-white p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800">
              No hay coincidencias para «{query}».
            </div>
          )}
        </div>
      </div>

      {/* Right Topic Reader & Study Sheet */}
      <div className="space-y-4 lg:col-span-8 xl:col-span-9">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
          {/* Header Row */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-4 dark:border-slate-700">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                  {activeTopic.id}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {activeTopic.block === 'B1'
                    ? 'Bloque I · Organización Pública'
                    : 'Bloque II · Actividad Administrativa y Ofimática'}
                </span>
                <span className="text-xs text-slate-400">· {activeTopic.pages} páginas completas</span>
              </div>
              <h1 className="mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
                {activeTopic.title}
              </h1>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-100 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Abrir PDF en pestaña
              </a>
              <button
                type="button"
                onClick={() => onNavigate('tests', { topicId: activeTopic.id })}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <Target className="h-3.5 w-3.5" /> Tests ({topicTests.length} · {topicQCount} preg.)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('flashcards', { topicId: activeTopic.id })}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300"
              >
                <Layers className="h-3.5 w-3.5" /> Flashcards ({topicFCCount})
              </button>
            </div>
          </div>

          {/* Sub-tabs (Full PDF vs Summary Sheet) + Mastery Status */}
          <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex rounded-xl border border-stone-200 bg-stone-100 p-1 dark:border-slate-700 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setContentTab('pdf')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                  contentTab === 'pdf'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Temario completo (PDF · {activeTopic.pages} págs.)
              </button>
              <button
                type="button"
                onClick={() => setContentTab('resumen')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                  contentTab === 'resumen'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                Resumen, plazos, trampas y apuntes
              </button>
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-stone-100 p-1 dark:bg-slate-900">
              {(['pendiente', 'en_curso', 'repasando', 'dominado'] as TopicStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => onSetTopicStatus(activeTopic.id, st)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                    activeStatus === st
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {STATUS_META[st].label}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Topic Tests Strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-900/40">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
              <Target className="h-4 w-4 text-emerald-600" />
              <span>Repasar {activeTopic.id} con tests:</span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                {topicTestProgress.completed}/{topicTestProgress.total} hechos
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {(() => {
                const nextPending = topicTests.find(
                  (tb) => !(state.topicTestResults?.[tb.id]?.attempts > 0)
                );
                const visiblePills = topicTests.length > 6 ? topicTests.slice(0, 5) : topicTests;
                return (
                  <>
                    {topicTests.length > 6 && nextPending && (
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('tests', {
                            topicId: activeTopic.id,
                            testNumber: nextPending.testNumber,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
                      >
                        Siguiente: Test {nextPending.testNumber} →
                      </button>
                    )}
                    {visiblePills.map((tb) => {
                      const res = state.topicTestResults?.[tb.id];
                      const done = Boolean(res && res.attempts > 0);
                      return (
                        <button
                          key={tb.id}
                          type="button"
                          onClick={() =>
                            onNavigate('tests', { topicId: activeTopic.id, testNumber: tb.testNumber })
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                            done && res && res.bestScore >= 5
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                              : 'border-stone-200 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {done && res && res.bestScore >= 5 && (
                            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                          )}
                          <span>Test {tb.testNumber}</span>
                          {done && res ? (
                            <span className="font-mono text-[10px] opacity-80">
                              ({res.bestScore.toFixed(1)})
                            </span>
                          ) : (
                            <span className="text-[10px] opacity-60">({tb.questions.length}p)</span>
                          )}
                        </button>
                      );
                    })}
                    {topicTests.length > 6 && (
                      <button
                        type="button"
                        onClick={() => onNavigate('tests', { topicId: activeTopic.id })}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                      >
                        Ver los {topicTests.length} tests →
                      </button>
                    )}
                  </>
                );
              })()}
            </div>
          </div>

          {/* TAB 1: FULL ORIGINAL PDF VIEWER */}
          {contentTab === 'pdf' && (
            <div className="mt-4 space-y-3">
              {/* Reading Bookmark Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/50 px-3.5 py-2 text-xs dark:border-emerald-900 dark:bg-emerald-950/25">
                <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-200">
                  <Bookmark className="h-4 w-4 text-emerald-600" />
                  <span className="font-semibold">Marcador de lectura:</span>
                  <span className="text-[11px] text-emerald-700 dark:text-emerald-300">
                    se guarda automáticamente para abrir mañana donde lo dejaste
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updatePage(savedPage - 1, true)}
                    className="rounded-lg border border-emerald-300 bg-white px-2 py-1 font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-slate-800 dark:text-emerald-200"
                  >
                    −
                  </button>
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">Pág.</span>
                  <input
                    type="number"
                    min={1}
                    max={activeTopic.pages}
                    value={savedPage}
                    onChange={(e) => updatePage(Number(e.target.value), false)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') setPdfJumpVersion((v) => v + 1);
                    }}
                    className="w-14 rounded-lg border border-emerald-300 bg-white px-2 py-1 text-center font-mono text-xs font-bold text-slate-900 dark:border-emerald-800 dark:bg-slate-800 dark:text-white"
                  />
                  <span className="text-[11px] text-slate-500">/ {activeTopic.pages}</span>
                  <button
                    type="button"
                    onClick={() => updatePage(savedPage + 1, true)}
                    className="rounded-lg border border-emerald-300 bg-white px-2 py-1 font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-slate-800 dark:text-emerald-200"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => setPdfJumpVersion((v) => v + 1)}
                    className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
                  >
                    Ir
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 dark:border-slate-700 dark:bg-slate-900">
                <input
                  ref={folderInputRef}
                  type="file"
                  accept="application/pdf"
                  multiple
                  {...({ webkitdirectory: '', directory: '' } as React.InputHTMLAttributes<HTMLInputElement>)}
                  onChange={(e) => handleLoadLocalPdfs(e.target.files)}
                  className="hidden"
                />
                <input
                  ref={filesInputRef}
                  type="file"
                  accept="application/pdf"
                  multiple
                  onChange={(e) => handleLoadLocalPdfs(e.target.files)}
                  className="hidden"
                />
                {hasPdfSource ? (
                  <iframe
                    key={`${activeTopic.id}-${pdfJumpVersion}-${localBlobUrl ? 'blob' : 'srv'}`}
                    src={pdfViewerSrc}
                    title={`Temario completo ${activeTopic.id} - ${activeTopic.title}`}
                    className="h-[74vh] w-full border-0"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                      <FolderOpen className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Carga tus 28 PDFs 1 sola vez y se quedarán guardados para siempre en tu navegador
                    </h3>
                    <p className="max-w-lg text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Por derechos de autor los PDFs de la academia no se suben a un repositorio público, pero al
                      seleccionar tu carpeta <strong>temario</strong> aquí, tu navegador los guarda en privado (IndexedDB)
                      y a partir de ese momento <strong>se abren solos igual que en local</strong> cada vez que entres.
                    </p>
                    <div className="mt-2 flex flex-wrap justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => folderInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                      >
                        <FolderOpen className="h-4 w-4" />
                        Seleccionar carpeta «temario» (PC)
                      </button>
                      <button
                        type="button"
                        onClick={() => filesInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                      >
                        <FileText className="h-4 w-4" />
                        Elegir archivos PDF (móvil/tablet)
                      </button>
                      <button
                        type="button"
                        onClick={() => setContentTab('resumen')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-stone-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <BookOpen className="h-4 w-4 text-emerald-600" />
                        Ver Resumen y trampas 2026
                      </button>
                    </div>
                    {pdfImportStatus && (
                      <span className="rounded-lg bg-emerald-100 px-3 py-1.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                        {pdfImportStatus}
                      </span>
                    )}
                    {loadedLocalCount > 0 && !pdfImportStatus && (
                      <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        {loadedLocalCount} PDFs guardados en tu navegador.
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Compact Quick Notes below PDF */}
              <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-slate-700 dark:bg-slate-900/40">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                    <FileText className="h-3.5 w-3.5 text-emerald-600" />
                    Apuntes rápidos mientras lees este tema (guardado automático)
                  </label>
                  <button
                    type="button"
                    onClick={() => setContentTab('resumen')}
                    className="text-[11px] font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    Ver trampas 2026 y reglas mnemotécnicas →
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={state.topicNotes[activeTopic.id] ?? ''}
                  onChange={(e) => onSetTopicNotes(activeTopic.id, e.target.value)}
                  placeholder="Apunta artículos clave, dudas o páginas importantes mientras estudias el PDF..."
                  className="mt-2 w-full rounded-xl border border-stone-200 bg-white p-2.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
          )}

          {/* TAB 2: STRUCTURED SUMMARY, TRAPS & MNEMONICS */}
          {contentTab === 'resumen' && (
            <div className="mt-5">
              <p className="text-sm text-slate-600 dark:text-slate-300">{activeTopic.summary}</p>

              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <Scale className="h-4 w-4 text-slate-400" />
                {activeTopic.keyNorms.map((norm) => (
                  <span
                    key={norm}
                    className="rounded-lg bg-stone-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                  >
                    {norm}
                  </span>
                ))}
              </div>

              {/* Key Data Table */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activeTopic.keyData.map((kd) => (
                  <div
                    key={kd.label}
                    className="rounded-xl border border-stone-200 bg-stone-50/70 p-3 dark:border-slate-700 dark:bg-slate-900/40"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                      {kd.label}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-white">
                      {kd.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Epígrafes */}
              <div className="mt-6 space-y-4">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                  <BookOpen className="h-4 w-4 text-emerald-600" />
                  Síntesis estructurada por epígrafes (Edición 2026)
                </h2>
                {activeTopic.epigrafes.map((ep) => (
                  <div
                    key={ep.title}
                    className="rounded-xl border border-stone-200 p-4 dark:border-slate-700"
                  >
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{ep.title}</h3>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {ep.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Matices / Exam Traps */}
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/25">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                  <AlertCircle className="h-4 w-4" />
                  Matices, novedades 2026 y trampas frecuentes de examen
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                  {activeTopic.matices.map((m, idx) => (
                    <li key={idx}>• {m}</li>
                  ))}
                </ul>
              </div>

              {/* Recuerda / Mnemonics */}
              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/25">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-indigo-800 dark:text-indigo-300">
                  <Lightbulb className="h-4 w-4" />
                  Recuerda · Reglas mnemotécnicas rápidas
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-indigo-950 dark:text-indigo-100">
                  {activeTopic.recuerda.map((r, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Personal Notes */}
              <div className="mt-5">
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                  <FileText className="h-4 w-4 text-emerald-600" />
                  Mis apuntes personales del tema (guardado automático)
                </label>
                <textarea
                  rows={4}
                  value={state.topicNotes[activeTopic.id] ?? ''}
                  onChange={(e) => onSetTopicNotes(activeTopic.id, e.target.value)}
                  placeholder="Anota aquí dudas, artículos que te cuesten, esquemas propios o reglas mnemotécnicas..."
                  className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50 p-3 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
