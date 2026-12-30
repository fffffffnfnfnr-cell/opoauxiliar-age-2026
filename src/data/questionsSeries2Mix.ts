import { Question } from '../types';

export const QUESTIONS_SERIES2_MIX: Question[] = [
  // ================= B1-T15: El Presupuesto del Estado (20 preguntas nuevas) =================
  {
    id: 'qs2-b1t15-01',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Principios',
    question:
      'En el ámbito de la Ley General Presupuestaria (Ley 47/2003), ¿cuáles son las tres vertientes que integran el principio de especialidad presupuestaria de los créditos?',
    options: [
      'Especialidad orgánica, especialidad territorial y especialidad funcional por servicios públicos.',
      'Especialidad cualitativa, especialidad cuantitativa y especialidad temporal del crédito.',
      'Especialidad financiera, especialidad tributaria y especialidad patrimonial del sector público.',
      'Especialidad limitativa, especialidad estimativa y especialidad prorrogable de la deuda.',
    ],
    correctIndex: 1,
    explanation:
      'Arts. 27, 42, 46 y 49 LGP: El principio de especialidad implica que los créditos solo pueden destinarse a la finalidad específica autorizada (cualitativa), sin superar su importe (cuantitativa) y dentro del ejercicio presupuestario correspondiente (temporal).',
  },
  {
    id: 'qs2-b1t15-02',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LOEPSF',
    question:
      'Según el artículo 12 de la Ley Orgánica 2/2012 (LOEPSF), la «regla de gasto» establece que la variación del gasto computable de las Administraciones Públicas no podrá superar:',
    options: [
      'El incremento interanual del Índice de Precios de Consumo armonizado publicado por el INE.',
      'El porcentaje máximo fijo del 2 % anual aprobado en el Presupuesto de la Unión Europea.',
      'La tasa de referencia de crecimiento del PIB a medio plazo de la economía española.',
      'La tasa de variación de la recaudación tributaria neta del ejercicio inmediato anterior.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 12.1 LOEPSF (LO 2/2012): La variación del gasto computable de la Administración Central, CCAA y Corporaciones Locales no podrá superar la tasa de referencia de crecimiento del PIB de medio plazo de la economía española.',
  },
  {
    id: 'qs2-b1t15-03',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'CE art. 135',
    question:
      'Conforme al artículo 135.4 de la Constitución Española, los límites de déficit estructural y volumen de deuda pública solo podrán superarse ante catástrofes naturales, recesión económica o emergencia extraordinaria apreciadas por:',
    options: [
      'La mayoría absoluta de los miembros del Congreso de los Diputados.',
      'El Consejo de Ministros mediante Real Decreto-ley convalidado por el Senado.',
      'La Comisión Europea a propuesta conjunta del Banco de España y de la AIReF.',
      'La mayoría de tres quintos de cada una de las Cámaras de las Cortes Generales.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 135.4 CE: Los límites solo pueden superarse ante catástrofes naturales, recesión económica o situaciones de emergencia extraordinaria que escapen al control del Estado y perjudiquen considerablemente la situación financiera o sostenibilidad, apreciadas por mayoría absoluta de los miembros del Congreso.',
  },
  {
    id: 'qs2-b1t15-04',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'CE art. 134',
    question:
      'De acuerdo con el artículo 134.5 de la Constitución Española, aprobados los Presupuestos Generales del Estado, ¿quién podrá presentar proyectos de ley que impliquen aumento del gasto público o disminución de ingresos en el mismo ejercicio?',
    options: [
      'Cualquier grupo parlamentario del Congreso o del Senado.',
      'Las Asambleas Legislativas de las Comunidades Autónomas.',
      'La Mesa del Congreso previo dictamen del Tribunal de Cuentas.',
      'El Gobierno de la Nación.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 134.5 CE: «Aprobados los Presupuestos Generales del Estado, el Gobierno podrá presentar proyectos de ley que impliquen aumento del gasto público o disminución de los ingresos correspondientes al mismo ejercicio presupuestario».',
  },
  {
    id: 'qs2-b1t15-05',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Estructura',
    question:
      'En la clasificación económica del estado de gastos de los Presupuestos Generales del Estado (art. 40.2 LGP), ¿a qué conceptos corresponden respectivamente los Capítulos 3 y 4?',
    options: [
      'Capítulo 3: Transferencias corrientes; Capítulo 4: Fondo de Contingencia.',
      'Capítulo 3: Gastos corrientes en bienes y servicios; Capítulo 4: Inversiones reales.',
      'Capítulo 3: Activos financieros; Capítulo 4: Pasivos financieros.',
      'Capítulo 3: Gastos financieros; Capítulo 4: Transferencias corrientes.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 40.2 LGP: Dentro de las operaciones corrientes del presupuesto de gastos, el Cap. 1 son Gastos de personal, Cap. 2 Gastos corrientes en bienes y servicios, Cap. 3 Gastos financieros y Cap. 4 Transferencias corrientes (más Cap. 5 Fondo de Contingencia).',
  },
  {
    id: 'qs2-b1t15-06',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Ingresos',
    question:
      'En la clasificación económica del estado de ingresos de los Presupuestos Generales del Estado (art. 41 LGP), ¿en qué capítulos figuran respectivamente impuestos directos y cotizaciones, impuestos indirectos y tasas/precios públicos?',
    options: [
      'Capítulos 1, 2 y 3, respectivamente.',
      'Capítulos 1, 2 y 5, respectivamente.',
      'Capítulos 2, 3 y 4, respectivamente.',
      'Capítulos 3, 4 y 5, respectivamente.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 41 LGP: En ingresos corrientes, Cap. 1 = Impuestos directos y cotizaciones sociales; Cap. 2 = Impuestos indirectos; Cap. 3 = Tasas, precios públicos y otros ingresos; Cap. 4 = Transferencias corrientes; Cap. 5 = Ingresos patrimoniales.',
  },
  {
    id: 'qs2-b1t15-07',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Modificaciones',
    question:
      'Según el artículo 55 de la Ley General Presupuestaria, cuando haya de realizarse un gasto inaplazable hasta el ejercicio siguiente y el crédito consignado resulte insuficiente y no ampliable, ¿qué modificación presupuestaria procede?',
    options: [
      'Un crédito extraordinario con cargo a remanentes de ejercicios cerrados.',
      'Un suplemento de crédito para dotar el importe adicional necesario.',
      'Una incorporación de crédito acordada por el Subsecretario del ramo.',
      'Una ampliación de crédito de carácter automático por orden de la IGAE.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 55.1 LGP: Cuando no existe crédito adecuado se tramita un crédito extraordinario; cuando el crédito SÍ existe pero resulta insuficiente y no es ampliable, procede tramitar un suplemento de crédito.',
  },
  {
    id: 'qs2-b1t15-08',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Modificaciones',
    question:
      'De acuerdo con el artículo 58 de la Ley General Presupuestaria, ¿en cuál de los siguientes supuestos pueden incorporarse al ejercicio siguiente los remanentes de crédito del ejercicio anterior?',
    options: [
      'En cualquier capítulo de gastos corrientes cuando lo autorice libremente cada Subsecretario del Ministerio.',
      'En todos los créditos del Capítulo 1 no ejecutados por plazas vacantes durante el año presupuestario.',
      'Cuando lo disponga una norma legal o procedan de créditos extraordinarios o suplementos del último mes.',
      'Automáticamente en todos los programas de inversiones reales sin necesidad de autorización ni norma previa.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 58 LGP: Solo cabe incorporar remanentes en los supuestos tasados por la ley, entre ellos cuando así lo disponga una norma de rango legal o los procedentes de créditos extraordinarios y suplementos concedidos en el último mes del ejercicio anterior (y los derivados de generaciones de los apartados a y e del art. 53.2).',
  },
  {
    id: 'qs2-b1t15-09',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Competencias',
    question:
      'Conforme al artículo 63.1 de la Ley General Presupuestaria, ¿qué modificaciones presupuestarias pueden autorizar directamente los titulares de los Departamentos ministeriales dentro de su presupuesto?',
    options: [
      'Cualquier transferencia entre distintas secciones ministeriales que no altere el techo global del Estado.',
      'Los créditos extraordinarios y suplementos financiados mediante baja en el Fondo de Contingencia.',
      'Transferencias entre créditos de un mismo programa o servicio que no afecten a personal ni a límites legales.',
      'Todas las ampliaciones de crédito de su Ministerio, incluidas las financiadas con baja en deuda pública.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 63.1 LGP: Los Ministros pueden autorizar transferencias entre créditos de un mismo programa o entre programas de un mismo servicio que no afecten a gastos de personal (salvo excepciones), ni a créditos extraordinarios/suplementos, ni incumplan los límites del art. 52 (como minorar operaciones de capital para gastos corrientes).',
  },
  {
    id: 'qs2-b1t15-10',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Contingencia',
    question:
      'Según el artículo 50 de la Ley General Presupuestaria, ¿qué órgano autoriza la aplicación del Fondo de Contingencia de ejecución presupuestaria y qué necesidades financia?',
    options: [
      'El Consejo de Ministros a propuesta de Hacienda, solo para necesidades no discrecionales y no previstas.',
      'El Ministro de Hacienda mediante orden ministerial, para cualquier gasto previsto o no previsto en el año.',
      'Las Cortes Generales por mayoría simple, exclusivamente para amortizar intereses de la deuda pública.',
      'La Intervención General del Estado, para reponer anticipos de caja fija agotados en los Ministerios.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 50 LGP: El Fondo de Contingencia (2% de operaciones no financieras) se destina únicamente a necesidades de carácter no discrecional y no previstas en el presupuesto inicial, y su aplicación la aprueba el Consejo de Ministros a propuesta del Ministro de Hacienda.',
  },
  {
    id: 'qs2-b1t15-11',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Fases gasto',
    question:
      'En la ejecución del presupuesto de gastos del Estado (art. 73.2 LGP), ¿en qué consiste la fase de Aprobación o Autorización del gasto (fase A)?',
    options: [
      'En declarar exigible un crédito contra la Hacienda Pública previa acreditación de la prestación realizada.',
      'En reservar crédito para un gasto por cuantía cierta o aproximada, sin implicar aún relación con terceros.',
      'En acordar con un tercero externo la realización de un gasto determinado con relevancia jurídica vinculante.',
      'En ordenar materialmente la transferencia bancaria de fondos desde la Dirección General del Tesoro.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 73.2 LGP: La aprobación (autorización, fase A) inicia el procedimiento de ejecución del gasto reservando la totalidad o parte de un crédito por cuantía cierta o aproximada, pero todavía es un acto interno que NO implica relación con terceros externos.',
  },
  {
    id: 'qs2-b1t15-12',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Fases gasto',
    question:
      'Conforme al artículo 73.4 de la Ley General Presupuestaria, el acto por el que se declara la existencia de un crédito exigible contra la Hacienda Pública estatal previa acreditación de la prestación corresponde a la fase de:',
    options: [
      'Aprobación o autorización del gasto (fase A).',
      'Disposición o compromiso del gasto (fase D).',
      'Ordenación material del pago (fase P).',
      'Reconocimiento de la obligación (fase O).',
    ],
    correctIndex: 3,
    explanation:
      'Art. 73.4 LGP: El reconocimiento de la obligación (fase O) declara la existencia de un crédito exigible contra la Hacienda Pública estatal o la Seguridad Social, tras acreditarse documentalmente la realización de la prestación (regla del «servicio hecho»).',
  },
  {
    id: 'qs2-b1t15-13',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Contabilidad',
    question:
      'En la gestión contable del presupuesto de gastos del Estado, ¿qué reflejan respectivamente un documento acumulado «ADO»/«ADOK» y un documento con barra invertida o barrado (como «A/»)?',
    options: [
      '«ADO»/«ADOK» acumula fases sucesivas en un acto (K = propuesta de pago) y el barrado registra una anulación.',
      '«ADO» registra únicamente ingresos tributarios liquidados y el documento barrado indica pago en divisas.',
      '«ADO» refleja una retención de crédito para transferencias y el barrado se reserva a gastos plurianuales.',
      '«ADO» equivale a un anticipo de tesorería del Gobierno y el barrado corresponde a remanentes incorporados.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 73.6 LGP y normativa contable (IGAE): Cuando la naturaleza de la operación lo permite pueden acumularse varias fases en un solo acto (AD, ADO, ADOK, siendo K la propuesta de pago); los documentos barrados (A/, D/, O/, AD/) registran anulaciones de fases previas.',
  },
  {
    id: 'qs2-b1t15-14',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Pagos',
    question:
      'De acuerdo con el artículo 79 de la Ley General Presupuestaria, cuando se expiden órdenes de «pagos a justificar», ¿qué plazo general tienen los perceptores para rendir cuenta justificativa?',
    options: [
      'Un mes con carácter general y tres meses en el extranjero.',
      'Seis meses con carácter general y un año para gastos corrientes.',
      'Tres meses con carácter general y seis en expropiaciones o en el extranjero.',
      'Hasta el 31 de diciembre del ejercicio presupuestario inmediato posterior.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 79.4 LGP: Los perceptores de pagos a justificar deben rendir cuenta en el plazo de 3 meses con carácter general (6 meses en expropiaciones y pagos en el extranjero), ampliables excepcionalmente a 6 y 12 meses respectivamente.',
  },
  {
    id: 'qs2-b1t15-15',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Caja fija',
    question:
      'Según el artículo 78 de la Ley General Presupuestaria, ¿qué naturaleza tienen los «anticipos de caja fija» y a qué capítulo presupuestario se aplican los gastos atendidos con ellos?',
    options: [
      'Son créditos extraordinarios de carácter anual destinados a grandes inversiones reales del Capítulo 6.',
      'Son provisiones extrapresupuestarias y permanentes para gastos periódicos o repetitivos del Capítulo 2.',
      'Son préstamos a corto plazo del Banco de España para cubrir desfases transitorios del Capítulo 3.',
      'Son transferencias corrientes del Capítulo 4 libradas sin justificación posterior a las Comunidades Autónomas.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 78 LGP: Los anticipos de caja fija son provisiones de fondos extrapresupuestarias y permanentes para pagar gastos periódicos o repetitivos del Capítulo 2 (dietas, locomoción, material no inventariable, conservación, etc.), con límite global del 7% del Cap. 2.',
  },
  {
    id: 'qs2-b1t15-16',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Prescripción',
    question:
      'Conforme a los artículos 15 y 25 de la Ley General Presupuestaria, ¿cuál es el plazo general de prescripción tanto de los derechos de naturaleza pública como de las obligaciones de la Hacienda Pública estatal?',
    options: [
      'Dos años desde la fecha del devengo o reconocimiento.',
      'Tres años para los derechos y cinco años para las obligaciones.',
      'Cinco años con carácter general para ambos supuestos.',
      'Cuatro años para ambos supuestos.',
    ],
    correctIndex: 3,
    explanation:
      'Arts. 15.1 y 25.1 LGP: Prescriben a los 4 años tanto el derecho de la Hacienda Pública estatal a reconocer/liquidar y cobrar créditos públicos como el derecho al reconocimiento o liquidación y al pago de obligaciones ya reconocidas.',
  },
  {
    id: 'qs2-b1t15-17',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Cuenta General',
    question:
      'Según el artículo 131 de la Ley General Presupuestaria, ¿qué órgano forma la Cuenta General del Estado y antes de qué fecha debe elevarla al Gobierno para su remisión al Tribunal de Cuentas?',
    options: [
      'La Intervención General de la Administración del Estado, antes del 31 de octubre del año siguiente.',
      'La Dirección General de Presupuestos, antes del 1 de mayo del año siguiente al cierre.',
      'La Secretaría de Estado de Hacienda, antes del 31 de marzo del ejercicio inmediato posterior.',
      'El propio Tribunal de Cuentas, antes del 1 de octubre del año siguiente al cierre contable.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 131 LGP: La Cuenta General del Estado se forma por la IGAE y se eleva al Gobierno para su remisión al Tribunal de Cuentas antes del día 31 de octubre del año siguiente al que se refiera.',
  },
  {
    id: 'qs2-b1t15-18',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Principios',
    question:
      'El artículo 27.4 de la Ley General Presupuestaria consagra el principio de «presupuesto bruto», el cual determina que:',
    options: [
      'El proyecto de Ley de Presupuestos se aprobará en cifras redondeadas a millones de euros.',
      'Derechos liquidados y obligaciones reconocidas se aplican por su importe íntegro, sin compensarse entre sí.',
      'Los ingresos tributarios de cada Ministerio financiarán exclusivamente los gastos de ese departamento.',
      'Los créditos no gastados a 31 de diciembre pasan automáticamente al presupuesto del ejercicio siguiente.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 27.4 LGP (principio de presupuesto bruto): Derechos y obligaciones se aplican por su importe íntegro, quedando prohibido atender obligaciones mediante minoración de los derechos a liquidar o ya ingresados (salvo devoluciones de ingresos indebidos).',
  },
  {
    id: 'qs2-b1t15-19',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · Sector público',
    question:
      'A efectos de la Ley General Presupuestaria (art. 3 LGP), ¿en qué tres sectores se clasifica el sector público estatal?',
    options: [
      'Sector público central, sector público autonómico y sector público local.',
      'Sector público legislativo, sector público ejecutivo y sector público judicial.',
      'Sector público administrativo, sector público empresarial y sector público fundacional.',
      'Sector público tributario, sector público presupuestario y sector público financiero.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 3 LGP: El sector público estatal se divide en sector público administrativo (presupuestos limitativos), sector público empresarial y sector público fundacional (estos dos últimos con presupuestos estimativos de explotación y capital).',
  },
  {
    id: 'qs2-b1t15-20',
    topicId: 'B1-T15',
    block: 'B1',
    tag: 'LGP · IGAE',
    question:
      'Respecto a la Intervención General de la Administración del Estado (IGAE) y sus modalidades de control interno (arts. 140–162 LGP), señale la afirmación correcta:',
    options: [
      'Depende orgánicamente del Tribunal de Cuentas y sustituye a este en la fiscalización externa parlamentaria.',
      'La función interventora se ejerce únicamente a posteriori una vez que el gasto ha sido abonado materialmente.',
      'El control financiero permanente y la auditoría pública solo pueden aplicarse a sociedades mercantiles privadas.',
      'La función interventora controla previamente la legalidad de los actos y el control financiero o auditoría actúa de forma continua o posterior.',
    ],
    correctIndex: 3,
    explanation:
      'Arts. 140, 148, 157 y 162 LGP: La IGAE (órgano de control interno adscrito al Ministerio de Hacienda) ejerce la función interventora (control previo de legalidad antes de dictarse los actos) y, de forma continua o posterior, el control financiero permanente y la auditoría pública.',
  },

  // ================= B1-T16: Políticas de Igualdad, LGTBI, Discapacidad y Dependencia (20 preguntas nuevas) =================
  {
    id: 'qs2-b1t16-01',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'LO 3/2007',
    question:
      'Según el artículo 6.2 de la Ley Orgánica 3/2007, para la igualdad efectiva de mujeres y hombres, existe «discriminación indirecta por razón de sexo» cuando:',
    options: [
      'Una persona es tratada de forma menos favorable que otra en situación comparable explícitamente por su sexo.',
      'Una disposición, criterio o práctica aparentemente neutros coloca a personas de un sexo en desventaja particular sin justificación objetiva.',
      'Se condiciona el acceso a un puesto de trabajo al consentimiento de conductas de naturaleza sexual en el empleo.',
      'Un poder público aprueba una acción positiva temporal y proporcionada para corregir una desigualdad de hecho.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 6.2 LO 3/2007: La discriminación indirecta concurre cuando una disposición, criterio o práctica aparentemente neutros coloca a personas de un sexo en desventaja particular, salvo justificación objetiva en finalidad legítima con medios adecuados y necesarios.',
  },
  {
    id: 'qs2-b1t16-02',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'LO 3/2007',
    question:
      'De acuerdo con el artículo 11 de la LO 3/2007, las medidas específicas en favor de las mujeres para corregir situaciones patentes de desigualdad de hecho se denominan «acciones positivas» y habrán de ser:',
    options: [
      'Permanentes e indefinidas en el tiempo con independencia de que desaparezca la situación de desigualdad.',
      'Exclusivas del sector privado y prohibidas en el acceso al empleo público y en la provisión de puestos.',
      'Razonables y proporcionadas al objetivo perseguido, aplicables mientras subsistan dichas situaciones.',
      'Aprobadas siempre mediante Ley Orgánica por las Cortes Generales previo dictamen del Tribunal Constitucional.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 11.1 LO 3/2007: Las acciones positivas serán aplicables en tanto subsistan las situaciones patentes de desigualdad de hecho y habrán de ser razonables y proporcionadas en relación con el objetivo perseguido.',
  },
  {
    id: 'qs2-b1t16-03',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'LO 3/2007',
    question:
      'Conforme al artículo 19 de la LO 3/2007, ¿qué iniciativas deben incorporar obligatoriamente un «informe sobre su impacto por razón de género»?',
    options: [
      'Los proyectos de disposiciones de carácter general y los planes de especial relevancia sometidos al Consejo de Ministros.',
      'Únicamente los proyectos de Ley Orgánica relativos a derechos fundamentales y libertades públicas de la Sección 1ª.',
      'Exclusivamente las convocatorias de procesos selectivos del personal laboral temporal de la Administración del Estado.',
      'Todas las resoluciones administrativas singulares dictadas por los Directores Generales de los Ministerios.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 19 LO 3/2007: Los proyectos de disposiciones de carácter general y los planes de especial relevancia económica, social, cultural y artística que se sometan a la aprobación del Consejo de Ministros deberán incorporar un informe sobre su impacto por razón de género.',
  },
  {
    id: 'qs2-b1t16-04',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'LO 3/2007',
    question:
      'Según el artículo 77 de la LO 3/2007, ¿dónde se establecen las «Unidades de Igualdad» en el ámbito de la Administración General del Estado?',
    options: [
      'Únicamente en el Ministerio de Igualdad y en el Ministerio de la Presidencia y Justicia.',
      'En cada una de las Subdelegaciones del Gobierno de provincias de más de 250.000 habitantes.',
      'Exclusivamente en el Instituto de las Mujeres como organismo autónomo independiente del Gobierno.',
      'En todos los Ministerios, encomendando dichas funciones a uno de sus órganos directivos.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 77 LO 3/2007: En todos los Ministerios se encomendará a uno de sus órganos directivos el desarrollo de las funciones de Unidad de Igualdad en el ámbito de las materias de competencia del departamento.',
  },
  {
    id: 'qs2-b1t16-05',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'LO 3/2007 · Paridad',
    question:
      'Conforme a la Disposición Adicional Primera de la LO 3/2007 (y el criterio de representación paritaria consolidado por la LO 2/2024), ¿qué porcentajes definen una «presencia o composición equilibrada»?',
    options: [
      'Que las personas de cada sexo representen exactamente el 50 % sin ningún margen de variación.',
      'Que el sexo infrarrepresentado alcance al menos el 30 % y nunca supere el 70 %.',
      'Que las mujeres representen siempre al menos el 55 % en los órganos colegiados estatales.',
      'Que las personas de cada sexo no superen el 60 % ni sean menos del 40 %.',
    ],
    correctIndex: 3,
    explanation:
      'DA 1ª LO 3/2007 y LO 2/2024: Se entiende por composición o presencia equilibrada aquella en la que las personas de cada sexo no superen el 60% ni sean menos del 40%.',
  },
  {
    id: 'qs2-b1t16-06',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'Ley 15/2022',
    question:
      'De acuerdo con el artículo 6.2 de la Ley 15/2022, integral para la igualdad de trato y la no discriminación, ¿en qué consiste la «discriminación por asociación»?',
    options: [
      'En el trato discriminatorio sufrido por una persona debido a su relación con otra en quien concurre una causa protegida.',
      'En la discriminación basada en una apreciación incorrecta acerca de las características de la persona afectada.',
      'En la acumulación simultánea de dos o más causas de discriminación que generan una forma específica de exclusión.',
      'En la negativa de una entidad empresarial a negociar planes de igualdad con las organizaciones sindicales.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 6.2 Ley 15/2022: Existe discriminación por asociación cuando una persona o grupo es objeto de trato discriminatorio por su relación con otra persona o grupo en quienes concurre una causa protegida; la basada en apreciación incorrecta es «discriminación por error».',
  },
  {
    id: 'qs2-b1t16-07',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'Ley 15/2022',
    question:
      '¿Qué novedad destacada incorpora la Ley 15/2022 en sus artículos 2, 3 y 23 respecto a las causas y ámbitos de aplicación de la igualdad de trato?',
    options: [
      'Limita su protección exclusivamente al empleo privado y excluye expresamente a las Administraciones Públicas.',
      'Incluye enfermedad o condición de salud entre sus 14 causas abiertas y abarca 16 ámbitos, incluidos internet e IA.',
      'Establece una lista cerrada de cinco causas clásicas de discriminación sin cláusula residual abierta.',
      'Restringe su aplicación únicamente a ciudadanos españoles o extranjeros con residencia permanente de cinco años.',
    ],
    correctIndex: 1,
    explanation:
      'Arts. 2, 3 y 23 Ley 15/2022: Enumera 14 causas (incluyendo enfermedad o condición de salud, estado serológico o predisposición genética) más cláusula abierta, y 16 ámbitos que abarcan internet, redes sociales y sistemas de inteligencia artificial.',
  },
  {
    id: 'qs2-b1t16-08',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'Ley 15/2022',
    question:
      'Según los artículos 26 y 27 de la Ley 15/2022, ¿qué efectos jurídicos produce una disposición, acto o cláusula discriminatoria y qué presunción rige en materia de indemnización?',
    options: [
      'Es meramente anulable en el plazo de un año y el afectado debe acreditar económicamente cada perjuicio moral.',
      'Es válida hasta su reforma reglamentaria y solo origina un apercibimiento administrativo sin reparación económica.',
      'Es nula de pleno derecho y, una vez acreditada la discriminación, se presumirá la existencia de daño moral.',
      'Es nula de pleno derecho únicamente en el orden penal, excluyéndose cualquier indemnización civil o administrativa.',
    ],
    correctIndex: 2,
    explanation:
      'Arts. 26 y 27.1 Ley 15/2022: Son nulos de pleno derecho las disposiciones, actos o cláusulas de negocios jurídicos que constituyan o causen discriminación, y acreditada la discriminación se presumirá la existencia de daño moral.',
  },
  {
    id: 'qs2-b1t16-09',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'LO 1/2004 · TREBEP',
    question:
      'En relación con los derechos de las funcionarias públicas víctimas de violencia de género (art. 24 LO 1/2004 y arts. 49.d, 82 y 89.5 TREBEP), señale la opción correcta:',
    options: [
      'Solo pueden solicitar la excedencia por razón de violencia de género si acreditan cinco años de servicio activo.',
      'Carecen de derecho a la movilidad geográfica salvo que cuenten con sentencia condenatoria firme previa.',
      'Tienen derecho a reducción o reordenación de jornada, traslado por violencia de género y excedencia sin antigüedad mínima.',
      'La reducción de jornada por violencia de género conlleva obligatoriamente la pérdida íntegra de los trienios.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 24 LO 1/2004 y arts. 49.d, 82 y 89.5 TREBEP: Las funcionarias víctimas de violencia de género gozan de reducción/reordenación de jornada, traslado a otro puesto (movilidad geográfica con consideración de forzoso) y excedencia sin requisito de antigüedad mínima.',
  },
  {
    id: 'qs2-b1t16-10',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'LO 1/2004 · Órganos',
    question:
      'Conforme a los artículos 29 y 30 de la LO 1/2004, ¿qué dos órganos institucionales específicos de la AGE formulan respectivamente las políticas públicas y asesoran, evalúan y elaboran informes sobre violencia de género?',
    options: [
      'La Delegación del Gobierno contra la Violencia de Género y el Observatorio Estatal de Violencia sobre la Mujer.',
      'El Consejo Nacional de la Discapacidad y la Oficina de Atención a la Discapacidad del Ministerio.',
      'La Fiscalía de Sala de Menores y el Consejo de Transparencia y Buen Gobierno.',
      'La Comisión Delegada de Igualdad y el Consejo de Desarrollo Sostenible de la Agenda 2030.',
    ],
    correctIndex: 0,
    explanation:
      'Arts. 29 y 30 LO 1/2004: La Delegación del Gobierno contra la Violencia de Género formula las políticas públicas e impulsa las actuaciones; el Observatorio Estatal de Violencia sobre la Mujer es el órgano colegiado interministerial de asesoramiento, evaluación, colaboración institucional y elaboración de informes.',
  },
  {
    id: 'qs2-b1t16-11',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'LO 1/2004 · Protección',
    question:
      'Respecto a la «orden de protección» del artículo 544 ter de la LECrim (en conexión con el art. 62 LO 1/2004), ¿en qué plazo máximo debe celebrarse la audiencia urgente y qué alcance tienen sus medidas?',
    options: [
      'Plazo máximo de 15 días hábiles, adoptando exclusivamente medidas penales de prohibición de aproximación.',
      'Plazo máximo de 72 horas, pudiendo adoptar medidas cautelares penales y civiles (con vigencia inicial de 30 días).',
      'Plazo máximo de 5 días naturales, adoptando únicamente medidas civiles provisionales sobre custodia de menores.',
      'Plazo máximo de 24 horas, con eficacia civil definitiva sin necesidad de iniciar procedimiento de familia.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 544 ter LECrim y art. 62 LO 1/2004: La audiencia urgente se celebra en el plazo máximo de 72 horas y la orden de protección confiere un estatuto integral con medidas cautelares penales y civiles (vigencia de 30 días, prorrogables otros 30 si se inicia proceso de familia).',
  },
  {
    id: 'qs2-b1t16-12',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'LO 1/2004 · Ayudas',
    question:
      'Según el artículo 27 de la LO 1/2004, la ayuda social económica de pago único para víctimas de violencia de género con rentas no superiores al 75 % del SMI equivale con carácter general a:',
    options: [
      'Tres meses de subsidio por desempleo, sin posibilidad de incremento por responsabilidades familiares.',
      'Doce meses de salario mínimo interprofesional en todos los casos con independencia de la discapacidad.',
      'Una pensión vitalicia mensual equivalente al 100 % del IPREM vigente en el ejercicio fiscal.',
      'Seis meses de subsidio por desempleo, ampliables a 12, 18 o 24 meses según discapacidad o cargas familiares.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 27 LO 1/2004: La ayuda de pago único es, con carácter general, equivalente a 6 meses de subsidio por desempleo, pudiendo ampliarse a 12, 18 o 24 meses si concurren discapacidad ≥33% y/o responsabilidades familiares.',
  },
  {
    id: 'qs2-b1t16-13',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'Ley 4/2023',
    question:
      'De acuerdo con los artículos 43 y 44 de la Ley 4/2023 (LGTBI), ¿qué condiciones rigen la rectificación registral de la mención relativa al sexo para las personas mayores de 16 años?',
    options: [
      'Pueden solicitarla por sí mismas sin exigir informe médico o psicológico ni modificación corporal previa.',
      'Requieren obligatoriamente un diagnóstico médico de disforia de género y dos años de tratamiento hormonal.',
      'Necesitan autorización judicial previa en jurisdicción voluntaria y asistencia obligatoria de sus padres.',
      'Solo pueden tramitarla mediante escritura notarial acompañada de un certificado de empadronamiento de cinco años.',
    ],
    correctIndex: 0,
    explanation:
      'Arts. 43.1 y 44.3 Ley 4/2023 (ley ordinaria): Las personas mayores de 16 años están legitimadas para solicitar la rectificación registral por sí mismas, sin poder condicionarse a informe médico o psicológico ni a modificación corporal previa.',
  },
  {
    id: 'qs2-b1t16-14',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'Ley 4/2023',
    question:
      'Según el artículo 46.3 de la Ley 4/2023 (LGTBI), ¿qué efecto produce la rectificación registral de la mención relativa al sexo respecto a las obligaciones jurídicas y hechos anteriores a la inscripción?',
    options: [
      'Extingue automáticamente las responsabilidades penales o administrativas contraídas antes de la rectificación.',
      'Obliga a renovar todas las escrituras y contratos privados en treinta días bajo sanción de nulidad.',
      'No altera la titularidad de derechos y obligaciones previos ni el régimen jurídico aplicable por hechos anteriores.',
      'Despliega efectos retroactivos absolutos desde la fecha de nacimiento de la persona solicitante.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 46.3 Ley 4/2023: La rectificación registral no alterará el régimen jurídico que, con anterioridad a la inscripción del cambio registral, fuera aplicable a la persona a los efectos de la LO 1/2004 ni la titularidad de derechos y obligaciones previos.',
  },
  {
    id: 'qs2-b1t16-15',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'Ley 4/2023 · Sanciones',
    question:
      'En el régimen sancionador de la Ley 4/2023 (LGTBI), cuando una infracción muy grave estatal lleve aparejada una multa superior a 100.000 euros (hasta 150.000 euros), ¿qué órgano es competente para imponerla?',
    options: [
      'La Dirección General para la Igualdad real y efectiva de las personas LGTBI.',
      'El Consejo de Ministros.',
      'La Secretaría de Estado de Igualdad y para la Erradicación de la Violencia.',
      'La Sala de lo Contencioso-Administrativo de la Audiencia Nacional.',
    ],
    correctIndex: 1,
    explanation:
      'Arts. 80 y 81 Ley 4/2023: Las infracciones muy graves se sancionan con multa de 10.001 a 150.000 €, correspondiendo al Consejo de Ministros la imposición cuando la cuantía supere los 100.000 €.',
  },
  {
    id: 'qs2-b1t16-16',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'CE art. 49',
    question:
      'En relación con la reforma del artículo 49 de la Constitución Española aprobada el 15 de febrero de 2024, señale la afirmación correcta:',
    options: [
      'Se tramitó por el artículo 168 CE con disolución previa de las Cortes Generales y referéndum obligatorio.',
      'Trasladó el artículo 49 desde el Capítulo III a la Sección 1ª del Capítulo II del Título I constitucional.',
      'Mantuvo la expresión «disminuidos físicos, sensoriales y psíquicos» añadiendo la referencia a dependencia.',
      'Se tramitó por el artículo 167 CE, eliminó «disminuidos» y destacó la atención a mujeres y menores con discapacidad.',
    ],
    correctIndex: 3,
    explanation:
      'Reforma del art. 49 CE (15/02/2024, 3ª reforma constitucional, tramitada por art. 167 CE): Sustituye «disminuidos» por «personas con discapacidad», garantiza la plena autonomía e inclusión en entornos universalmente accesibles y exige atender especialmente las necesidades específicas de mujeres y menores con discapacidad.',
  },
  {
    id: 'qs2-b1t16-17',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'TRLGDPD',
    question:
      'Conforme al artículo 2.m) del TRLGDPD (RDLeg 1/2013), ¿qué se entiende legalmente por «ajustes razonables»?',
    options: [
      'Modificaciones y adaptaciones necesarias del entorno a necesidades específicas que no impongan carga desproporcionada.',
      'Ayudas económicas periódicas concedidas por el IMSERSO a personas con un grado de discapacidad superior al 65 %.',
      'Exenciones fiscales aplicables a la compra de vehículos adaptados para personas con movilidad reducida permanente.',
      'Reducciones obligatorias de la jornada laboral aplicables a toda la plantilla en empresas de más de 50 trabajadores.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 2.m) TRLGDPD (RDLeg 1/2013): Los ajustes razonables son las modificaciones y adaptaciones necesarias y adecuadas que no impongan una carga desproporcionada o indebida, para garantizar a las personas con discapacidad el goce o ejercicio de todos los derechos en igualdad de condiciones.',
  },
  {
    id: 'qs2-b1t16-18',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'TRLGDPD · Ley 4/2026',
    question:
      'Según el artículo 4.2 del TRLGDPD (RDLeg 1/2013, actualizado por la Ley 4/2026), ¿a partir de qué porcentaje mínimo reconocido se tiene la consideración legal de persona con discapacidad a los efectos de dicha ley?',
    options: [
      'Igual o superior al 25 %.',
      'Igual o superior al 33 %.',
      'Igual o superior al 50 %.',
      'Igual o superior al 65 %.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 4.2 TRLGDPD: Tendrán la consideración de personas con discapacidad aquellas a quienes se les haya reconocido un grado de discapacidad igual o superior al 33% (asimilándose también pensionistas de incapacidad permanente total/absoluta/gran invalidez y, con la Ley 4/2026, grados de dependencia sin efectos tributarios).',
  },
  {
    id: 'qs2-b1t16-19',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'Ley 39/2006 · SAAD',
    question:
      'En el Sistema para la Autonomía y Atención a la Dependencia (Ley 39/2006, reformada por Ley 4/2026), ¿qué regla rige respecto a la relación entre los servicios del Catálogo y las prestaciones económicas?',
    options: [
      'Las prestaciones económicas tienen prioridad absoluta sobre los servicios públicos y concertados del Catálogo.',
      'La prestación económica para cuidados en el entorno familiar es la modalidad ordinaria obligatoria en Grado I.',
      'Los servicios tienen carácter prioritario y las prestaciones económicas (en especial cuidados familiares) son subsidiarias.',
      'El beneficiario solo puede elegir entre atención residencial o prestación vinculada, excluyéndose la teleasistencia.',
    ],
    correctIndex: 2,
    explanation:
      'Arts. 14–18 Ley 39/2006 (SAAD): Las prestaciones de atención a la dependencia tendrán naturaleza prioritaria de servicios (teleasistencia, ayuda a domicilio, centros de día/noche, residencia), siendo excepcional la prestación económica para cuidados en el entorno familiar.',
  },
  {
    id: 'qs2-b1t16-20',
    topicId: 'B1-T16',
    block: 'B1',
    tag: 'Ley 39/2006 · PIA',
    question:
      'De acuerdo con el artículo 29 de la Ley 39/2006 (SAAD) y su actualización por la Ley 4/2026, ¿qué instrumento determina las prestaciones adecuadas para cada beneficiario y qué porcentaje del gasto certificado garantiza la AGE?',
    options: [
      'El Plan Estratégico de Servicios Sociales, con una financiación estatal garantizada del 25 % del gasto.',
      'El Informe Social Municipal, con una financiación exclusiva a cargo de las Diputaciones Provinciales.',
      'La Carta de Servicios del SAAD, con una aportación estatal fija del 75 % del gasto certificado.',
      'El Programa Individual de Atención (PIA), garantizando la AGE la financiación del 50 % del gasto certificado.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 29 y régimen de financiación de la Ley 39/2006 (actualizada por Ley 4/2026): El Programa Individual de Atención (PIA) fija los servicios o prestaciones adecuados con consulta y participación del beneficiario/familia, y la AGE garantiza el 50% del gasto certificado.',
  },

  // ================= B2-T01: Atención al Público y Accesibilidad (20 preguntas nuevas) =================
  {
    id: 'qs2-b2t01-01',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 208/1996',
    question:
      'Según el artículo 4.a) del Real Decreto 208/1996, ¿qué comprende específicamente la función de «recepción y acogida a los ciudadanos» en la atención personalizada?',
    options: [
      'Dictar la resolución definitiva de los recursos de reposición presentados presencialmente en el registro.',
      'Facilitar la orientación y ayuda iniciales al visitante, en particular sobre localización de dependencias y funcionarios.',
      'Emitir dictámenes jurídicos vinculantes sobre la interpretación práctica de las normas tributarias vigentes.',
      'Instruir expedientes disciplinarios por demoras o desatenciones producidas en las unidades administrativas.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 4.a) RD 208/1996: La función de recepción y acogida consiste en facilitar a los ciudadanos la orientación y ayuda que precisen en el momento inicial de su visita y, en particular, la relativa a la localización de dependencias y funcionarios.',
  },
  {
    id: 'qs2-b2t01-02',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 208/1996',
    question:
      'De conformidad con el artículo 4.d) del RD 208/1996, ¿cuál es la finalidad de las «iniciativas o sugerencias» que pueden recibir las oficinas de atención al ciudadano?',
    options: [
      'Impugnar en vía administrativa resoluciones firmes que hayan agotado el plazo ordinario de recurso.',
      'Exigir indemnizaciones por responsabilidad patrimonial derivadas de retrasos en la resolución de expedientes.',
      'Mejorar la calidad de los servicios, incrementar el rendimiento o ahorro y simplificar o suprimir trámites.',
      'Sustituir la presentación de quejas ante el Defensor del Pueblo por vulneración de derechos fundamentales.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 4.d) RD 208/1996: La recepción de iniciativas o sugerencias formuladas por ciudadanos o empleados públicos tiene por objeto mejorar la calidad de los servicios, incrementar el rendimiento o ahorro del gasto público, simplificar o suprimir trámites innecesarios y aumentar la satisfacción social.',
  },
  {
    id: 'qs2-b2t01-03',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'LPAC art. 13',
    question:
      'El artículo 13.e) de la Ley 39/2015 (LPAC) reconoce el derecho a ser tratado con respeto y deferencia por autoridades y empleados públicos, añadiendo que estos:',
    options: [
      'Habrán de facilitarles el ejercicio de sus derechos y el cumplimiento de sus obligaciones.',
      'Quedan exentos de prestar asistencia si el ciudadano comparece sin abogado ni procurador.',
      'Podrán denegar la atención presencial a personas físicas que dispongan de correo electrónico.',
      'Solo tienen dicho deber frente a quienes acrediten la condición de interesados en un expediente.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 13.e) LPAC: Reconoce el derecho «a ser tratados con respeto y deferencia por las autoridades y empleados públicos, que habrán de facilitarles el ejercicio de sus derechos y el cumplimiento de sus obligaciones».',
  },
  {
    id: 'qs2-b2t01-04',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'LPAC art. 13',
    question:
      'Conforme al artículo 13.g) y h) de la Ley 39/2015 (LPAC), ¿cuáles de los siguientes derechos corresponden a todas las personas en sus relaciones con las Administraciones Públicas?',
    options: [
      'El derecho a no aportar documentos originales y el derecho a formular alegaciones antes del trámite de audiencia.',
      'El derecho a obtener copias selladas del expediente y a identificar a los responsables de la tramitación.',
      'El derecho a elegir el órgano competente para resolver y a recusar peritos sin alegar causa tasada.',
      'El derecho a obtener y usar medios de identificación y firma electrónica y a la protección de datos personales.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 13.g) y h) LPAC: Reconocen a toda persona con capacidad de obrar el derecho a obtener y utilizar los medios de identificación y firma electrónica, así como a la protección de datos personales (en particular, seguridad y confidencialidad en ficheros, sistemas y aplicaciones de las AAPP).',
  },
  {
    id: 'qs2-b2t01-05',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'LPAC art. 53',
    question:
      'Según el artículo 53.1.a) de la LPAC, en procedimientos tramitados electrónicamente, el derecho del interesado a conocer el estado de tramitación y acceder al expediente se entiende cumplido mediante:',
    options: [
      'La publicación íntegra del expediente administrativo completo en el Boletín Oficial del Estado.',
      'El envío postal certificado de fotocopias compulsadas de las actuaciones cada quince días hábiles.',
      'La comparecencia presencial obligatoria del interesado en la sede central del Departamento ministerial.',
      'El acceso a través del Punto de Acceso General electrónico, que funcionará como portal de acceso.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 53.1.a) LPAC: En los procedimientos tramitados electrónicamente, el derecho a conocer el estado de tramitación, el sentido del silencio y los actos de trámite se entiende cumplido mediante el Punto de Acceso General electrónico (que funciona como portal de acceso, p.ej. Carpeta Ciudadana).',
  },
  {
    id: 'qs2-b2t01-06',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'LPAC art. 53',
    question:
      'De acuerdo con el artículo 53.1.b) y g) de la LPAC, ¿qué derechos asisten expresamente a los interesados en un procedimiento administrativo?',
    options: [
      'Identificar a autoridades y personal responsables de la tramitación y actuar asistidos de asesor cuando convenga.',
      'Exigir la sustitución libre del funcionario tramitador y recibir asistencia letrada gratuita en todo expediente.',
      'Negarse a identificarse ante el órgano instructor y presentar escritos anónimos con plena eficacia resolutoria.',
      'Suspender indefinidamente el procedimiento mientras no se conteste una queja ante la Inspección de Servicios.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 53.1.b) y g) LPAC: El interesado tiene derecho a identificar a las autoridades y personal responsables de la tramitación y a actuar asistido de asesor (no necesariamente abogado) cuando lo considere conveniente en defensa de sus intereses.',
  },
  {
    id: 'qs2-b2t01-07',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'LPAC art. 53',
    question:
      'Conforme al artículo 53.1.d) de la LPAC, los interesados en un procedimiento administrativo tienen derecho a NO presentar:',
    options: [
      'Ningún tipo de formulario ni solicitud firmada al iniciar un procedimiento administrativo a instancia de parte.',
      'Datos y documentos no exigidos por las normas o que ya obren en poder o hayan sido elaborados por las AAPP.',
      'Documentos acreditativos de representación cuando actúen en nombre de una persona jurídica obligada.',
      'Documentos en soporte electrónico cuando se trate de profesionales colegiados obligados por el art. 14.2.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 53.1.d) LPAC (en conexión con el art. 28): Los interesados tienen derecho a no presentar datos y documentos no exigidos por las normas del procedimiento, o que ya obren en poder de las AAPP o hayan sido elaborados por ellas.',
  },
  {
    id: 'qs2-b2t01-08',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'LPAC art. 53',
    question:
      'Según el artículo 53.1.f) y h) de la LPAC, ¿qué dos derechos corresponden a los interesados en un procedimiento administrativo?',
    options: [
      'Exigir la exención automática de tasas administrativas y el fraccionamiento sin intereses de sanciones.',
      'Abonar cualquier sanción en efectivo en ventanilla y elegir libremente el calendario de pagos del Estado.',
      'Obtener información sobre requisitos jurídicos o técnicos de solicitudes y cumplir pagos por medios electrónicos.',
      'Recibir proyectos técnicos visados gratuitamente por funcionarios y aplazar el pago hasta sentencia firme.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 53.1.f) y h) LPAC: Reconocen al interesado el derecho a obtener información y orientación sobre requisitos jurídicos o técnicos de sus proyectos/actuaciones/solicitudes, y a cumplir las obligaciones de pago por los medios electrónicos del art. 98.2.',
  },
  {
    id: 'qs2-b2t01-09',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'LPAC art. 53.2',
    question:
      'El artículo 53.2 de la LPAC reconoce al presunto responsable en un procedimiento sancionador dos derechos específicos adicionales. ¿Cuáles son?',
    options: [
      'Elegir entre la vía administrativa o mediación privada y exigir la prescripción automática a los treinta días.',
      'Recusar sin causa al titular del Ministerio y percibir costas procesales anticipadas de la Administración.',
      'Ser notificado de hechos, infracciones, sanciones, instructor y órgano competente, y presunción de no responsabilidad.',
      'Sustituir toda multa por trabajos comunitarios y declarar reservado el expediente frente al denunciante.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 53.2 LPAC: El presunto responsable en procedimiento sancionador tiene derecho (a) a ser notificado de los hechos imputados, infracciones, sanciones, instructor, órgano competente y norma; y (b) a la presunción de no existencia de responsabilidad administrativa mientras no se demuestre lo contrario.',
  },
  {
    id: 'qs2-b2t01-10',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 366/2007',
    question:
      'Dentro de los cuatro principios generales de accesibilidad del artículo 2 del RD 366/2007 (regla GAME), ¿qué exige específicamente el principio de «multimodalidad»?',
    options: [
      'Disponer información y servicios por múltiples canales y modalidades sensoriales (visual, acústica o táctil).',
      'Disponer obligatoriamente de aparcamiento subterráneo gratuito y transporte lanzadera en todas las OAC.',
      'Permitir que el ciudadano tramite el mismo expediente simultáneamente en tres oficinas provinciales.',
      'Publicar todos los formularios administrativos en las veinticuatro lenguas oficiales de la Unión Europea.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 2 RD 366/2007: La multimodalidad exige ofrecer alternativas sensoriales y de canal (visual, auditivo, táctil, escrito/electrónico) para que personas con distintos tipos de discapacidad accedan en igualdad a la información y atención.',
  },
  {
    id: 'qs2-b2t01-11',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 366/2007',
    question:
      'Según las condiciones de acceso exterior del RD 366/2007 para las Oficinas de Atención al Ciudadano, cuando exista desnivel entre la vía pública y la entrada principal deberá salvarse mediante:',
    options: [
      'Un cartel exterior indicando la dirección de otra oficina provincial sin escalones de acceso.',
      'Un itinerario accesible sin barreras al mismo nivel o mediante rampa o elevador señalizados.',
      'Un timbre en la fachada para que un funcionario baje a la acera a recoger los escritos.',
      'Una escalera convencional sin necesidad de pasamanos cuando tenga menos de cinco peldaños.',
    ],
    correctIndex: 1,
    explanation:
      'Arts. 3 y 4 RD 366/2007: La entrada principal de las OAC debe ser accesible y sin barreras arquitectónicas, al mismo nivel que la acera o salvando desniveles mediante rampas o elementos mecánicos accesibles con señalización visible.',
  },
  {
    id: 'qs2-b2t01-12',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 366/2007',
    question:
      'Para facilitar la comunicación de personas con discapacidad auditiva usuarias de audífonos o implantes en los puestos de atención de las OAC, ¿qué medida técnica contempla el RD 366/2007?',
    options: [
      'La sustitución integral del personal de mostrador por quioscos táctiles sin salida de audio.',
      'La instalación exclusiva de mamparas blindadas sin micrófono para aislar el ruido ambiental.',
      'El uso continuo de megafonía ambiental a volumen máximo en toda la zona de espera interior.',
      'Bucles de inducción magnética señalizados y buena iluminación y acústica para lectura labial.',
    ],
    correctIndex: 3,
    explanation:
      'RD 366/2007 (arts. 5–8): Prevé iluminación uniforme sin deslumbramientos (clave para la lectura labial), acondicionamiento acústico y sistemas de inducción magnética en puestos de atención y espacios de espera para usuarios de audífonos.',
  },
  {
    id: 'qs2-b2t01-13',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 366/2007',
    question:
      'En relación con las puertas de paso interiores de las Oficinas de Atención al Ciudadano reguladas en el RD 366/2007, ¿qué requisito deben cumplir su diseño y mecanismos de apertura?',
    options: [
      'Anchura libre para silla de ruedas, mecanismos accionables con una mano y contraste cromático con la pared.',
      'Puertas giratorias de vidrio transparente sin marcas visuales para potenciar la iluminación natural.',
      'Pomos esféricos metálicos situados a 150 cm de altura para evitar manipulaciones accidentales.',
      'Idéntico color exacto que los paramentos contiguos para mantener la uniformidad estética del edificio.',
    ],
    correctIndex: 0,
    explanation:
      'RD 366/2007: Las puertas deben garantizar anchura libre accesible, mecanismos de fácil accionamiento (manillas/palancas, evitando pomos giratorios difíciles de asir) y contraste cromático respecto a las paredes, además de bandas en puertas acristaladas.',
  },
  {
    id: 'qs2-b2t01-14',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 366/2007',
    question:
      'Respecto a los puestos de atención, mobiliario y aseos públicos en las Oficinas de Atención al Ciudadano (RD 366/2007), señale la afirmación correcta:',
    options: [
      'Todos los mostradores mantendrán una altura mínima uniforme de 120 cm sin huecos inferiores.',
      'Las zonas de espera carecerán de asientos reservados para facilitar el tránsito interior continuo.',
      'Habrá puesto adaptado con altura reducida y hueco inferior para silla de ruedas, y aseo accesible señalizado.',
      'Los aseos accesibles solo son exigibles en oficinas ubicadas en edificios de más de diez plantas.',
    ],
    correctIndex: 2,
    explanation:
      'Arts. 6–8 RD 366/2007: Los mostradores deben incluir un tramo o puesto adaptado con altura adecuada y espacio libre inferior para aproximación frontal en silla de ruedas, y si existen aseos de uso público al menos uno debe ser accesible.',
  },
  {
    id: 'qs2-b2t01-15',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 366/2007',
    question:
      'Según el RD 366/2007, respecto al personal que presta servicios de atención al ciudadano en las Oficinas de la Administración General del Estado:',
    options: [
      'No precisa preparación específica porque la accesibilidad se garantiza solo con obra arquitectónica.',
      'Debe recibir formación específica sobre necesidades de personas con discapacidad y ayudas técnicas.',
      'Debe acreditar obligatoriamente titulación universitaria oficial en interpretación de lengua de signos.',
      'Solo atiende a personas con discapacidad previa cita solicitada con quince días de antelación.',
    ],
    correctIndex: 1,
    explanation:
      'RD 366/2007 (art. 10 y disposiciones de formación): El personal de las OAC debe recibir formación específica para prestar atención adecuada a personas con distintos tipos de discapacidad y utilizar correctamente los medios técnicos de accesibilidad.',
  },
  {
    id: 'qs2-b2t01-16',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 366/2007',
    question:
      'Conforme al artículo 11 del RD 366/2007, para garantizar la accesibilidad de los documentos e impresos informativos a personas con discapacidad visual o cognitiva, las OAC facilitarán cuando proceda:',
    options: [
      'Fotocopias reducidas a doble cara en papel satinado de alto brillo para mayor durabilidad.',
      'Documentos redactados exclusivamente en terminología técnico-jurídica con siglas normalizadas.',
      'Lectura en voz alta únicamente cuando el interesado aporte un intérprete privado acreditado.',
      'Versiones en formatos alternativos como Braille, caracteres ampliados, soporte digital o lectura fácil.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 11 RD 366/2007: Además de redactar impresos en lenguaje claro y sin siglas innecesarias, deben ofrecerse versiones en formatos accesibles (Braille, caracteres ampliados, soporte electrónico accesible o lectura fácil) y asistencia para su cumplimentación.',
  },
  {
    id: 'qs2-b2t01-17',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 1855/2009 · CND',
    question:
      'Según el Real Decreto 1855/2009, ¿cuál es la naturaleza y composición característica del Consejo Nacional de la Discapacidad (CND)?',
    options: [
      'Órgano colegiado interministerial consultivo con participación de la AGE y organizaciones de discapacidad.',
      'Tribunal administrativo independiente integrado exclusivamente por magistrados de carrera del Supremo.',
      'Organismo autónomo de carácter sancionador integrado únicamente por representantes de Entidades Locales.',
      'Comisión parlamentaria permanente compuesta paritariamente por doce Diputados y doce Senadores.',
    ],
    correctIndex: 0,
    explanation:
      'RD 1855/2009: El CND es un órgano colegiado interministerial, de carácter consultivo, adscrito al Ministerio de Derechos Sociales, donde participan la AGE y las organizaciones representativas de personas con discapacidad y sus familias (sin potestad sancionadora).',
  },
  {
    id: 'qs2-b2t01-18',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'RD 1855/2009 · OADIS',
    question:
      'En el ámbito del RD 1855/2009, ¿qué actuación corresponde realizar a la Oficina de Atención a la Discapacidad (OADIS) ante una consulta o denuncia presentada por un ciudadano?',
    options: [
      'Imponer multas coercitivas de hasta 90.000 euros al órgano administrativo denunciado.',
      'Atender consultas, analizar quejas, asesorar y formular informes o recomendaciones.',
      'Anular de oficio resoluciones firmes dictadas por los Ministerios o las Comunidades Autónomas.',
      'Ejercer la representación procesal del ciudadano sustituyendo al abogado ante los tribunales.',
    ],
    correctIndex: 1,
    explanation:
      'RD 1855/2009: La OADIS (dependiente de la DG de Derechos de las Personas con Discapacidad, en el marco del CND) recibe consultas, quejas y denuncias, informa, asesora y formula recomendaciones, pero carece de potestad sancionadora o anulatoria.',
  },
  {
    id: 'qs2-b2t01-19',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'Atención al público',
    question:
      'En las técnicas de atención presencial ante un ciudadano enfadado por una incidencia administrativa, ¿cuál es la pauta profesional adecuada para el personal auxiliar?',
    options: [
      'Interrumpir inmediatamente su exposición para rebatir sus argumentos y pedirle que abandone la sala.',
      'Derivarle verbalmente a otra ventanilla sin escucharle para acortar la cola de espera del servicio.',
      'Mantener la calma con escucha activa y asertividad, no personalizar y orientar hacia el cauce formal.',
      'Prometer la resolución favorable inmediata del expediente aunque exceda las competencias del puesto.',
    ],
    correctIndex: 2,
    explanation:
      'Pautas de atención al ciudadano (art. 13.e LPAC y protocolos de acogida): Mantener la calma, escucha activa, empatía y asertividad, evitar la confrontación personal y orientar con rigor hacia la vía de solución o el cauce formal de quejas/sugerencias.',
  },
  {
    id: 'qs2-b2t01-20',
    topicId: 'B2-T01',
    block: 'B2',
    tag: 'LPAC art. 3',
    question:
      'Dado que el artículo 13 de la LPAC reconoce sus derechos a quienes tengan «capacidad de obrar», ¿quiénes ostentan dicha capacidad según el artículo 3 de la LPAC?',
    options: [
      'Exclusivamente personas físicas mayores de edad españolas y sociedades mercantiles inscritas en el registro.',
      'Solo personas físicas y jurídicas dadas de alta previamente en la Dirección Electrónica Habilitada única.',
      'Únicamente ciudadanos mayores de 18 años, quedando excluidos en todo caso menores y entes sin personalidad.',
      'Personas físicas o jurídicas según normas civiles, menores cuando lo permita el ordenamiento y grupos o entidades si lo declara la Ley.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 3 LPAC: Tienen capacidad de obrar (a) personas físicas o jurídicas conforme a normas civiles, (b) menores de edad en los casos permitidos por el ordenamiento (sin extensión a incapacitados en lo afectado por su resolución) y (c) cuando la Ley lo declare expresamente, grupos de afectados, uniones y entidades sin personalidad jurídica y patrimonios independientes o autónomos.',
  },

  // ================= B2-T02: Servicios de Información Administrativa, Calidad y Petición (20 preguntas nuevas) =================
  {
    id: 'qs2-b2t02-01',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 208/1996',
    question:
      'Conforme al artículo 1 del Real Decreto 208/1996, ¿cómo se define legalmente la «información administrativa»?',
    options: [
      'El conjunto de resoluciones sancionadoras firmes publicadas en el tablón de edictos de la sede electrónica.',
      'Un cauce adecuado para que los ciudadanos accedan al conocimiento de sus derechos, obligaciones y servicios públicos.',
      'El asesoramiento jurídico vinculante prestado por la Abogacía del Estado a particulares en litigios civiles.',
      'La actividad exclusiva de archivo histórico y custodia permanente de expedientes administrativos finalizados.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 1 RD 208/1996: «La información administrativa es un cauce adecuado a través del cual los ciudadanos pueden acceder al conocimiento de sus derechos y obligaciones y a la utilización de los bienes y servicios públicos».',
  },
  {
    id: 'qs2-b2t02-02',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 208/1996',
    question:
      'Según el artículo 2 del RD 208/1996, ¿cómo deberá facilitarse la información administrativa general y qué requisito de legitimación se exige al ciudadano?',
    options: [
      'Se facilita solo mediante notificación individual y exige acreditar condición de interesado en un expediente.',
      'Solo se entrega previa solicitud escrita firmada electrónicamente y previo abono de la tasa administrativa.',
      'Se facilita obligatoriamente sin exigir legitimación alguna, pudiendo emplearse medios de difusión adecuados.',
      'Se reserva exclusivamente a personas jurídicas y asociaciones inscritas en el registro estatal de entidades.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 2 RD 208/1996: La información general se facilitará obligatoriamente a los ciudadanos sin exigir para ello la acreditación de legitimación alguna, utilizando los medios de difusión adecuados cuando convenga una mayor divulgación.',
  },
  {
    id: 'qs2-b2t02-03',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 208/1996',
    question:
      'De acuerdo con el artículo 3 del RD 208/1996, ¿qué unidades son las encargadas preferentemente de aportar la «información particular» sobre procedimientos en tramitación?',
    options: [
      'Las unidades de gestión de la AGE encargadas del procedimiento, sin perjuicio de las oficinas de información.',
      'Las oficinas de Correos y Telégrafos en las que el interesado hubiera presentado su solicitud inicial.',
      'El Tribunal de Cuentas y el Consejo de Transparencia y Buen Gobierno en sus respectivas sedes.',
      'Exclusivamente la Dirección General de Gobernanza Pública a través del teléfono 060 sin el órgano gestor.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 3 RD 208/1996: La información particular será aportada por las unidades de gestión de la AGE (sin perjuicio de las oficinas de información cuando puedan acceder a la información del trámite) y solo a quienes tengan condición de interesados o representantes legales.',
  },
  {
    id: 'qs2-b2t02-04',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 208/1996 · RD 210/2024',
    question:
      '¿En qué centro directivo se integran actualmente las funciones del Centro de Información Administrativa (incluyendo la gestión del servicio telefónico 060) conforme al RD 210/2024?',
    options: [
      'En la Dirección General de Presupuestos del Ministerio de Hacienda.',
      'En la Secretaría General Técnica del Ministerio del Interior.',
      'En la Dirección General de Seguridad Jurídica y Fe Pública.',
      'En la Dirección General de Gobernanza Pública.',
    ],
    correctIndex: 3,
    explanation:
      'RD 208/1996 (art. 6) y RD 210/2024: Las competencias del Centro de Información Administrativa (gestión del 060, bases de datos de información administrativa de la AGE y coordinación de la red) se ejercen en la Dirección General de Gobernanza Pública.',
  },
  {
    id: 'qs2-b2t02-05',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 208/1996',
    question:
      'Dentro de la tipología de Oficinas de Información y Atención al Ciudadano prevista en el RD 208/1996 (arts. 7 y 8), ¿dónde radican las «oficinas territoriales»?',
    options: [
      'Exclusivamente en las embajadas y oficinas consulares de España en el extranjero.',
      'Únicamente en los servicios centrales de los Departamentos ministeriales en Madrid.',
      'En los Ayuntamientos de municipios de menos de 5.000 habitantes dependientes de CCAA.',
      'En las Delegaciones del Gobierno, Subdelegaciones del Gobierno y Direcciones Insulares.',
    ],
    correctIndex: 3,
    explanation:
      'Arts. 7 y 8 RD 208/1996: Las oficinas centrales radican en los servicios centrales de los Departamentos ministeriales, las sectoriales en organismos/áreas específicas y las territoriales en Delegaciones del Gobierno, Subdelegaciones del Gobierno y Direcciones Insulares.',
  },
  {
    id: 'qs2-b2t02-06',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 951/2005',
    question:
      'En el Marco General para la Mejora de la Calidad en la AGE (RD 951/2005, arts. 4 y 5), ¿cuál es el objeto del Programa de Análisis de la Demanda y Evaluación de la Satisfacción?',
    options: [
      'Conocer las expectativas y percepción de los usuarios sobre los servicios para orientar su mejora.',
      'Sancionar a los empleados públicos cuyas unidades acumulen más de diez quejas en un trimestre.',
      'Certificar externamente la seguridad informática de las redes ministeriales conforme al ENS.',
      'Resolver en única instancia las reclamaciones de responsabilidad patrimonial por mal funcionamiento.',
    ],
    correctIndex: 0,
    explanation:
      'Arts. 4 y 5 RD 951/2005: Este programa persigue conocer la opinión, expectativas y percepción de los ciudadanos sobre la calidad de los servicios públicos (encuestas, estudios cualitativos/cuantitativos) para adaptar y mejorar continuamente la prestación.',
  },
  {
    id: 'qs2-b2t02-07',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 951/2005 · Cartas',
    question:
      'Conforme al artículo 9 del RD 951/2005, ¿cuál de los siguientes contenidos forma parte de los cuatro apartados obligatorios de toda Carta de Servicios?',
    options: [
      'El presupuesto desglosado por partidas salariales de todos los funcionarios destinados en la unidad.',
      'Los compromisos de calidad asumidos, los indicadores de seguimiento y las medidas de subsanación.',
      'La relación nominal con teléfono particular de todos los jefes de sección y servicio del organismo.',
      'La tabla de indemnizaciones económicas automáticas por cada día de demora en la resolución.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 9 RD 951/2005: Los 4 apartados obligatorios de una Carta de Servicios son: (1) carácter general y legal, (2) compromisos de calidad e indicadores de seguimiento, (3) información complementaria (horarios, accesos, direcciones) y (4) medidas de subsanación por incumplimiento (nunca indemnización).',
  },
  {
    id: 'qs2-b2t02-08',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 951/2005 · Cartas',
    question:
      'Según el artículo 11 del RD 951/2005, antes de que el Subsecretario apruebe una Carta de Servicios mediante resolución publicada en el BOE, ¿qué trámite previo resulta preceptivo?',
    options: [
      'El dictamen vinculante del Pleno del Consejo de Estado sobre su legalidad.',
      'La autorización parlamentaria de la Comisión de Hacienda del Congreso de los Diputados.',
      'El informe favorable previo de la Secretaría General de Administración Pública (SGAP).',
      'La validación previa del Consejo de Transparencia y Buen Gobierno sobre sus indicadores.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 11 RD 951/2005: Las Cartas de Servicios y sus actualizaciones se aprueban por Resolución del Subsecretario del Departamento (o titular del organismo) previo informe favorable de la Secretaría General de Administración Pública (SGAP), publicándose la resolución aprobatoria en el BOE.',
  },
  {
    id: 'qs2-b2t02-09',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 951/2005 · Cartas',
    question:
      'De acuerdo con el artículo 12 del RD 951/2005, además de actualizarse al menos cada tres años, ¿con qué periodicidad deben emitir los órganos gestores un informe de seguimiento de su Carta de Servicios?',
    options: [
      'Semestralmente (cada seis meses).',
      'Trimestralmente (cuatro veces al año).',
      'Anualmente (al menos una vez al año).',
      'Únicamente al vencimiento del plazo de tres años.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 12 RD 951/2005: El seguimiento del grado de cumplimiento de los compromisos declarados en las Cartas de Servicios se realizará mediante informes anuales remitidos a la Inspección de Servicios / órgano competente, además de la actualización periódica al menos cada 3 años.',
  },
  {
    id: 'qs2-b2t02-10',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 951/2005 · Quejas',
    question:
      'Conforme al artículo 15 del RD 951/2005, ¿por qué canales pueden formularse las quejas y sugerencias ante las unidades de la Administración General del Estado?',
    options: [
      'De forma presencial, por correo postal y por medios telemáticos en sede electrónica.',
      'Únicamente de forma presencial mediante libro foliado en papel en los servicios centrales.',
      'Exclusivamente por medios electrónicos con certificado cualificado para cualquier persona.',
      'Solo por vía telefónica a través del 060 sin necesidad de registro ni constancia escrita.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 15 RD 951/2005: Los usuarios pueden presentar sus quejas y sugerencias presencialmente (en los lugares y formularios dispuestos), por correo postal y por medios telemáticos (Internet/sede electrónica).',
  },
  {
    id: 'qs2-b2t02-11',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 951/2005 · Quejas',
    question:
      'Según el artículo 16.1 del RD 951/2005, el plazo de 20 días hábiles para contestar una queja o sugerencia podrá suspenderse cuando deba requerirse al interesado aclaraciones necesarias, por un plazo de:',
    options: [
      '5 días hábiles.',
      '10 días hábiles.',
      '15 días naturales.',
      '20 días hábiles.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 16.1 RD 951/2005: El transcurso del plazo de 20 días hábiles se podrá suspender si es necesario requerir al interesado aclaraciones para la correcta tramitación de la queja o sugerencia, por un plazo de 10 días hábiles.',
  },
  {
    id: 'qs2-b2t02-12',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 951/2005 · Evaluación',
    question:
      'En el Programa de Evaluación de la Calidad del RD 951/2005 (arts. 20–24), ¿qué diferencia esencial distingue a la «autoevaluación» de la «evaluación externa»?',
    options: [
      'La autoevaluación la ejecuta el Tribunal de Cuentas y la evaluación externa la realizan los sindicatos.',
      'La autoevaluación aplica únicamente normas ISO y la evaluación externa aplica exclusivamente el modelo EVAM.',
      'La autoevaluación tiene carácter sancionador mientras que la evaluación externa es reservada e informal.',
      'La autoevaluación la realiza la propia unidad (EFQM, CAF, EVAM, ISO) y la externa un órgano independiente (IGS).',
    ],
    correctIndex: 3,
    explanation:
      'Arts. 20–24 RD 951/2005: La autoevaluación es un examen interno efectuado por la propia unidad siguiendo modelos reconocidos (EFQM, CAF, EVAM, ISO), mientras que la evaluación externa es realizada por evaluadores independientes (IGS / órgano competente en gobernanza y calidad).',
  },
  {
    id: 'qs2-b2t02-13',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 951/2005 · Premios',
    question:
      'Dentro del Programa de Reconocimiento del RD 951/2005 (arts. 25–28), ¿cuáles son las tres modalidades de los Premios a la Calidad e Innovación en la Gestión Pública?',
    options: [
      'Excelencia en la Gestión Pública, Innovación en la Gestión y Premio a la Ciudadanía.',
      'Mejor Funcionario del Año, Ahorro Presupuestario y Transparencia Local.',
      'Premio EFQM Oro, Premio ISO 9001 y Premio al Portal Web Más Visitado.',
      'Atención Telefónica, Registro Electrónico y Conservación en Archivo Histórico.',
    ],
    correctIndex: 0,
    explanation:
      'Arts. 25–28 RD 951/2005 (y bases de convocatoria): Los Premios a la Calidad e Innovación en la Gestión Pública (abiertos a todas las AAPP) comprenden tres modalidades: Excelencia en la Gestión Pública, Innovación en la Gestión y Ciudadanía.',
  },
  {
    id: 'qs2-b2t02-14',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'RD 951/2005 · Observatorio',
    question:
      'Según los artículos 29 y 30 del RD 951/2005, ¿qué cometido desempeña el Programa del Observatorio de la Calidad de los Servicios Públicos?',
    options: [
      'Tramitar y resolver los recursos de alzada contra denegaciones de acceso a la información pública.',
      'Gestionar directamente las citas previas y el registro electrónico de todos los Departamentos ministeriales.',
      'Analizar periódica y uniformemente la percepción ciudadana de los servicios públicos y emitir informe global.',
      'Aprobar mediante Real Decreto las Cartas de Servicios de las Comunidades Autónomas y Ayuntamientos.',
    ],
    correctIndex: 2,
    explanation:
      'Arts. 29 y 30 RD 951/2005: El Observatorio de la Calidad de los Servicios Públicos actúa como plataforma de análisis periódico y uniforme de la percepción ciudadana sobre los servicios de la AGE, emitiendo un informe global periódico.',
  },
  {
    id: 'qs2-b2t02-15',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'LO 4/2001 · Petición',
    question:
      'Conforme al artículo 1 de la Ley Orgánica 4/2001, reguladora del Derecho de Petición, ¿quiénes pueden ejercer este derecho fundamental?',
    options: [
      'Únicamente las personas físicas de nacionalidad española mayores de dieciocho años.',
      'Toda persona natural o jurídica, prescindiendo de su nacionalidad, individual o colectivamente.',
      'Solo las personas jurídicas sin ánimo de lucro y los sindicatos legalmente inscritos en España.',
      'Exclusivamente los ciudadanos de la Unión Europea residentes en España durante cinco años.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 1.1 LO 4/2001: Toda persona natural o jurídica, prescindiendo de su nacionalidad, puede ejercer el derecho de petición, individual o colectivamente, en los términos de la ley (art. 29.2 CE: miembros de Fuerzas o Institutos armados con disciplina militar solo individualmente).',
  },
  {
    id: 'qs2-b2t02-16',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'LO 4/2001 · Petición',
    question:
      'Según el artículo 4 de la LO 4/2001, ¿qué formalidades debe reunir el escrito de ejercicio del Derecho de Petición, en particular cuando sea colectivo?',
    options: [
      'Puede formularse oralmente ante cualquier funcionario sin constancia de la identidad del solicitante.',
      'Exige firma de abogado y procurador y tasa judicial previa cuando supere los cinco firmantes.',
      'Debe presentarse siempre ante notario para acreditar la nacionalidad española de todos los firmantes.',
      'Se presenta por escrito con identidad, domicilio, objeto y destinatario; si es colectivo, con firma y nombre de todos.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 4 LO 4/2001: Las peticiones se formalizan por escrito (incluyendo identidad, nacionalidad si la tuviere, lugar/medio de notificación, objeto y destinatario) y, cuando sean colectivas, además deberán ser firmadas por todos los peticionarios, figurando junto a cada firma su nombre y apellidos.',
  },
  {
    id: 'qs2-b2t02-17',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'LO 4/2001 · Lenguas',
    question:
      'De acuerdo con el artículo 5 de la LO 4/2001, en el ámbito territorial de las Comunidades Autónomas cuyos Estatutos establezcan cooficialidad lingüística, ¿qué derecho asiste al peticionario?',
    options: [
      'Formular su petición en cualquiera de las lenguas oficiales del territorio y obtener respuesta en la elegida.',
      'Exigir que cualquier órgano central radicado en Madrid le responda siempre en lengua cooficial sin traducción.',
      'Presentar únicamente peticiones en castellano, reservándose las lenguas cooficiales a procesos judiciales.',
      'Presentar la petición en cualquier idioma oficial de la ONU y obtener respuesta traducida en diez días.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 5 LO 4/2001: En territorios con cooficialidad lingüística, el peticionario tiene derecho a formular su petición en cualquiera de las lenguas oficiales y a obtener respuesta en la lengua de su elección (ante instituciones centrales estatales fuera de ese territorio, rige el castellano).',
  },
  {
    id: 'qs2-b2t02-18',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'LO 4/2001 · Contestación',
    question:
      'Según el artículo 11 de la LO 4/2001, una vez admitida a trámite una petición, ¿qué contenido mínimo debe recoger la contestación notificada al peticionario?',
    options: [
      'Un simple acuse de recibo sin necesidad de exponer motivo alguno si la Administración la desestima.',
      'Los términos en que ha sido tomada en consideración y las razones por las que se accede o no a ella.',
      'Únicamente la referencia al Boletín Oficial donde se publicará la contestación colectiva anual.',
      'La liquidación de las costas administrativas ocasionadas por el estudio técnico de la petición.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 11.2 LO 4/2001: La contestación recogerá, al menos, los términos en los que la petición ha sido tomada en consideración y las razones y motivos por los que se acuerda acceder a la petición o no hacerlo (obligación de motivación).',
  },
  {
    id: 'qs2-b2t02-19',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'LO 4/2001 · Tutela',
    question:
      'Conforme al artículo 12 de la LO 4/2001 y al artículo 53.2 de la CE, ¿qué protección jurisdiccional cabe frente a la inadmisión, omisión de respuesta o defectos de contestación en el Derecho de Petición?',
    options: [
      'Únicamente una queja informativa ante la Inspección General de Servicios sin acceso a los tribunales.',
      'Recurso de alzada preceptivo ante el Consejo de Ministros y posterior arbitraje civil voluntario.',
      'Recurso contencioso-administrativo preferente y sumario de derechos fundamentales y, en su caso, amparo ante el TC.',
      'Demanda directa ante el Tribunal de Cuentas por vulneración del principio constitucional de buena administración.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 12 LO 4/2001 y art. 53.2 CE: Al ser derecho fundamental de la Sección 1ª (art. 29 CE), es tutelable mediante el procedimiento preferente y sumario de protección de derechos fundamentales en la jurisdicción contencioso-administrativa y ulterior recurso de amparo ante el TC.',
  },
  {
    id: 'qs2-b2t02-20',
    topicId: 'B2-T02',
    block: 'B2',
    tag: 'CE art. 77',
    question:
      'De acuerdo con el artículo 77 de la Constitución Española, respecto a las peticiones dirigidas a las Cortes Generales (Congreso y Senado), señale la afirmación correcta:',
    options: [
      'Pueden entregarse directamente por manifestaciones ciudadanas si superan los diez mil asistentes.',
      'Las Cámaras tienen prohibido remitir al Gobierno cualquier petición que reciban de los ciudadanos.',
      'Las peticiones ante las Cortes pueden formularse verbalmente ante el Pleno de cualquiera de las Cámaras.',
      'Son siempre por escrito, prohibida su presentación por manifestaciones, y el Gobierno debe explicarse si lo exigen.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 77 CE: Las Cámaras pueden recibir peticiones individuales y colectivas siempre por escrito (prohibida la presentación directa por manifestaciones ciudadanas), pueden remitirlas al Gobierno y este está obligado a explicarse sobre su contenido siempre que aquellas lo exijan.',
  },

  // ================= B2-T03: Documento, Registro y Archivo (20 preguntas nuevas) =================
  {
    id: 'qs2-b2t03-01',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 70',
    question:
      'Según el artículo 70.4 de la Ley 39/2015 (LPAC), ¿cuál de los siguientes elementos NO forma parte del expediente administrativo electrónico?',
    options: [
      'Las pruebas, dictámenes, informes preceptivos, acuerdos y notificaciones del procedimiento.',
      'La información auxiliar o de apoyo como notas, borradores, resúmenes e informes internos.',
      'El índice numerado de todos los documentos que integren el expediente al remitirse.',
      'La copia electrónica certificada de la resolución dictada por el órgano competente.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 70.4 LPAC: No formará parte del expediente administrativo la información auxiliar o de apoyo (aplicaciones, ficheros, notas, borradores, opiniones, resúmenes, comunicaciones e informes internos) salvo los informes, preceptivos y facultativos, solicitados antes de la resolución.',
  },
  {
    id: 'qs2-b2t03-02',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 26',
    question:
      'Conforme al artículo 26.1 de la LPAC, ¿cómo deberán emitir las Administraciones Públicas los documentos públicos administrativos?',
    options: [
      'En soporte papel sellado con tinta oficial como regla general, salvo solicitud electrónica expresa.',
      'Mediante grabación audiovisual firmada biométricamente en todos los procedimientos sancionadores.',
      'Por escrito, a través de medios electrónicos, salvo que su naturaleza exija otra forma de constancia.',
      'En papel para personas físicas no obligadas y en formato PDF únicamente para personas jurídicas.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 26.1 LPAC: Las Administraciones Públicas emitirán los documentos administrativos por escrito, a través de medios electrónicos, a menos que su naturaleza exija otra forma más adecuada de expresión y constancia.',
  },
  {
    id: 'qs2-b2t03-03',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 27',
    question:
      'De acuerdo con el artículo 27.3.c) de la LPAC, para que una copia en papel de un documento público administrativo electrónico tenga carácter de copia auténtica, debe incorporar:',
    options: [
      'Un código electrónico (como un CSV) que permita contrastar su autenticidad en el archivo emisor.',
      'La firma manuscrita original del ciudadano que descarga e imprime el documento en su domicilio.',
      'El sello de caucho fechado de cualquier oficina de Correos donde se presente el documento impreso.',
      'La legitimación notarial expedida dentro de las 48 horas siguientes a su descarga de la sede.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 27.3.c) LPAC: Las copias en papel de documentos electrónicos requieren incluir un código generado electrónicamente u otro sistema de verificación (CSV) que permita contrastar la autenticidad de la copia mediante acceso a los archivos electrónicos del órgano u organismo emisor.',
  },
  {
    id: 'qs2-b2t03-04',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 27',
    question:
      'Según el artículo 27.1 de la LPAC, ¿mediante qué medios pueden expedirse copias auténticas en el ámbito de las Administraciones Públicas?',
    options: [
      'Mediante cualquier empleado laboral temporal sin habilitación previa ni inscripción registral.',
      'Únicamente mediante resolución firmada por los Subsecretarios o Directores Generales en el BOE.',
      'Mediante notarios públicos y, subsidiariamente, oficinas de Correos con sellado de fecha.',
      'Mediante funcionario habilitado o mediante actuación administrativa automatizada (AAA).',
    ],
    correctIndex: 3,
    explanation:
      'Art. 27.1 LPAC: Las copias auténticas se expedirán por los órganos competentes determinados por cada Administración, pudiendo realizarse mediante funcionario habilitado (en OAMR o unidad competente) o mediante actuación administrativa automatizada.',
  },
  {
    id: 'qs2-b2t03-05',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 28',
    question:
      'Conforme al artículo 28.3 de la LPAC, respecto a documentos aportados anteriormente por el interesado a cualquier Administración Pública:',
    options: [
      'Deberán presentarse de nuevo cada vez que el interesado inicie un trámite en otro Ministerio.',
      'Solo se exime de volver a aportarlos si se entregaron ante la misma unidad en los últimos treinta días.',
      'La Administración podrá exigir siempre originales compulsados aunque obren en otro organismo público.',
      'No se volverán a requerir si el interesado indica cuándo y ante qué órgano administrativo los presentó.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 28.3 LPAC: Las AAPP no requerirán a los interesados datos o documentos no exigidos por la normativa o ya aportados anteriormente a cualquier Administración; basta con que el interesado indique cuándo y ante qué órgano los presentó para que la Administración los recabe electrónicamente.',
  },
  {
    id: 'qs2-b2t03-06',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 28',
    question:
      'Según los apartados 5 y 7 del artículo 28 de la LPAC, cuando los interesados aporten copias de documentos al procedimiento administrativo:',
    options: [
      'Se responsabilizan de su veracidad y solo excepcional y motivadamente podrá pedirse cotejo con el original.',
      'La Administración exigirá siempre el cotejo presencial previo con el original en todos los expedientes.',
      'Las copias simples aportadas carecen de eficacia jurídica hasta que sean elevadas a escritura notarial.',
      'La responsabilidad por cualquier falsedad documental recae en exclusiva sobre el personal de la OAMR.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 28.5 y 28.7 LPAC: Los interesados se responsabilizan de la veracidad de los documentos presentados; solo excepcionalmente, de forma motivada, cuando la relevancia lo exija o haya dudas por la calidad de la copia, las AAPP podrán requerir la exhibición del original para su cotejo.',
  },
  {
    id: 'qs2-b2t03-07',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 16',
    question:
      'De acuerdo con el artículo 16.1 y 16.4 de la LPAC, cuando un organismo público vinculado o dependiente de la AGE disponga de su propio registro electrónico:',
    options: [
      'Funcionará de manera aislada y autónoma sin conexión telemática con el Registro Electrónico General.',
      'Deberá ser plenamente interoperable e interconectado con el Registro Electrónico General de la Administración.',
      'Solo podrá admitir escritos en papel presentados por personas físicas no obligadas electrónicamente.',
      'Sustituirá por completo al Registro Electrónico General de la AGE para todos los Departamentos ministeriales.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 16.1 y 16.4 LPAC: Los registros electrónicos de organismos públicos vinculados o dependientes deben ser plenamente interoperables e interconectados con el REG de su Administración (y entre Administraciones vía SIR), garantizando compatibilidad informática y transmisión telemática de asientos y documentos.',
  },
  {
    id: 'qs2-b2t03-08',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 16',
    question:
      'Conforme al artículo 16.6 de la LPAC, las cantidades que haya que satisfacer en el momento de presentar documentos dirigidos a las Administraciones Públicas podrán hacerse efectivas:',
    options: [
      'Únicamente en efectivo metálico ante el funcionario de la Oficina de Asistencia en Materia de Registros.',
      'Exclusivamente mediante cheque conformado emitido por el Banco de España a favor del Tesoro Público.',
      'Mediante transferencia dirigida a la oficina pública correspondiente u otros medios legalmente admitidos.',
      'Solo mediante ingreso presencial en ventanilla bancaria, quedando prohibidos los medios electrónicos.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 16.6 LPAC: Podrán hacerse efectivos mediante transferencia dirigida a la oficina pública correspondiente cualesquiera cantidades que haya que satisfacer en el momento de la presentación de documentos a las AAPP, sin perjuicio de otros medios establecidos (como pagos electrónicos del art. 98.2).',
  },
  {
    id: 'qs2-b2t03-09',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 16',
    question:
      'Según el artículo 16.7 de la LPAC, ¿qué obligación de publicidad corresponde a las Administraciones Públicas respecto a las Oficinas de Asistencia en Materia de Registros (OAMR)?',
    options: [
      'Remitir anualmente por correo postal a cada ciudadano empadronado el directorio impreso de oficinas.',
      'Publicar únicamente el teléfono 060 sin necesidad de detallar ubicaciones ni horarios de atención.',
      'Hacer pública y mantener actualizada la relación de oficinas de asistencia para presentación electrónica.',
      'Comunicar las altas y bajas de oficinas exclusivamente a Correos y a las oficinas consulares.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 16.7 LPAC: Las Administraciones Públicas deberán hacer pública y mantener actualizada una relación de las oficinas (OAMR) en las que se prestará asistencia para la presentación electrónica de documentos.',
  },
  {
    id: 'qs2-b2t03-10',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 16',
    question:
      'De conformidad con el artículo 16.8 de la LPAC, ¿qué documentos e información NO se tendrán por presentados en el registro electrónico?',
    options: [
      'Los documentos e información cuyo régimen especial establezca otra forma de presentación.',
      'Los escritos redactados en cualquiera de las lenguas cooficiales en su Comunidad Autónoma.',
      'Las solicitudes presentadas en domingo o festivo a través del Registro Electrónico General.',
      'Los documentos presentados en papel por personas físicas no obligadas en una OAMR.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 16.8 LPAC: «No se tendrán por presentados en el registro aquellos documentos e información cuyo régimen especial establezca otra forma de presentación».',
  },
  {
    id: 'qs2-b2t03-11',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC arts. 30–31',
    question:
      'Según los artículos 30.6 y 31.3 de la LPAC, cuando un día fuese hábil en el municipio o Comunidad Autónoma del interesado e inhábil en la sede del órgano administrativo (o a la inversa), se considerará:',
    options: [
      'Hábil en todo caso, prevaleciendo siempre el calendario estatal de la capital.',
      'Inhábil en todo caso a efectos de cómputo de plazos administrativos.',
      'Hábil en trámites electrónicos e inhábil únicamente en trámites presenciales.',
      'Hábil para plazos fijados por meses e inhábil para plazos fijados por días.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 30.6 LPAC (y art. 31.3): Cuando un día fuese hábil en el municipio o Comunidad Autónoma en que residiese el interesado, e inhábil en la sede del órgano administrativo, o a la inversa, se considerará inhábil en todo caso.',
  },
  {
    id: 'qs2-b2t03-12',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 31',
    question:
      'De acuerdo con el artículo 31.2.c) de la LPAC, si un escrito se presenta en el Registro Electrónico en día inhábil, ¿cómo opera el orden de prelación respecto a los presentados el primer día hábil siguiente?',
    options: [
      'Los documentos del primer día hábil posterior tienen prioridad absoluta sobre los del día inhábil.',
      'Todos los escritos del día inhábil y del siguiente día hábil se ordenan alfabéticamente por apellidos.',
      'El documento en día inhábil carece de fecha hasta que el interesado lo ratifique el día hábil siguiente.',
      'Los presentados en día inhábil se reputan anteriores, en su orden efectivo, a los del primer día hábil posterior.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 31.2.c) LPAC: Aunque la presentación en día inhábil se entiende realizada en la primera hora del primer día hábil siguiente a efectos de cómputo, las entradas en día inhábil se reputarán anteriores —en su orden efectivo— a las presentadas el primer día hábil posterior.',
  },
  {
    id: 'qs2-b2t03-13',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'LPAC art. 17',
    question:
      'Conforme al artículo 17.3 de la LPAC, para evitar la obsolescencia tecnológica en el Archivo Electrónico Único de procedimientos finalizados, los soportes de almacenamiento deberán asegurar:',
    options: [
      'Seguridad conforme al ENS y posibilidad de trasladar los datos a otros formatos y soportes accesibles.',
      'Impresión obligatoria en papel permanente de todos los expedientes electrónicos al cumplirse cinco años.',
      'Conservación exclusiva en discos ópticos de solo lectura sin permitir migraciones ni conversiones.',
      'Eliminación automática de todos los archivos digitales transcurridos diez años desde la resolución.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 17.3 LPAC: Los medios o soportes del Archivo Electrónico Único contarán con medidas de seguridad conforme al ENS y deberán asegurar la posibilidad de trasladar los datos a otros formatos y soportes que garanticen el acceso desde diferentes aplicaciones.',
  },
  {
    id: 'qs2-b2t03-14',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'RD 1708/2011',
    question:
      'Según el artículo 2 del Real Decreto 1708/2011, por el que se establece el Sistema Español de Archivos, ¿qué se entiende por «ciclo vital de los documentos»?',
    options: [
      'El plazo máximo de quince días hábiles para expedir copias auténticas solicitadas por interesados.',
      'El periodo de vigencia técnica de los certificados cualificados de firma electrónica en la AGE.',
      'Las etapas desde su producción o recepción en oficina hasta su eliminación o conservación histórica permanente.',
      'La duración máxima de tramitación ordinaria de un expediente administrativo antes de declararse caduco.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 2 RD 1708/2011: El ciclo vital de los documentos comprende las distintas etapas (activa, semiactiva e inactiva/histórica) desde su producción o recepción en el archivo de oficina hasta su eliminación autorizada o su conservación permanente en un archivo histórico.',
  },
  {
    id: 'qs2-b2t03-15',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'RD 1708/2011 · SEA',
    question:
      'En la estructura del Sistema Español de Archivos regulada en el RD 1708/2011 (arts. 4 y 5), ¿qué órgano colegiado articula la cooperación entre las Administraciones Públicas en materia de archivos?',
    options: [
      'La Comisión Sectorial de Administración Electrónica.',
      'El Consejo de Cooperación Archivística.',
      'El Consejo de Transparencia y Buen Gobierno.',
      'La Conferencia Sectorial de Hacienda Pública.',
    ],
    correctIndex: 1,
    explanation:
      'Arts. 4 y 5 RD 1708/2011: El Consejo de Cooperación Archivística es el órgano de cooperación entre las Administraciones Públicas (AGE, CCAA y Administración Local) en materia de archivos dentro del Sistema Español de Archivos.',
  },
  {
    id: 'qs2-b2t03-16',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'RD 1708/2011 · Archivos',
    question:
      'Conforme a los artículos 11 y 12 del RD 1708/2011, ¿qué diferencia funcional esencial distingue al Archivo Intermedio de la AGE (AGA) del Archivo Histórico (AHN)?',
    options: [
      'El Intermedio custodia documentos en tramitación activa y el Histórico solo copias simples electrónicas.',
      'El Intermedio depende de las Comunidades Autónomas y el Histórico depende de los Ayuntamientos.',
      'El Intermedio solo acoge fondos privados centenarios y el Histórico recibe todos los registros diarios.',
      'El Intermedio conserva fondos semiactivos (15–50 años) y gestiona expurgos; el Histórico conserva valor permanente.',
    ],
    correctIndex: 3,
    explanation:
      'Arts. 11 y 12 RD 1708/2011: El Archivo Intermedio (AGA, Alcalá de Henares) conserva la documentación de los archivos centrales que rara vez es consultada (fase semiactiva, 15 a 50 años) y ejecuta valoración/eliminación; el Histórico (AHN, Madrid) conserva permanentemente documentos de valor histórico.',
  },
  {
    id: 'qs2-b2t03-17',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'RD 1708/2011 · Valoración',
    question:
      'En el Sistema de Archivos de la AGE (RD 1708/2011), ¿qué instrumento dictaminado por la Comisión Superior Calificadora de Documentos Administrativos (CSCDA) fija los plazos de conservación, transferencia, acceso y expurgo?',
    options: [
      'El calendario de conservación (o tablas de valoración documental).',
      'La Carta de Servicios del Ministerio correspondiente.',
      'El libro registro de entradas y salidas de la OAMR.',
      'El inventario general de bienes inmuebles del Patrimonio del Estado.',
    ],
    correctIndex: 0,
    explanation:
      'RD 1708/2011 (arts. 15–18): Tras el estudio y dictamen preceptivo de la CSCDA, se aprueban los calendarios de conservación (tablas de valoración) que fijan plazos de permanencia, transferencia, régimen de acceso y eliminación (expurgo) de cada serie documental.',
  },
  {
    id: 'qs2-b2t03-18',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'RD 1708/2011 · Acceso',
    question:
      'De acuerdo con los artículos 23 a 28 del RD 1708/2011, ¿cuál es la regla general respecto a la consulta de documentos del Patrimonio Documental conservados en archivos públicos?',
    options: [
      'Se reserva únicamente a investigadores doctores acreditados previo pago de una tasa estatal.',
      'El acceso es libre y gratuito con carácter general, salvo materias legalmente excluidas o restringidas.',
      'Todos los documentos públicos permanecen secretos durante los cincuenta años siguientes sin excepción.',
      'Solo pueden consultarse documentos con más de cien años previa autorización del Consejo de Ministros.',
    ],
    correctIndex: 1,
    explanation:
      'Arts. 23–28 RD 1708/2011 y art. 57 LPHE: La regla general es el acceso libre y gratuito a los documentos del Patrimonio Documental en archivos públicos, con las exclusiones y restricciones previstas legalmente (materias clasificadas, seguridad/defensa, delitos, datos personales sensibles).',
  },
  {
    id: 'qs2-b2t03-19',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'ENI · NTI',
    question:
      'Conforme a la Norma Técnica de Interoperabilidad de Documento Electrónico (ENI, RD 4/2010), ¿cuáles son los tres componentes esenciales de un documento administrativo electrónico interoperable?',
    options: [
      'Encabezado en papel oficial, sello húmedo de registro y numeración manuscrita de página.',
      'Dirección IP del emisor, navegador web utilizado y credencial de acceso del empleado público.',
      'Contenido (datos), firma electrónica (en su caso) y metadatos mínimos obligatorios.',
      'Código de barras postal, acuse de recibo físico en papel y carátula identificativa de archivo.',
    ],
    correctIndex: 2,
    explanation:
      'NTI de Documento Electrónico (ENI, RD 4/2010) y art. 26 LPAC: Un documento electrónico interoperable consta de contenido, firma(s) electrónica(s) y metadatos mínimos obligatorios (identificador, órgano, fecha de captura, origen, estado de elaboración, formato, etc.).',
  },
  {
    id: 'qs2-b2t03-20',
    topicId: 'B2-T03',
    block: 'B2',
    tag: 'RD 203/2021 · REG-AGE',
    question:
      'Según los artículos 37 y 38 del RD 203/2021, ¿qué escritos permite presentar el Registro Electrónico General de la Administración General del Estado (REG-AGE)?',
    options: [
      'Únicamente autoliquidaciones tributarias dirigidas a la Agencia Estatal de Administración Tributaria.',
      'Exclusivamente demandas y recursos judiciales dirigidos al Tribunal Supremo y Audiencia Nacional.',
      'Solo solicitudes internas de personal presentadas por funcionarios de carrera del Subgrupo A1.',
      'Solicitudes y escritos dirigidos a órganos de la AGE, sus organismos y otras AAPP integradas en SIR.',
    ],
    correctIndex: 3,
    explanation:
      'Arts. 37 y 38 RD 203/2021: El REG-AGE (gestionado por el Ministerio competente en transformación digital y función pública) admite solicitudes, escritos y comunicaciones dirigidos a cualquier órgano de la AGE, sus organismos/entidades y cualquier Administración integrada en SIR.',
  },

  // ================= B2-T04: Administración Electrónica y Servicios al Ciudadano (20 preguntas nuevas) =================
  {
    id: 'qs2-b2t04-01',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'RD 203/2021',
    question:
      '¿Cuál de los siguientes conjuntos de principios generales figura expresamente en el artículo 2 del RD 203/2021 para la actuación del sector público por medios electrónicos?',
    options: [
      'Exclusividad de software propietario, presencialidad obligatoria y alojamiento en servidores privados.',
      'Neutralidad tecnológica, accesibilidad, facilidad de uso, interoperabilidad, proporcionalidad y proactividad.',
      'Unicidad de proveedor tecnológico, secreto absoluto frente al interesado y pago previo obligatorio.',
      'Discrecionalidad sin estándares, incompatibilidad entre redes autonómicas y silencio negativo universal.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 2 RD 203/2021: Recoge los principios de neutralidad tecnológica y adaptabilidad, accesibilidad, facilidad de uso, interoperabilidad, proporcionalidad y personalización y proactividad.',
  },
  {
    id: 'qs2-b2t04-02',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'LPAC art. 68.4',
    question:
      'Si un sujeto obligado a relacionarse electrónicamente (art. 14.2 LPAC) presenta su solicitud presencialmente en papel, ¿cómo actúa la Administración conforme al artículo 68.4 LPAC?',
    options: [
      'La tramita normalmente en papel imponiendo únicamente una sanción leve al finalizar el trámite.',
      'La tiene por presentada definitivamente en la fecha del papel siempre que lleve firma manuscrita.',
      'Requiere su subsanación electrónica, teniendo como fecha de presentación la de dicha subsanación.',
      'La inadmite de plano de forma inmediata sin conceder en ningún caso plazo de subsanación.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 68.4 LPAC (y art. 14 RD 203/2021): Si un sujeto obligado presenta su solicitud presencialmente, la Administración requerirá su subsanación mediante presentación electrónica, y a estos efectos se considerará fecha de presentación aquella en que haya sido realizada la subsanación.',
  },
  {
    id: 'qs2-b2t04-03',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'RD 203/2021 · Sede',
    question:
      'Conforme al artículo 11 del RD 203/2021, ¿cuál de los siguientes servicios debe figurar obligatoriamente en toda Sede Electrónica y Sede Electrónica Asociada?',
    options: [
      'Fecha y hora oficial, calendario de días inhábiles, verificación de certificados y CSV y quejas/sugerencias.',
      'Un foro abierto de debate político moderado por el Consejo de Transparencia y Buen Gobierno.',
      'El código fuente completo y las claves privadas de cifrado de todos los servidores ministeriales.',
      'El listado público con nombre y DNI de todos los ciudadanos que hayan presentado solicitudes ese año.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 11 RD 203/2021: Toda sede electrónica debe ofrecer identificación del órgano titular, fecha y hora oficial, calendario de días inhábiles, relación de servicios/procedimientos, verificación de certificados y de CSV, carta de servicios electrónicos y cauce para quejas y sugerencias.',
  },
  {
    id: 'qs2-b2t04-04',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'RD 203/2021 · Sede',
    question:
      'Según el artículo 12 del RD 203/2021, ¿mediante qué norma se crea una sede electrónica o sede electrónica asociada en la Administración General del Estado y sus organismos públicos?',
    options: [
      'Mediante Ley Orgánica aprobada por mayoría absoluta del Congreso de los Diputados.',
      'Mediante Decreto Legislativo dictado por el Consejo de Ministros previa Ley de Bases.',
      'Mediante instrucción interna del Subdirector General de Tecnologías sin publicación en el BOE.',
      'Mediante Orden ministerial o Resolución del titular del organismo público, publicada en el BOE.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 12.1 RD 203/2021: Las sedes electrónicas y sedes electrónicas asociadas en el ámbito estatal se crean por Orden ministerial o Resolución del titular del organismo público/entidad de derecho público, publicada en el BOE, previo informe favorable de los ministerios competentes en Hacienda y Transformación Digital/Función Pública.',
  },
  {
    id: 'qs2-b2t04-05',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'RD 203/2021 · Sede',
    question:
      'De acuerdo con el artículo 38.2 de la LRJSP y el artículo 10 del RD 203/2021, ¿sobre quién recae la responsabilidad de la integridad, veracidad y actualización de la información y servicios de una sede electrónica?',
    options: [
      'Sobre la empresa privada proveedora del alojamiento web o del certificado SSL de sitio.',
      'Sobre el ciudadano usuario que accede a la sede electrónica con certificado cualificado.',
      'Sobre la Fábrica Nacional de Moneda y Timbre como autoridad certificadora de confianza.',
      'Sobre la Administración titular de la sede electrónica (sin perjuicio del órgano gestor del contenido).',
    ],
    correctIndex: 3,
    explanation:
      'Art. 38.2 LRJSP y art. 10 RD 203/2021: El establecimiento de una sede electrónica conlleva la responsabilidad del titular respecto de la integridad, veracidad y actualización de la información y los servicios a los que pueda accederse a través de la misma.',
  },
  {
    id: 'qs2-b2t04-06',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'LRJSP art. 41 · AAA',
    question:
      'Conforme al artículo 41.2 de la Ley 40/2015 (LRJSP), antes de implantar una Actuación Administrativa Automatizada (AAA), ¿qué debe establecerse previamente?',
    options: [
      'El órgano competente para especificaciones, programación, mantenimiento, control y auditoría, y el de impugnación.',
      'La conformidad expresa por escrito de todos los ciudadanos potencialmente afectados por el trámite.',
      'La autorización judicial previa de la Sala de lo Contencioso-Administrativo de la Audiencia Nacional.',
      'La supresión total de los recursos administrativos ordinarios contra los actos dictados automáticamente.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 41.2 LRJSP: En caso de actuación administrativa automatizada deberá establecerse previamente el órgano u órganos competentes para especificaciones, programación, mantenimiento, supervisión, control de calidad y, en su caso, auditoría del sistema, e indicarse el órgano responsable a efectos de impugnación.',
  },
  {
    id: 'qs2-b2t04-07',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'LRJSP art. 40 · Sello',
    question:
      'De acuerdo con el artículo 40 de la LRJSP y el artículo 19 del RD 203/2021, ¿qué datos identificativos debe incluir un Sello Electrónico de Administración Pública, órgano o entidad?',
    options: [
      'Exclusivamente la dirección postal de la sede ministerial y el horario de atención presencial.',
      'El número de identificación fiscal (NIF), la denominación correspondiente y, en su caso, el titular del órgano.',
      'Únicamente el nombre comercial de la aplicación informática y la versión del sistema operativo.',
      'La huella dactilar cifrada de todos los funcionarios destinados en la Dirección General emisora.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 40.1 LRJSP y art. 19 RD 203/2021: Los sellos electrónicos se basan en certificados electrónicos reconocidos o cualificados e incluyen el NIF y la denominación correspondiente, así como, en su caso, la identidad de la persona titular del órgano.',
  },
  {
    id: 'qs2-b2t04-08',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'LPAC art. 12 · RFH',
    question:
      'Según el artículo 12.2 de la LPAC y el artículo 30 del RD 203/2021, para que un funcionario habilitado realice la identificación o firma electrónica en nombre de un ciudadano no obligado:',
    options: [
      'Basta con una llamada telefónica posterior sin que el interesado deba identificarse presencialmente.',
      'El funcionario puede firmar sin consentimiento del ciudadano siempre que exista urgencia en el plazo.',
      'El interesado debe identificarse ante el funcionario y prestar consentimiento expreso del que quede constancia.',
      'Solo puede realizarse en procedimientos tributarios, quedando excluidas las solicitudes de ayudas.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 12.2 LPAC y art. 30 RD 203/2021: Para que un funcionario inscrito en el Registro de Funcionarios Habilitados (RFH) identifique o firme electrónicamente en nombre de un ciudadano no obligado, este debe identificarse ante el funcionario y prestar consentimiento expreso del que quede constancia.',
  },
  {
    id: 'qs2-b2t04-09',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'LPAC art. 6 · REA',
    question:
      'Conforme al artículo 6.4 de la LPAC, ¿cuáles son las tres tipologías de poderes que pueden inscribirse en el Registro Electrónico de Apoderamientos (REA / Apodera)?',
    options: [
      'Poder judicial penal, poder notarial mercantil y poder sindical colectivo de representación.',
      'Poder presencial anual, poder telefónico bienal y poder telemático de duración indefinida.',
      'Poder general ante cualquier AAPP (A), general ante una AAPP/organismo (B) y para trámites específicos (C).',
      'Poder de consulta de datos fiscales, poder de cobro en ventanilla y poder de voto electrónico.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 6.4 LPAC: Los poderes inscribibles en el REA son: (a) general para cualquier actuación ante cualquier Administración; (b) general para cualquier actuación ante una Administración u Organismo concreto; y (c) para la realización únicamente de determinados trámites especificados en el poder.',
  },
  {
    id: 'qs2-b2t04-10',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'LPAC art. 6 · Apud acta',
    question:
      'De acuerdo con el artículo 6.5 de la LPAC, ¿por qué dos vías puede otorgarse un apoderamiento «apud acta» para actuar ante las Administraciones Públicas?',
    options: [
      'Mediante comparecencia electrónica en sede con firma electrónica o comparecencia personal en OAMR.',
      'Exclusivamente mediante escritura pública notarial o mediante certificación del Registro Mercantil.',
      'Por correo electrónico ordinario sin firma o mediante llamada grabada al teléfono estatal 060.',
      'Únicamente ante un Juzgado de Primera Instancia o ante la Comisión Nacional de los Mercados.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 6.5 LPAC: El apoderamiento apud acta se otorga mediante comparecencia electrónica en la sede electrónica correspondiente (con firma electrónica) o mediante comparecencia personal en las Oficinas de Asistencia en Materia de Registros (OAMR).',
  },
  {
    id: 'qs2-b2t04-11',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'RD 203/2021 · DEHú',
    question:
      'Según el artículo 42.1 del RD 203/2021, en el ámbito de la Administración General del Estado y sus organismos públicos, ¿dónde debe ponerse a disposición toda notificación electrónica?',
    options: [
      'Únicamente mediante correo electrónico ordinario enviado a la cuenta particular del ciudadano.',
      'En la Dirección Electrónica Habilitada única (DEHú), y de forma complementaria en la sede del órgano.',
      'Exclusivamente en el tablón edictal único del Boletín Oficial del Estado sin acceso individual.',
      'En la aplicación privada de mensajería instantánea elegida libremente por cada Ministerio.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 42.1 RD 203/2021: En el ámbito estatal, toda notificación electrónica deberá ponerse a disposición del interesado en la Dirección Electrónica Habilitada única (DEHú), sin perjuicio de su puesta a disposición complementaria en la sede electrónica del órgano actuante.',
  },
  {
    id: 'qs2-b2t04-12',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'LPAC art. 41.7',
    question:
      'Cuando el interesado fuera notificado por distintos cauces (por ejemplo, en papel y por medios electrónicos), según el artículo 41.7 de la LPAC, ¿qué fecha se tomará como fecha de notificación?',
    options: [
      'Siempre la fecha de la notificación en papel, aunque hubiera abierto antes la electrónica.',
      'Siempre la fecha de la notificación electrónica, aunque hubiera recibido antes la carta certificada.',
      'La fecha de la última notificación practicada para ampliar el plazo de recurso al ciudadano.',
      'La fecha de aquella notificación que se hubiera producido en primer lugar.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 41.7 LPAC (y art. 42.5 RD 203/2021): Cuando el interesado fuera notificado por distintos cauces, se tomará como fecha de notificación la de aquella que se hubiera producido en primer lugar.',
  },
  {
    id: 'qs2-b2t04-13',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'LPAC art. 41.2',
    question:
      'Conforme al artículo 41.2 de la LPAC, ¿en qué dos supuestos las Administraciones Públicas en NINGÚN CASO efectuarán notificaciones por medios electrónicos?',
    options: [
      'Cuando acompañen elementos no convertibles a formato electrónico o contengan medios de pago como cheques.',
      'Cuando el destinatario sea una persona jurídica de más de 50 trabajadores o un empleado público.',
      'Cuando el acto notificado corresponda a una resolución sancionadora o a una liquidación tributaria.',
      'Cuando el procedimiento haya sido iniciado de oficio o exceda de seis meses de tramitación.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 41.2 LPAC: En ningún caso se efectuarán por medios electrónicos las notificaciones (a) acompañadas de elementos no susceptibles de conversión en formato electrónico y (b) las que contengan medios de pago a favor de los obligados, tales como cheques.',
  },
  {
    id: 'qs2-b2t04-14',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'LRJSP art. 44',
    question:
      'De acuerdo con el artículo 44 de la LRJSP, en el «intercambio electrónico de datos en entornos cerrados de comunicación» entre Administraciones Públicas:',
    options: [
      'Los documentos electrónicos transmitidos carecen de validez jurídica si no se imprimen y compulsan.',
      'Solo pueden intercambiarse estadísticas anónimas, quedando prohibido el intercambio de expedientes.',
      'Los documentos transmitidos son válidos a efectos de autenticación e identificación según lo acordado.',
      'Es obligatorio incorporar siempre la firma manuscrita escaneada de los dos titulares departamentales.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 44 LRJSP: Los documentos electrónicos transmitidos en entornos cerrados de comunicaciones establecidos entre AAPP, órganos y organismos serán considerados válidos a efectos de autenticación e identificación de emisores y receptores conforme a las condiciones fijadas (convenio o normativa).',
  },
  {
    id: 'qs2-b2t04-15',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'LRJSP art. 157 · ENI',
    question:
      'Según el artículo 157 de la LRJSP y el ENI (RD 4/2010), respecto a la reutilización de aplicaciones propiedad de las Administraciones Públicas (directorio CTT):',
    options: [
      'Cada Administración tiene prohibido ceder sus aplicaciones informáticas a otras por motivos de competencia.',
      'Las AAPP pondrán sus aplicaciones a disposición de cualquier otra que lo solicite, salvo seguridad o derechos.',
      'La cesión de software entre AAPP exige siempre el pago de una licencia comercial a precio de mercado.',
      'Únicamente las Entidades Locales de menos de 20.000 habitantes pueden compartir aplicaciones públicas.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 157 LRJSP y ENI (RD 4/2010): Las AAPP deben poner a disposición de otras Administraciones las aplicaciones de su titularidad (declaradas de fuentes abiertas y publicadas en el directorio general CTT de la AGE), salvo afección a seguridad nacional o propiedad intelectual de terceros.',
  },
  {
    id: 'qs2-b2t04-16',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'RD 203/2021 · Expediente',
    question:
      'Conforme al artículo 51 del RD 203/2021 y al artículo 70 de la LPAC, ¿cómo se folia un expediente electrónico y qué ocurre si un documento se necesita en varios expedientes?',
    options: [
      'Se folia manualmente con sello correlativo y un documento nunca puede figurar en dos expedientes.',
      'Se prescinde de índice electrónico en los expedientes tramitados en la AGE por agilidad procesal.',
      'El índice electrónico autenticado solo es exigible cuando el expediente supera los cien documentos.',
      'Se folia mediante índice electrónico autenticado y un mismo documento puede integrar varios expedientes.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 70.3 LPAC y art. 51 RD 203/2021: El foliado de los expedientes electrónicos se realiza mediante un índice electrónico autenticado que garantiza su integridad y recuperación, pudiendo un mismo documento electrónico integrarse en varios expedientes.',
  },
  {
    id: 'qs2-b2t04-17',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'RD 203/2021 · Archivo',
    question:
      'De acuerdo con el artículo 54 del RD 203/2021 sobre archivo electrónico de documentos, ¿qué obligación existe respecto al cambio de formato o soporte a lo largo del tiempo?',
    options: [
      'Garantizar el traslado o migración de los datos a otros formatos y soportes que aseguren su acceso.',
      'Conservar obligatoriamente los ordenadores originales de hace veinte años sin migrar ningún fichero.',
      'Convertir todos los expedientes electrónicos a imágenes sin metadatos al cumplirse el primer año.',
      'Delegar la custodia permanente de los expedientes estatales en servidores situados fuera de la UE.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 54 RD 203/2021 y art. 17.3 LPAC: La conservación electrónica exige aplicar las medidas del ENS y garantizar la posibilidad de trasladar los datos a nuevos formatos y soportes (migración/conversión conforme a ENI) para preservar la accesibilidad y validez a largo plazo.',
  },
  {
    id: 'qs2-b2t04-18',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'PAE · CIRCE · DUE',
    question:
      'En los Puntos de Atención al Emprendedor (PAE) y el sistema CIRCE (Ley 14/2013 y RD 127/2015), ¿qué función cumple el Documento Único Electrónico (DUE)?',
    options: [
      'Sustituir al DNI electrónico de los socios administradores en todos sus trámites personales.',
      'Sustituir múltiples formularios ante distintas AAPP para crear, dar de alta o cesar empresas en un trámite.',
      'Conceder automáticamente licencias municipales de obra mayor sin intervención del Ayuntamiento.',
      'Actuar como póliza bancaria de préstamo avalada directamente por el Instituto de Crédito Oficial.',
    ],
    correctIndex: 1,
    explanation:
      'Ley 14/2013 y RD 127/2015: El DUE (gratuito en todo caso) concentra en un único instrumento telemático vía CIRCE la información necesaria para sustituir múltiples formularios administrativos ante distintas AAPP y registros en la creación, inicio o cese de actividad empresarial.',
  },
  {
    id: 'qs2-b2t04-19',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'PAGe · Carpeta / DEHú',
    question:
      'En los servicios digitales de la AGE regulados en el RD 203/2021, ¿qué diferencia funcional principal existe entre «Mi Carpeta Ciudadana» (art. 8) y la «DEHú» (art. 42)?',
    options: [
      'Mi Carpeta Ciudadana es exclusiva para empresas mercantiles y la DEHú es exclusiva para funcionarios.',
      'Ambas herramientas son exactamente la misma plataforma diferenciada solo por su denominación autonómica.',
      'Carpeta Ciudadana centraliza datos, expedientes y consultas del PAGe; DEHú es el buzón único de notificaciones.',
      'La DEHú sirve para pedir citas previas sanitarias y Mi Carpeta Ciudadana solo para abonar tributos locales.',
    ],
    correctIndex: 2,
    explanation:
      'Arts. 8 y 42 RD 203/2021: Carpeta Ciudadana (en el PAGe) es el área personalizada integral para consultar expedientes, registros, datos en poder de AAPP, citas y notificaciones; la DEHú (Dirección Electrónica Habilitada única) es el punto único estatal de puesta a disposición de notificaciones y comunicaciones electrónicas.',
  },
  {
    id: 'qs2-b2t04-20',
    topicId: 'B2-T04',
    block: 'B2',
    tag: 'ENS · RD 311/2022',
    question:
      'Según el artículo 5 del Esquema Nacional de Seguridad (RD 311/2022), ¿cuántos «principios básicos» fundamentan la seguridad de los sistemas de información del sector público?',
    options: [
      '3 principios básicos.',
      '5 principios básicos.',
      '12 principios básicos.',
      '7 principios básicos.',
    ],
    correctIndex: 3,
    explanation:
      'Art. 5 ENS (RD 311/2022): El ENS establece 7 principios básicos (seguridad como proceso integral, gestión basada en riesgos, prevención/detección/respuesta/conservación, existencia de líneas de defensa, vigilancia continua, reevaluación periódica y función diferenciada), junto con 15 requisitos mínimos y 5 dimensiones.',
  },

  // ================= B2-T05: Informática Básica y Seguridad (20 preguntas nuevas) =================
  {
    id: 'qs2-b2t05-01',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Arquitectura CPU',
    question:
      'Dentro de la CPU en la arquitectura Von Neumann, ¿qué funciones desempeñan respectivamente la Unidad de Control (UC), la ALU y el Contador de Programa (PC)?',
    options: [
      'La UC realiza cálculos en coma flotante; la ALU guarda el sistema operativo; y el PC regula el ventilador.',
      'La UC decodifica y controla; la ALU ejecuta operaciones aritmético-lógicas; y el PC apunta a la próxima instrucción.',
      'La UC gestiona puertos USB externos; la ALU formatea particiones GPT; y el PC almacena claves de red.',
      'La UC y la ALU residen en la tarjeta gráfica dedicada, mientras que el PC se aloja en la caché L3 externa.',
    ],
    correctIndex: 1,
    explanation:
      'Arquitectura Von Neumann: La Unidad de Control (UC) coordina y decodifica instrucciones; la Unidad Aritmético-Lógica (ALU) ejecuta cálculos aritméticos y operaciones lógicas; y el Contador de Programa (Program Counter, PC) es el registro que apunta a la dirección de la próxima instrucción.',
  },
  {
    id: 'qs2-b2t05-02',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Jerarquía memoria',
    question:
      'Ordenadas de MAYOR a MENOR velocidad de acceso (y de menor a mayor capacidad habitual), ¿cuál es la secuencia correcta en la jerarquía de memoria?',
    options: [
      'Memoria principal (RAM) → Registros de la CPU → Memoria Caché (L1/L2/L3) → SSD NVMe → HDD.',
      'Memoria Caché (L1/L2/L3) → Registros de la CPU → SSD NVMe → Memoria principal (RAM) → HDD.',
      'Registros de la CPU → Memoria Caché (L1/L2/L3) → Memoria principal (RAM) → SSD NVMe → HDD.',
      'HDD → SSD NVMe → Memoria principal (RAM) → Memoria Caché (L1/L2/L3) → Registros de la CPU.',
    ],
    correctIndex: 2,
    explanation:
      'Jerarquía de memoria: De mayor velocidad (y menor capacidad/mayor coste por bit) a menor velocidad: Registros internos de CPU > Caché (L1 > L2 > L3) > RAM (DRAM) > Almacenamiento secundario (SSD NVMe > SSD SATA > HDD).',
  },
  {
    id: 'qs2-b2t05-03',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Memorias · SRAM/DRAM',
    question:
      '¿Qué diferencia técnica fundamental distingue a la memoria SRAM (caché del procesador) de la memoria DRAM (RAM principal)?',
    options: [
      'La SRAM usa biestables sin refresco y es más rápida y cara; la DRAM usa condensadores con refresco periódico.',
      'La SRAM es una memoria no volátil de disco magnético, mientras que la DRAM solo se usa en tarjetas gráficas.',
      'La SRAM necesita refresco eléctrico periódico por sus condensadores, mientras que la DRAM no requiere refresco.',
      'Ambas memorias conservan íntegramente su información sin corriente eléctrica durante varios años seguidos.',
    ],
    correctIndex: 0,
    explanation:
      'Memorias volátiles: La SRAM (Static RAM, usada en caché) almacena bits en circuitos biestables sin refresco periódico (muy rápida y cara); la DRAM (Dynamic RAM, memoria principal) emplea condensadores que deben refrescarse continuamente (más lenta, pero mucho más densa y barata).',
  },
  {
    id: 'qs2-b2t05-04',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Memorias · ROM/Flash',
    question:
      'Dentro de las memorias NO volátiles, ¿qué diferencia existe entre una memoria EPROM y una memoria EEPROM / Flash?',
    options: [
      'La EPROM se borra formateando el disco duro, mientras que la EEPROM no puede volver a escribirse jamás.',
      'La EPROM es una memoria volátil mantenida por pila y la memoria Flash solo admite lectura de fábrica.',
      'Ambas requieren obligatoriamente exposición a rayos X para modificar un único byte almacenado.',
      'La EPROM se borra mediante luz ultravioleta y la EEPROM/Flash se borra y reprograma eléctricamente.',
    ],
    correctIndex: 3,
    explanation:
      'Tipos de ROM: ROM (grabada en fábrica), PROM (programable una vez), EPROM (borrable por luz ultravioleta), EEPROM (borrable eléctricamente byte a byte) y Flash (derivada de EEPROM, borrable y reescribible eléctricamente por bloques, base de SSD, USB y UEFI).',
  },
  {
    id: 'qs2-b2t05-05',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Numeración',
    question:
      'En sistemas de numeración, ¿a qué valor en decimal (base 10) equivale el hexadecimal `2A` (base 16), y cuántos valores distintos representa 1 Byte (8 bits)?',
    options: [
      'Equivale a 30 en decimal y representa 128 valores distintos (0 a 127).',
      'Equivale a 210 en decimal y representa 512 valores distintos (0 a 511).',
      'Equivale a 36 en decimal y representa 64 valores distintos (0 a 63).',
      'Equivale a 42 en decimal y representa 256 valores distintos (0 a 255).',
    ],
    correctIndex: 3,
    explanation:
      'Conversión hexadecimal a decimal: 2A₁₆ = (2 × 16¹) + (10 × 16⁰) = 32 + 10 = 42₁₀ (donde A = 10). Además, 1 Byte = 8 bits permite representar 2⁸ = 256 combinaciones distintas (números sin signo del 0 al 255).',
  },
  {
    id: 'qs2-b2t05-06',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Unidades medida',
    question:
      '¿Cuál es la diferencia normativa entre los prefijos decimales del Sistema Internacional (KB, MB, GB) y los prefijos binarios IEC (KiB, MiB, GiB)?',
    options: [
      'Los prefijos SI usan potencias de 10 (1 KB = 1.000 B) y los binarios IEC potencias de 2 (1 KiB = 1.024 B).',
      'Los prefijos decimales SI usan potencias de 2 (×1.024) y los binarios IEC usan potencias de 10 (×1.000).',
      'Los prefijos KiB, MiB y GiB se utilizan exclusivamente para medir velocidad de red en bits por segundo.',
      'No existe diferencia numérica alguna entre 1 GB y 1 GiB; solo cambia el idioma del sistema operativo.',
    ],
    correctIndex: 0,
    explanation:
      'Estándar IEC vs SI: Los prefijos SI son decimales (1 KB = 10³ = 1.000 B; 1 GB = 10⁹ B), empleados por fabricantes de discos; los prefijos IEC son binarios (1 KiB = 2¹⁰ = 1.024 B; 1 GiB = 2³⁰ B), razón por la que un disco de «1 TB» muestra ~931 GiB en Windows.',
  },
  {
    id: 'qs2-b2t05-07',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Codificación',
    question:
      'En representación de caracteres, ¿qué ventaja fundamental ofrece la codificación UTF-8 (Unicode) frente al estándar ASCII clásico de 7 bits?',
    options: [
      'UTF-8 limita el alfabeto a 64 símbolos en mayúsculas para ahorrar ancho de banda en red.',
      'UTF-8 usa longitud variable (1–4 bytes), es compatible con ASCII y abarca alfabetos mundiales y emojis.',
      'UTF-8 es incompatible con los caracteres ingleses de ASCII y ocupa siempre 8 bytes fijos por letra.',
      'ASCII de 7 bits codifica más de un millón de caracteres internacionales mientras UTF-8 solo codifica 128.',
    ],
    correctIndex: 1,
    explanation:
      'ASCII clásico (7 bits) solo representa 128 caracteres (sin tildes ni «ñ»). Unicode en su codificación UTF-8 utiliza de 1 a 4 bytes de forma variable, manteniendo compatibilidad total con los 128 códigos ASCII (1 byte) y cubriendo todos los sistemas de escritura mundiales.',
  },
  {
    id: 'qs2-b2t05-08',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Periféricos',
    question:
      'Según su sentido de flujo de datos con el ordenador, ¿qué grupo está formado EXCLUSIVAMENTE por periféricos mixtos (Entrada/Salida)?',
    options: [
      'Teclado, ratón óptico, escáner plano y micrófono.',
      'Monitor no táctil, impresora láser simple, plotter y altavoces.',
      'Pantalla táctil, impresora multifunción, tarjeta de red y módem/router.',
      'Lector de código de barras, webcam, proyector y trazador gráfico.',
    ],
    correctIndex: 2,
    explanation:
      'Clasificación de periféricos: Entrada (teclado, ratón, escáner, micrófono, lector códigos), Salida (monitor no táctil, impresora simple, plotter, altavoces, proyector) y Entrada/Salida o mixtos (pantalla táctil, impresora multifunción, tarjeta de red, módem, memorias USB/discos externos).',
  },
  {
    id: 'qs2-b2t05-09',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Almacenamiento · HDD',
    question:
      'En la estructura física y lógica de un disco duro magnético tradicional (HDD), ¿qué diferencia existe entre un «sector» y un «clúster» (unidad de asignación)?',
    options: [
      'El clúster es el brazo mecánico del cabezal lector y el sector es el conector de alimentación SATA.',
      'El sector agrupa varios platos magnéticos completos y el clúster equivale exactamente a 1 bit individual.',
      'El sector es la unidad física mínima en una pista y el clúster es la unidad lógica mínima de asignación.',
      'Ambos términos designan exclusivamente celdas de memoria flash NAND en unidades SSD NVMe.',
    ],
    correctIndex: 2,
    explanation:
      'Geometría HDD: Los platos se dividen en pistas concéntricas y estas en sectores (unidad física mínima, 512 B o 4 KiB). El sistema de archivos agrupa varios sectores en un clúster (unidad mínima lógica asignable a un archivo).',
  },
  {
    id: 'qs2-b2t05-10',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Almacenamiento · SSD',
    question:
      '¿Por qué una unidad SSD con protocolo NVMe (habitualmente M.2) alcanza velocidades muy superiores a una unidad SSD conectada por SATA III?',
    options: [
      'Porque NVMe se comunica por el bus PCIe con colas paralelas, superando el límite de ~600 MB/s de SATA III.',
      'Porque las unidades NVMe emplean platos magnéticos a 15.000 rpm en lugar de chips de memoria flash.',
      'Porque SATA III únicamente puede funcionar con sistemas de archivos FAT32 menores de 4 GB.',
      'Porque NVMe comprime automáticamente todos los ficheros en formato ZIP dentro de la memoria CMOS.',
    ],
    correctIndex: 0,
    explanation:
      'Interfaz SSD: SATA III fue diseñada para discos mecánicos y limita el rendimiento a ~600 MB/s (6 Gbps). NVMe (Non-Volatile Memory Express) opera sobre el bus PCIe (p. ej. ranura M.2), ofreciendo latencias muy bajas y velocidades de varios GB/s.',
  },
  {
    id: 'qs2-b2t05-11',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Particiones · MBR/GPT',
    question:
      'Al comparar las tablas de particiones MBR (Master Boot Record) y GPT (GUID Partition Table), señale la afirmación correcta:',
    options: [
      'MBR admite discos de hasta 128 TB y hasta 256 particiones primarias sin partición extendida.',
      'MBR limita el disco a ~2,2 TB y 4 particiones primarias; GPT (UEFI) supera 2,2 TB y admite 128 en Windows.',
      'GPT únicamente funciona con firmware BIOS heredado y limita el tamaño de partición a 2,2 TB.',
      'Tanto MBR como GPT impiden arrancar sistemas operativos de 64 bits como Windows 11.',
    ],
    correctIndex: 1,
    explanation:
      'MBR vs GPT: MBR (BIOS clásica) soporta discos de hasta 2,2 TB y máximo 4 particiones primarias (o 3 primarias + 1 extendida). GPT (estándar UEFI) admite discos muy superiores a 2,2 TB, hasta 128 particiones primarias en Windows y copia redundante de la tabla.',
  },
  {
    id: 'qs2-b2t05-12',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Sistemas de archivos',
    question:
      '¿Qué conjunto de características técnicas incorpora el sistema de archivos NTFS (predeterminado en Windows) frente a FAT32 y exFAT?',
    options: [
      'Límite máximo de 4 GB por archivo individual y ausencia total de control de permisos de usuario.',
      'Compatibilidad exclusiva con discos ópticos CD-ROM y nombres limitados a ocho caracteres.',
      'Incapacidad de operar en unidades de estado sólido (SSD) y ausencia de registro de fallos.',
      'Permisos granulares ACL, registro transaccional (journaling), cifrado EFS y compresión nativa.',
    ],
    correctIndex: 3,
    explanation:
      'NTFS (New Technology File System): Sistema predeterminado de Windows; supera el límite de 4 GB de FAT32 y ofrece seguridad mediante listas de control de acceso (ACL), journaling (tolerancia a cortes eléctricos), cifrado EFS, cuotas de disco y compresión nativa.',
  },
  {
    id: 'qs2-b2t05-13',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Copias de seguridad',
    question:
      'En estrategias de copias de seguridad (backup), ¿qué diferencia existe entre una copia INCREMENTAL y una copia DIFERENCIAL?',
    options: [
      'La incremental guarda cambios desde la última copia (restaura todas); la diferencial desde la última completa.',
      'La diferencial guarda solo los cambios de la última hora y la incremental copia siempre todo el disco.',
      'La incremental permite restaurar todo el sistema usando únicamente el último fichero incremental.',
      'Ambas modalidades copian siempre el 100 % de los archivos y no se distinguen al restaurar datos.',
    ],
    correctIndex: 0,
    explanation:
      'Backup Incremental vs Diferencial: La incremental guarda cambios desde el último respaldo de cualquier tipo (rápida y pequeña, pero restauración larga: completa + toda la cadena de incrementales). La diferencial guarda todos los cambios acumulados desde la última completa (restauración rápida: completa + última diferencial).',
  },
  {
    id: 'qs2-b2t05-14',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Cloud Computing',
    question:
      'Dentro de los modelos de servicio de Cloud Computing, ¿qué distingue específicamente a IaaS (Infraestructura como Servicio) de PaaS (Plataforma como Servicio)?',
    options: [
      'IaaS ofrece únicamente aplicaciones ofimáticas web listas para usar y PaaS alquila hardware sin red.',
      'IaaS solo gestiona contenedores Docker y PaaS equivale a instalar un servidor físico en local.',
      'IaaS ofrece infraestructura virtual (el cliente gestiona el SO) y PaaS entorno de desarrollo sin gestionar el SO.',
      'IaaS y PaaS impiden desplegar aplicaciones corporativas desarrolladas a medida por el organismo.',
    ],
    correctIndex: 2,
    explanation:
      'Modelos Cloud: IaaS (máquinas virtuales, red y almacenamiento; el cliente gestiona SO y apps), CaaS (contenedores gestionados), PaaS (entorno de desarrollo/despliegue donde el proveedor gestiona hardware y SO) y SaaS (software final listo para usar, como Microsoft 365).',
  },
  {
    id: 'qs2-b2t05-15',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Seguridad · Malware',
    question:
      'En la clasificación del malware, ¿qué caracteriza respectivamente a un «Troyano», un «Keylogger» y una «Botnet»?',
    options: [
      'El troyano se replica por red solo; el keylogger cifra el disco pidiendo rescate; y la botnet es un cortafuegos.',
      'El troyano aparenta ser legítimo; el keylogger captura pulsaciones de teclado; y la botnet es una red de zombis.',
      'El troyano es un antivirus gratuito; el keylogger optimiza el registro; y la botnet es una copia en la nube.',
      'Los tres términos designan técnicas de ingeniería social por correo electrónico sin código ejecutable.',
    ],
    correctIndex: 1,
    explanation:
      'Tipología malware: Troyano (apariencia inofensiva, abre puerta trasera o roba datos, no se autorreplica por sí solo), Keylogger (spyware que captura pulsaciones de teclado) y Botnet (red de equipos zombis controlados por un atacante, p. ej. para ataques DDoS o spam masivo).',
  },
  {
    id: 'qs2-b2t05-16',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Ingeniería social',
    question:
      'Dentro de las técnicas de ingeniería social orientadas al engaño y robo de credenciales, ¿qué diferencia a «Spear Phishing», «Smishing» y «Vishing»?',
    options: [
      'Spear Phishing usa puertos USB infectados; Smishing ataca el BIOS; y Vishing solo afecta a redes Wi-Fi.',
      'Spear Phishing afecta solo a servidores Linux; Smishing a teléfonos fijos; y Vishing a impresoras.',
      'Los tres ataques requieren necesariamente la instalación previa de un ransomware en el servidor central.',
      'Spear Phishing es dirigido a una víctima concreta; Smishing emplea SMS; y Vishing llamadas de voz.',
    ],
    correctIndex: 3,
    explanation:
      'Variantes de Phishing (ingeniería social): Phishing (masivo por email/web), Spear Phishing (selectivo y personalizado contra un objetivo específico), Smishing (SMS + phishing) y Vishing (Voice + phishing, suplantación por llamada telefónica).',
  },
  {
    id: 'qs2-b2t05-17',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Criptografía · Firma',
    question:
      'En criptografía asimétrica (clave pública) aplicada a la firma electrónica, ¿qué clave usa el firmante para generar la firma y cuál usa el receptor para verificarla?',
    options: [
      'El firmante cifra el resumen (hash) con su clave PRIVADA y el receptor verifica con la clave PÚBLICA del firmante.',
      'El firmante cifra el documento con la clave PÚBLICA del receptor y este verifica con su propia clave privada.',
      'Tanto el firmante como el receptor utilizan la misma clave simétrica compartida por correo electrónico.',
      'La firma electrónica prescinde de claves criptográficas y utiliza solo una imagen escaneada de la rúbrica.',
    ],
    correctIndex: 0,
    explanation:
      'Criptografía asimétrica en firma electrónica: Para FIRMAR se cifra el hash del documento con la clave PRIVADA del emisor (garantizando autoría y no repudio); para VERIFICAR cualquiera emplea la clave PÚBLICA del emisor (asociada a su certificado digital) y compara el hash obtenido.',
  },
  {
    id: 'qs2-b2t05-18',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Criptografía · Hash',
    question:
      '¿Qué propiedad técnica esencial define a una función resumen o «Hash» criptográfico (como SHA-256) empleada en firma electrónica e integridad?',
    options: [
      'Es una función reversible que reconstruye íntegramente el documento original a partir de su huella.',
      'Es unidireccional y de tamaño fijo; cualquier cambio mínimo altera el hash, garantizando integridad.',
      'Comprime el archivo reduciendo su peso a la mitad para enviarlo más rápido por correo electrónico.',
      'Exige conexión permanente a Internet para generar una contraseña distinta cada sesenta segundos.',
    ],
    correctIndex: 1,
    explanation:
      'Función Hash (ej. SHA-256): Algoritmo unidireccional (no reversible) que produce un resumen de tamaño fijo (256 bits en SHA-256). Gracias al efecto avalancha, cambiar un solo bit del archivo altera radicalmente el hash, permitiendo comprobar la integridad.',
  },
  {
    id: 'qs2-b2t05-19',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'ENS · Categorías',
    question:
      'Conforme al Anexo I del Esquema Nacional de Seguridad (RD 311/2022), ¿cómo se determina si un sistema de información público pertenece a categoría BÁSICA, MEDIA o ALTA?',
    options: [
      'Calculando la media aritmética simple de las puntuaciones de las cinco dimensiones de seguridad.',
      'En función exclusivamente del número de ordenadores conectados a la red local del edificio.',
      'Por la valoración más alta alcanzada en cualquiera de sus cinco dimensiones (C-I-T-A-D) según impacto.',
      'Por libre elección del jefe de unidad sin valorar el impacto sobre los servicios ni sobre los derechos.',
    ],
    correctIndex: 2,
    explanation:
      'Anexo I ENS (RD 311/2022): Un sistema es de categoría ALTA si alguna de sus 5 dimensiones (Confidencialidad, Integridad, Trazabilidad, Autenticidad o Disponibilidad) alcanza nivel ALTO; MEDIA si ninguna es alta pero al menos una es media; y BÁSICA si todas las dimensiones afectadas son de nivel bajo.',
  },
  {
    id: 'qs2-b2t05-20',
    topicId: 'B2-T05',
    block: 'B2',
    tag: 'Redes básicas',
    question:
      'En fundamentos de redes informáticas, ¿qué distingue a una dirección MAC de una dirección IP, y qué función desempeña el sistema DNS?',
    options: [
      'La MAC tiene 128 bits y cambia al navegar; la IP es fija de fábrica; y el DNS cifra el correo.',
      'La MAC y la IP son códigos idénticos de 32 bits del navegador, y el DNS gestiona copias en red.',
      'El DNS asigna direcciones MAC físicas a impresoras, mientras la IP convierte HTML a texto plano.',
      'La MAC es física (48 bits), la IP es lógica (32 bits IPv4 / 128 IPv6) y el DNS traduce dominios a IP.',
    ],
    correctIndex: 3,
    explanation:
      'Redes básicas: MAC (Media Access Control) es el identificador físico de 48 bits (6 bytes en hexadecimal) de la interfaz de red; IP es la dirección lógica en capa de red (IPv4 = 32 bits; IPv6 = 128 bits); y DNS (Domain Name System) resuelve nombres de dominio (p. ej. administracion.gob.es) a direcciones IP.',
  },
];
