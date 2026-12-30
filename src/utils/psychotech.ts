import { PsychotechCategory, PsychotechQuestion } from '../types';
import { OFFICIAL_EXAM_2025_MODELO_A } from '../data/officialExam2025';

export const PSYCHOTECH_CATEGORIES: {
  id: PsychotechCategory;
  name: string;
  shortName: string;
  description: string;
}[] = [
  {
    id: 'series_numericas',
    name: 'Series Numéricas',
    shortName: 'Series Núm.',
    description: 'Progresiones aritméticas, multiplicativas, alternas y divisiones exactas.',
  },
  {
    id: 'series_alfabeticas',
    name: 'Series Alfabéticas (con Ñ)',
    shortName: 'Series Alf.',
    description: 'Alfabeto español oficial de 27 letras (A–Z incluyendo la Ñ).',
  },
  {
    id: 'calculo',
    name: 'Cálculo, Porcentajes y Fracciones',
    shortName: 'Cálculo / %',
    description: 'Descuentos, incrementos, porcentajes y fracciones tipo INAP.',
  },
  {
    id: 'ecuaciones',
    name: 'Ecuaciones de 1.er Grado',
    shortName: 'Ecuaciones',
    description: 'Despeje rápido de x con paréntesis (formato exacto INAP 2025).',
  },
  {
    id: 'tablas_datos',
    name: 'Tablas Administrativas',
    shortName: 'Tablas Datos',
    description: 'Cálculo de sumas, medias, porcentajes y filtros sobre tablas reales.',
  },
  {
    id: 'verbal_ortografia',
    name: 'Verbal y Ortografía RAE',
    shortName: 'Verbal / Ort.',
    description: 'Errores ortográficos, sinónimos y antónimos reales de examen AGE.',
  },
  {
    id: 'codigos_atencion',
    name: 'Atención y Códigos',
    shortName: 'Códigos',
    description: 'Comparación rápida de expedientes y detección de discrepancias.',
  },
  {
    id: 'ordenacion_archivo',
    name: 'Ordenación y Archivo',
    shortName: 'Archivo',
    description: 'Reglas de clasificación alfabética y registro administrativo.',
  },
];

const SPANISH_ALPHABET = [
  'A','B','C','D','E','F','G','H','I','J','K','L','M',
  'N','Ñ','O','P','Q','R','S','T','U','V','W','X','Y','Z',
];

let uidCounter = 1;
function nextId(prefix: string): string {
  uidCounter += 1;
  return `${prefix}-${Date.now()}-${uidCounter}`;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffleWithCorrect(
  correct: string,
  distractors: string[]
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const unique = Array.from(new Set([correct, ...distractors])).slice(0, 4);
  while (unique.length < 4) {
    unique.push(`${correct}_${unique.length}`);
  }
  // Fisher-Yates shuffle
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [unique[i], unique[j]] = [unique[j], unique[i]];
  }
  const correctIndex = unique.indexOf(correct) as 0 | 1 | 2 | 3;
  return {
    options: [unique[0], unique[1], unique[2], unique[3]],
    correctIndex,
  };
}

function genSeriesNumericas(): PsychotechQuestion {
  const pattern = randInt(0, 3);
  let seq: number[] = [];
  let next = 0;
  let explanation = '';

  if (pattern === 0) {
    // Alternating two arithmetic series: a, b, a+d1, b+d2...
    const a = randInt(4, 20);
    const b = randInt(30, 60);
    const d1 = randInt(2, 7);
    const d2 = -randInt(2, 6);
    seq = [a, b, a + d1, b + d2, a + 2 * d1, b + 2 * d2];
    next = a + 3 * d1;
    explanation = `Dos series alternas: posiciones impares suman +${d1} (${a}, ${a + d1}, ${a + 2 * d1} → ${next}); posiciones pares restan ${Math.abs(d2)} (${b}, ${b + d2}, ${b + 2 * d2}).`;
  } else if (pattern === 1) {
    // Increasing differences: +d, +(d+k), +(d+2k)...
    const start = randInt(2, 15);
    const d0 = randInt(2, 5);
    const step = randInt(2, 4);
    seq = [start];
    let diff = d0;
    for (let i = 0; i < 4; i++) {
      seq.push(seq[seq.length - 1] + diff);
      diff += step;
    }
    next = seq[seq.length - 1] + diff;
    explanation = `Las diferencias crecen de ${step} en ${step}: +${d0}, +${d0 + step}, +${d0 + 2 * step}, +${d0 + 3 * step}, y por tanto +${diff}. ${seq[seq.length - 1]} + ${diff} = ${next}.`;
  } else if (pattern === 2) {
    // Multiply by 2 then add/sub constant
    const start = randInt(2, 6);
    const add = pick([1, 2, 3, -1]);
    seq = [start];
    for (let i = 0; i < 4; i++) {
      seq.push(seq[seq.length - 1] * 2 + add);
    }
    next = seq[seq.length - 1] * 2 + add;
    const signStr = add >= 0 ? `+ ${add}` : `- ${Math.abs(add)}`;
    explanation = `Cada término se obtiene multiplicando el anterior por 2 y haciendo (${signStr}): ${seq[seq.length - 1]} × 2 ${signStr} = ${next}.`;
  } else {
    // Alternating +a, -b
    const start = randInt(12, 35);
    const add = randInt(5, 11);
    const sub = randInt(2, add - 2);
    seq = [start];
    for (let i = 0; i < 5; i++) {
      seq.push(i % 2 === 0 ? seq[seq.length - 1] + add : seq[seq.length - 1] - sub);
    }
    next = seq[seq.length - 1] - sub;
    explanation = `Operación alterna: +${add}, -${sub}, +${add}, -${sub}, +${add}, por lo que el siguiente paso es -${sub}: ${seq[seq.length - 1]} - ${sub} = ${next}.`;
  }

  const distractors = [
    String(next + randInt(1, 3)),
    String(next - randInt(1, 3)),
    String(next + randInt(4, 7)),
  ];
  const { options, correctIndex } = shuffleWithCorrect(String(next), distractors);

  return {
    id: nextId('ps-num'),
    category: 'series_numericas',
    question: `¿Qué número continúa la siguiente serie?\n${seq.join('  —  ')}  —  ?`,
    options,
    correctIndex,
    explanation,
  };
}

function genSeriesAlfabeticas(): PsychotechQuestion {
  const mode = randInt(0, 2);
  let seq: string[] = [];
  let ans = '';
  let explanation = '';

  if (mode === 0) {
    // Constant jump (+2, +3, +4)
    const step = pick([2, 3, 4]);
    const start = randInt(0, 26 - step * 5);
    for (let i = 0; i < 5; i++) {
      seq.push(SPANISH_ALPHABET[start + i * step]);
    }
    ans = SPANISH_ALPHABET[start + 5 * step];
    explanation = `En el alfabeto español (27 letras, con Ñ), la serie avanza de ${step} en ${step} posiciones (saltando ${step - 1} letra${step - 1 > 1 ? 's' : ''} cada vez). Tras ${seq[4]} corresponde ${ans}.`;
  } else if (mode === 1) {
    // Backward constant jump (-2, -3)
    const step = pick([2, 3]);
    const start = randInt(step * 5, 26);
    for (let i = 0; i < 5; i++) {
      seq.push(SPANISH_ALPHABET[start - i * step]);
    }
    ans = SPANISH_ALPHABET[start - 5 * step];
    explanation = `Serie descendente en el alfabeto español (incluyendo la Ñ) retrocediendo ${step} posiciones cada vez. Desde ${seq[4]} retrocedemos ${step} → ${ans}.`;
  } else {
    // Alternating +step1, +step2
    const s1 = pick([3, 4]);
    const s2 = pick([-1, -2]);
    const start = randInt(1, 10);
    let idx = start;
    seq.push(SPANISH_ALPHABET[idx]);
    for (let i = 0; i < 4; i++) {
      idx += i % 2 === 0 ? s1 : s2;
      seq.push(SPANISH_ALPHABET[idx]);
    }
    const nextIdx = idx + s1;
    ans = SPANISH_ALPHABET[nextIdx];
    explanation = `Patrón alterno (+${s1}, ${s2}) en el alfabeto español de 27 letras (con Ñ). Desde ${seq[4]} aplicamos +${s1} → ${ans}.`;
  }

  const ansPos = SPANISH_ALPHABET.indexOf(ans);
  const candIndices = [ansPos - 2, ansPos - 1, ansPos + 1, ansPos + 2].filter(
    (i) => i >= 0 && i < SPANISH_ALPHABET.length && i !== ansPos
  );
  const distractors = candIndices.slice(0, 3).map((i) => SPANISH_ALPHABET[i]);
  const { options, correctIndex } = shuffleWithCorrect(ans, distractors);

  return {
    id: nextId('ps-alf'),
    category: 'series_alfabeticas',
    question: `¿Qué letra continúa la serie (alfabeto español con Ñ)?\n${seq.join('  —  ')}  —  ?`,
    options,
    correctIndex,
    explanation,
  };
}

function genCalculo(): PsychotechQuestion {
  const mode = randInt(0, 2);
  let question = '';
  let correctStr = '';
  let distractors: string[] = [];
  let explanation = '';

  if (mode === 0) {
    // Percentage calculation
    const pct = pick([10, 15, 20, 25, 30, 35, 40]);
    const base = pick([120, 160, 180, 240, 320, 360, 480, 600, 800]);
    const isDiscount = Math.random() > 0.5;
    const part = (base * pct) / 100;
    const ans = isDiscount ? base - part : part;
    question = isDiscount
      ? `Un suministro administrativo cuesta ${base} € y se aplica un descuento del ${pct}%. ¿Cuál es el importe final?`
      : `Calcule el ${pct}% de ${base}.`;
    correctStr = isDiscount ? `${ans} €` : `${ans}`;
    distractors = isDiscount
      ? [`${ans + 10} €`, `${ans - 12} €`, `${base - part / 2} €`]
      : [`${ans + 12}`, `${ans - 8}`, `${ans + 20}`];
    explanation = isDiscount
      ? `El ${pct}% de ${base} es (${base} × ${pct}) / 100 = ${part} €. Al descontarlo: ${base} - ${part} = ${ans} €.`
      : `(${base} × ${pct}) / 100 = ${ans}.`;
  } else if (mode === 1) {
    // Combined mental arithmetic with parentheses
    const a = randInt(6, 15);
    const b = randInt(4, 12);
    const c = randInt(2, 6);
    const d = randInt(10, 35);
    const ans = (a + b) * c - d;
    question = `Resuelva la operación: (${a} + ${b}) × ${c} − ${d} = ?`;
    correctStr = String(ans);
    distractors = [
      String(a + b * c - d),
      String(ans + c),
      String(ans - 4),
    ];
    explanation = `Primero el paréntesis: ${a} + ${b} = ${a + b}. Luego multiplicamos: ${a + b} × ${c} = ${(a + b) * c}. Finalmente restamos ${d}: ${(a + b) * c} − ${d} = ${ans}.`;
  } else {
    // Rule of three (administrative files per hour)
    const rate = pick([12, 15, 18, 20, 24]);
    const hours1 = pick([2, 3, 4]);
    const exp1 = rate * hours1;
    const hours2 = pick([5, 6, 7, 8]);
    const ans = rate * hours2;
    question = `Un auxiliar tramita ${exp1} expedientes en ${hours1} horas a ritmo constante. ¿Cuántos tramitará en ${hours2} horas?`;
    correctStr = `${ans} expedientes`;
    distractors = [
      `${ans - rate} expedientes`,
      `${ans + rate} expedientes`,
      `${ans + 6} expedientes`,
    ];
    explanation = `Ritmo por hora: ${exp1} / ${hours1} = ${rate} expedientes/hora. En ${hours2} horas: ${rate} × ${hours2} = ${ans} expedientes.`;
  }

  const { options, correctIndex } = shuffleWithCorrect(correctStr, distractors);
  return {
    id: nextId('ps-calc'),
    category: 'calculo',
    question,
    options,
    correctIndex,
    explanation,
  };
}

interface VerbalItem {
  question: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
}

const VERBAL_BANK: VerbalItem[] = [
  {
    question: 'Indique el SINÓNIMO más preciso de «PERENTORIO»:',
    correct: 'Urgente, apremiante',
    distractors: ['Opcional', 'Prolongado', 'Secundario'],
    explanation: '«Perentorio» significa concluyente, decisivo o urgente y apremiante (muy usado en derecho administrativo para plazos).',
  },
  {
    question: 'Indique el ANTÓNIMO más preciso de «EXIGUO»:',
    correct: 'Abundante',
    distractors: ['Escaso', 'Mínimo', 'Preciso'],
    explanation: '«Exiguo» significa insuficiente o escaso; su antónimo es abundante o cuantioso.',
  },
  {
    question: '¿Qué palabra está escrita CORRECTAMENTE según la Ortografía de la RAE?',
    correct: 'Exuberante',
    distractors: ['Exhuberante', 'Esuberante', 'Exubherante'],
    explanation: '«Exuberante» se escribe sin «h» intercalada.',
  },
  {
    question: '¿Qué oración utiliza CORRECTAMENTE «sino / si no»?',
    correct: 'No lo aprobó el Pleno, sino la Junta de Gobierno.',
    distractors: [
      'No lo aprobó el Pleno, si no la Junta de Gobierno.',
      'Sino presentas la solicitud hoy, vencerá el plazo.',
      'Desconozco si no vendrá mañana, sino lo aviso.',
    ],
    explanation: '«Sino» (junto) es conjunción adversativa que contrapone dos elementos tras negación. «Si no» (separado) introduce una condición negativa.',
  },
  {
    question: '¿Qué palabra contiene un ERROR ortográfico?',
    correct: 'Preveer',
    distractors: ['Prever', 'Proveer', 'Absorber'],
    explanation: 'El verbo correcto es «prever» (ver con anticipación), no *preveer (que confunde prever con proveer).',
  },
  {
    question: 'Complete la analogía: LEY es a PARLAMENTO como SENTENCIA es a...',
    correct: 'Tribunal',
    distractors: ['Ministerio', 'Notario', 'Abogado'],
    explanation: 'Relación producto–órgano emisor: el Parlamento aprueba leyes y el Tribunal dicta sentencias.',
  },
  {
    question: 'Indique el SINÓNIMO más preciso de «SUBSANAR»:',
    correct: 'Reparar o enmendar un defecto',
    distractors: ['Anular definitivamente', 'Archivar sin trámite', 'Prorrogar un plazo'],
    explanation: 'En el procedimiento administrativo, subsanar equivale a corregir o enmendar un defecto u omisión.',
  },
  {
    question: '¿Cuál de estas palabras lleva tilde obligatoria según las reglas vigentes de la RAE?',
    correct: 'Dócil',
    distractors: ['Guion', 'Fe', 'Fue'],
    explanation: '«Dócil» es palabra llana terminada en consonante distinta de -n o -s, por lo que lleva tilde. Desde la Ortografía 2010, «guion», «fe» y «fue» son monosílabos sin tilde.',
  },
  {
    question: 'Indique el ANTÓNIMO de «TACITURNO»:',
    correct: 'Locuaz',
    distractors: ['Callado', 'Melancólico', 'Reservado'],
    explanation: '«Taciturno» significa callado o silencioso; su antónimo es «locuaz» (hablador).',
  },
  {
    question: '¿Cuál es la grafía correcta del adjetivo relativo a la voluntad libre?',
    correct: 'Espontáneo',
    distractors: ['Expontáneo', 'Espontaneo', 'Esphontáneo'],
    explanation: '«Espontáneo» se escribe con «s» inicial (es-) y lleva tilde por ser esdrújula.',
  },
  {
    question: 'Elija el uso correcto de «porqué / porque / por qué / por que»:',
    correct: 'Explique el porqué de la resolución denegatoria.',
    distractors: [
      'Explique el por qué de la resolución denegatoria.',
      'Explique el porque de la resolución denegatoria.',
      'No entiendo porque se ha inadmitido el recurso.',
    ],
    explanation: '«Porqué» (junto y con tilde) es sustantivo masculino equivalente a «motivo o causa» y suele ir precedido de artículo («el porqué»).',
  },
  {
    question: 'Indique el SINÓNIMO más preciso de «PROLIJO»:',
    correct: 'Minucioso o demasiado extenso',
    distractors: ['Breve y conciso', 'Desordenado', 'Provisional'],
    explanation: '«Prolijo» significa largo, dilatado con exceso o cuidadoso en exceso.',
  },
  {
    question: '¿Qué palabra está escrita INCORRECTAMENTE?',
    correct: 'Cónyugue',
    distractors: ['Cónyuge', 'Garage (en inglés, garaje en esp.) — no usar: Garaje', 'Injerencia'],
    explanation: 'La grafía correcta en español es «cónyuge» (con -ge, sin u).',
  },
  {
    question: '¿Qué opción respeta la concordancia correcta del verbo «haber» impersonal?',
    correct: 'Hubo numerosas solicitudes en el registro.',
    distractors: [
      'Hubieron numerosas solicitudes en el registro.',
      'Habían muchas dudas sobre el plazo.',
      'Han habido varias modificaciones presupuestarias.',
    ],
    explanation: 'Cuando «haber» indica existencia es impersonal y debe ir siempre en 3ª persona del singular («hubo», «había», «ha habido»).',
  },
  {
    question: 'Complete la analogía: ARCHIVO es a DOCUMENTO como HEMEROTECA es a...',
    correct: 'Periódico',
    distractors: ['Cuadro', 'Partitura', 'Mapa'],
    explanation: 'La hemeroteca es el lugar donde se guardan y consultan periódicos y publicaciones seriadas.',
  },
  {
    question: 'Indique el SINÓNIMO de «DEROGAR»:',
    correct: 'Dejar sin efecto una norma',
    distractors: ['Publicar en el BOE', 'Interpretar restrictivamente', 'Sancionar a un infractor'],
    explanation: 'Derogar significa dejar sin efecto o suprimir una norma jurídica vigente.',
  },
  {
    question: '¿Cuál de estas frases contiene un uso INCORRECTO de «deber / deber de»?',
    correct: 'El recurso debe de presentarse en el plazo improrrogable de un mes.',
    distractors: [
      'El funcionario debe guardar secreto sobre las materias clasificadas.',
      'Debe de haber ocurrido algún retraso en la notificación.',
      'Los interesados deben identificarse en la sede electrónica.',
    ],
    explanation: '«Deber + infinitivo» expresa obligación; «deber de + infinitivo» expresa suposición o probabilidad. Un plazo legal es obligación («debe presentarse»).',
  },
  {
    question: 'Indique el ANTÓNIMO de «VENAL»:',
    correct: 'Íntegro, incorruptible',
    distractors: ['Sobornable', 'Comercial', 'Habitual'],
    explanation: '«Venal» significa que se deja sobornar; su opuesto es íntegro o incorruptible.',
  },
  {
    question: 'Indique cuál de las siguientes palabras contiene un error ortográfico (INAP 2025):',
    correct: 'Leitmotib',
    distractors: ['Oaxaqueño', 'Sonámbulo', 'Hortícola'],
    explanation: 'La grafía correcta según la RAE es «leitmotiv» (terminada en -v).',
  },
  {
    question: 'Indique cuál de las siguientes palabras contiene un error ortográfico (INAP 2025):',
    correct: 'Livido',
    distractors: ['Oriunda', 'Ermitaño', 'Eximio'],
    explanation: 'Es esdrújula y lleva tilde obligatoria: «lívido».',
  },
  {
    question: 'Indique cuál de las siguientes palabras está CORRECTAMENTE escrita (INAP 2025):',
    correct: 'Idiosincrasia',
    distractors: ['Idiosincracia', 'Idiocincrasia', 'Idiosincrazia'],
    explanation: 'La grafía correcta es «idiosincrasia» (con -s-).',
  },
  {
    question: 'Indique el ANTÓNIMO u opuesto de «TERSO» (INAP 2025):',
    correct: 'Rugoso',
    distractors: ['Ingenioso', 'Fino', 'Dulce'],
    explanation: 'Terso significa liso y limpio; su opuesto es rugoso.',
  },
  {
    question: 'Indique el ANTÓNIMO u opuesto de «ERIAL» (INAP 2025):',
    correct: 'Vergel',
    distractors: ['Páramo', 'Desierto', 'Descampado'],
    explanation: 'Erial es terreno yermo sin cultivar; su antónimo es vergel.',
  },
  {
    question: 'Indique el ANTÓNIMO u opuesto de «PERSPICAZ» (INAP 2025):',
    correct: 'Obtuso',
    distractors: ['Sutil', 'Abusado', 'Vivo'],
    explanation: 'Perspicaz significa agudo de ingenio; su antónimo es obtuso.',
  },
  {
    question: 'Indique el SINÓNIMO o afín de «DESLAVAZADO» (INAP 2025):',
    correct: 'Insulso',
    distractors: ['Estructurado', 'Avanzado', 'Atrasado'],
    explanation: 'Deslavazado equivale a falto de vigor o gracia: insulso.',
  },
  {
    question: 'Indique el SINÓNIMO o afín de «HEREJE» (INAP 2025):',
    correct: 'Heterodoxo',
    distractors: ['Ortodoxo', 'Arrepentido', 'Penitente'],
    explanation: 'Hereje equivale a heterodoxo (disidente de la doctrina oficial).',
  },
];

// Clean up item 12 distractor text cleanly
VERBAL_BANK[12].distractors = ['Cónyuge', 'Garaje', 'Injerencia'];

function genVerbalOrtografia(): PsychotechQuestion {
  const item = pick(VERBAL_BANK);
  const { options, correctIndex } = shuffleWithCorrect(item.correct, [...item.distractors]);
  return {
    id: nextId('ps-verb'),
    category: 'verbal_ortografia',
    question: item.question,
    options,
    correctIndex,
    explanation: item.explanation,
  };
}

function genCodigosAtencion(): PsychotechQuestion {
  const mode = randInt(0, 1);

  if (mode === 0) {
    // Find the ONE code identical to the reference
    const letters = 'ABCDEFGHJKLMNPRSTUVWXYZ';
    const base =
      pick(['EXP', 'REG', 'AGE', 'SUB', 'DIR']) +
      '-' +
      randInt(10, 99) +
      letters[randInt(0, letters.length - 1)] +
      letters[randInt(0, letters.length - 1)] +
      '-' +
      randInt(100, 999) +
      letters[randInt(0, letters.length - 1)];

    const mutate = (s: string, pos: number): string => {
      const chars = s.split('');
      const ch = chars[pos];
      if (/\d/.test(ch)) {
        chars[pos] = String((Number(ch) + randInt(1, 7)) % 10);
      } else if (/[A-Z]/.test(ch)) {
        const alt = letters[(letters.indexOf(ch) + randInt(1, 5)) % letters.length];
        chars[pos] = alt;
      }
      return chars.join('');
    };

    const d1 = mutate(base, 4);
    const d2 = mutate(base, 7);
    const d3 = mutate(base, 10);
    const { options, correctIndex } = shuffleWithCorrect(base, [d1, d2, d3]);

    return {
      id: nextId('ps-cod'),
      category: 'codigos_atencion',
      question: `Indique qué código es EXACTAMENTE IDÉNTICO al expediente de referencia:`,
      context: `REFERENCIA:  ${base}`,
      options,
      correctIndex,
      explanation: `Solo "${base}" coincide carácter por carácter con la referencia. Las demás opciones alteran un dígito o letra.`,
    };
  } else {
    // Count how many times a target character/digit appears in an administrative string
    const symbols = ['7', '3', 'B', 'M', '9', 'K'];
    const target = pick(symbols);
    const pool = ['7', '1', '3', '8', 'B', 'D', 'M', 'N', '9', '6', 'K', 'X', '4', 'R'];
    let count = 0;
    const chunks: string[] = [];
    for (let g = 0; g < 6; g++) {
      let chunk = '';
      for (let c = 0; c < 4; c++) {
        const ch = Math.random() < 0.22 ? target : pick(pool);
        if (ch === target) count++;
        chunk += ch;
      }
      chunks.push(chunk);
    }
    if (count === 0) {
      chunks[0] = target + chunks[0].slice(1);
      count = 1;
    }
    const line = chunks.join('  ');
    const distractors = [
      String(Math.max(1, count - 1)),
      String(count + 1),
      String(count + 2),
    ];
    const { options, correctIndex } = shuffleWithCorrect(String(count), distractors);

    return {
      id: nextId('ps-cod'),
      category: 'codigos_atencion',
      question: `¿Cuántas veces aparece el carácter «${target}» en la siguiente cadena de registro?`,
      context: line,
      options,
      correctIndex,
      explanation: `Revisando bloque a bloque (${line}), el carácter «${target}» aparece exactamente ${count} ${count === 1 ? 'vez' : 'veces'}.`,
    };
  }
}

const ARCHIVE_SETS: string[][] = [
  ['Álvarez Serrano, Ana', 'Álvarez Serna, Carlos', 'Alvarado Soto, Lucía', 'Álvarez-Sala, Beatriz'],
  ['Castillo Moreno, Eva', 'Castaño Morales, David', 'Castellanos Mora, Iván', 'Castilla Molina, Sara'],
  ['Fernández-Vega, Luis', 'Fernández Vega, Clara', 'Fernández Valdés, Rosa', 'Ferrández Vera, Pablo'],
  ['García-Lorca, Elena', 'García López, Mateo', 'García Lozano, Nora', 'Garcés Luna, Óscar'],
  ['Martín-Sanz, Hugo', 'Martínez Sanz, Paula', 'Martín Santos, Alba', 'Martí Sánchez, Diego'],
  ['Navarro-Gil, Sofía', 'Navas Gómez, Rubén', 'Navarro Giner, Marta', 'Nava Guerrero, Joel'],
  ['Sánchez-Ruiz, Irene', 'Sánchez Rubio, Marcos', 'Sancho Ramos, Laura', 'Sáenz Robles, Víctor'],
  ['Vázquez-Pardo, Celia', 'Vázquez Pérez, Raúl', 'Valdés Prieto, Inés', 'Vargas Peña, Mario'],
];

function normalizeSpanishSort(s: string): string {
  // Spanish alphabetical order: ignore accents except Ñ (which goes between N and O), ignore hyphens/punctuation
  return s
    .toUpperCase()
    .replace(/Ñ/g, 'N~')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Z~ ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function genOrdenacionArchivo(): PsychotechQuestion {
  const baseSet = [...pick(ARCHIVE_SETS)];
  const sorted = [...baseSet].sort((a, b) =>
    normalizeSpanishSort(a).localeCompare(normalizeSpanishSort(b), 'es')
  );
  const posIdx = pick([1, 2]); // ask for 2nd or 3rd position
  const posLabel = posIdx === 1 ? 'SEGUNDO (2.º)' : 'TERCER (3.º)';
  const correct = sorted[posIdx];
  const distractors = sorted.filter((_, idx) => idx !== posIdx);
  const { options, correctIndex } = shuffleWithCorrect(correct, distractors);

  // Shuffle display list so it isn't already sorted
  const display = [...baseSet].sort(() => Math.random() - 0.5);

  return {
    id: nextId('ps-arch'),
    category: 'ordenacion_archivo',
    question: `Si ordenamos alfabéticamente estos expedientes (criterio español, letra a letra), ¿cuál ocupará el ${posLabel} lugar?`,
    context: display.map((item, i) => `${i + 1}) ${item}`).join('\n'),
    options,
    correctIndex,
    explanation: `Orden alfabético correcto: 1.º ${sorted[0]} → 2.º ${sorted[1]} → 3.º ${sorted[2]} → 4.º ${sorted[3]}. Por tanto, el ${posLabel.toLowerCase()} es "${correct}".`,
  };
}

function genEcuaciones(): PsychotechQuestion {
  const mode = randInt(0, 3);

  if (mode === 0) {
    // Nivel básico: ax + b = c  o  ax − b = c
    const x = randInt(2, 12);
    const a = randInt(2, 7);
    const b = randInt(3, 18);
    const isPlus = Math.random() > 0.5;
    const c = isPlus ? a * x + b : a * x - b;
    const eqText = isPlus ? `${a}x + ${b} = ${c}` : `${a}x − ${b} = ${c}`;
    const afterMove = isPlus ? c - b : c + b;
    const { options, correctIndex } = shuffleWithCorrect(String(x), [
      String(x + 1),
      String(Math.max(1, x - 1)),
      String(x + 2),
    ]);
    return {
      id: nextId('ps-eq'),
      category: 'ecuaciones',
      question: `Halla el valor de x en la siguiente ecuación de 1.er grado:\n${eqText}`,
      options,
      correctIndex,
      explanation:
        `Paso 1 (Dejar el término con x solo): el ${b} pasa al otro lado ${isPlus ? 'restando' : 'sumando'} → ${a}x = ${c} ${isPlus ? '−' : '+'} ${b} → ${a}x = ${afterMove}.\n` +
        `Paso 2 (Despejar x): el ${a} que multiplica pasa dividiendo → x = ${afterMove} / ${a} = ${x}.\n` +
        `Comprobación: ${a}×${x} ${isPlus ? '+' : '−'} ${b} = ${c} ✓`,
    };
  }

  if (mode === 1) {
    // x en ambos lados: ax − b = cx + d
    const x = randInt(2, 10);
    const c = randInt(2, 5);
    const diff = randInt(2, 5);
    const a = c + diff;
    const b = randInt(2, 12);
    const d = a * x - b - c * x;
    const rhs = d === 0 ? `${c}x` : d > 0 ? `${c}x + ${d}` : `${c}x − ${Math.abs(d)}`;
    const numTotal = d + b;
    const { options, correctIndex } = shuffleWithCorrect(String(x), [
      String(x + 1),
      String(Math.max(1, x - 1)),
      String(x + 3),
    ]);
    return {
      id: nextId('ps-eq'),
      category: 'ecuaciones',
      question: `Halla el valor de x en la siguiente ecuación de 1.er grado:\n${a}x − ${b} = ${rhs}`,
      options,
      correctIndex,
      explanation:
        `Paso 1 (Agrupar las x a la izquierda y los números a la derecha): ${c}x pasa restando y −${b} pasa sumando → ${a}x − ${c}x = ${d} + ${b}.\n` +
        `Paso 2 (Operar en cada lado): ${diff}x = ${numTotal}.\n` +
        `Paso 3 (Despejar x): x = ${numTotal} / ${diff} = ${x}.\n` +
        `Comprobación: ${a}×${x} − ${b} = ${a * x - b} y en el otro lado ${c}×${x} ${d >= 0 ? '+' : '−'} ${Math.abs(d)} = ${c * x + d} ✓`,
    };
  }

  if (mode === 2) {
    // Con paréntesis: a(bx − c) = dx + e
    const x = randInt(2, 9);
    const a = randInt(2, 5);
    const b = randInt(2, 4);
    const c = randInt(1, 6);
    const d = randInt(1, a * b - 2);
    const e = a * (b * x - c) - d * x;
    const rhs = e === 0 ? `${d}x` : e > 0 ? `${d}x + ${e}` : `${d}x − ${Math.abs(e)}`;
    const ab = a * b;
    const ac = a * c;
    const coefX = ab - d;
    const numRight = ac + e;
    const { options, correctIndex } = shuffleWithCorrect(String(x), [
      String(x + 1),
      String(Math.max(1, x - 1)),
      String(x + 2),
    ]);
    return {
      id: nextId('ps-eq'),
      category: 'ecuaciones',
      question: `Halla el valor de x en la siguiente ecuación de 1.er grado:\n${a}(${b}x − ${c}) = ${rhs}`,
      options,
      correctIndex,
      explanation:
        `Paso 1 (Quitar el paréntesis multiplicando ${a} por cada término de dentro): ${a}×${b}x − ${a}×${c} = ${rhs} → ${ab}x − ${ac} = ${rhs}.\n` +
        `Paso 2 (Agrupar x a un lado y números al otro): ${ab}x − ${d}x = ${e} + ${ac} → ${coefX}x = ${numRight}.\n` +
        `Paso 3 (Despejar x): x = ${numRight} / ${coefX} = ${x}.\n` +
        `Comprobación: ${a}(${b}×${x} − ${c}) = ${a * (b * x - c)} ✓`,
    };
  }

  // Con denominador sencillo: (x + a) / b = c  o  k − ax = b(x − c)
  if (Math.random() > 0.5) {
    const b = randInt(2, 6);
    const c = randInt(3, 9);
    const a = randInt(2, 10);
    const x = b * c - a;
    if (x >= 2) {
      const { options, correctIndex } = shuffleWithCorrect(String(x), [
        String(x + b),
        String(Math.max(1, x - 2)),
        String(b * c + a),
      ]);
      return {
        id: nextId('ps-eq'),
        category: 'ecuaciones',
        question: `Halla el valor de x en la siguiente ecuación con fracción:\n(x + ${a}) / ${b} = ${c}`,
        options,
        correctIndex,
        explanation:
          `Paso 1 (Quitar el denominador): el ${b} que está dividiendo pasa al otro lado multiplicando → x + ${a} = ${c} × ${b} → x + ${a} = ${b * c}.\n` +
          `Paso 2 (Despejar x): el +${a} pasa restando → x = ${b * c} − ${a} = ${x}.\n` +
          `Comprobación: (${x} + ${a}) / ${b} = ${x + a} / ${b} = ${c} ✓`,
      };
    }
  }

  // k - ax = b(x - c) with clean integer solution x
  const x = randInt(2, 8);
  const a = randInt(3, 9);
  const b = randInt(2, 5);
  const c = randInt(1, 6);
  const k = b * (x - c) + a * x;
  const { options, correctIndex } = shuffleWithCorrect(String(x), [
    String(x - 1),
    String(x + 1),
    String(x + 3),
  ]);
  return {
    id: nextId('ps-eq'),
    category: 'ecuaciones',
    question: `Halla el valor de x en la siguiente ecuación de 1.er grado:\n${k} − ${a}x = ${b}(x − ${c})`,
    options,
    correctIndex,
    explanation:
      `Paso 1 (Quitar paréntesis): ${k} − ${a}x = ${b}x − ${b * c}.\n` +
      `Paso 2 (Llevar las x a la derecha para que queden positivas y los números a la izquierda): ${k} + ${b * c} = ${b}x + ${a}x → ${k + b * c} = ${a + b}x.\n` +
      `Paso 3 (Despejar x): x = ${k + b * c} / ${a + b} = ${x}.\n` +
      `Comprobación: ${k} − ${a}×${x} = ${k - a * x} y ${b}(${x} − ${c}) = ${b * (x - c)} ✓`,
  };
}

function genTablasDatos(): PsychotechQuestion {
  // 25% of the time serve one of the real INAP 2025 tables; 75% generate a brand-new procedural admin table!
  if (Math.random() < 0.25) {
    const officialTableItems = OFFICIAL_EXAM_2025_MODELO_A.filter((item) => item.tableData);
    const picked = pick(officialTableItems);
    return {
      id: nextId('ps-tab'),
      category: 'tablas_datos',
      question: picked.question,
      tableData: picked.tableData,
      options: picked.options,
      correctIndex: picked.correctIndex,
      explanation: picked.explanation,
    };
  }

  const offices = ['Madrid', 'Valencia', 'Sevilla', 'Bilbao'];
  const depts = ['Registro', 'Personal', 'Hacienda', 'Contratación'];
  const years = [2023, 2024, 2025, 2026];

  // Build 8 rows ensuring each office & dept appears 2 times cleanly
  const officePool = [...offices, ...offices].sort(() => Math.random() - 0.5);
  const deptPool = [...depts, ...depts].sort(() => Math.random() - 0.5);

  interface AdminRow {
    code: string;
    office: string;
    dept: string;
    year: number;
    expedientes: number;
    resueltos: number;
    coste: number;
  }

  const rows: AdminRow[] = Array.from({ length: 8 }, (_, i) => {
    const exp = randInt(40, 140);
    const res = randInt(Math.round(exp * 0.4), exp - 5);
    const coste = randInt(120, 480) * 5; // multiples of 5 €
    return {
      code: `EXP-${260 + i * 7}`,
      office: officePool[i],
      dept: deptPool[i],
      year: pick(years),
      expedientes: exp,
      resueltos: res,
      coste,
    };
  });

  const tableData = {
    title: 'Tabla «Gestión de Expedientes AGE» (Generada)',
    headers: ['Código', 'Oficina', 'Departamento', 'Año', 'Expedientes', 'Resueltos', 'Coste (€)'],
    rows: rows.map((r) => [
      r.code,
      r.office,
      r.dept,
      String(r.year),
      String(r.expedientes),
      String(r.resueltos),
      `${r.coste.toLocaleString('es-ES')} €`,
    ]),
  };

  const qType = randInt(0, 2);

  if (qType === 0) {
    // Which office accumulated the highest total expedientes?
    const totals: Record<string, number> = {};
    offices.forEach((o) => {
      totals[o] = rows.filter((r) => r.office === o).reduce((s, r) => s + r.expedientes, 0);
    });
    // Ensure a unique maximum
    const sorted = [...offices].sort((a, b) => totals[b] - totals[a]);
    if (totals[sorted[0]] === totals[sorted[1]]) {
      const targetRow = rows.find((r) => r.office === sorted[0])!;
      targetRow.expedientes += 15;
      totals[sorted[0]] += 15;
      tableData.rows = rows.map((r) => [
        r.code, r.office, r.dept, String(r.year), String(r.expedientes), String(r.resueltos), `${r.coste.toLocaleString('es-ES')} €`,
      ]);
    }
    const winner = sorted[0];
    const { options, correctIndex } = shuffleWithCorrect(
      winner,
      offices.filter((o) => o !== winner)
    );
    const breakdown = offices.map((o) => `${o}: ${totals[o]}`).join(' · ');
    return {
      id: nextId('ps-tab'),
      category: 'tablas_datos',
      question: 'Según la tabla Gestión de Expedientes AGE: ¿Cuál de las siguientes oficinas acumula un MAYOR número total de expedientes?',
      tableData,
      options,
      correctIndex,
      explanation: `Sumando expedientes por oficina: ${breakdown}. La mayor es ${winner} (${totals[winner]}).`,
    };
  } else if (qType === 1) {
    // Which department has the highest average cost (€)?
    const avgs: Record<string, number> = {};
    depts.forEach((d) => {
      const list = rows.filter((r) => r.dept === d);
      avgs[d] = list.reduce((s, r) => s + r.coste, 0) / list.length;
    });
    const sorted = [...depts].sort((a, b) => avgs[b] - avgs[a]);
    if (avgs[sorted[0]] === avgs[sorted[1]]) {
      const targetRow = rows.find((r) => r.dept === sorted[0])!;
      targetRow.coste += 100;
      avgs[sorted[0]] += 50;
      tableData.rows = rows.map((r) => [
        r.code, r.office, r.dept, String(r.year), String(r.expedientes), String(r.resueltos), `${r.coste.toLocaleString('es-ES')} €`,
      ]);
    }
    const winner = sorted[0];
    const { options, correctIndex } = shuffleWithCorrect(
      winner,
      depts.filter((d) => d !== winner)
    );
    const breakdown = depts.map((d) => `${d}: ${avgs[d].toFixed(1)} €`).join(' · ');
    return {
      id: nextId('ps-tab'),
      category: 'tablas_datos',
      question: 'Según la tabla Gestión de Expedientes AGE: ¿Qué departamento presenta una MEDIA MAYOR de coste en euros?',
      tableData,
      options,
      correctIndex,
      explanation: `Media de coste por departamento (2 registros cada uno): ${breakdown}. El mayor es ${winner}.`,
    };
  } else {
    // Percentage of total expedientes belonging to a specific office
    const targetOffice = pick(offices);
    const totalExp = rows.reduce((s, r) => s + r.expedientes, 0);
    const officeExp = rows.filter((r) => r.office === targetOffice).reduce((s, r) => s + r.expedientes, 0);
    const pct = (officeExp / totalExp) * 100;
    const fmt = (n: number) => `${n.toFixed(2).replace('.', ',')} %`;
    const correctStr = fmt(pct);
    const { options, correctIndex } = shuffleWithCorrect(correctStr, [
      fmt(pct + 1.45),
      fmt(Math.max(1, pct - 1.35)),
      fmt(pct + 2.8),
    ]);
    return {
      id: nextId('ps-tab'),
      category: 'tablas_datos',
      question: `Según la tabla Gestión de Expedientes AGE: ¿Qué porcentaje del total de expedientes corresponde a la oficina de ${targetOffice}?`,
      tableData,
      options,
      correctIndex,
      explanation: `Total de expedientes = ${totalExp}. Oficina ${targetOffice} = ${officeExp}. Porcentaje: (${officeExp} / ${totalExp}) × 100 = ${correctStr}.`,
    };
  }
}

export function generatePsychotechQuestion(category?: PsychotechCategory): PsychotechQuestion {
  const cat =
    category ??
    pick<PsychotechCategory>([
      'series_numericas',
      'series_alfabeticas',
      'calculo',
      'ecuaciones',
      'tablas_datos',
      'verbal_ortografia',
      'codigos_atencion',
      'ordenacion_archivo',
    ]);

  switch (cat) {
    case 'series_numericas':
      return genSeriesNumericas();
    case 'series_alfabeticas':
      return genSeriesAlfabeticas();
    case 'calculo':
      return genCalculo();
    case 'ecuaciones':
      return genEcuaciones();
    case 'tablas_datos':
      return genTablasDatos();
    case 'verbal_ortografia':
      return genVerbalOrtografia();
    case 'codigos_atencion':
      return genCodigosAtencion();
    case 'ordenacion_archivo':
      return genOrdenacionArchivo();
  }
}

export function generatePsychotechBatch(
  count: number,
  category?: PsychotechCategory
): PsychotechQuestion[] {
  const categories: PsychotechCategory[] = [
    'verbal_ortografia',
    'calculo',
    'series_numericas',
    'ecuaciones',
    'tablas_datos',
    'series_alfabeticas',
    'codigos_atencion',
    'ordenacion_archivo',
  ];
  const list: PsychotechQuestion[] = [];
  const usedPrompts = new Set<string>();

  for (let i = 0; i < count; i++) {
    const cat = category ?? categories[i % categories.length];
    let q = generatePsychotechQuestion(cat);
    let attempts = 0;
    while (usedPrompts.has(q.question) && attempts < 10) {
      q = generatePsychotechQuestion(cat);
      attempts++;
    }
    usedPrompts.add(q.question);
    list.push(q);
  }
  return list;
}
