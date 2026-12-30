import { Topic } from '../types';

export const SYLLABUS_BLOQUE_1: Topic[] = [
  {
    id: 'B1-T01',
    block: 'B1',
    number: 1,
    title: 'La Constitución Española de 1978',
    shortTitle: 'Constitución Española 1978',
    pages: 31,
    difficulty: 2,
    keyNorms: ['Constitución Española de 1978 (arts. 1 a 55)'],
    summary:
      'Estructura, fechas clave, valores superiores del ordenamiento jurídico, Título I (derechos y deberes fundamentales) y sistema de garantías y suspensión (arts. 53 y 55 CE).',
    epigrafes: [
      {
        title: '1. Estructura, fechas clave y principios generales',
        points: [
          'Aprobación Cortes: 31/10/1978; Referéndum: 06/12/1978; Sanción y promulgación Rey: 27/12/1978; Publicación BOE y entrada en vigor: 29/12/1978.',
          'Estructura: Preámbulo (sin fuerza jurídica directa), 169 artículos (Título Preliminar + 10 Títulos), 4 Disposiciones Adicionales, 9 Transitorias, 1 Derogatoria y 1 Final.',
          'Art. 1.1: Estado social y democrático de Derecho. Valores superiores: libertad, justicia, igualdad y pluralismo político.',
          'Art. 1.2–1.3: Soberanía nacional en el pueblo español; forma política: Monarquía parlamentaria.',
          'Art. 9.3: Principios garantizados (legalidad, jerarquía normativa, publicidad, irretroactividad de sancionadoras no favorables, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad).',
        ],
      },
      {
        title: '2. Derechos y deberes fundamentales (Título I, arts. 10–55)',
        points: [
          'Art. 10: Dignidad de la persona (pórtico del Título I, no incluido en ningún capítulo).',
          'Cap. I (arts. 11–13): Nacionalidad, mayoría de edad (18 años) y extranjeros.',
          'Cap. II: Igualdad (art. 14), Sección 1ª (arts. 15–29, derechos fundamentales y libertades públicas — Ley Orgánica) y Sección 2ª (arts. 30–38, derechos y deberes — ley ordinaria).',
          'Cap. III (arts. 39–52): Principios rectores de la política social y económica (incluye art. 49 reformado en 2024: personas con discapacidad).',
        ],
      },
      {
        title: '3. Garantías y suspensión de derechos (Cap. IV y V, arts. 53–55)',
        points: [
          'Nivel máximo (art. 14 + Sec. 1ª arts. 15–29): Ley Orgánica, preferencia y sumariedad ante tribunales ordinarios y Recurso de Amparo ante el TC (también objeción de conciencia art. 30.2 SOLO para amparo).',
          'Nivel medio (Cap. II completo, arts. 14–38): Vinculan a todos los poderes públicos, reserva de ley y respeto al contenido esencial (art. 53.1).',
          'Nivel mínimo (Cap. III, arts. 39–52): Informan la legislación, práctica judicial y actuación de poderes públicos; solo alegables conforme a leyes de desarrollo (art. 53.3).',
          'Suspensión general (art. 55.1): Estados de excepción y sitio (NUNCA alarma). Art. 17.3 (asistencia letrada/información detenido) SOLO suspendible en estado de sitio.',
          'Suspensión individual (art. 55.2): Bandas armadas o terrorismo por Ley Orgánica con intervención judicial y control parlamentario (solo arts. 17.2, 18.2 y 18.3).',
        ],
      },
    ],
    keyData: [
      { label: 'Artículos y Disposiciones', value: '169 arts. · 4 DA · 9 DT · 1 DD · 1 DF' },
      { label: 'Detención preventiva (art. 17.2)', value: 'Máximo 72 horas (prorrogable 48h en terrorismo)' },
      { label: 'Recurso de Amparo', value: 'Art. 14, arts. 15–29 y art. 30.2 (objeción de conciencia)' },
      { label: 'Suspensión individual (art. 55.2)', value: 'Solo arts. 17.2 (72h), 18.2 (domicilio) y 18.3 (comunicaciones)' },
    ],
    matices: [
      'El Preámbulo tiene valor interpretativo pero NO tiene fuerza jurídica vinculante directa.',
      'La objeción de conciencia (art. 30.2) está en la Sección 2ª, por lo que NO exige Ley Orgánica ni procedimiento preferente/sumario, pero SÍ tiene Recurso de Amparo.',
      'El estado de ALARMA nunca suspende derechos fundamentales (puede limitarlos, no suspenderlos).',
      'El art. 17.3 (derechos del detenido) NO se suspende en estado de excepción; únicamente en estado de sitio.',
    ],
    recuerda: [
      'Disposiciones CE: «4 Años Trabajando 9 Días, 1 Descanso, 1 Fiesta» (4 DA, 9 DT, 1 DD, 1 DF).',
      'Valores superiores (art. 1.1): LI-JU-IG-PLU (Libertad, Justicia, Igualdad, Pluralismo político).',
      'Fechas CE 1978: 31 oct (Cortes) · 6 dic (Referéndum) · 27 dic (Rey) · 29 dic (BOE/vigor).',
    ],
  },
  {
    id: 'B1-T02',
    block: 'B1',
    number: 2,
    title: 'El Tribunal Constitucional y la Corona',
    shortTitle: 'Tribunal Constitucional y Corona',
    pages: 22,
    difficulty: 2,
    keyNorms: ['CE Título IX (arts. 159–165)', 'CE Título X (arts. 166–169)', 'CE Título II (arts. 56–65)', 'LO 2/1979 (LOTC)'],
    summary:
      'Composición, funcionamiento y competencias del Tribunal Constitucional; reforma constitucional (con las 4 reformas hasta 2026); funciones del Rey, refrendo, sucesión, regencia y tutela.',
    epigrafes: [
      {
        title: '1. El Tribunal Constitucional (Título IX y LOTC)',
        points: [
          '12 magistrados nombrados por el Rey: 4 Congreso (3/5), 4 Senado (3/5 entre propuestos por CCAA), 2 Gobierno, 2 CGPJ (3/5). Mandato: 9 años, renovación por terceras partes cada 3 años.',
          'Presidente y Vicepresidente elegidos por el Pleno del TC entre sus miembros (3 años, reelegible una sola vez).',
          'Actúa en Pleno (12), 2 Salas (6 cada una) y 4 Secciones (3 cada una).',
          'Competencias: Recurso de inconstitucionalidad (plazo general 3 meses; 9 meses con comisión bilateral art. 33.2 LOTC), cuestión de inconstitucionalidad (jueces), recurso de amparo, conflictos de competencia y en defensa de la autonomía local.',
        ],
      },
      {
        title: '2. La Reforma Constitucional (Título X, arts. 166–169)',
        points: [
          'Iniciativa (art. 166): Gobierno, Congreso, Senado y Asambleas de CCAA (EXCLUIDA la iniciativa legislativa popular).',
          'Procedimiento ordinario (art. 167): 3/5 cada Cámara (o mayoría absoluta Senado + 2/3 Congreso). Referéndum facultativo si lo pide 1/10 de cualquier Cámara en los 15 días siguientes.',
          'Procedimiento agravado (art. 168): Reforma total o Título Preliminar, Cap. II Sec. 1ª del Tít. I (arts. 15–29) o Título II (Corona). Exige 2/3 ambas Cámaras, disolución Cortes, ratificación nuevas Cámaras por 2/3 y referéndum OBLIGATORIO.',
          'Art. 169: No puede iniciarse reforma en tiempo de guerra o vigencia de los estados del art. 116 (alarma, excepción o sitio).',
          'Las 4 reformas constitucionales (todas por art. 167): 1992 (art. 13.2 sufragio pasivo municipal UE), 2011 (art. 135 estabilidad presupuestaria), 15/02/2024 (art. 49 personas con discapacidad) y 19/05/2026 (art. 69.3 senador propio para Formentera).',
        ],
      },
      {
        title: '3. La Corona: funciones y refrendo (Título II, arts. 56–65)',
        points: [
          'El Rey es Jefe del Estado, símbolo de su unidad y permanencia, arbitra y modera el funcionamiento regular de las instituciones. Persona inviolable y no sujeta a responsabilidad.',
          'Refrendo (art. 64): Presidente del Gobierno, Ministros competentes, o Presidente del Congreso (solo en propuesta/nombramiento del Presidente del Gobierno y disolución art. 99.5). Excepciones sin refrendo (art. 65): distribución presupuesto Casa Real y nombramiento de sus miembros civiles y militares.',
          'Sanciona y promulga las leyes en el plazo de 15 días (art. 91).',
        ],
      },
      {
        title: '4. Sucesión, Regencia y Tutela',
        points: [
          'Sucesión (art. 57): Orden regular de primogenitura y representación (línea anterior > posterior; grado más próximo > remoto; varón > mujer; mayor edad > menor).',
          'Regencia (art. 59): Por minoría de edad (padre/madre o pariente mayor de edad más próximo) o inhabilitación reconocida por Cortes (Príncipe heredero si es mayor de edad). En defecto, Cortes nombran 1, 3 o 5 personas. Requisito: español y mayor de edad.',
          'Tutela (art. 60): 1º testamentaria, 2º legítima (padre/madre viudos), 3º dativa (Cortes). Español de nacimiento y mayor de edad. Incompatible con Regencia salvo padre, madre o ascendientes directos.',
        ],
      },
    ],
    keyData: [
      { label: 'Magistrados TC', value: '12 (4 Cong + 4 Sen + 2 Gob + 2 CGPJ) · 9 años · renov. 1/3 cada 3 años' },
      { label: '4 Reformas CE (art. 167)', value: '1992 (13.2) · 2011 (135) · 2024 (49) · 19/05/2026 (69.3 Formentera)' },
      { label: 'Límite reforma (art. 169)', value: 'No puede INICIARSE en guerra o estados art. 116 (alarma, excepción, sitio)' },
      { label: 'Requisito Regente vs Tutor', value: 'Regente: español + mayor edad · Tutor: español DE NACIMIENTO + mayor edad' },
    ],
    matices: [
      'ACTUALIZACIÓN 2026: España ya cuenta con CUATRO reformas constitucionales; la 4ª (19 de mayo de 2026) modificó el art. 69.3 para dotar de un senador propio a la isla de Formentera.',
      'El art. 14 CE (igualdad) NO está en la Sección 1ª (arts. 15–29), por lo que su reforma sigue el procedimiento ORDINARIO del art. 167, no el agravado.',
      'En el recurso de amparo NO tiene legitimación el Gobierno, pero SÍ el Defensor del Pueblo y el Ministerio Fiscal.',
      'La Reina consorte o el consorte de la Reina no pueden asumir funciones constitucionales, salvo lo dispuesto para la Regencia (art. 58).',
    ],
    recuerda: [
      'Refrendo del Presidente del Congreso (art. 64): solo 3 supuestos «PRO-NOM-DIS» (Propuesta candidato, Nombramiento Presidente, Disolución art. 99.5).',
      'Regencia (art. 59): 1, 3 o 5 personas (siempre impar).',
      'Iniciativa de reforma CE: igual que leyes EXCEPTO la Iniciativa Legislativa Popular.',
    ],
  },
  {
    id: 'B1-T03',
    block: 'B1',
    number: 3,
    title: 'Las Cortes Generales y el Defensor del Pueblo',
    shortTitle: 'Cortes Generales y Defensor del Pueblo',
    pages: 25,
    difficulty: 2,
    keyNorms: ['CE Título III (arts. 66–96)', 'CE art. 54', 'LO 3/1981 del Defensor del Pueblo'],
    summary:
      'Composición y funcionamiento del Congreso y del Senado, estatuto de parlamentarios, elaboración de leyes (LO, Decretos Legislativos, Decretos-leyes, tratados) y estatuto del Defensor del Pueblo.',
    epigrafes: [
      {
        title: '1. Las Cortes Generales: estructura y función legislativa (arts. 66–96)',
        points: [
          'Bicameralismo imperfecto: Congreso (300–400 diputados; LOREG fija 350; mínimo 2 por provincia, 1 Ceuta, 1 Melilla) y Senado (Cámara de representación territorial: 4 por provincia, 3 islas mayores, 1 islas menores — con Formentera propia tras reforma 2026 —, 2 Ceuta, 2 Melilla + autonómicos: 1 por CA + 1 por millón de habitantes).',
          'Periodos ordinarios de sesiones (art. 73): 1º septiembre–diciembre; 2º febrero–junio. Diputación Permanente: mínimo 21 miembros.',
          'Iniciativa legislativa (art. 87): Gobierno (proyectos de ley), Congreso, Senado, Asambleas CCAA e ILP (mínimo 500.000 firmas acreditadas; vedada en LO, tributarias, carácter internacional y prerrogativa de gracia).',
          'Ley Orgánica (art. 81): Derechos fundamentales, Estatutos Autonomía, LOREG y demás previstas CE. Exige mayoría absoluta del Congreso en votación final sobre el conjunto.',
          'Decreto Legislativo (arts. 82–85): Delegación expresa (Ley de Bases para textos articulados; Ley ordinaria para textos refundidos). Nunca subdelegación ni materias de LO.',
          'Decreto-ley (art. 86): Extraordinaria y urgente necesidad; convalidación/derogación SOLO por el Congreso en 30 días. Vedado en instituciones básicas, Título I completo, régimen CCAA y Derecho electoral general.',
          'Tratados internacionales (arts. 93–96): Art. 93 (LO para cesión de competencias a org. internacionales, p.ej. UE); art. 94.1 (autorización previa Cortes); art. 94.2 (informar inmediatamente a Cortes).',
        ],
      },
      {
        title: '2. El Defensor del Pueblo (art. 54 CE y LO 3/1981)',
        points: [
          'Alto comisionado de las Cortes Generales para la defensa de los derechos del Título I, supervisando la actividad de la Administración.',
          'Elección: Mandato de 5 años. Mayoría de 3/5 en Congreso y 3/5 en Senado (en segunda votación si fracasa: 3/5 Congreso y mayoría absoluta Senado).',
          'Auxiliado por 2 Adjuntos (Primero y Segundo), nombrados y separados por el propio Defensor previa conformidad de las Cámaras.',
          'Cese (art. 5 LO 3/1981): Renuncia, expiración plazo, muerte/incapacidad (declara Presidente Congreso) o negligencia notoria/condena delito doloso (deciden 3/5 de cada Cámara).',
          'Plazo quejas: 1 año desde conocimiento de los hechos. Gratuito, sin abogado ni procurador. No admite quejas anónimas. Legitimado para interponer Recurso de Inconstitucionalidad y Recurso de Amparo.',
        ],
      },
    ],
    keyData: [
      { label: 'Diputados Congreso', value: '300 a 400 (LOREG: 350 · 2 mín/prov · 1 Ceuta · 1 Melilla)' },
      { label: 'Veto / enmiendas Senado', value: '2 meses (20 días naturales si proyecto urgente)' },
      { label: 'Convalidación Decreto-ley', value: '30 días SOLO por el Congreso de los Diputados' },
      { label: 'Defensor del Pueblo', value: 'Mandato 5 años · 3/5 Congreso + 3/5 Senado (2ª: 3/5 + M.A.) · 2 Adjuntos' },
    ],
    matices: [
      'El Senado tiene 20 días NATURALES (no hábiles) para vetar o enmendar proyectos declarados urgentes por el Gobierno o el Congreso (art. 90.3 CE).',
      'Para levantar el veto del Senado en el Congreso: mayoría absoluta de inmediato, o mayoría simple pasados 2 meses desde la interposición del veto.',
      'El Decreto-ley no puede afectar a NINGÚN derecho/deber del Título I (ni siquiera Cap. III), mientras que la Ley Orgánica solo protege la Sección 1ª (arts. 15–29).',
      'Las elecciones al Congreso deben celebrarse entre los 30 y 60 días desde la terminación del mandato; el Congreso electo se convoca dentro de los 25 días siguientes (art. 68.6 CE).',
    ],
    recuerda: [
      'Sesiones Cortes: «Fe-Ju y Sep-Di» (Febrero–Junio y Septiembre–Diciembre).',
      'Materias vedadas a ILP (art. 87.3): «LO-TRI-IN-GRA» (Ley Orgánica, Tributarias, Internacionales, Gracia).',
      'Defensor del Pueblo: 5 años, 2 Adjuntos, 1 año para quejas, 3/5 para elegir.',
    ],
  },
  {
    id: 'B1-T04',
    block: 'B1',
    number: 4,
    title: 'El Poder Judicial',
    shortTitle: 'El Poder Judicial (LO 1/2025)',
    pages: 26,
    difficulty: 3,
    keyNorms: ['CE Título VI (arts. 117–127)', 'LOPJ (LO 6/1985)', 'LO 1/2025 de eficiencia del Servicio Público de Justicia', 'Ley 50/1981 (EOMF)'],
    summary:
      'Principios constitucionales del Poder Judicial, CGPJ, Tribunal Supremo, nueva planta judicial tras la LO 1/2025 (Tribunales de Instancia y Tribunal Central de Instancia), Ministerio Fiscal y Jurado.',
    epigrafes: [
      {
        title: '1. Principios constitucionales y estatuto judicial (arts. 117–127)',
        points: [
          'La justicia emana del pueblo y se administra en nombre del Rey por Jueces y Magistrados independientes, inamovibles, responsables y sometidos únicamente al imperio de la ley.',
          'Principios: unidad jurisdiccional (salvo militar estrictamente castrense), exclusividad, publicidad, oralidad (predominante en lo criminal) y motivación de sentencias.',
          'Prohibición de pertenencia a partidos políticos o sindicatos mientras estén en activo (art. 127.1 CE); sí asociaciones profesionales.',
        ],
      },
      {
        title: '2. El Consejo General del Poder Judicial (CGPJ)',
        points: [
          'Órgano de gobierno del Poder Judicial (NO es órgano jurisdiccional).',
          'Composición: Presidente (que lo es también del TS) + 20 vocales nombrados por el Rey por 5 años: 12 entre Jueces y Magistrados (6 Congreso + 6 Senado por 3/5) y 8 entre juristas de reconocida competencia con >15 años de ejercicio (4 Congreso + 4 Senado por 3/5).',
          'Órganos internos: Presidente, Vicepresidente del TS, Pleno, Comisión Permanente, Disciplinaria, de Asuntos Económicos y de Igualdad.',
        ],
      },
      {
        title: '3. Planta judicial tras la LO 1/2025 (¡Clave 2026!)',
        points: [
          'Tribunal Supremo: órgano jurisdiccional superior en todos los órdenes salvo garantías constitucionales (TC). 5 Salas: 1ª Civil, 2ª Penal, 3ª Contencioso-Administrativo, 4ª Social, 5ª Militar.',
          'Audiencia Nacional (Salas de Apelación, Penal, Contencioso-Adm. y Social — SIN Sala Civil) y el nuevo Tribunal Central de Instancia (con 5 Secciones: Instrucción, Penal, Contencioso-Adm., Vigilancia Penitenciaria y Menores).',
          'Tribunales Superiores de Justicia (TSJ) en cada CCAA (Salas Civil y Penal, Contencioso-Adm., Social) y Audiencias Provinciales.',
          'LO 1/2025 sustituye los Juzgados unipersonales por TRIBUNALES DE INSTANCIA (uno por partido judicial) organizados en Secciones (Sección Única Civil y de Instrucción, o Secciones especializadas: Civil, Instrucción, Violencia sobre la Mujer, Penal, Menores, Vigilancia Penitenciaria, Contencioso-Adm., Social y Mercantil). Oficinas de Justicia en los municipios sustituyen a los Juzgados de Paz.',
        ],
      },
      {
        title: '4. Ministerio Fiscal, Jurado y Tribunales Consuetudinarios',
        points: [
          'Ministerio Fiscal (art. 124 CE): Principios orgánicos de unidad de actuación y dependencia jerárquica; principios de actuación de legalidad e imparcialidad. Fiscal General del Estado nombrado por el Rey a propuesta del Gobierno, oído el CGPJ (mandato 4 años).',
          'Tribunal del Jurado (LO 5/1995): 9 ciudadanos titulares + 2 suplentes + Magistrado-Presidente de la AP. Mayorías: 7 votos hechos desfavorables, 5 favorables.',
          '4 Tribunales consuetudinarios reconocidos (art. 19 LOPJ): Tribunal de las Aguas de la Vega de Valencia, Consejo de Hombres Buenos de Murcia, Tribunal Comunero del Rolde de Zaragoza y Juzgado Privativo de Aguas de Orihuela.',
        ],
      },
    ],
    keyData: [
      { label: 'CGPJ', value: 'Presidente + 20 vocales (12 judiciales + 8 juristas >15 años) · 5 años · 3/5' },
      { label: 'Salas Tribunal Supremo', value: '5: Civil, Penal, Contencioso-Adm., Social y Militar' },
      { label: 'Año Judicial', value: 'Del 1 de septiembre al 31 de julio (agosto inhábil salvo urgencias)' },
      { label: 'Tribunal del Jurado', value: '9 jurados + 2 suplentes · 7 votos culpable / 5 inocente' },
    ],
    matices: [
      'CLAVE 2026 (LO 1/2025): Desaparecen los Juzgados unipersonales de Primera Instancia/Instrucción/Penal/etc., integrándose en los TRIBUNALES DE INSTANCIA divididos en Secciones; los Juzgados Centrales pasan a ser el Tribunal Central de Instancia (5 secciones).',
      'La Audiencia Nacional NO tiene Sala de lo Civil.',
      'Los conflictos de jurisdicción (entre Juzgados y Administración) los resuelve el Tribunal de Conflictos de Jurisdicción (Presidente TS + 2 Magistrados Sala 3ª TS + 3 Consejeros Permanentes del Consejo de Estado).',
    ],
    recuerda: [
      'Principios del Ministerio Fiscal: «U-DE-LE-IM» (Unidad, Dependencia [orgánicos] · Legalidad, Imparcialidad [actuación]).',
      'Salas TS: «Ci-Pe-Co-So-Mi» (1ª Civil, 2ª Penal, 3ª Contencioso, 4ª Social, 5ª Militar).',
    ],
  },
  {
    id: 'B1-T05',
    block: 'B1',
    number: 5,
    title: 'El Gobierno y la Administración',
    shortTitle: 'Gobierno y Relaciones con Cortes',
    pages: 25,
    difficulty: 2,
    keyNorms: ['CE Título IV (arts. 97–107)', 'CE Título V (arts. 108–116)', 'Ley 50/1997 del Gobierno', 'LO 4/1981 (Estados art. 116)', 'LO 2/2024 Paridad', 'RD 676/2025'],
    summary:
      'Composición, funciones y cese del Gobierno; Presidente, Consejo de Ministros, Comisiones Delegadas y Gabinetes; responsabilidad política (moción de censura y cuestión de confianza) y estados de alarma, excepción y sitio.',
    epigrafes: [
      {
        title: '1. El Gobierno: composición y paridad (arts. 97–98 CE y Ley 50/1997)',
        points: [
          'Funciones (art. 97): Dirige la política interior y exterior, la Administración civil y militar y la defensa del Estado; ejerce la función ejecutiva y la potestad reglamentaria.',
          'Composición (art. 98.1): Presidente, Vicepresidentes (en su caso), Ministros y demás miembros que establezca la ley (la Ley 50/1997 NO añade más; los Secretarios de Estado son órganos de colaboración, NO miembros del Gobierno).',
          'Paridad (LO 2/2024): En el nombramiento de Vicepresidentes y Ministros debe garantizarse representación equilibrada (no menos del 40% de cada sexo).',
        ],
      },
      {
        title: '2. Investidura, cese y Gobierno en funciones',
        points: [
          'Investidura (art. 99): Mayoría absoluta del Congreso en 1ª votación; pasadas 48 horas, mayoría simple. Si en 2 meses desde la 1ª votación nadie obtiene confianza, el Rey disuelve ambas Cámaras con refrendo del Presidente del Congreso.',
          'Gobierno en funciones (art. 21 Ley 50/1997): Limitado al despacho ordinario. NO puede aprobar proyecto de PGE, presentar proyectos de ley, disolver Cortes, plantear cuestión de confianza ni convocar referéndum consultivo.',
        ],
      },
      {
        title: '3. Órganos colegiados y de colaboración',
        points: [
          'Consejo de Ministros (deliberaciones secretas) y Comisiones Delegadas del Gobierno (creadas por RD del Consejo de Ministros a propuesta del Presidente).',
          'Comisión General de Secretarios de Estado y Subsecretarios (presidida por Vicepresidente o Ministro de la Presidencia; prepara asuntos del Consejo de Ministros).',
          'Gabinetes (art. 10 Ley 50/1997 y RD 676/2025): Órganos de apoyo político y técnico (personal eventual); nunca pueden adoptar actos ni resoluciones administrativas.',
        ],
      },
      {
        title: '4. Relaciones Gobierno–Cortes y Estados de crisis (Título V)',
        points: [
          'Cuestión de confianza (art. 112): Plantea Presidente previa deliberación Consejo Ministros sobre programa o declaración política general. Otorgada por mayoría SIMPLE del Congreso.',
          'Moción de censura (art. 113): Constructiva. Propuesta por al menos 1/10 de los Diputados con candidato alternativo. No se vota hasta 5 días después (en los 2 primeros cabe moción alternativa). Exige mayoría ABSOLUTA del Congreso. Si fracasa, firmantes no pueden presentar otra en el mismo periodo de sesiones.',
          'Estado de ALARMA: Declara Gobierno por Decreto (máx. 15 días), dando cuenta al Congreso; prórroga autorizada por Congreso.',
          'Estado de EXCEPCIÓN: Declara Gobierno previa autorización del Congreso (máx. 30 días, prorrogable otros 30).',
          'Estado de SITIO: Declara mayoría ABSOLUTA del Congreso a propuesta exclusiva del Gobierno.',
        ],
      },
    ],
    keyData: [
      { label: 'Investidura (art. 99)', value: '1ª: M. Absoluta · 48h después: M. Simple · Límite: 2 meses' },
      { label: 'Moción de censura', value: '1/10 Diputados · 5 días enfriamiento (2 alt.) · M. Absoluta' },
      { label: 'Cuestión de confianza', value: 'Presidente (previa delib. CM) · Mayoría SIMPLE' },
      { label: 'Estados art. 116', value: 'Alarma: Gob 15d · Excepción: Gob+Cong 30+30d · Sitio: Cong M.A.' },
    ],
    matices: [
      'Los Secretarios de Estado NO son miembros del Gobierno, aunque pueden asistir al Consejo de Ministros cuando sean convocados.',
      'El Presidente del Gobierno NO puede proponer la disolución de las Cámaras cuando esté en trámite una moción de censura, ni antes de que transcurra 1 año desde la anterior disolución (salvo art. 99.5), ni en estados del art. 116.',
      'La Administración sirve con objetividad los intereses generales bajo principios de eficacia, jerarquía, descentralización, desconcentración y coordinación (art. 103.1 CE).',
    ],
    recuerda: [
      'Estados 116 (quién declara y plazo): «A-G-15 / E-GA-30 / S-CMA» (Alarma Gobierno 15d; Excepción Gobierno con Autorización 30d; Sitio Congreso Mayoría Absoluta).',
      'Consejo de Estado (art. 107 CE): Supremo órgano consultivo del Gobierno (regulado por LO 3/1980).',
    ],
  },
  {
    id: 'B1-T06',
    block: 'B1',
    number: 6,
    title: 'El Gobierno Abierto y la Agenda 2030',
    shortTitle: 'Gobierno Abierto y Agenda 2030',
    pages: 31,
    difficulty: 2,
    keyNorms: ['V Plan de Gobierno Abierto 2025–2029', 'RD 371/2026 (Foro de Gobierno Abierto)', 'Agenda 2030 ONU', 'Estrategia Desarrollo Sostenible Renovada (EDS-R 2026)', 'RD 1/2024'],
    summary:
      'Concepto y pilares del Gobierno Abierto, Alianza OGP, IX Cumbre de Vitoria-Gasteiz 2025, V Plan 2025–2029, Foro de Gobierno Abierto (RD 371/2026), HazLab y Agenda 2030 (17 ODS, 169 metas y EDS-R 2026).',
    epigrafes: [
      {
        title: '1. Gobierno Abierto, OGP y V Plan 2025–2029',
        points: [
          'Origen: Memorándum de Obama (21/01/2009) con 3 pilares clásicos (Transparencia, Participación y Colaboración); OCDE (2017) añade Rendición de cuentas e Integridad; concepto de Estado Abierto (Ejecutivo + Legislativo + Judicial + resto de poderes).',
          'Alianza para el Gobierno Abierto (OGP, 2011): España forma parte desde 2011 y copresidió la OGP celebrando la IX Cumbre Global en Vitoria-Gasteiz (octubre 2025).',
          'V Plan de Gobierno Abierto de España (2025–2029): Aprobado en octubre de 2025; incluye compromisos sobre administración abierta, espacio cívico, integridad, transparencia algorítmica y datos abiertos.',
          'Foro de Gobierno Abierto (regulado por el nuevo RD 371/2026): Órgano colegiado paritario de diálogo entre las Administraciones Públicas (AGE, CCAA, EELL) y la sociedad civil.',
          'HazLab (Laboratorio de innovación pública en participación ciudadana) y Observatorio de Gobierno Abierto.',
        ],
      },
      {
        title: '2. La Agenda 2030 y los Objetivos de Desarrollo Sostenible',
        points: [
          'Aprobada por la Asamblea General de la ONU el 25/09/2015 («Transformar nuestro mundo»).',
          '5 esferas (5 P): Personas, Planeta, Prosperidad, Paz y Alianzas (Partnerships).',
          'Estructura: 17 ODS, 169 metas y marco global de indicadores (actualizado en 2025: 234 indicadores únicos / 251 totales).',
          'Estrategia de Desarrollo Sostenible Renovada (EDS-R 2026): Actualiza la estrategia española 2021–2030 al tramo final hasta 2030.',
          'Gobernanza en España (3 niveles, RD 1/2024): Comisión Delegada del Gobierno para la Agenda 2030, Conferencia Sectorial para la Agenda 2030 (AGE–CCAA–FEMP) y Consejo de Desarrollo Sostenible (sociedad civil). Secretaría de Estado para la Agenda 2030 adscrita al Ministerio de Derechos Sociales, Consumo y Agenda 2030.',
        ],
      },
    ],
    keyData: [
      { label: 'Agenda 2030 ONU', value: '25/09/2015 · 5P · 17 ODS · 169 metas · 234 únicos / 251 indicadores (2025)' },
      { label: 'V Plan Gobierno Abierto', value: 'Periodo 2025–2029 (tras IV Plan 2020–2024) · IX Cumbre Vitoria 2025' },
      { label: 'Foro Gobierno Abierto', value: 'Regulado por RD 371/2026 · Composición paritaria AAPP / Sociedad Civil' },
      { label: 'Estrategia España 2026', value: 'EDS-R 2026 (Estrategia de Desarrollo Sostenible Renovada)' },
    ],
    matices: [
      'ACTUALIZACIÓN 2026: El Foro de Gobierno Abierto se rige ahora por el RD 371/2026 (sustituyendo la regulación anterior por orden ministerial) y está vigente el V Plan de Gobierno Abierto (2025–2029).',
      'La Agenda 2030 NO es jurídicamente vinculante para los Estados, sino un compromiso político universal.',
      'El ODS 16 trata sobre Paz, justicia e instituciones sólidas (el más vinculado al Gobierno Abierto); el ODS 17 son las Alianzas.',
    ],
    recuerda: [
      '5P de la Agenda 2030: «Pe-Pla-Pro-Pa-Pa» (Personas, Planeta, Prosperidad, Paz, Partnerships/Alianzas).',
      '3 niveles gobernanza Agenda 2030: Comisión Delegada (Gobierno) + Conferencia Sectorial (Territorios) + Consejo Desarrollo Sostenible (Sociedad).',
    ],
  },
  {
    id: 'B1-T07',
    block: 'B1',
    number: 7,
    title: 'Transparencia, Acceso a la Información y Buen Gobierno',
    shortTitle: 'Transparencia y Buen Gobierno',
    pages: 26,
    difficulty: 2,
    keyNorms: ['Ley 19/2013 (LTAIBG, 40 arts.)', 'RD 615/2024 (Estatuto del CTBG)'],
    summary:
      'Ámbito subjetivo (3 círculos), publicidad activa y Portal de Transparencia, derecho de acceso a la información pública (límites, plazos y silencio negativo), Buen Gobierno y Consejo de Transparencia (CTBG).',
    epigrafes: [
      {
        title: '1. Ámbito subjetivo y Publicidad Activa (arts. 2–11)',
        points: [
          '3 círculos de obligados: Art. 2 (AAPP, Casa Real, Cortes, TC, CGPJ, Banco de España, corporaciones derecho público en actos adm., fundaciones/sociedades públicas), Art. 3 (partidos, sindicatos, patronales y entidades privadas con >100.000 € de subvenciones anuales o ≥40% ingresos públicos si alcanzan 5.000 € — solo publicidad activa) y Art. 4 (contratistas/concesionarios — obligación de suministrar info a la Adm.).',
          'Publicidad activa (arts. 5–8): Información institucional/organizativa, de relevancia jurídica y económica/presupuestaria/estadística. Publicación periódica, actualizada, clara, estructurada y en formatos reutilizables.',
          'Portal de la Transparencia (art. 10): Dependiente del Ministerio competente (Transformación Digital y Función Pública). Principios técnicos: accesibilidad, interoperabilidad y reutilización (art. 11).',
        ],
      },
      {
        title: '2. Derecho de acceso a la información pública (arts. 12–24)',
        points: [
          'Titular: TODAS las personas (art. 12). No es obligatorio motivar la solicitud (art. 17.3).',
          '12 límites del art. 14 (aplicación justificada y proporcionada, test de daño e interés público). Protección de datos (art. 15): datos especialmente protegidos requieren consentimiento expreso (o autorización legal/hechos públicos); meramente identificativos del personal se conceden con carácter general.',
          '5 causas de inadmisión (art. 18): info en curso de elaboración, auxiliar/de apoyo, reelaboración previa, órgano que no dispone de ella o manifiestamente repetitiva/abusiva.',
          'Tramitación: Subsanación 10 días (suspende plazo); audiencia a terceros afectados 15 días (suspende plazo); resolución y notificación en 1 MES (ampliable 1 mes más por volumen/complejidad).',
          'Silencio administrativo (art. 20.4): NEGATIVO (desestimatorio).',
          'Reclamación potestativa previa ante el CTBG (art. 24): Plazo 1 mes desde notificación o desde producción del silencio (resolución en 3 meses, silencio negativo). Sustituye a los recursos administrativos.',
        ],
      },
      {
        title: '3. Buen Gobierno (Tít. II) y CTBG (Tít. III + RD 615/2024)',
        points: [
          'Buen Gobierno (arts. 25–32): Aplicable a altos cargos (miembros del Gobierno, Secretarios de Estado y asimilados). Infracciones muy graves, graves y leves en conflicto de intereses, gestión económico-presupuestaria y disciplinaria.',
          'Prescripción infracciones Buen Gobierno: Muy graves 5 años, Graves 3 años, Leves 1 año (igual para sanciones).',
          'CTBG (arts. 33–40 y Estatuto RD 615/2024): Autoridad administrativa independiente con personalidad jurídica propia. Presidencia nombrada por RD a propuesta del Ministro, con mayoría ABSOLUTA de la Comisión correspondiente del Congreso; mandato 5 años NO renovable.',
        ],
      },
    ],
    keyData: [
      { label: 'Plazo resolución acceso', value: '1 mes (+ 1 mes ampliación) · Silencio NEGATIVO' },
      { label: 'Reclamación CTBG (art. 24)', value: 'Potestativa · Plazo 1 mes · Resuelve en 3 meses (silencio negativo)' },
      { label: 'Presidencia CTBG', value: 'Mandato 5 años NO renovable · Refrendo M. Absoluta Comisión Congreso' },
      { label: 'Umbral privados (art. 3)', value: '>100.000 €/año o ≥40% ingresos públicos (mínimo 5.000 €)' },
    ],
    matices: [
      'TRAMPA CLÁSICA: En la Ley 19/2013 el silencio del derecho de acceso es NEGATIVO (art. 20.4), al contrario que la regla general de la LPAC (positivo) o el acceso a archivos del RD 1708/2011 (positivo).',
      'La solicitud de acceso NO requiere motivación, pero si el solicitante expone motivos, podrán ser tenidos en cuenta al dictar resolución (art. 17.3).',
      'Frente a resoluciones de la Casa Real, Cortes, TC, CGPJ, Defensor del Pueblo o Tribunal de Cuentas NO cabe reclamación ante el CTBG: solo recurso contencioso-administrativo directo (art. 23.2).',
    ],
    recuerda: [
      'Plazos acceso Ley 19/2013: «10 subsanar · 15 terceros · 1+1 resolver · 1 reclamar · 3 resuelve CTBG».',
      'Principios Portal (art. 11): «AIR» (Accesibilidad, Interoperabilidad, Reutilización).',
    ],
  },
  {
    id: 'B1-T08',
    block: 'B1',
    number: 8,
    title: 'La Administración General del Estado',
    shortTitle: 'Administración General del Estado',
    pages: 34,
    difficulty: 2,
    keyNorms: ['LRJSP Ley 40/2015 (Tít. I arts. 54–80 y arts. 19–22)', 'LO 2/2024 (art. 55 bis)', 'Ley 2/2014 (Acción y Servicio Exterior)'],
    summary:
      'Organización central, territorial y exterior de la AGE; órganos superiores y directivos; Delegados y Subdelegados del Gobierno y Directores Insulares; órganos colegiados y Administración en el exterior.',
    epigrafes: [
      {
        title: '1. Organización Central: Órganos Superiores y Directivos (arts. 55–68)',
        points: [
          'Órganos SUPERIORES: Ministros y Secretarios de Estado.',
          'Órganos DIRECTIVOS centrales: Subsecretarios y Secretarios Generales (rango Subsecretario); Secretarios Generales Técnicos y Directores Generales (rango DG); Subdirectores Generales (NO son altos cargos).',
          'Requisito funcionario de carrera Subgrupo A1: Obligatorio para Subsecretarios, SGT, Directores Generales (salvo excepción motivada en RD) y Subdirectores Generales. NO exigido para Ministros, Secretarios de Estado ni Secretarios Generales (cualificación y experiencia).',
          'Paridad (art. 55 bis LRJSP, introducido por LO 2/2024): Presencia equilibrada (40/60) en nombramiento de órganos superiores y directivos.',
        ],
      },
      {
        title: '2. Organización Territorial de la AGE (arts. 69–79)',
        points: [
          'Delegados del Gobierno en las CCAA (art. 154 CE): Órganos directivos con rango de Subsecretario. Representan al Gobierno en la CA. Nombrados por RD del Consejo de Ministros a propuesta del Presidente del Gobierno. No requiere ser funcionario A1.',
          'Subdelegados del Gobierno en las provincias: Órganos directivos con rango de Subdirector General. Nombrados por el Delegado del Gobierno por libre designación entre funcionarios de carrera A1. En CCAA uniprovinciales asume sus funciones el Delegado (salvo que por RD se cree Subdelegado por volumen/población).',
          'Directores Insulares: Nivel que determine la RPT; nombrados por el Delegado por libre designación entre funcionarios A1 (Menorca, Ibiza-Formentera, Lanzarote, Fuerteventura, La Palma, El Hierro y La Gomera).',
          'Servicios territoriales: Integrados (dependen del Delegado/Subdelegado) vs No integrados (dependen directamente del órgano central correspondiente).',
        ],
      },
      {
        title: '3. Órganos Colegiados AGE (arts. 19–22) y Servicio Exterior (Ley 2/2014)',
        points: [
          'Órganos colegiados: Presidente (voto de calidad, salvo órganos con participación social salvo que sus normas dispongan otra cosa), miembros y Secretario (con voz y voto si es miembro; voz y sin voto si es funcionario no miembro). Quórum 1ª convocatoria: Presidente + Secretario + mitad al menos de miembros.',
          'AGE en el exterior (art. 80 LRJSP y Ley 2/2014): Misiones Diplomáticas (permanentes y especiales), Representaciones Permanentes ante org. internacionales, Oficinas Consulares e Instituciones y Organismos Públicos en el exterior. Los Embajadores y Representantes Permanentes son órganos directivos.',
        ],
      },
    ],
    keyData: [
      { label: 'Órganos Superiores', value: 'Ministros y Secretarios de Estado (SOLO esos dos)' },
      { label: 'Altos cargos AGE', value: 'Todos los superiores y directivos EXCEPTO Subdirectores Generales' },
      { label: 'Rango Delegado / Subdelegado', value: 'Delegado = Subsecretario · Subdelegado = Subdirector General' },
      { label: 'Creación Subdirecciones', value: 'Real Decreto del Consejo de Ministros (Ministerios/SE: RD Presidente)' },
    ],
    matices: [
      'TRAMPA FRECUENTE: Los Subdirectores Generales son órganos DIRECTIVOS, pero NO tienen la consideración de altos cargos (art. 55.6 LRJSP).',
      'Los Secretarios Generales tienen existencia EXCEPCIONAL y NO tienen por qué ser funcionarios de carrera A1 (a diferencia de Subsecretarios y SGT, que siempre deben serlo).',
      'La creación, modificación y supresión de Ministerios y Secretarías de Estado corresponde al Presidente del Gobierno por Real Decreto; las Subsecretarías, SG, SGT, DG y Subdirecciones por Real Decreto del Consejo de Ministros.',
    ],
    recuerda: [
      'Jerarquía central: «Mi-SE (Superiores) / Sub-SG / SGT-DG / SDG (Directivos, SDG sin alto cargo)».',
      'Quién nombra a Subdelegados y Directores Insulares: el Delegado del Gobierno (NO el Consejo de Ministros).',
    ],
  },
  {
    id: 'B1-T09',
    block: 'B1',
    number: 9,
    title: 'La Organización Territorial del Estado',
    shortTitle: 'CCAA y Administración Local',
    pages: 35,
    difficulty: 2,
    keyNorms: ['CE Título VIII (arts. 137–158)', 'LBRL Ley 7/1985', 'Ley 4/2026 (art. 25.2.q LBRL)', 'RDL 6/2023'],
    summary:
      'Comunidades Autónomas (vías de acceso, Estatutos, distribución de competencias arts. 148–150 y control) y Administración Local (Municipio, Padrón, órganos, competencias art. 25–26, Provincia y Gran Población).',
    epigrafes: [
      {
        title: '1. Comunidades Autónomas (arts. 137–158 CE)',
        points: [
          'Principios: Unidad de la Nación, autonomía de nacionalidades y regiones, y solidaridad interterritorial (Fondo de Compensación Interterritorial art. 158.2).',
          'Vías de acceso: General/lenta (art. 143 — 5 años para ampliar competencias del 148) y Especial/rápida (art. 151 — techo máximo inmediato + DT 2ª para territorios plebiscitados: Cataluña, País Vasco, Galicia).',
          'Estatuto de Autonomía (art. 147): Norma institucional básica, aprobada como Ley Orgánica.',
          'Competencias: Art. 148 (asumibles por CCAA), Art. 149.1 (exclusivas del Estado), Art. 149.3 (cláusula residual, prevalencia y supletoriedad del Derecho estatal). Art. 150: Leyes Marco, Leyes Orgánicas de Transferencia/Delegación y Leyes de Armonización (interés general apreciado por mayoría absoluta de cada Cámara).',
          'Control (arts. 153 y 155): TC (normas con fuerza de ley), Gobierno previo dictamen Consejo Estado (delegadas art. 150.2), Jurisdicción C-A (administración/reglamentos), Tribunal de Cuentas (económico). Art. 155: requerimiento al Presidente CA + mayoría absoluta del Senado.',
        ],
      },
      {
        title: '2. El Municipio y sus órganos (arts. 140 CE y LBRL 7/1985)',
        points: [
          'Elementos: Territorio (término municipal), Población (inscritos en el Padrón municipal; gestión Ayuntamiento, coordinación INE) y Organización.',
          'Órganos necesarios (art. 20 LBRL): Alcalde, Tenientes de Alcalde y Pleno (en todos). Comisión Especial de Cuentas (en todos). Junta de Gobierno Local y órganos de estudio/informe/consulta obligatorios en municipios >5.000 hab. (y en menores si lo dispone reglamento orgánico o Pleno). Comisión Especial de Sugerencias y Reclamaciones en Gran Población.',
          'Concejo Abierto (art. 29): Tradicional/histórico o por localización geográfica (Asamblea Vecinal + Alcalde).',
          'Competencias propias (art. 25.2 LBRL): Incluye la nueva letra q) añadida por Ley 4/2026 (atención/accesibilidad personas con discapacidad y dependencia).',
          'Servicios obligatorios mínimos (art. 26): TODOS (alumbrado, cementerio, residuos, limpieza viaria, agua potable, alcantarillado, acceso núcleos, pavimentación); >5.000 (+ parque público, biblioteca, tratamiento residuos); >20.000 (+ protección civil, servicios sociales, prevención incendios, instalaciones deportivas); >50.000 (+ transporte colectivo urbano y medio ambiente urbano).',
        ],
      },
      {
        title: '3. Provincia, Diputación y Municipios de Gran Población',
        points: [
          'Provincia (art. 141 CE): Entidad local con personalidad jurídica propia (agrupación de municipios) y división territorial estatal. Alteración de límites provinciales: SOLO por Ley Orgánica.',
          'Diputación Provincial: Presidente, Vicepresidentes, Junta de Gobierno y Pleno (diputados elegidos indirectamente entre concejales).',
          'Gran Población (Título X, art. 121 LBRL): >250.000 hab.; capitales de provincia >175.000 hab.; capitales de provincia/autonómicas o >75.000 hab. con circunstancias especiales si lo decide la Asamblea Legislativa de la CA.',
        ],
      },
    ],
    keyData: [
      { label: 'Servicios obligatorios art. 26', value: 'Todos · >5.000 · >20.000 · >50.000 habitantes' },
      { label: 'Junta Gobierno Local', value: 'Obligatoria >5.000 hab. · Máx. 1/3 del número legal de concejales' },
      { label: 'Art. 155 CE', value: 'Requerimiento Presidente CA + Mayoría ABSOLUTA del Senado' },
      { label: 'Umbral asistencia digital', value: '4.000 hab. (RDL 6/2023) / Diputación coordina <20.000 hab.' },
    ],
    matices: [
      'ACTUALIZACIÓN 2026: La Ley 4/2026 añadió la letra q) al art. 25.2 LBRL en materia de competencias municipales vinculadas a accesibilidad e inclusión de personas con discapacidad.',
      'La Comisión Especial de Cuentas es obligatoria en TODOS los municipios (no solo en los de >5.000 habitantes).',
      'La alteración de los límites provinciales exige Ley Orgánica (art. 141.1 CE); la denominación/capitalidad, ley ordinaria.',
      'El control de las leyes de armonización (art. 150.3) exige que la necesidad sea apreciada por mayoría ABSOLUTA de CADA Cámara, aunque luego se aprueben como ley ordinaria.',
    ],
    recuerda: [
      'Umbrales art. 26 LBRL: «0 – 5 – 20 – 50» (miles de habitantes).',
      'Gran Población (art. 121): «250 general · 175 capital provincia · 75 especial + decisión CA».',
    ],
  },
  {
    id: 'B1-T10',
    block: 'B1',
    number: 10,
    title: 'La Organización de la Unión Europea',
    shortTitle: 'Unión Europea (2026)',
    pages: 62,
    difficulty: 3,
    keyNorms: ['TUE y TFUE (Tratado de Lisboa)', 'Reglamento (UE) 2024/2019 (TJUE)', 'CE art. 93 y DTC 1/2004'],
    summary:
      'Historia, ampliación (27 Estados, 9 candidatos 2026, Eurozona 21 con Bulgaria desde 1-ene-2026), las 7 instituciones del art. 13 TUE, fuentes del Derecho de la UE y relaciones España–UE.',
    epigrafes: [
      {
        title: '1. Integración, Tratados y ampliación (actualizado a 2026)',
        points: [
          'De los 6 fundadores (Tratados de París 1951 CECA y Roma 1957 CEE/Euratom) a los 27 Estados miembros actuales (España entró el 01/01/1986; Brexit 31/01/2020; 9 países candidatos en 2026).',
          'Tratados clave: Acta Única (1986), Maastricht (1992, crea la UE), Ámsterdam (1997), Niza (2001) y Lisboa (2007, vigor 01/12/2009: dota a la UE de personalidad jurídica única, suprime pilares y hace vinculante la Carta DDFF).',
          'Eurozona 2026: 21 Estados miembros tras la incorporación de BULGARIA el 1 de enero de 2026.',
        ],
      },
      {
        title: '2. Las 7 Instituciones de la UE (art. 13 TUE) y órganos consultivos',
        points: [
          'Consejo Europeo (Bruselas): Jefes de Estado/Gobierno + su Presidente (2,5 años renovable 1 vez) + Presidente Comisión. Impulso político general; NO ejerce función legislativa.',
          'Consejo de la UE (Bruselas/Luxemburgo): 1 representante ministerial por Estado; 10 formaciones (Asuntos Generales y Exteriores fijas en TUE); Presidencia rotatoria semestral (salvo Exteriores: Alto Representante); COREPER prepara sus trabajos. Mayoría cualificada: doble mayoría 55% Estados (mín. 15) + 65% población UE (minoría bloqueo ≥4 Estados).',
          'Comisión Europea (Bruselas): 1 Comisario por Estado (5 años), motor legislativo (cuasi-monopolio de iniciativa) y guardiana de los Tratados. El Alto Representante es Vicepresidente de la Comisión.',
          'Parlamento Europeo (Estrasburgo sedes plenos / Bruselas comisiones / Luxemburgo secretaría): 720 escaños en legislatura 2024–2029 (España: 61 eurodiputados). Mandato 5 años, sufragio universal directo. Colegislador y autoridad presupuestaria junto al Consejo.',
          'TJUE (Luxemburgo): Tribunal de Justicia (1 juez/Estado = 27 + 11 Abogados Generales, 6 años) y Tribunal General (2 jueces/Estado = 54). Reforma Reglamento (UE) 2024/2019: el Tribunal General asume cuestiones prejudiciales en 6 materias específicas (IVA, impuestos especiales, código aduanero, clasificación arancelaria, derechos pasajeros y comercio emisiones).',
          'BCE (Fráncfort): Política monetaria Eurozona (21 países). Comité Ejecutivo (6 miembros, 8 años no renovables).',
          'Tribunal de Cuentas Europeo (Luxemburgo): 27 miembros (6 años), fiscalización financiera.',
          'Órganos consultivos: CESE y Comité de las Regiones (hasta 350 miembros cada uno; España tiene 21 en cada uno; mandato 5 años).',
        ],
      },
      {
        title: '3. Derecho de la UE y participación de España',
        points: [
          'Derecho originario (Tratados y Carta DDFF) vs Derecho derivado (art. 288 TFUE): Reglamento (alcance general, obligatorio en todos sus elementos, directamente aplicable), Directiva (obliga en cuanto al resultado, requiere transposición), Decisión (obligatoria en todos sus elementos para destinatarios), Recomendaciones y Dictámenes (no vinculantes).',
          'Principios: Primacía (no supremacía — DTC 1/2004), efecto directo y responsabilidad patrimonial del Estado por incumplimiento.',
          'España–UE: Art. 93 CE (LO), REPER (Representación Permanente en Bruselas), CARUE (Conferencia para Asuntos Relacionados con la UE para participación de CCAA).',
        ],
      },
    ],
    keyData: [
      { label: 'Parlamento Europeo 2024–2029', value: '720 escaños totales · España: 61 eurodiputados' },
      { label: 'Eurozona (desde 01/01/2026)', value: '21 Estados miembros (incorporación de Bulgaria)' },
      { label: 'Doble mayoría Consejo UE', value: '55% Estados (mín. 15) + 65% población UE (bloqueo ≥4 Estados)' },
      { label: 'TJUE tras Regl. 2024/2019', value: 'TG conoce prejudiciales en 6 materias (IVA, aduanas, pasajeros...)' },
    ],
    matices: [
      'ACTUALIZACIÓN 2026: Desde el 1 de enero de 2026 la Eurozona tiene 21 miembros (con Bulgaria), el PE tiene 720 escaños (61 de España) y el Tribunal General ya resuelve cuestiones prejudiciales en 6 materias específicas.',
      'NO confundir Consejo Europeo (Jefes de Estado/Gobierno, NO legisla) con Consejo de la UE (Ministros, SÍ legisla) ni con el Consejo de Europa (organización internacional ajena a la UE con sede en Estrasburgo, TEDH).',
      'El Reglamento es directamente aplicable sin transposición; la Directiva sí exige transposición nacional (salvo efecto directo vertical si vence el plazo y es clara, precisa e incondicional).',
    ],
    recuerda: [
      'Las 7 instituciones art. 13 TUE: «PE – CEu – CUE – Com – TJUE – BCE – TCu».',
      'Sedes UE: Estrasburgo (plenos PE), Fráncfort (BCE), Luxemburgo (TJUE, TCu, Secr. PE), Bruselas (Comisión, Consejo Europeo, Consejo UE, CESE, CdR).',
    ],
  },
  {
    id: 'B1-T11',
    block: 'B1',
    number: 11,
    title: 'El Procedimiento Administrativo Común',
    shortTitle: 'Procedimiento Administrativo (LPAC)',
    pages: 53,
    difficulty: 3,
    keyNorms: ['LPAC Ley 39/2015 (133 arts.)', 'LRJSP Ley 40/2015 (158 arts.)', 'LJCA Ley 29/1998 (adaptada LO 1/2025)'],
    summary:
      'Competencia, abstención/recusación y convenios (LRJSP); acto administrativo, nulidad/anulabilidad, plazos y silencio; fases del procedimiento común y tramitación simplificada; revisión de oficio, recursos administrativos y jurisdicción contencioso-administrativa.',
    epigrafes: [
      {
        title: '1. Competencia, abstención/recusación y el Acto Administrativo',
        points: [
          'Competencia irrenunciable (art. 8 LRJSP): Delegación (art. 9, publicación en BO; prohibida delegación de delegación salvo ley), Avocación (art. 10, acuerdo motivado irrecurrible aisladamente), Encomienda de gestión (art. 11, material/técnica, no cede titularidad), Delegación de firma (art. 12, no requiere publicación), Suplencia (art. 13).',
          'Nulidad de pleno derecho (art. 47.1 LPAC, 7 causas tasadas: derechos amparo, órgano manifiestamente incompetente materia/territorio, contenido imposible, infracción penal, prescindiendo total/absolutamente procedimiento, actos expresos/presuntos contrarios adquiriendo derechos sin requisitos, otra por ley) vs Anulabilidad (art. 48: cualquier infracción del ordenamiento, incluida desviación de poder).',
          'Notificación (arts. 40–44): Plazo 10 días desde dictado. En papel: 2º intento en 3 días siguientes y franja horaria distinta (≥3h). Electrónica: rechazada si pasan 10 días naturales sin acceder a su contenido.',
        ],
      },
      {
        title: '2. Plazos y Silencio Administrativo (arts. 21–25 y 30–33 LPAC)',
        points: [
          'Cómputo plazos (art. 30): Horas (hábiles, máx. 24h), Días (hábiles por defecto — excluidos sábados, domingos y festivos), Meses/Años (de fecha a fecha; si no existe equivalente, último día del mes; si el último es inhábil, al siguiente hábil).',
          'Ampliación (art. 32): Hasta la mitad de los plazos establecidos. Urgencia (art. 33): Reduce plazos a la mitad (salvo presentación de solicitudes y recursos).',
          'Plazo máximo de resolución (art. 21): El de la norma reguladora (máx. 6 meses salvo norma rango ley o UE); si no fija plazo, 3 MESES.',
          'Silencio en procedimientos a solicitud del interesado (art. 24): Regla general POSITIVO. Excepciones NEGATIVO: norma con rango de ley/UE, derecho de petición art. 29 CE, dominio/servicio público, actividades que puedan dañar medio ambiente, responsabilidad patrimonial y recursos administrativos (salvo alzada contra silencio negativo, que produce DOBLE SILENCIO POSITIVO salvo excepciones).',
          'Silencio en procedimientos de oficio (art. 25): Si derivan efectos favorables → desestimatorio; si sancionadores o gravamen → CADUCIDAD.',
        ],
      },
      {
        title: '3. Fases del procedimiento y Tramitación Simplificada',
        points: [
          '4 Fases: Iniciación (de oficio o a solicitud; subsanación 10 días + ampliable hasta 5 en no competitivos), Ordenación, Instrucción (alegaciones, prueba 10–30 días, informes 10 días facultativos y no vinculantes por defecto, audiencia 10–15 días, información pública ≥20 días) y Terminación (resolución, desistimiento, renuncia, caducidad 3 meses paralización imputable al interesado, imposibilidad material, terminación convencional).',
          'Tramitación simplificada (art. 96): Por interés público o falta de complejidad. Plazo resolución: 30 DÍAS desde el siguiente a la notificación del acuerdo. El interesado puede oponerse si se acordó de oficio.',
        ],
      },
      {
        title: '4. Revisión de oficio, Recursos Administrativos y LJCA',
        points: [
          'Revisión de actos nulos (art. 106): De oficio o a instancia, en cualquier momento, previo dictamen FAVORABLE del Consejo de Estado u órgano consultivo CA. Caducidad/silencio: 6 meses.',
          'Declaración de lesividad de actos anulables favorables (art. 107): Plazo máximo 4 años desde dictado; caducidad 6 meses; posterior impugnación ante jurisdicción C-A.',
          'Recurso de Alzada (arts. 121–122): Actos que NO agotan vía adm. Plazo: 1 mes (acto expreso) / en cualquier momento (silencio). Resuelve superior jerárquico en 3 meses.',
          'Recurso Potestativo de Reposición (arts. 123–124): Actos que SÍ agotan vía adm. Plazo: 1 mes (expreso) / en cualquier momento (silencio). Resuelve mismo órgano en 1 mes.',
          'Recurso Extraordinario de Revisión (arts. 125–126): Contra actos FIRMES por 4 causas tasadas. Plazo: 4 años (error de hecho en expediente) o 3 meses (documentos esenciales, falsedad documental/testifical o prevaricación/cohecho). Resuelve mismo órgano en 3 meses.',
          'Recurso Contencioso-Administrativo (art. 46 LJCA): 2 meses acto expreso, 6 meses acto presunto (jurisprudencia TC/TS permite sin límite mientras persista silencio).',
        ],
      },
    ],
    keyData: [
      { label: 'Notificación electrónica', value: 'Rechazada a los 10 días NATURALES sin acceso' },
      { label: 'Alzada / Reposición / Revisión', value: 'Alz: 1m / res. 3m · Rep: 1m / res. 1m · Rev: 4a o 3m / res. 3m' },
      { label: 'Tramitación simplificada', value: '30 días (frente a 3 meses defecto general)' },
      { label: 'Revisión oficio / Lesividad', value: 'Nulos: cualquier momento (6m) · Lesividad: 4 años (6m)' },
    ],
    matices: [
      'En el recurso de ALZADA interpuesto contra una desestimación por silencio administrativo, si la Administración tampoco resuelve en 3 meses, se produce el «doble silencio POSITIVO» (art. 24.1), salvo materias excluidas.',
      'La tramitación de urgencia (art. 33) reduce los plazos a la mitad, pero NUNCA reduce los plazos de presentación de solicitudes ni de recursos.',
      'Los sábados son días INHÁBILES en la LPAC (art. 30.2), al igual que domingos y festivos.',
      'Contra la resolución de un recurso de alzada NO cabe ningún otro recurso administrativo, salvo el extraordinario de revisión.',
    ],
    recuerda: [
      'Plazos instrucción LPAC: «10 subsanar · 10-30 prueba · 10 informes · 10-15 audiencia · ≥20 info pública».',
      'Agotan vía administrativa (art. 114): Alzada, órganos sin superior jerárquico, responsabilidad patrimonial y sancionadores de resolución superior.',
    ],
  },
  {
    id: 'B1-T12',
    block: 'B1',
    number: 12,
    title: 'Protección de Datos y Derechos Digitales',
    shortTitle: 'Protección de Datos (RGPD/LOPDGDD)',
    pages: 44,
    difficulty: 2,
    keyNorms: ['RGPD (UE) 2016/679', 'LOPDGDD LO 3/2018 (97 arts.)'],
    summary:
      'Principios y bases jurídicas del tratamiento, consentimiento de menores, categorías especiales, derechos ARSLIPO, seguridad/brechas, Delegado de Protección de Datos (DPO), AEPD y garantía de derechos digitales (Título X).',
    epigrafes: [
      {
        title: '1. Principios, bases legitimadoras y datos especiales',
        points: [
          '6 principios del art. 5 RGPD: Licitud-lealtad-transparencia, limitación de finalidad, minimización de datos, exactitud, limitación del plazo de conservación e integridad-confidencialidad (+ responsabilidad proactiva).',
          '6 bases jurídicas (art. 6 RGPD): Consentimiento, ejecución contrato, obligación legal, intereses vitales, interés público/poderes públicos e interés legítimo (el interés legítimo NO aplica a autoridades públicas en el ejercicio de sus funciones).',
          'Consentimiento de menores (art. 7 LOPDGDD): Válido desde los 14 AÑOS en España (el RGPD fijaba 16 años permitiendo bajar hasta 13).',
          'Categorías especiales (art. 9 RGPD): Origen étnico/racial, opiniones políticas, convicciones religiosas/filosóficas, afiliación sindical, datos genéticos, biométricos para identificar unívocamente, salud, vida u orientación sexual.',
        ],
      },
      {
        title: '2. Derechos de los interesados (ARSLIPO + art. 22)',
        points: [
          'Acceso, Rectificación, Supresión («derecho al olvido»), Limitación del tratamiento, Portabilidad, Oposición y no ser objeto de decisiones individuales automatizadas/elaboración de perfiles (art. 22 RGPD).',
          'Plazo de respuesta del responsable: 1 MES desde la recepción de la solicitud, prorrogable otros 2 MESES en caso de complejidad o número de solicitudes (informando dentro del 1er mes). Ejercicio gratuito.',
          'Derecho de acceso (art. 13 LOPDGDD): Se considera repetitivo si se ejerce más de una vez en 6 meses (salvo causa legítima).',
        ],
      },
      {
        title: '3. Seguridad, DPO, AEPD y Régimen Sancionador',
        points: [
          'Notificación de brechas de seguridad a la AEPD: Sin dilación indebida y, de ser posible, en un máximo de 72 HORAS (art. 33 RGPD). Si entraña alto riesgo, comunicar también al interesado.',
          'Bloqueo de datos (art. 32 LOPDGDD): Al rectificar o suprimir, obligación de bloquear los datos para impedir su tratamiento salvo puesta a disposición de jueces/AAPP durante el plazo de prescripción de responsabilidades.',
          'Sistemas de información crediticia / «morosos» (art. 20): Deuda cierta, vencida, exigible, ≥50 € (si acreedor es persona física/jurídica), conservación máxima 5 años.',
          'Delegado de Protección de Datos (DPO, arts. 34–37 LOPDGDD): Obligatorio en autoridades y organismos públicos (salvo tribunales en función judicial) y 16 supuestos privados. Comunicación a la AEPD en 10 días; reclamación previa ante DPO plazo máximo 2 meses; respuesta 1 mes (regla 10–2–1).',
          'AEPD: Autoridad administrativa independiente. Presidencia y Adjunto nombrados por RD a propuesta del Ministerio de Justicia por 5 años (renovable 1 vez).',
          'Sector público (art. 77 LOPDGDD): Las AAPP NO reciben multas económicas; se les impone resolución de apercibimiento y medidas correctivas (publicada en BOE).',
        ],
      },
      {
        title: '4. Derechos Digitales (Título X, arts. 79–97) y Videovigilancia',
        points: [
          'Destacan: Neutralidad de Internet, acceso universal, seguridad y educación digital, protección de menores, rectificación y actualización en medios digitales, intimidad y dispositivos digitales en el ámbito laboral (art. 87), desconexión digital (art. 88), videovigilancia/sonido en trabajo (art. 89), geolocalización laboral (art. 90), derecho al olvido en buscadores/redes y testamento digital (art. 96).',
          'Videovigilancia (art. 22 LOPDGDD): Supresión máxima en 1 MES (salvo acreditación de infracción/delito). Cartel informativo obligatorio.',
        ],
      },
    ],
    keyData: [
      { label: 'Edad consentimiento España', value: '14 años (art. 7 LOPDGDD)' },
      { label: 'Respuesta derechos ARSLIPO', value: '1 mes (+ 2 meses prórroga) · Gratuito' },
      { label: 'Brechas de seguridad', value: 'Máximo 72 horas a la AEPD' },
      { label: 'Videovigilancia / Morosos', value: 'Videovigilancia: máx. 1 mes · Morosos: máx. 5 años (≥50 €)' },
    ],
    matices: [
      'Las Administraciones Públicas NO pueden ampararse en el «interés legítimo» (art. 6.1.f RGPD) en el ejercicio de sus funciones públicas, ni pueden ser sancionadas con multas económicas (art. 77 LOPDGDD: apercibimiento).',
      'La LOPDGDD es Ley Orgánica SOLO parcialmente (título X y ciertos preceptos tienen carácter de ley ordinaria según su DF 2ª).',
      'Las cámaras de videovigilancia en el ámbito laboral NO pueden instalarse nunca en lugares de descanso o esparcimiento (vestuarios, aseos, comedores — art. 89.2).',
    ],
    recuerda: [
      'Derechos RGPD: «ARSLIPO» (Acceso, Rectificación, Supresión, Limitación, Portabilidad, Oposición) + art. 22 (decisiones automatizadas).',
      'DPO regla «10–2–1»: 10 días comunicar a AEPD · 2 meses resolver reclamación previa · 1 mes si llega vía AEPD.',
    ],
  },
  {
    id: 'B1-T13',
    block: 'B1',
    number: 13,
    title: 'El Personal Funcionario al Servicio de las AAPP',
    shortTitle: 'Personal Funcionario (TREBEP)',
    pages: 82,
    difficulty: 3,
    keyNorms: ['TREBEP RDLeg 5/2015 (100 arts.)', 'RDL 6/2023 (Libro II)', 'Ley 20/2021', 'RD 364/1995', 'RD 365/1995', 'RD 1405/1986 (RCP)'],
    summary:
      'Clases de empleados públicos, Directivo Público Profesional (RDL 6/2023), interinos (VETA-9), OEP (30% PI / 10% discapacidad AGE), acceso y selección, provisión de puestos, pérdida de la condición y situaciones administrativas.',
    epigrafes: [
      {
        title: '1. Clases de empleados públicos y Directivo Público Profesional',
        points: [
          '4 clases del art. 8.2 TREBEP: Funcionarios de carrera, Funcionarios interinos, Personal laboral (fijo, por tiempo indefinido o temporal) y Personal eventual (confianza/asesoramiento especial, cese libre, nunca mérito para acceso).',
          'Personal Directivo Público Profesional (art. 13 TREBEP y arts. 123–127 RDL 6/2023): Evaluación del desempeño; en la AGE designación basada en idoneidad y competencias directivas.',
          'Grupos de clasificación profesional (art. 76 TREBEP): Grupo A (A1 y A2: Grado universitario), Grupo B (Técnico Superior FP), Grupo C (C1: Bachiller o Técnico; C2: Graduado en ESO — aquí está el Cuerpo General Auxiliar).',
        ],
      },
      {
        title: '2. Funcionarios interinos (art. 10 TREBEP tras Ley 20/2021)',
        points: [
          '4 supuestos tasados (VETA): Plazas Vacantes (máx. 3 años), Ejecución de programas temporales (máx. 3 años ampliable 12 meses), Sustitución Transitoria de titulares y Exceso o Acumulación de tareas (máx. 9 meses dentro de un periodo de 18 meses).',
          'Cese automático a los 3 años en vacantes (salvo publicación de convocatoria en ese plazo).',
          'Registro Central de Personal (RCP, RD 1405/1986): Inscripción y anotación obligatoria de actos de vida administrativa.',
        ],
      },
      {
        title: '3. OEP, Acceso, Selección y Provisión de puestos',
        points: [
          'OEP (art. 70 TREBEP y RDL 6/2023): Plazo improrrogable de ejecución de 3 años (en AGE, RDL 6/2023 agiliza convocatorias). Cupo discapacidad: mínimo 7% general (2% intelectual), elevado en la AGE al 10% (2% intelectual) tras RDL 6/2023. Promoción interna: en AGE reserva del 30% en OEP.',
          'Requisitos acceso (art. 56): Nacionalidad española (ciudadanos UE salvo ejercicio directo/indirecto de poder público/soberanía), capacidad funcional, edad ≥16 años y no exceder jubilación forzosa, no separación del servicio/inhabilitación, titulación.',
          'Sistemas selectivos (art. 61): Oposición, Concurso-oposición y (excepcionalmente por ley) Concurso.',
          'Provisión (RD 364/1995 y art. 78 TREBEP): Concurso (procedimiento normal: méritos) y Libre Designación (apreciación discrecional, puestos de especial responsabilidad). Otras formas: redistribución, reasignación, comisión de servicios (máx. 1 año prorrogable por otro), adscripción provisional, permuta.',
        ],
      },
      {
        title: '4. Pérdida de condición y Situaciones Administrativas',
        points: [
          '5 causas de pérdida (art. 63 TREBEP — RNJSI): Renuncia (por escrito y aceptada expresamente; no inhabilita para nuevo ingreso), pérdida Nacionalidad, Jubilación (forzosa 65 años prolongable hasta 70; voluntaria; incapacidad permanente), Sanción disciplinaria de separación del servicio y pena de Inhabilitación absoluta o especial.',
          'Rehabilitación (art. 68 y RD 2669/1998): Posible en pérdida de nacionalidad, recuperación tras incapacidad permanente y (excepcionalmente) inhabilitación.',
          '5 Situaciones en el TREBEP (art. 85): Servicio activo, Servicios especiales, Servicio en otras AAPP, Excedencia (interés particular, agrupación familiar, cuidado de familiares máx. 3 años con reserva de puesto los 2 primeros [y 3º misma localidad], violencia de género, violencia terrorista) y Suspensión de funciones (provisional máx. 6 meses; firme máx. 6 años).',
        ],
      },
    ],
    keyData: [
      { label: 'Cuerpo Auxiliar AGE', value: 'Subgrupo C2 (Graduado en ESO) · Niveles CD 14 a 18' },
      { label: 'Interinos (VETA-9)', value: 'Vacante 3a · Programa 3a+12m · Sustitución · Acumulación 9m/18m' },
      { label: 'Cupos OEP en AGE (RDL 6/2023)', value: '10% Discapacidad (2% intelectual) · 30% Promoción Interna' },
      { label: 'Suspensión de funciones', value: 'Provisional: máx. 6 meses · Firme: máx. 6 años (>6m pierde puesto)' },
    ],
    matices: [
      'Excedencia por interés particular (art. 89.2): Exige haber prestado servicios efectivos en cualquiera de las AAPP durante los 5 años inmediatamente anteriores (salvo normativa que fije menos; RD 365/1995 en AGE también 5 años).',
      'Excedencia por violencia de género o terrorista: NO exige tiempo mínimo de servicios previos ni plazo de permanencia; los 6 primeros meses reserva de puesto (prorrogable por 3 meses hasta máx. 18 meses por juez); los 2 primeros meses retribuciones íntegras.',
      'El personal eventual NO tiene nunca derecho preferente ni mérito para acceder a la función pública o a promoción interna (art. 12.4).',
    ],
    recuerda: [
      'Interinos art. 10: «VETA-9» (Vacante 3a, Ejecución programa 3+1a, Transitoria sustitución, Acumulación 9m en 18m).',
      'Pérdida condición (art. 63): «RNJSI» (Renuncia, Nacionalidad, Jubilación, Separación, Inhabilitación).',
    ],
  },
  {
    id: 'B1-T14',
    block: 'B1',
    number: 14,
    title: 'Derechos y Deberes de los Funcionarios',
    shortTitle: 'Derechos, Deberes y Permisos (2026)',
    pages: 56,
    difficulty: 3,
    keyNorms: ['TREBEP arts. 14–15, 48–54, 93–98', 'RDL 42/2026 (Permisos)', 'RDL 6/2023 (Carrera)', 'RD 33/1986', 'RDL 4/2000 (MUFACE)', 'RDL 670/1987 (Clases Pasivas)'],
    summary:
      'Derechos individuales y colectivos, permisos actualizados a RDL 42/2026 (20/34 semanas nacimiento, 10 días fallecimiento), Código de Conducta, carrera profesional y retribuciones, régimen disciplinario, MUFACE y Clases Pasivas.',
    epigrafes: [
      {
        title: '1. Derechos y Permisos actualizados a 2026 (arts. 14–15 y 48–50 TREBEP)',
        points: [
          'Vacaciones (art. 50): 22 días hábiles por año completo (más días adicionales por antigüedad en AGE: +1 a los 15 años, +2 a los 20, +3 a los 25, +4 a los 30 años).',
          'Asuntos particulares (art. 48.k): 6 días al año (más adicionales por trienios: +2 al 6º trienio y +1 desde el 8º trienio en adelante).',
          'Permisos art. 48 actualizados (RDL 42/2026 y Ley 4/2026): Accidente/enfermedad grave/hospitalización: 5 días hábiles (1er grado/cónyuge/conviviente) o 4 días hábiles (2º grado). Fallecimiento (ACTUALIZACIÓN RDL 42/2026): hasta 10 días hábiles en 1er grado de consanguinidad/cónyuge (y regulación específica de ayuda para morir). Traslado de domicilio sin cambio de residencia: 1 día. Matrimonio/pareja de hecho registrada: 15 días.',
          'Permisos art. 49 (ACTUALIZACIÓN RDL 42/2026): Nacimiento, adopción o acogimiento ampliado a 20 SEMANAS por progenitor (6 primeras obligatorias ininterrumpidas tras parto) y 34 SEMANAS en familias monoparentales. Permiso parental art. 49.g: hasta 8 semanas hasta que el menor cumpla 8 años.',
        ],
      },
      {
        title: '2. Código de Conducta, Carrera y Retribuciones',
        points: [
          'Código de Conducta (arts. 52–54): 12 principios éticos (art. 53) y 11 principios de conducta (art. 54).',
          'Carrera profesional (art. 16 TREBEP y art. 122 RDL 6/2023): 4 modalidades (Horizontal en 4 tramos evaluables, Vertical, Promoción Interna Vertical y Promoción Interna Horizontal). Intervalo de niveles C2: 14 a 18.',
          'Retribuciones básicas: Sueldo, Trienios (cada 3 años) y componentes básicos de las 2 Pagas Extraordinarias (junio y diciembre).',
          'Retribuciones complementarias: Complemento de Destino (nivel puesto 1–30), Complemento Específico (dificultad/dedicación/incompatibilidad), Productividad y Gratificaciones extraordinarias (fuera de jornada). Indemnizaciones por razón del servicio (RD 462/2002).',
        ],
      },
      {
        title: '3. Régimen Disciplinario (arts. 93–98 y RD 33/1986)',
        points: [
          'Faltas muy graves (art. 95.2 TREBEP), graves (leyes desarrollo / RD 33/1986) y leves.',
          'Prescripción INFRACCIONES (art. 97): Muy graves 3 años, Graves 2 años, Leves 6 meses.',
          'Prescripción SANCIONES (art. 97): Muy graves 3 años, Graves 2 años, Leves 1 año.',
          'Sanciones (art. 96): Separación del servicio, despido (laboral), suspensión firme de funciones hasta 6 años, traslado forzoso, demérito, apercibimiento. Faltas leves: procedimiento sumario con audiencia; graves/muy graves: expediente disciplinario con instructor y secretario.',
        ],
      },
      {
        title: '4. Seguridad Social: MUFACE y Clases Pasivas',
        points: [
          'Régimen Especial de Funcionarios Civiles del Estado: Mutualismo Administrativo (MUFACE — RDL 4/2000: asistencia sanitaria concertada o pública, incapacidad temporal, etc.) + Pensiones.',
          'Personal de nuevo ingreso desde 01/01/2011: Incluido en el Régimen General de la Seguridad Social a efectos de pensiones, manteniendo MUFACE para asistencia sanitaria y prestaciones mutualistas.',
          'Clases Pasivas (RDL 670/1987, gestionado por INSS/Seguridad Social; incluye jubilación activa tras RDL 11/2024): Aplicable a funcionarios ingresados antes del 01/01/2011.',
        ],
      },
    ],
    keyData: [
      { label: 'Nacimiento/Adopción (RDL 42/2026)', value: '20 semanas por progenitor · 34 semanas monoparental' },
      { label: 'Fallecimiento 1er grado (2026)', value: 'Hasta 10 días hábiles (RDL 42/2026)' },
      { label: 'Prescripción disciplinaria', value: 'Infracciones: 3a – 2a – 6m · Sanciones: 3a – 2a – 1a' },
      { label: 'Vacaciones / Asuntos propios', value: '22 días hábiles (+antigüedad) · 6 días (+trienios)' },
    ],
    matices: [
      'ACTUALIZACIÓN 2026 (RDL 42/2026): ¡Ojo con test antiguos! El permiso por nacimiento/adopción ya NO es de 16 semanas, sino de 20 semanas (y 34 semanas en monoparentalidad), y el fallecimiento de 1er grado por consanguinidad sube hasta 10 días hábiles.',
      'TRAMPA DE PRESCRIPCIÓN: Las infracciones leves prescriben a los 6 MESES, pero las sanciones leves prescriben al AÑO (3–2–6m vs 3–2–1a).',
      'Desde 2011 los nuevos funcionarios de carrera del Estado cotizan por pensiones en el Régimen General de la SS, pero siguen protegidos por MUFACE en asistencia sanitaria.',
    ],
    recuerda: [
      'Prescripción art. 97 TREBEP: «3–2–6 meses (faltas) / 3–2–1 año (sanciones)».',
      'Niveles de Complemento de Destino (RD 364/1995): A1 (22–30), A2 (18–26), C1 (15–22), C2 (14–18).',
    ],
  },
  {
    id: 'B1-T15',
    block: 'B1',
    number: 15,
    title: 'El Presupuesto del Estado',
    shortTitle: 'Presupuestos Generales Estado',
    pages: 50,
    difficulty: 3,
    keyNorms: ['CE arts. 133–135', 'LGP Ley 47/2003', 'LOEPSF LO 2/2012'],
    summary:
      'Principios presupuestarios y estabilidad (art. 135 CE y LOEPSF), ciclo presupuestario y prórroga, estructura económica en 9 capítulos, modificaciones de crédito, Fondo de Contingencia, gastos plurianuales y control (IGAE y Tribunal de Cuentas).',
    epigrafes: [
      {
        title: '1. Concepto, principios y Estabilidad Presupuestaria',
        points: [
          'Art. 32 LGP: Expresión cifrada, conjunta y sistemática de los derechos y obligaciones a liquidar durante el ejercicio por cada órgano y entidad del sector público estatal.',
          'Principios: Unidad, universalidad, anualidad (año natural), especialidad (cualitativa, cuantitativa y temporal), equilibrio y estabilidad presupuestaria (art. 135 CE y LOEPSF 2/2012).',
          'Límites LOEPSF 2/2012: Déficit estructural máximo 0,4% PIB (0,26% Estado + 0,14% CCAA; 0% EELL). Deuda pública máxima 60% PIB (44% AGE + 13% CCAA + 3% EELL).',
        ],
      },
      {
        title: '2. Ciclo presupuestario y prórroga (art. 134 CE y LGP)',
        points: [
          'Elaboración: Ministerios remiten propuestas antes del 1 de mayo; Gobierno presenta proyecto de LPGE al Congreso al menos 3 meses antes de expirar los anteriores (antes del 1 de octubre).',
          'Aprobación: Cortes Generales. Si no se aprueba antes del 1 de enero, se prorrogan automáticamente los anteriores hasta la aprobación de los nuevos (art. 134.4 CE — la prórroga NO afecta a créditos de servicios/programas que terminaron).',
          'Liquidación: Ejercicio cierra el 31 de diciembre. Cuenta General del Estado: IGAE la forma y la eleva al Gobierno antes del 31 de octubre del año siguiente; el Tribunal de Cuentas la examina y comprueba en 6 meses.',
        ],
      },
      {
        title: '3. Estructura presupuestaria y Modificaciones de Crédito',
        points: [
          'Clasificaciones de gastos: Orgánica (quién gasta), Por Programas (para qué se gasta) y Económica (en qué se gasta — 9 Capítulos: 1 Personal, 2 Gastos corrientes bienes/servicios, 3 Gastos financieros, 4 Transferencias corrientes, 5 Fondo de Contingencia, 6 Inversiones reales, 7 Transferencias de capital, 8 Activos financieros, 9 Pasivos financieros).',
          'Vinculación/especificación de créditos (art. 43 LGP): Regla general a nivel de concepto; en Cap. 1 Personal y Cap. 2 Corrientes a nivel de ARTÍCULO; en Cap. 6 Inversiones reales a nivel de CAPÍTULO (regla P-C artículo / I capítulo).',
          'Fondo de Contingencia (art. 50 LGP): Dotación del 2% del total de gastos para operaciones no financieras (para necesidades discrecionales inaplazables no previstas).',
          '5 Modificaciones de crédito (art. 51 LGP): Transferencias de crédito, Generaciones de crédito, Ampliaciones de crédito, Créditos extraordinarios y Suplementos de crédito, e Incorporaciones de crédito.',
          'Anticipos de tesorería (art. 60 LGP): Límite máximo 1% de los créditos autorizados por la LPGE.',
          'Gastos plurianuales (art. 47 LGP): Máximo 4 ejercicios futuros; porcentajes sobre crédito inicial: 70% (1er año), 60% (2º), 50% (3º) y 50% (4º). Art. 48: Consejo de Ministros si gasto >6 millones € o modificación >25%.',
        ],
      },
      {
        title: '4. Fases de ejecución y Control presupuestario',
        points: [
          'Fases del gasto (art. 73 LGP): A (Autorización), D (Disposición o Compromiso), O (Reconocimiento de la Obligación) y P (Ordenación/Realización del Pago).',
          'Control Interno: IGAE (función interventora, control financiero permanente y auditoría pública).',
          'Control Externo: Tribunal de Cuentas (art. 136 CE — supremo órgano fiscalizador, depende directamente de las Cortes Generales; 12 Consejeros de Cuentas por 9 años: 6 Congreso + 6 Senado por 3/5).',
        ],
      },
    ],
    keyData: [
      { label: 'Fechas clave PGE', value: 'Presentación: antes 1 oct · Vigor: 1 ene · Cuenta Gral: 31 oct · TCu: 6m' },
      { label: 'Fondo Contingencia / Anticipos', value: 'Fondo Contingencia: 2% · Anticipos Tesorería: máx. 1%' },
      { label: 'Gastos plurianuales (art. 47)', value: '4 ejercicios futuros: 70% – 60% – 50% – 50%' },
      { label: 'Deuda pública LOEPSF (60%)', value: '44% AGE + 13% CCAA + 3% EELL' },
    ],
    matices: [
      'La Ley de Presupuestos NO puede crear tributos; solo puede modificarlos cuando una ley tributaria sustantiva así lo prevea (art. 134.7 CE).',
      'Las operaciones corrientes son Capítulos 1 a 4 (+ 5 Fondo Contingencia); operaciones de capital Capítulos 6 y 7; operaciones financieras Capítulos 8 y 9.',
      'El Tribunal de Cuentas depende directamente de las Cortes Generales (NO del Gobierno ni del Poder Judicial), y sus miembros tienen la misma independencia e inamovilidad que los jueces.',
    ],
    recuerda: [
      'Fases del gasto: «A-D-O-P» (Autorización, Disposición, Obligación, Pago).',
      'Plurianuales art. 47: «70 – 60 – 50 – 50» (4 años siguientes).',
      '9 Capítulos: «1 Pers · 2 Corr · 3 Fin · 4 TransCorr · 5 Conting · 6 Inv · 7 TransCap · 8 ActFin · 9 PasFin».',
    ],
  },
  {
    id: 'B1-T16',
    block: 'B1',
    number: 16,
    title: 'Políticas de Igualdad y No Discriminación',
    shortTitle: 'Igualdad, LGTBI y Discapacidad (2026)',
    pages: 56,
    difficulty: 3,
    keyNorms: [
      'LO 3/2007 (Igualdad)',
      'Ley 15/2022 (Igualdad de trato)',
      'LO 1/2004 (Violencia de Género + LO 1/2025)',
      'Ley 4/2023 (LGTBI)',
      'TRLGDPD RDLeg 1/2013 y Ley 39/2006 (reformados por Ley 4/2026 y RDL 11/2025)',
    ],
    summary:
      'Igualdad efectiva de mujeres y hombres, igualdad de trato (Ley 15/2022), violencia de género (Secciones de Violencia sobre la Mujer tras LO 1/2025), derechos LGTBI (Ley 4/2023), y Discapacidad y Dependencia actualizadas a la Ley 4/2026 (EIDIS, AVD) y RDL 11/2025 (Grado III+ ELA).',
    epigrafes: [
      {
        title: '1. Igualdad de género, Ley 15/2022 y Violencia de Género',
        points: [
          'LO 3/2007: Acoso sexual (art. 7.1, naturaleza sexual) vs acoso por razón de sexo (art. 7.2, en función del sexo). Embarazo/maternidad = discriminación directa (art. 8). Inversión de la carga de la prueba (art. 13, EXCEPTO en procesos penales). Planes de igualdad obligatorios en empresas ≥50 trabajadores (art. 45). Composición equilibrada 60/40 (DA 1ª). Plan de Igualdad AGE al inicio de cada legislatura, evaluación anual (art. 64).',
          'Ley 15/2022: 14 causas + cláusula abierta (art. 2.1); 16 ámbitos (incluye internet/redes e IA). Distingue discriminación múltiple vs interseccional, por asociación, por error y denegación de ajustes razonables. Autoridad Independiente: presidencia 5 años sin renovación (solo veto Congreso). Multas: 300–10.000 € (leves), 10.001–40.000 € (graves), 40.001–500.000 € (muy graves); funcionarios en grado máximo.',
          'LO 1/2004 (Violencia de Género): Pareja o expareja aun sin convivencia; incluye violencia vicaria (art. 1.4). Asistencia jurídica gratuita sin límite de recursos (art. 20). 5 vías de acreditación (art. 23, NO exige sentencia). Ayuda económica pago único (art. 27, ≤75% SMI: 6/12/18/24 meses).',
          'Tutela judicial tras LO 1/2025 (art. 89 LOPJ): Secciones de Violencia sobre la Mujer del Tribunal de Instancia (incluyen delitos contra la libertad sexual desde 03/10/2025); vedados los MASC (art. 89.9); suspensión de visitas IMPERATIVA (art. 66) vs patria potestad potestativa (art. 65).',
        ],
      },
      {
        title: '2. Derechos de las personas LGTBI y Trans (Ley 4/2023)',
        points: [
          'Ley ordinaria. Empresas >50 trabajadores obligadas a medidas y protocolo contra el acoso LGTBI (art. 15). Prohibición absoluta de terapias de conversión (art. 17). Prohibida modificación genital en intersexuales <12 años (12–16 solo a solicitud del menor con consentimiento informado, art. 19).',
          'Rectificación registral del sexo (arts. 43–46): Autónoma desde los 16 años; asistida por representantes entre 14 y 16; autorización judicial entre 12 y 14. Doble comparecencia (ratificación en máx. 3 meses + resolución en máx. 1 mes). 1ª reversión ordinaria tras 6 meses.',
          'Multas (art. 80): Leves 200–2.000 €, Graves 2.001–10.000 €, Muy graves 10.001–150.000 € (Consejo Ministros si >100.000 €). Prescripción: infracciones 3a–2a–9m / sanciones 2a–1a–6m.',
        ],
      },
      {
        title: '3. Discapacidad y Dependencia (reformas art. 49 CE, Ley 4/2026 y RDL 11/2025)',
        points: [
          'Art. 49 CE (reformado 15/02/2024): Elimina «disminuidos» y consagra los derechos de las personas con discapacidad, con especial atención a mujeres y menores.',
          'TRLGDPD RDLeg 1/2013 adaptado por Ley 4/2026 (vigor 23/10/2026): Discapacidad ≥33% (asimilación Grado I dependencia = 33%, Grados II–III = 65%, nunca a efectos tributarios). Reserva ≥4% viviendas protegidas (art. 32.1); cuota ≥2% empleo en empresas ≥50 trabajadores (art. 42.1). Los Centros Especiales de Empleo pasan a denominarse EIDIS (≥70% plantilla con discapacidad, art. 43). Multas: 301–30.000–90.000–1.000.000 €.',
          'Ley 39/2006 (SAAD) reformada por Ley 4/2026 y RDL 11/2025: Sustituye ABVD por AVD. Residencia en España 5 años (2 inmediatamente anteriores). 3 niveles financiación (Estado, Convenio, Adicional; AGE garantiza 50% gasto certificado). 3 grados: Grado I moderada, Grado II severa, Grado III gran dependencia + NUEVO Grado III+ (ELA y dependencia extrema, DA 17ª por RDL 11/2025). Plazo máximo reconocimiento: 3 meses. Valoración pública e indelegable (art. 28.6).',
        ],
      },
    ],
    keyData: [
      { label: 'Multas Ley 15/2022', value: '300 – 10.000 € (L) · 40.000 € (G) · 500.000 € (MG)' },
      { label: 'Rectificación sexo (Ley 4/2023)', value: '>16 autónoma · 14–16 asistida · 12–14 judicial · 3m ratif. + 1m res.' },
      { label: 'Cuotas TRLGDPD (Ley 4/2026)', value: '≥4% vivienda · ≥2% empleo (≥50 trab.) · EIDIS ≥70% discapacidad' },
      { label: 'SAAD (Ley 4/2026 + RDL 11/2025)', value: 'AVD · Residencia 5a (2 ant.) · Plazo 3m · Nuevo Grado III+ (ELA)' },
    ],
    matices: [
      'ACTUALIZACIONES 2026 IMPRESCINDIBLES: (1) Ley 4/2026 crea los EIDIS (sustituyendo a los Centros Especiales de Empleo) y cambia ABVD por AVD en la Ley de Dependencia; (2) RDL 11/2025 incorpora el Grado III+ para ELA y dependencia extrema; (3) LO 1/2025 sustituye los Juzgados de Violencia sobre la Mujer por Secciones de Violencia sobre la Mujer del Tribunal de Instancia.',
      'La inversión de la carga de la prueba (LO 3/2007 y TRLGDPD) NUNCA se aplica a los procesos penales (y en TRLGDPD tampoco al contencioso-sancionador).',
      'En empresas: Plan de Igualdad (LO 3/2007) y cuota 2% discapacidad (TRLGDPD) se exigen desde ≥50 trabajadores; medidas LGTBI (Ley 4/2023) desde >50 trabajadores (más de 50).',
    ],
    recuerda: [
      'Escalas de multas: Ley 15/2022 «3–10–40–500» · Ley 4/2023 «200–2K–10K–150K» · TRLGDPD «301–30K–90K–1M».',
      'Acreditación violencia de género (art. 23 LO 1/2004): 5 vías (sentencia, orden protección, informe MF, servicios sociales/especializados/acogida, cualquier otro previsto en ley).',
    ],
  },
];
