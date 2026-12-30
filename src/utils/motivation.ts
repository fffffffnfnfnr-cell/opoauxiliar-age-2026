import { AppState, ProfileId, SimulacroPartScore } from '../types';
import { ALL_TOPICS } from '../data';
import { calculateStreak, PROFILES } from './storage';
import { todayISO } from './sm2';

export interface AchievementBadge {
  id: string;
  emoji: string;
  title: string;
  desc: string;
  unlocked: boolean;
  progressText: string;
}

export interface ProfileMetrics {
  profileId: ProfileId;
  name: string;
  totalMinutes: number;
  todayMinutes: number;
  streak: number;
  totalAnswered: number;
  totalCorrect: number;
  accuracyPct: number;
  testsCompleted: number;
  testsPassed: number;
  testsExcellent: number;
  avgTestScore: number;
  topicsDominated: number;
  topicsReviewing: number;
  topicsInProgress: number;
  b1MasteryPct: number;
  b2MasteryPct: number;
  simulacrosDone: number;
  simulacrosPassed: number;
  bestSimulacroScore: number;
  psychotechAttempted: number;
  psychotechCorrect: number;
  psychotechAccuracyPct: number;
  flashcardsStudied: number;
  errorNotebookCount: number;
  opoPoints: number;
  pointsBreakdown: {
    study: number;
    questions: number;
    tests: number;
    topics: number;
    simulacros: number;
    psychotech: number;
    flashcards: number;
    streak: number;
  };
  readinessPct: number;
  rankTitle: string;
  rankEmoji: string;
  nextRankTitle: string;
  pointsToNextRank: number;
  achievements: AchievementBadge[];
  smartAdvice: string;
}

const RANK_TIERS = [
  { min: 0, title: 'Calentando Motores', emoji: '🌱' },
  { min: 250, title: 'Opositor en Marcha', emoji: '📘' },
  { min: 700, title: 'Ritmo Constante', emoji: '🔥' },
  { min: 1500, title: 'Nivel Corte AGE', emoji: '🎯' },
  { min: 3000, title: 'Aspirante Top 1.450', emoji: '🏅' },
  { min: 5500, title: 'Candidato a Plaza Fija', emoji: '🏆' },
  { min: 9000, title: 'Maestro del BOE', emoji: '👑' },
];

const DAILY_QUOTES = [
  'La plaza no se la lleva el más listo en un día, sino el que suma bloques de 50 minutos cuando menos apetece.',
  'Cada fallo que hoy entra en tu Cuaderno de Fallos es una pregunta que NO fallarás el día del examen.',
  'En la AGE el −1/3 premia la cabeza fría: dominar la Constitución y la ofimática te da la mitad de la plaza.',
  'Constancia vence a talento cuando el talento descansa. Un test más hoy marca la diferencia en el corte.',
  'No estudies para leer hojas: estudia para acertar preguntas de examen con seguridad.',
  '1.450 plazas de Turno Libre en 2026: solo necesitas una de ellas. Hoy estás un paso más cerca.',
  'El secreto de los aprobados en C2: repasar los fallos a las 24h y hacer psicotécnicos aunque sean 15 minutos.',
  'Si hoy te cuesta empezar, comprométete solo a 1 test de 10 preguntas. La inercia hace el resto.',
];

export function getDailyQuote(profileId: ProfileId): string {
  const today = todayISO();
  const seed =
    today.split('-').reduce((acc, part) => acc + Number(part), 0) +
    (profileId === 'alba' ? 3 : 0);
  return DAILY_QUOTES[seed % DAILY_QUOTES.length];
}

export function computeProfileMetrics(state: AppState, profileId: ProfileId): ProfileMetrics {
  const today = todayISO();
  const totalMinutes = Object.values(state.studyMinutesByDate ?? {}).reduce((a, b) => a + b, 0);
  const todayMinutes = state.studyMinutesByDate?.[today] ?? 0;
  const streak = calculateStreak(state.studyMinutesByDate ?? {});

  let totalAnswered = 0;
  let totalCorrect = 0;
  let errorNotebookCount = 0;
  Object.values(state.questionStats ?? {}).forEach((st) => {
    totalAnswered += st.seen ?? 0;
    totalCorrect += st.correct ?? 0;
    if (st.inErrorNotebook) errorNotebookCount++;
  });
  const accuracyPct = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const testEntries = Object.values(state.topicTestResults ?? {}).filter((r) => r.attempts > 0);
  const testsCompleted = testEntries.length;
  const testsPassed = testEntries.filter((r) => r.bestScore >= 5).length;
  const testsExcellent = testEntries.filter((r) => r.bestScore >= 8).length;
  const avgTestScore =
    testsCompleted > 0
      ? Number(
          (testEntries.reduce((sum, r) => sum + r.bestScore, 0) / testsCompleted).toFixed(2)
        )
      : 0;

  const calcBlockMastery = (block: 'B1' | 'B2') => {
    const topics = ALL_TOPICS.filter((t) => t.block === block);
    let pts = 0;
    topics.forEach((t) => {
      const st = state.topicStatus?.[t.id];
      if (st === 'dominado') pts += 1;
      else if (st === 'repasando') pts += 0.65;
      else if (st === 'en_curso') pts += 0.3;
    });
    return Math.round((pts / topics.length) * 100);
  };

  const b1MasteryPct = calcBlockMastery('B1');
  const b2MasteryPct = calcBlockMastery('B2');
  const topicsDominated = ALL_TOPICS.filter((t) => state.topicStatus?.[t.id] === 'dominado').length;
  const topicsReviewing = ALL_TOPICS.filter((t) => state.topicStatus?.[t.id] === 'repasando').length;
  const topicsInProgress = ALL_TOPICS.filter((t) => state.topicStatus?.[t.id] === 'en_curso').length;

  const sims = state.simulacroHistory ?? [];
  const simulacrosDone = sims.length;
  const simulacrosPassed = sims.filter((s) => s.passed).length;
  const bestSimulacroScore =
    sims.length > 0 ? Math.max(...sims.map((s) => s.totalScore)) : 0;

  let psychotechAttempted = 0;
  let psychotechCorrect = 0;
  Object.values(state.psychotechStats ?? {}).forEach((st) => {
    psychotechAttempted += st.attempted ?? 0;
    psychotechCorrect += st.correct ?? 0;
  });
  const psychotechAccuracyPct =
    psychotechAttempted > 0 ? Math.round((psychotechCorrect / psychotechAttempted) * 100) : 0;

  const flashcardsStudied = Object.keys(state.flashcardSM2 ?? {}).length;

  // Transparent OpoPoints scoring formula
  const pointsBreakdown = {
    study: totalMinutes * 1,
    questions: totalCorrect * 5,
    tests: testsPassed * 25 + testsExcellent * 15 + (testsCompleted - testsPassed) * 5,
    topics: topicsDominated * 40 + topicsReviewing * 15 + topicsInProgress * 5,
    simulacros: simulacrosPassed * 100 + (simulacrosDone - simulacrosPassed) * 30,
    psychotech: psychotechCorrect * 2,
    flashcards: flashcardsStudied * 3,
    streak: streak * 20,
  };

  const opoPoints = Object.values(pointsBreakdown).reduce((a, b) => a + b, 0);

  // Readiness thermometer (0..100%) combining syllabus mastery, test accuracy, volume & psychotechs
  const syllabusPart = ((b1MasteryPct + b2MasteryPct) / 2) * 0.35;
  const accuracyPart = (totalAnswered >= 10 ? accuracyPct : (accuracyPct * totalAnswered) / 10) * 0.30;
  const testsVolumePart = Math.min(100, (testsCompleted / 56) * 100) * 0.20;
  const psicoAndSimPart =
    Math.min(100, (psychotechAttempted / 100) * 50 + (simulacrosDone / 4) * 50) * 0.15;
  const readinessPct = Math.min(
    100,
    Math.round(syllabusPart + accuracyPart + testsVolumePart + psicoAndSimPart)
  );

  // Rank tier
  let currentTier = RANK_TIERS[0];
  let nextTier = RANK_TIERS[1];
  for (let i = 0; i < RANK_TIERS.length; i++) {
    if (opoPoints >= RANK_TIERS[i].min) {
      currentTier = RANK_TIERS[i];
      nextTier = RANK_TIERS[i + 1] ?? RANK_TIERS[i];
    }
  }
  const pointsToNextRank = Math.max(0, nextTier.min - opoPoints);

  // Achievements / Badges
  const b1t01Passed = Object.entries(state.topicTestResults ?? {}).filter(
    ([id, r]) => id.startsWith('B1-T01-test-') && r.bestScore >= 5
  ).length;

  const achievements: AchievementBadge[] = [
    {
      id: 'first_hour',
      emoji: '⏱️',
      title: 'Primera Hora',
      desc: 'Acumula 60 minutos de estudio registrados',
      unlocked: totalMinutes >= 60,
      progressText: `${Math.min(totalMinutes, 60)}/60 min`,
    },
    {
      id: 'streak_3',
      emoji: '🔥',
      title: 'Racha Imparable',
      desc: 'Estudia 3 días seguidos sin romper la racha',
      unlocked: streak >= 3,
      progressText: `${Math.min(streak, 3)}/3 días`,
    },
    {
      id: 'sniper',
      emoji: '🎯',
      title: 'Francotirador ≥8/10',
      desc: 'Consigue al menos un 8/10 en un test de tema',
      unlocked: testsExcellent >= 1,
      progressText: `${testsExcellent} tests ≥8`,
    },
    {
      id: 'constitucion_10',
      emoji: '📜',
      title: 'Domador de la CE',
      desc: 'Aprueba 10 tests distintos de B1-T01',
      unlocked: b1t01Passed >= 10,
      progressText: `${Math.min(b1t01Passed, 10)}/10 tests`,
    },
    {
      id: 'centurion',
      emoji: '💯',
      title: 'Centurión',
      desc: 'Responde 100 preguntas de test',
      unlocked: totalAnswered >= 100,
      progressText: `${Math.min(totalAnswered, 100)}/100 preg.`,
    },
    {
      id: 'zero_errors',
      emoji: '🧹',
      title: 'Cuaderno Limpio',
      desc: 'Limpia todos tus fallos tras responder ≥20 preguntas',
      unlocked: totalAnswered >= 20 && errorNotebookCount === 0,
      progressText: errorNotebookCount === 0 ? '0 fallos' : `${errorNotebookCount} pendientes`,
    },
    {
      id: 'psico_50',
      emoji: '🧠',
      title: 'Mente Ágil',
      desc: 'Resuelve 50 psicotécnicos en la app',
      unlocked: psychotechAttempted >= 50,
      progressText: `${Math.min(psychotechAttempted, 50)}/50 psicos`,
    },
    {
      id: 'first_sim',
      emoji: '⚡',
      title: 'Bautismo de Fuego',
      desc: 'Completa tu primer Simulacro AGE cronometrado',
      unlocked: simulacrosDone >= 1,
      progressText: `${simulacrosDone} hechos`,
    },
  ];

  // Smart diagnostic advice
  let smartAdvice = '';
  if (totalMinutes === 0 && totalAnswered === 0) {
    smartAdvice = `¡Bienvenida/o, ${PROFILES[profileId].name}! Empieza por el Test 1 de B1-T01 o dale al Play del Pomodoro 50:00 para estrenar tu marcador hoy.`;
  } else if (errorNotebookCount >= 5) {
    smartAdvice = `Tienes ${errorNotebookCount} preguntas en el Cuaderno de Fallos. Hacer un test rápido de fallos ahora te da puntos fáciles y fija lo que más cuesta.`;
  } else if (todayMinutes < 50) {
    smartAdvice = `Hoy llevas ${todayMinutes} min: completa un bloque Pomodoro de 50 min para mantener viva tu racha y sumar +50 OpoPoints.`;
  } else if (psychotechAttempted < 15) {
    smartAdvice = `Llevas buen ritmo en temario, pero los psicotécnicos son 30 preguntas del examen real. Dedica 15 minutos hoy a Tablas y Series.`;
  } else if (b1MasteryPct > b2MasteryPct + 15) {
    smartAdvice = `Vas fuerte en Bloque I (${b1MasteryPct}%), pero el Bloque II (Ofimática, 50 preguntas del examen) está al ${b2MasteryPct}%. Toca meter un empujón a Windows/Excel/Word.`;
  } else if (simulacrosDone === 0 && testsCompleted >= 5) {
    smartAdvice = `Ya llevas ${testsCompleted} tests hechos: prueba un Simulacro parcial o el Oficial INAP 2025 para medir tu ritmo real bajo cronómetro.`;
  } else {
    smartAdvice = `Ritmo excelente (${accuracyPct}% de precisión). Sigue encadenando tests nuevos de temas pendientes y repasa tus Flashcards SM-2 al final del día.`;
  }

  return {
    profileId,
    name: PROFILES[profileId].name,
    totalMinutes,
    todayMinutes,
    streak,
    totalAnswered,
    totalCorrect,
    accuracyPct,
    testsCompleted,
    testsPassed,
    testsExcellent,
    avgTestScore,
    topicsDominated,
    topicsReviewing,
    topicsInProgress,
    b1MasteryPct,
    b2MasteryPct,
    simulacrosDone,
    simulacrosPassed,
    bestSimulacroScore,
    psychotechAttempted,
    psychotechCorrect,
    psychotechAccuracyPct,
    flashcardsStudied,
    errorNotebookCount,
    opoPoints,
    pointsBreakdown,
    readinessPct,
    rankTitle: currentTier.title,
    rankEmoji: currentTier.emoji,
    nextRankTitle: nextTier.title,
    pointsToNextRank,
    achievements,
    smartAdvice,
  };
}

export interface TestFeedback {
  tier: 'elite' | 'great' | 'pass' | 'grow';
  emoji: string;
  headline: string;
  message: string;
  penaltyTip: string;
  nextActionTip: string;
  earnedOpoPoints: number;
}

export function getTestFeedback(params: {
  profileName: string;
  scoreOver10: number;
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  applyPenalty: boolean;
  topicId?: string;
  topicCompletedTests?: number;
  topicTotalTests?: number;
}): TestFeedback {
  const {
    profileName,
    scoreOver10,
    correct,
    wrong,
    blank,
    total,
    applyPenalty,
    topicId,
    topicCompletedTests,
    topicTotalTests,
  } = params;

  const penaltyLost = applyPenalty ? Number((wrong / 3).toFixed(2)) : 0;
  const earnedOpoPoints =
    correct * 5 + (scoreOver10 >= 8 ? 40 : scoreOver10 >= 5 ? 25 : 5);

  let tier: TestFeedback['tier'] = 'grow';
  let emoji = '🌱';
  let headline = '';
  let message = '';

  if (scoreOver10 >= 9) {
    tier = 'elite';
    emoji = '🏆';
    headline = `¡Nivel plaza absoluta, ${profileName}!`;
    message = `Has clavado ${correct} de ${total} (${scoreOver10.toFixed(2)}/10). Este bloque lo dominas con solvencia real de examen INAP.`;
  } else if (scoreOver10 >= 7.5) {
    tier = 'great';
    emoji = '🔥';
    headline = `¡Muy buen nivel de examen, ${profileName}!`;
    message = `Con ${scoreOver10.toFixed(2)}/10 estás claramente por encima de la nota de corte habitual. Un pequeño repaso a los fallos y lo dejas impecable.`;
  } else if (scoreOver10 >= 5) {
    tier = 'pass';
    emoji = '💪';
    headline = `Aprobado sólido, ${profileName} — a por el notable`;
    message = `Ya pasas el corte (${scoreOver10.toFixed(2)}/10). Repasa las explicaciones de abajo en 2 minutos para convertir esas dudas en aciertos seguros.`;
  } else {
    tier = 'grow';
    emoji = '🌱';
    headline = `Buen entrenamiento, ${profileName} — cada fallo hoy vale oro`;
    message = `Ahora es cuando más se aprende: las ${wrong} preguntas falladas se han guardado automáticamente en tu Cuaderno de Fallos para que no vuelvan a pillarte.`;
  }

  // Tactical AGE -1/3 advice
  let penaltyTip = '';
  if (wrong === 0 && blank === 0) {
    penaltyTip =
      'Precisión quirúrgica (0 fallos, 0 blancos). Si mantienes esta seguridad en el examen real, irás sobrado de nota.';
  } else if (wrong === 0 && blank > 0) {
    penaltyTip = `¡Cero fallos! Has sabido frenar y dejar ${blank} en blanco sin regalar penalización. Si en alguna descartabas 2 opciones, en la siguiente prueba a arriesgar.`;
  } else if (applyPenalty && wrong >= 3) {
    penaltyTip = `Ojo a la estrategia −1/3: tus ${wrong} fallos te han restado ${penaltyLost.toFixed(2)} aciertos netos. En el examen AGE, si dudas entre 3 o 4 opciones, dejarla en blanco (0 pts) te da más nota que contestar al azar.`;
  } else if (wrong > 0) {
    penaltyTip = `Solo ${wrong} ${wrong === 1 ? 'fallo' : 'fallos'} (${applyPenalty ? `−${penaltyLost.toFixed(2)} pts netos` : 'sin penalización'}). Lee su artículo exacto debajo y márcalo mentalmente.`;
  } else {
    penaltyTip = 'Buen control del riesgo: sigue combinando precisión con agilidad de lectura.';
  }

  // Concrete next step
  let nextActionTip = '';
  if (topicId && topicTotalTests && topicCompletedTests !== undefined) {
    if (scoreOver10 >= 7.5 && topicCompletedTests < topicTotalTests) {
      nextActionTip = `Llevas ${topicCompletedTests}/${topicTotalTests} tests de ${topicId}: ¡da el salto al siguiente test ahora que estás caliente!`;
    } else if (scoreOver10 < 5) {
      nextActionTip = `Consejo rápido: echa un vistazo de 5 minutos a la pestaña «Resumen, plazos y trampas» o al PDF de ${topicId} y vuelve a intentarlo mañana.`;
    } else {
      nextActionTip = `Llevas ${topicCompletedTests}/${topicTotalTests} tests de ${topicId}. Repasa los fallos de abajo y sube un escalón en el siguiente test.`;
    }
  } else {
    nextActionTip =
      wrong > 0
        ? 'Antes de cerrar hoy, pásate 3 minutos por el Cuaderno de Fallos para rematar las que acabas de fallar.'
        : '¡Sigue sumando puntos para escalar en el Ranking Hugo vs Alba!';
  }

  return {
    tier,
    emoji,
    headline,
    message,
    penaltyTip,
    nextActionTip,
    earnedOpoPoints,
  };
}

export function getSimulacroFeedback(params: {
  profileName: string;
  passed: boolean;
  totalScore: number;
  maxScore: number;
  parte1?: SimulacroPartScore;
  parte2?: SimulacroPartScore;
}): { headline: string; message: string; tip: string } {
  const { profileName, passed, totalScore, maxScore, parte1, parte2 } = params;
  const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  if (passed && pct >= 70) {
    return {
      headline: `🏆 ¡Simulacro de plaza, ${profileName}! (${totalScore.toFixed(2)}/${maxScore})`,
      message: 'Has superado el corte con margen amplio en condiciones reales de examen y penalización −1/3.',
      tip: 'Analiza las pocas preguntas erróneas de abajo y mantén este ritmo de 1 simulacro por semana.',
    };
  }
  if (passed) {
    return {
      headline: `🔥 ¡APTO en el simulacro, ${profileName}! (${totalScore.toFixed(2)}/${maxScore})`,
      message: 'Has pasado el mínimo de 25 puntos en cada parte evaluada. ¡El trabajo diario se está notando!',
      tip:
        parte1 && parte2 && parte2.scoreOver50 < parte1.scoreOver50 - 5
          ? 'Tu 2ª Parte (Ofimática) tiene margen de subida rápido: refuerza Excel, Word y Access para disparar tu nota global.'
          : 'Revisa los fallos para pulir tu margen sobre la nota de corte real.',
    };
  }

  const weakPart =
    parte1 && !parte1.passed && parte2 && !parte2.passed
      ? 'ambas partes'
      : parte1 && !parte1.passed
      ? 'la 1ª Parte (Bloque I + Psicotécnicos)'
      : 'la 2ª Parte (Bloque II Ofimática)';

  return {
    headline: `💪 Simulacro completado, ${profileName} — entrenamiento clave`,
    message: `Hoy has quedado por debajo del corte en ${weakPart}, pero hacer simulacros reales es justo lo que dispara la nota en las próximas semanas.`,
    tip: 'Mira cuántas fallaste frente a cuántas dejaste en blanco: ajustar cuándo NO arriesgar por el −1/3 suele subir entre 5 y 10 puntos de golpe.',
  };
}
