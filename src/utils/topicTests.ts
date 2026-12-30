import { Question, TopicTestResult } from '../types';

export interface TopicTestBlock {
  id: string; // e.g. 'B1-T01-test-1'
  topicId: string;
  testNumber: number; // 1, 2, 3...
  title: string;
  subtitle: string;
  questions: Question[];
  hasOfficialInap: boolean;
}

const DEFAULT_TEST_METADATA: { title: string; subtitle: string }[] = [
  {
    title: 'Test 1 · Fundamentos y Conceptos',
    subtitle: 'Base esencial del tema, estructura y definiciones clave',
  },
  {
    title: 'Test 2 · Profundización y Normativa',
    subtitle: 'Artículos concretos, plazos, competencias y supuestos prácticos',
  },
  {
    title: 'Test 3 · Nivel Examen y Trampas 2026',
    subtitle: 'Preguntas finas, novedades 2026 y cuestiones oficiales INAP',
  },
  {
    title: 'Test 4 · Casos Prácticos y Detalle Fino',
    subtitle: 'Aplicación práctica, excepciones normativas y matices de examen',
  },
  {
    title: 'Test 5 · Repaso Maestro y Consolidación',
    subtitle: 'Batería avanzada de cierre para afianzar el 100% del tema',
  },
];

// Thematic block titles for topics expanded to 30 tests (e.g. B1-T01)
const B1_T01_EXTENDED_META: Record<number, { title: string; subtitle: string }> = {
  6: { title: 'Test 6 · Proceso Constituyente y Estructura', subtitle: 'Fechas 1978, Títulos, Preámbulo y caracteres CE' },
  7: { title: 'Test 7 · Título Preliminar I (Arts. 1–4)', subtitle: 'Valores, soberanía, lenguas, banderas y unidad' },
  8: { title: 'Test 8 · Título Preliminar II (Arts. 5–8)', subtitle: 'Partidos, sindicatos, patronal y Fuerzas Armadas' },
  9: { title: 'Test 9 · Principios del Art. 9.3 CE', subtitle: 'Legalidad, jerarquía, irretroactividad y arbitrariedad' },
  10: { title: 'Test 10 · Las 4 Reformas CE (1992–2026)', subtitle: 'Art. 13.2, art. 135, art. 49 (2024) y art. 69.3 (2026)' },
  11: { title: 'Test 11 · Art. 10 y Nacionalidad (Arts. 10–12)', subtitle: 'Dignidad, interpretación DUDH y nacionalidad de origen' },
  12: { title: 'Test 12 · Extranjeros, Extradición y Asilo (Art. 13)', subtitle: 'Reciprocidad, sufragio municipal, terrorismo y asilo' },
  13: { title: 'Test 13 · Igualdad, Vida y Religión (Arts. 14–16)', subtitle: 'No discriminación, pena de muerte y aconfesionalidad' },
  14: { title: 'Test 14 · Libertad y Detención 72h (Arts. 17–18)', subtitle: 'Habeas corpus, domicilio y secreto de comunicaciones' },
  15: { title: 'Test 15 · Expresión, Información y Reunión (Arts. 19–21)', subtitle: 'Censura previa, secuestro judicial y manifestaciones' },
  16: { title: 'Test 16 · Asociación y Participación (Arts. 22–23)', subtitle: 'Asociaciones ilegales/secretas y acceso a cargos públicos' },
  17: { title: 'Test 17 · Tutela Judicial y Legalidad (Arts. 24–26)', subtitle: 'Indefensión, sanciones civiles y Tribunales de Honor' },
  18: { title: 'Test 18 · Educación, Sindicación y Petición (Arts. 27–29)', subtitle: 'Enseñanza básica, huelga, servicios esenciales y petición' },
  19: { title: 'Test 19 · Defensa, Tributos y Propiedad (Arts. 30–33)', subtitle: 'Objeción de conciencia, sistema tributario y expropiación' },
  20: { title: 'Test 20 · Fundaciones, Trabajo y Empresa (Arts. 34–38)', subtitle: 'Colegios profesionales, convenios y libertad de empresa' },
  21: { title: 'Test 21 · Familia, Trabajo y Seg. Social (Arts. 39–42)', subtitle: 'Principios rectores sociales, desempleo y emigrantes' },
  22: { title: 'Test 22 · Salud, Cultura y Medio Ambiente (Arts. 43–46)', subtitle: 'Sanidad, ciencia, recursos naturales y patrimonio' },
  23: { title: 'Test 23 · Vivienda, Discapacidad y Consumo (Arts. 47–52)', subtitle: 'Art. 49 reforma 2024, tercera edad y consumidores' },
  24: { title: 'Test 24 · Garantías Normativas y Jurisdiccionales (Art. 53)', subtitle: 'Reserva de ley, preferencia/sumariedad y recurso de amparo' },
  25: { title: 'Test 25 · Defensor del Pueblo y Niveles de Tutela (Arts. 53–54)', subtitle: 'Ley Orgánica art. 81, casuística de amparo y art. 54' },
  26: { title: 'Test 26 · Suspensión de Derechos (Art. 55)', subtitle: 'Excepción vs sitio, art. 17.3 y suspensión individual' },
  27: { title: 'Test 27 · Estados de Alarma, Excepción y Sitio (Art. 116)', subtitle: 'Declaración, plazos, prórrogas y garantías LO 4/1981' },
  28: { title: 'Test 28 · Reforma Ordinaria (Arts. 166–167)', subtitle: 'Iniciativa sin ILP, 3/5, Comisión paritaria y referéndum 1/10' },
  29: { title: 'Test 29 · Reforma Agravada y Límites (Arts. 168–169)', subtitle: 'Materias blindadas, 2/3, disolución y tiempos de guerra' },
  30: { title: 'Test 30 · Disposiciones CE y Trampas Literales', subtitle: '4 DA, 9 DT, 1 DD, 1 DF y comparativas de examen INAP' },
};

const QUESTIONS_PER_TEST = 10;

/**
 * Deterministically partitions all questions of a topic into numbered,
 * non-overlapping tests of 10 questions each so the student can study
 * and track Test 1, Test 2, ..., Test 30 independently per topic.
 */
export function getTestsForTopic(topicId: string, allQuestions: Question[]): TopicTestBlock[] {
  const topicQs = allQuestions.filter((q) => q.topicId === topicId);
  if (topicQs.length === 0) return [];

  const blocks: TopicTestBlock[] = [];
  const totalTests = Math.max(1, Math.ceil(topicQs.length / QUESTIONS_PER_TEST));

  // If the last remainder would be tiny (<=3), absorb it into the previous test
  const effectiveTests =
    totalTests > 1 && topicQs.length % QUESTIONS_PER_TEST > 0 && topicQs.length % QUESTIONS_PER_TEST <= 3
      ? totalTests - 1
      : totalTests;

  for (let i = 0; i < effectiveTests; i++) {
    const testNum = i + 1;
    const start = i * QUESTIONS_PER_TEST;
    const end = i === effectiveTests - 1 ? topicQs.length : start + QUESTIONS_PER_TEST;
    const slice = topicQs.slice(start, end);

    const extendedMeta = topicId === 'B1-T01' ? B1_T01_EXTENDED_META[testNum] : undefined;
    const meta =
      extendedMeta ??
      DEFAULT_TEST_METADATA[i] ?? {
        title: `Test ${testNum} · Batería Avanzada ${testNum}`,
        subtitle: 'Repaso exhaustivo y preguntas de detalle del tema',
      };

    blocks.push({
      id: `${topicId}-test-${testNum}`,
      topicId,
      testNumber: testNum,
      title: meta.title,
      subtitle: meta.subtitle,
      questions: slice,
      hasOfficialInap: slice.some((q) => q.tag === 'INAP 2025'),
    });
  }

  return blocks;
}

/**
 * Shuffles the 4 options (A-D) of a question and updates correctIndex accordingly
 * so the student cannot memorize answers by visual letter position.
 */
export function shuffleQuestionOptions(q: Question): Question {
  const tagged = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  const newCorrectIndex = tagged.findIndex((item) => item.isCorrect) as 0 | 1 | 2 | 3;
  return {
    ...q,
    options: [tagged[0].text, tagged[1].text, tagged[2].text, tagged[3].text],
    correctIndex: newCorrectIndex,
  };
}

export function getTopicTestProgress(
  topicTests: TopicTestBlock[],
  results: Record<string, TopicTestResult> | undefined
): { completed: number; passed: number; total: number } {
  const safeResults = results ?? {};
  let completed = 0;
  let passed = 0;
  for (const t of topicTests) {
    const r = safeResults[t.id];
    if (r && r.attempts > 0) {
      completed++;
      if (r.bestScore >= 5) passed++;
    }
  }
  return { completed, passed, total: topicTests.length };
}
