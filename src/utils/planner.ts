import { PlanConfig, PlanTask, Topic } from '../types';
import { addDaysISO, formatDateISO, todayISO } from './sm2';

function parseDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function getStudyDates(startDate: string, examDate: string, studyDays: number[]): string[] {
  const dates: string[] = [];
  const allowed = new Set(studyDays.length > 0 ? studyDays : [1, 2, 3, 4, 5, 6]);
  const start = parseDate(startDate);
  const end = parseDate(examDate);

  // Stop 1 day before exam so exam day is clear
  const lastStudy = new Date(end);
  lastStudy.setDate(lastStudy.getDate() - 1);

  if (lastStudy < start) {
    // Fallback: generate 60 study days from start
    const cur = new Date(start);
    while (dates.length < 60) {
      if (allowed.has(cur.getDay())) {
        dates.push(formatDateISO(cur));
      }
      cur.setDate(cur.getDate() + 1);
    }
    return dates;
  }

  const cur = new Date(start);
  let guard = 0;
  while (cur <= lastStudy && guard < 900) {
    if (allowed.has(cur.getDay())) {
      dates.push(formatDateISO(cur));
    }
    cur.setDate(cur.getDate() + 1);
    guard++;
  }
  return dates;
}

/**
 * Interleaves Bloque I (16 topics) and Bloque II (12 topics) evenly
 * so the student alternates legal/public admin and ofimática/activity.
 */
function buildInterleavedTopics(topics: Topic[]): Topic[] {
  const b1 = topics.filter((t) => t.block === 'B1').sort((a, b) => a.number - b.number);
  const b2 = topics.filter((t) => t.block === 'B2').sort((a, b) => a.number - b.number);
  const result: Topic[] = [];
  let i1 = 0;
  let i2 = 0;
  // Pattern: 4 B1 : 3 B2 (since 16:12 = 4:3)
  while (i1 < b1.length || i2 < b2.length) {
    if (i1 < b1.length) result.push(b1[i1++]);
    if (i2 < b2.length) result.push(b2[i2++]);
    if (i1 < b1.length) result.push(b1[i1++]);
    if (i2 < b2.length) result.push(b2[i2++]);
    if (i1 < b1.length) result.push(b1[i1++]);
    if (i2 < b2.length) result.push(b2[i2++]);
    if (i1 < b1.length) result.push(b1[i1++]);
  }
  return result;
}

function allocateTopicSessions(
  orderedTopics: Topic[],
  availableSlots: number
): { topic: Topic; partIndex: number; totalParts: number }[] {
  if (availableSlots <= 0) return [];
  const totalWeight = orderedTopics.reduce(
    (acc, t) => acc + t.pages * (0.85 + t.difficulty * 0.15),
    0
  );

  // Give each topic at least 1 slot if availableSlots >= orderedTopics.length
  const counts = orderedTopics.map((t) => {
    const w = t.pages * (0.85 + t.difficulty * 0.15);
    const raw = (w / totalWeight) * availableSlots;
    return Math.max(1, Math.round(raw));
  });

  // Adjust sum to match availableSlots
  let currentSum = counts.reduce((a, b) => a + b, 0);
  while (currentSum > availableSlots) {
    // Reduce largest count > 1
    let maxIdx = -1;
    for (let i = 0; i < counts.length; i++) {
      if (counts[i] > 1 && (maxIdx === -1 || counts[i] > counts[maxIdx])) {
        maxIdx = i;
      }
    }
    if (maxIdx === -1) break;
    counts[maxIdx]--;
    currentSum--;
  }
  while (currentSum < availableSlots) {
    // Add to heaviest topics proportionally
    let bestIdx = 0;
    let bestRatio = -1;
    for (let i = 0; i < orderedTopics.length; i++) {
      const w = orderedTopics[i].pages * (0.85 + orderedTopics[i].difficulty * 0.15);
      const ratio = w / counts[i];
      if (ratio > bestRatio) {
        bestRatio = ratio;
        bestIdx = i;
      }
    }
    counts[bestIdx]++;
    currentSum++;
  }

  const sessions: { topic: Topic; partIndex: number; totalParts: number }[] = [];
  orderedTopics.forEach((topic, idx) => {
    const totalParts = counts[idx];
    for (let p = 1; p <= totalParts; p++) {
      sessions.push({ topic, partIndex: p, totalParts });
    }
  });

  // If still more than availableSlots (very short window < 28 days), pair topics
  return sessions.slice(0, availableSlots);
}

export function generateStudyPlan(
  config: PlanConfig,
  topics: Topic[],
  preserveCompletedTasks: PlanTask[] = []
): PlanTask[] {
  const allStudyDates = getStudyDates(config.startDate, config.examDate, config.studyDays);
  if (allStudyDates.length === 0) return preserveCompletedTasks;

  const totalDays = allStudyDates.length;
  const dailyMinutes = Math.max(60, Math.round(config.hoursPerDay * 60));
  const orderedTopics = buildInterleavedTopics(topics);

  // Split dates into vueltas:
  // 3 vueltas: 52% Vuelta 1 (Estudio en profundidad), 30% Vuelta 2 (Repaso + Test), 18% Vuelta 3 (Sprint final + Simulacros)
  // 2 vueltas: 65% Vuelta 1, 35% Vuelta 2
  const splits =
    config.vueltas === 3
      ? [
          { vuelta: 1 as const, count: Math.max(1, Math.round(totalDays * 0.52)) },
          { vuelta: 2 as const, count: Math.max(1, Math.round(totalDays * 0.30)) },
          { vuelta: 3 as const, count: Math.max(1, totalDays - Math.round(totalDays * 0.52) - Math.round(totalDays * 0.30)) },
        ]
      : [
          { vuelta: 1 as const, count: Math.max(1, Math.round(totalDays * 0.65)) },
          { vuelta: 2 as const, count: Math.max(1, totalDays - Math.round(totalDays * 0.65)) },
        ];

  const tasks: PlanTask[] = [];
  let dateCursor = 0;
  let taskSeq = 1;

  for (const split of splits) {
    const vueltaDates = allStudyDates.slice(dateCursor, dateCursor + split.count);
    dateCursor += split.count;
    if (vueltaDates.length === 0) continue;

    // Reserve simulacro days in Vuelta 2 & 3 (and every ~14 study days in Vuelta 1 if enabled)
    const simulacroDateSet = new Set<string>();
    if (config.includeSimulacros) {
      const interval = split.vuelta === 1 ? 14 : split.vuelta === 2 ? 8 : 4;
      for (let i = interval - 1; i < vueltaDates.length; i += interval) {
        simulacroDateSet.add(vueltaDates[i]);
      }
      // Ensure final study day of last vuelta has a closing simulacro/repaso
      if (split.vuelta === config.vueltas && vueltaDates.length >= 3) {
        simulacroDateSet.add(vueltaDates[vueltaDates.length - 2]);
      }
    }

    const topicDates = vueltaDates.filter((d) => !simulacroDateSet.has(d));
    const topicSessions = allocateTopicSessions(orderedTopics, topicDates.length);

    let sessionIdx = 0;
    for (let i = 0; i < vueltaDates.length; i++) {
      const date = vueltaDates[i];

      if (simulacroDateSet.has(date)) {
        const modeLabel =
          split.vuelta === 1
            ? 'Simulacro Parcial (1ª o 2ª Parte)'
            : 'Simulacro Completo AGE 2026 (110 preguntas · 110 min)';
        tasks.push({
          id: `plan-${taskSeq++}-${date}`,
          date,
          vuelta: split.vuelta,
          type: 'simulacro',
          title: modeLabel,
          description:
            split.vuelta === 1
              ? 'Evalúa lo estudiado hasta ahora bajo tiempo real y registra tus errores en el Cuaderno de Fallos.'
              : 'Realiza el simulacro oficial completo (1ª Parte B1+Psico y 2ª Parte B2) con penalización -1/3 y revisa todos los fallos.',
          durationMinutes: Math.min(dailyMinutes, split.vuelta === 1 ? 75 : 120),
          completed: false,
        });
        if (dailyMinutes >= 150) {
          tasks.push({
            id: `plan-${taskSeq++}-${date}`,
            date,
            vuelta: split.vuelta,
            type: 'test',
            title: 'Repaso del Cuaderno de Fallos + Flashcards',
            description:
              'Corrige las preguntas falladas del simulacro y repasa las tarjetas pendientes de SM-2.',
            durationMinutes: dailyMinutes - Math.min(dailyMinutes, split.vuelta === 1 ? 75 : 120),
            completed: false,
          });
        }
        continue;
      }

      const item = topicSessions[sessionIdx++];
      if (!item) continue;

      const { topic, partIndex, totalParts } = item;
      const partLabel = totalParts > 1 ? ` (Parte ${partIndex}/${totalParts})` : '';
      const isV1 = split.vuelta === 1;
      const isV2 = split.vuelta === 2;

      const psicoMinutes = config.includePsychotech ? Math.min(35, Math.round(dailyMinutes * 0.2)) : 0;
      const testMinutes = Math.min(45, Math.round(dailyMinutes * (isV1 ? 0.22 : isV2 ? 0.32 : 0.42)));
      const mainMinutes = Math.max(30, dailyMinutes - psicoMinutes - testMinutes);

      // Main study / review task
      tasks.push({
        id: `plan-${taskSeq++}-${date}`,
        date,
        vuelta: split.vuelta,
        type: isV1 ? 'estudio' : 'repaso',
        topicId: topic.id,
        title: `${isV1 ? 'Estudio' : isV2 ? 'Repaso activo' : 'Repaso exprés'}: ${topic.id} · ${topic.shortTitle}${partLabel}`,
        description: isV1
          ? `Lectura comprensiva, subrayado de epígrafes clave, plazos y matices 2026 (${topic.pages} págs.).`
          : isV2
          ? `Repaso de esquemas, cifras/plazos, cuadros de trampas y flashcards SM-2 del tema.`
          : `Fijación de datos críticos, artículos trampa y atajos de memoria rápida.`,
        durationMinutes: mainMinutes,
        completed: false,
      });

      // Topic test task
      tasks.push({
        id: `plan-${taskSeq++}-${date}`,
        date,
        vuelta: split.vuelta,
        type: 'test',
        topicId: topic.id,
        title: `Test + Flashcards: ${topic.shortTitle}`,
        description:
          isV1
            ? `Realiza el test específico de ${topic.id} y repasa sus flashcards clave.`
            : `Test cronometrado de ${topic.id} + repaso del Cuaderno de Fallos.`,
        durationMinutes: testMinutes,
        completed: false,
      });

      // Psychotech daily drill (every other day in V1, every study day in V2/V3 if enabled)
      if (config.includePsychotech && (split.vuelta >= 2 || i % 2 === 0)) {
        tasks.push({
          id: `plan-${taskSeq++}-${date}`,
          date,
          vuelta: split.vuelta,
          type: 'psicotecnicos',
          title: 'Entrenamiento diario de Psicotécnicos',
          description:
            split.vuelta === 1
              ? '15 preguntas variadas (series numéricas/alfabéticas, cálculo rápido y atención/códigos).'
              : 'Sprint cronometrado de 20–30 psicotécnicos tipo examen AGE para ganar velocidad sin errores.',
          durationMinutes: psicoMinutes,
          completed: false,
        });
      }
    }
  }

  // Merge preserved completed tasks (e.g., when rescheduling from today)
  if (preserveCompletedTasks.length > 0) {
    return [...preserveCompletedTasks, ...tasks].sort((a, b) => a.date.localeCompare(b.date));
  }

  return tasks;
}

export function getDefaultPlanConfig(): PlanConfig {
  const start = todayISO();
  const exam = addDaysISO(start, 180); // 6 months default, fully configurable by user
  return {
    startDate: start,
    examDate: exam,
    hoursPerDay: 3,
    studyDays: [1, 2, 3, 4, 5, 6], // Lunes a Sábado
    vueltas: 3,
    includePsychotech: true,
    includeSimulacros: true,
  };
}
