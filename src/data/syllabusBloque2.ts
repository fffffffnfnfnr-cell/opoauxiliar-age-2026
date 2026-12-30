import { Topic } from '../types';

export const SYLLABUS_BLOQUE_2: Topic[] = [
  {
    id: 'B2-T01',
    block: 'B2',
    number: 1,
    title: 'Atención al Público y Accesibilidad',
    shortTitle: 'Atención al Público (RD 208/1996)',
    pages: 14,
    difficulty: 1,
    keyNorms: ['RD 208/1996 (art. 4)', 'LPAC art. 13 y art. 53', 'RD 366/2007 (Accesibilidad OAC)', 'RD 1855/2009 (CND y OADIS)'],
    summary:
      'Funciones de atención al ciudadano (ROGIQU), derechos de las personas vs interesados en la LPAC, condiciones de accesibilidad de las Oficinas de Atención al Ciudadano (RD 366/2007) y órganos de discapacidad (CND y OADIS).',
    epigrafes: [
      {
        title: '1. Funciones de Atención al Ciudadano (art. 4 RD 208/1996)',
        points: [
          '6 funciones (ROGIQU): Recepción y acogida; Orientación e información (SIN interpretación normativa); Gestión (recepción de documentación y trámites); Recepción de Iniciativas y sugerencias (también por empleados públicos); Recepción de Quejas y reclamaciones (solo ciudadanos); y Asistencia/ayUda en el ejercicio del derecho de petición.',
        ],
      },
      {
        title: '2. Derechos de las personas (art. 13 LPAC) vs interesados (art. 53 LPAC)',
        points: [
          'Art. 13 LPAC (9 letras a–i, para TODAS las personas): Comunicarse por PAGe, asistencia en uso de medios electrónicos, utilizar lenguas oficiales en su CA, acceso a información pública, trato respetuoso y deferente, exigir responsabilidades, obtención/utilización de medios de identificación y firma, protección de datos y cualesquiera otros reconocidos por CE y leyes.',
          'Art. 53 LPAC (solo INTERESADOS en un procedimiento): Conocer estado de tramitación, identificar autoridades/personal, no presentar documentos originales ni datos ya en poder de AAPP, formular alegaciones y aportar documentos, actuar asistidos de asesor, cumplir obligaciones de pago por medios electrónicos.',
        ],
      },
      {
        title: '3. Accesibilidad en Oficinas de Atención (RD 366/2007) y OADIS',
        points: [
          '4 principios de accesibilidad (GAME): Globalidad, Accesibilidad universal, Multimodalidad e Igualdad.',
          'Puertas acristaladas: 2 bandas horizontales de 20 cm de anchura a 100–120 cm y 150–170 cm de altura con contraste cromático.',
          'Señalización interior: Mínimo 2 de 3 modalidades sensoriales (visual, acústica, táctil); paneles electrónicos SIEMPRE acompañados de megafonía.',
          'Sistemas interactivos: Botón táctil de «uso fácil» en la parte inferior izquierda (art. 9.2.j). Telefonía de texto y fax obligatorios; videotelefonía cuando la técnica lo permita. Impresos en lenguaje simple, claro y sin siglas innecesarias.',
          'RD 1855/2009: Consejo Nacional de la Discapacidad (adscrito al Ministerio de Derechos Sociales) y OADIS (Oficina de Atención a la Discapacidad, dependiente de la DG de Derechos de las Personas con Discapacidad). Ninguno tiene potestad sancionadora.',
        ],
      },
    ],
    keyData: [
      { label: 'Bandas puertas acristaladas', value: '2 bandas de 20 cm · alturas 100–120 cm y 150–170 cm' },
      { label: 'Botón «uso fácil» (art. 9.2.j)', value: 'Parte INFERIOR IZQUIERDA de pantallas táctiles' },
      { label: 'Señalización RD 366/2007', value: 'Al menos 2 de 3 modalidades sensoriales + megafonía en paneles' },
      { label: 'Potestad sancionadora CND/OADIS', value: 'NINGUNO sanciona (informan, asesoran y promueven)' },
    ],
    matices: [
      'La función de orientación del art. 4 RD 208/1996 NO incluye la interpretación normativa (solo orientación práctica para cumplimentar trámites).',
      'Las iniciativas o sugerencias pueden presentarlas tanto ciudadanos como empleados públicos; las quejas, solo los ciudadanos.',
      'No confundir derechos del art. 13 LPAC (toda persona en sus relaciones con AAPP) con el art. 53 LPAC (quien tiene condición de interesado en un procedimiento concreto).',
    ],
    recuerda: [
      '6 funciones atención ciudadano: «ROGIQU» (Recepción, Orientación, Gestión, Iniciativas, Quejas, ayUda petición).',
      'Principios RD 366/2007: «GAME» (Globalidad, Accesibilidad, Multimodalidad, Igualdad).',
    ],
  },
  {
    id: 'B2-T02',
    block: 'B2',
    number: 2,
    title: 'Los Servicios de Información Administrativa',
    shortTitle: 'Información, Calidad y Petición',
    pages: 23,
    difficulty: 2,
    keyNorms: ['RD 208/1996', 'RD 951/2005 (Marco General Calidad)', 'LO 4/2001 (Derecho de Petición)', 'RD 210/2024'],
    summary:
      'Información general vs particular, red de oficinas y teléfono 060, los 6 programas de calidad del RD 951/2005 (Cartas de Servicios, Quejas y Sugerencias) y la regulación completa del Derecho de Petición (LO 4/2001).',
    epigrafes: [
      {
        title: '1. Información Administrativa (RD 208/1996)',
        points: [
          'Información GENERAL (art. 2): Fines, competencias, funcionamiento, localización, trámites y requisitos. Se facilita a CUALQUIER ciudadano sin exigir legitimación alguna.',
          'Información PARTICULAR (art. 3): Estado o contenido de procedimientos en tramitación e identificación de autoridades/personal. SOLO a interesados o sus representantes (y datos personales solo al titular o con consentimiento).',
          'Red de información: Unidades departamentales (en cada Subsecretaría), Centro de Información Administrativa (hoy integrado en la DG de Gobernanza Pública, RD 210/2024 — gestiona el teléfono 060) y Oficinas de Información (centrales, sectoriales y territoriales). El RD 776/2011 derogó las Comisiones de Información (arts. 11–13).',
        ],
      },
      {
        title: '2. Marco General de la Calidad (RD 951/2005)',
        points: [
          'Ámbito: AGE, OOAA y Entidades Gestoras/Servicios Comunes de la SS (los Premios a la Calidad están abiertos a TODAS las AAPP).',
          '6 Programas (art. 3.1): Análisis de la demanda y satisfacción, Cartas de Servicios, Quejas y Sugerencias, Evaluación de la calidad (autoevaluación 4 modelos EFQM/CAF/EVAM/ISO y evaluación externa por IGS), Reconocimiento (certificación + premios) y Observatorio de la Calidad.',
          'Cartas de Servicios: Aprobadas por Resolución del Subsecretario previo informe favorable de la Secretaría General de Administración Pública (SGAP). Actualización al menos cada 3 años. 4 apartados obligatorios. Las medidas de subsanación por incumplimiento NO generan derecho a indemnización ni responsabilidad patrimonial.',
          'Quejas y Sugerencias: Contestación en 20 DÍAS HÁBILES (suspensión de 10 días hábiles si se piden aclaraciones). NO tienen naturaleza de recurso administrativo ni interrumpen los plazos vigentes (art. 19).',
        ],
      },
      {
        title: '3. El Derecho de Petición (arts. 29 y 77 CE y LO 4/2001)',
        points: [
          'Derecho fundamental (Sección 1ª, tutela art. 53.2 CE). Cualquier persona natural o jurídica, individual o colectivamente. Miembros de Fuerzas Armadas/institutos armados con disciplina militar: SOLO individualmente (art. 29.2 CE).',
          'Carácter residual: NO procede cuando exista un procedimiento administrativo, parlamentario o judicial específico.',
          'Inadmisión (art. 8): 3 causas (objeto ajeno a atribuciones, existencia de procedimiento específico o asunto pendiente de resolución judicial). Si hay incompetencia, se remite al órgano competente en 10 DÍAS (art. 10).',
          'Plazos clave (10–15–45–3m): 10 días acuse de recibo; 15 días subsanación; 45 días hábiles para declarar inadmisión (si no, silencio POSITIVO de admisión); 3 MESES para contestar y notificar el fondo (si no, silencio NEGATIVO art. 24.1 LPAC y cabe recurso C-A especial art. 12). Excluye quejas al Defensor del Pueblo (DA 2ª).',
        ],
      },
    ],
    keyData: [
      { label: 'Quejas y Sugerencias (RD 951/2005)', value: 'Contestación: 20 días hábiles (aclaraciones: 10 días hábiles)' },
      { label: 'Cartas de Servicios', value: 'Aprueba Subsecretario (inf. favorable SGAP) · Act. mín. cada 3 años' },
      { label: 'Plazos Petición (LO 4/2001)', value: '10d acuse · 15d subsanar · 45d hábiles inadmisión · 3 meses contestar' },
      { label: 'Silencio Derecho Petición', value: 'Admisión (45d): POSITIVO · Fondo (3 meses): NEGATIVO' },
    ],
    matices: [
      'Las quejas y sugerencias del RD 951/2005 NUNCA son recurso administrativo ni suspenden/interrumpen los plazos de los procedimientos.',
      'El incumplimiento de compromisos de una Carta de Servicios da lugar a medidas de subsanación, pero NUNCA genera responsabilidad patrimonial de la Administración.',
      'En el Derecho de Petición (LO 4/2001) hay DOS silencios distintos: pasado el plazo de 45 días hábiles sin inadmitirla se entiende ADMITIDA (positivo), pero pasados 3 meses sin contestación sobre el fondo el silencio es NEGATIVO.',
    ],
    recuerda: [
      'Plazos LO 4/2001: «10–15–45–3m» (10 acuse/remisión, 15 subsanación, 45 hábiles inadmisión, 3 meses resolución).',
      '6 Programas RD 951/2005: «De-Ca-Que-Ev-Re-Ob» (Demanda, Cartas, Quejas, Evaluación, Reconocimiento, Observatorio).',
    ],
  },
  {
    id: 'B2-T03',
    block: 'B2',
    number: 3,
    title: 'Documento, Registro y Archivo',
    shortTitle: 'Documento, Registro y Archivo',
    pages: 20,
    difficulty: 2,
    keyNorms: ['LPAC arts. 16, 17, 26–28 y 31', 'RD 1708/2011 (SEA)', 'Ley 16/1985 (LPHE art. 49)', 'RD 311/2022 (ENS)'],
    summary:
      'Documento administrativo electrónico y copias auténticas, Registros electrónicos (REG, SIR, ORVE y cómputo art. 31), Archivo Electrónico Único (art. 17) y Sistema Español de Archivos (4 fases, patrimonio documental y acceso).',
    epigrafes: [
      {
        title: '1. Documentos públicos administrativos y copias (arts. 26–28 LPAC)',
        points: [
          'Art. 26 LPAC: 5 requisitos de validez del documento electrónico (I-I-T-M-F): Información de cualquier naturaleza, Incorporar referencia Temporal, incorporar Metadatos mínimos exigidos, incorporar Firmas electrónicas correspondientes e Identificación (excepciones de firma: documentos puramente informativos o los que no formen parte de expediente).',
          'Art. 27 LPAC: Copias auténticas expedidas por funcionario habilitado (en OAMR) o mediante Actuación Administrativa Automatizada (AAA). Plazo de expedición a solicitud del interesado: 15 días. Las copias auténticas de documentos privados solo surten efectos administrativos.',
          'Art. 28 LPAC: Derecho a NO aportar documentos que ya obren en poder de las AAPP o elaborados por ellas (presunción de consentimiento a la consulta salvo oposición expresa; NO cabe oposición en potestad sancionadora o inspección). Informes preceptivos: 10 días.',
        ],
      },
      {
        title: '2. Registro Electrónico General, SIR/ORVE y Cómputo (arts. 16 y 31 LPAC)',
        points: [
          'Cada Administración dispondrá de un Registro Electrónico General (REG) plenamente interoperable. 7 datos mínimos del asiento (art. 16.3): Número, Epígrafe, Fecha y Hora, Identificación interesado, órgano Remitente, órgano Destinatario y Referencia al contenido.',
          '5 lugares de presentación (art. 16.4 — REA-COR-DIP-OAM-OTRO): Registro electrónico de cualquier Administración, Oficinas de Correos, Representaciones diplomáticas/consulares, Oficinas de Asistencia en Materia de Registros (OAMR) y cualquier otro que establezcan las disposiciones vigentes.',
          'SIR (Sistema de Interconexión de Registros, norma técnica SICRES 3.0) es la infraestructura de red; ORVE (Oficina de Registro Virtual) es la aplicación web de ventanilla para digitalizar y enviar vía SIR.',
          'Cómputo en registros (art. 31): Funcionamiento 24h todos los días del año. Presentación en día inhábil se entiende realizada en la primera hora del primer día hábil siguiente (solo respecto a plazos fijados en días hábiles para interesados; no afecta al orden de prelación efectivo).',
        ],
      },
      {
        title: '3. Archivo Electrónico Único y Sistema Español de Archivos (RD 1708/2011)',
        points: [
          'Art. 17 LPAC: Cada Administración mantendrá un Archivo Electrónico Único para documentos de procedimientos FINALIZADOS, garantizando Autenticidad, Integridad, Conservación y Consulta (AICC) y cumplimiento del ENS.',
          'Sistema Español de Archivos (SEA, RD 1708/2011): Obligatorio para AGE, voluntario por adhesión para CCAA/EELL. Consejo de Cooperación Archivística.',
          '4 clases de archivos en el ciclo vital (OCI-H): Oficina (tramitación / hasta 5 años), Central (en cada Ministerio, hasta 15 años), Intermedio (AGA — Archivo General de la Administración en Alcalá de Henares, medio plazo / 15–50 años) e Histórico (AHN — Archivo Histórico Nacional en Madrid, conservación permanente).',
          '5 Archivos Históricos Estatales: Indias (Sevilla), Simancas (Valladolid), Corona de Aragón (Barcelona), AHN (Madrid) y Centro Documental de la Memoria Histórica (Salamanca).',
          'Patrimonio Documental (art. 49 LPHE — regla 0–40–100): 0 años (documentos públicos), 40 años (entidades privadas de carácter político/sindical/cultural/religioso/educativo) y 100 años (cualquier documento privado). Eliminación requiere dictamen preceptivo de la CSCDA.',
          'Acceso a archivos (RD 1708/2011): No exige motivar; plazo 1 mes (+1 mes ampliación) con SILENCIO POSITIVO. Datos personales reservados: accesibles a los 25 años del fallecimiento o 50 años de antigüedad del documento.',
        ],
      },
    ],
    keyData: [
      { label: 'Copias auténticas (art. 27)', value: 'Expedición en 15 días · OAMR (funcionario habilitado) o AAA' },
      { label: 'Patrimonio documental (art. 49)', value: '0 años (público) · 40 años (asoc./político) · 100 años (privado)' },
      { label: 'Acceso archivos RD 1708/2011', value: '1 mes (+1 mes) · Silencio POSITIVO · Datos: 25a fallec. / 50a doc.' },
      { label: 'SIR vs ORVE', value: 'SIR = red interconexión (SICRES 3.0) · ORVE = app ventanilla' },
    ],
    matices: [
      '¡OJO AL CONTRASTE DE SILENCIOS! El acceso a archivos regulado en el RD 1708/2011 tiene silencio POSITIVO (1+1 mes), mientras que el derecho de acceso de la Ley 19/2013 tiene silencio NEGATIVO (1+1 mes).',
      'El Archivo Electrónico Único (art. 17 LPAC) almacena documentos correspondientes a procedimientos FINALIZADOS (no los en tramitación).',
      'El art. 16.4 LPAC NO exige que el registro de presentación sea el del órgano destinatario: cualquier REG de cualquier Administración española sirve.',
    ],
    recuerda: [
      '5 lugares presentación (art. 16.4): «REA-COR-DIP-OAM-OTRO».',
      'Ciclo vital archivos: «OCI-H» (Oficina → Central → Intermedio [AGA] → Histórico [AHN]).',
      'Requisitos doc. electrónico (art. 26): «I-I-T-M-F» (Info, Id, Tiempo, Metadatos, Firma).',
    ],
  },
  {
    id: 'B2-T04',
    block: 'B2',
    number: 4,
    title: 'Administración Electrónica y Servicios al Ciudadano',
    shortTitle: 'Administración Electrónica (RD 203/2021)',
    pages: 33,
    difficulty: 3,
    keyNorms: ['RD 203/2021 (Actuación y funcionamiento sector público medios electrónicos)', 'LPAC arts. 9–14', 'LRJSP arts. 38–46 bis', 'RD 4/2010 (ENI)', 'RD 311/2022 (ENS)', 'Orden HAP/1949/2014'],
    summary:
      'Relación electrónica obligatoria (art. 14.2), Portal vs Sede Electrónica, sistemas de identificación y firma, AAA y CSV, ENI/ENS, OAMR, PAE/CIRCE, PAGe, Carpeta Ciudadana y DEHú.',
    epigrafes: [
      {
        title: '1. Obligados electrónicos, Canales y Sede Electrónica',
        points: [
          'Art. 14.2 LPAC (5 obligados a relacionarse electrónicamente): Personas jurídicas, entidades sin personalidad jurídica, profesionales con colegiación obligatoria (en ejercicio de su actividad), representantes de un obligado, y empleados de las AAPP para trámites por razón de su condición.',
          'Cambio de canal (art. 3.2 RD 203/2021): Las personas físicas pueden cambiar el medio elegido en cualquier momento; surte efectos a partir del 5º DÍA HÁBIL siguiente.',
          'Portal de Internet (art. 39 LRJSP, informativo) vs Sede Electrónica (art. 38 LRJSP, titularidad responsable de integridad, veracidad y actualización). La Sede Electrónica Asociada tiene la consideración de sede a todos los efectos (art. 10.1 RD 203/2021). En la AGE se exige certificado cualificado de sitio web (sin equivalente, art. 18.2).',
        ],
      },
      {
        title: '2. Identificación, Firma electrónica y AAA (arts. 9–11 LPAC y 40–46 bis LRJSP)',
        points: [
          'Identificación (art. 9) y Firma (art. 10): Certificados cualificados (DNIe, FNMT), sellos electrónicos cualificados y sistemas de clave concertada (Cl@ve). Los sistemas de clave concertada (letra c) requieren autorización previa SGAD + informe vinculante de la Secretaría de Estado de Seguridad (10 días) y silencio de 2 meses.',
          '5 actos en los que es OBLIGATORIA la firma del interesado (art. 11.2 — SDRDR): Formular Solicitudes, presentar Declaraciones responsables o comunicaciones, interponer Recursos, Desistir de acciones y Renunciar a derechos.',
          'Actuación Administrativa Automatizada (AAA, arts. 41–42 LRJSP): Se firma mediante Sello Electrónico de Administración Pública o mediante Código Seguro de Verificación (CSV — el CSV permite comprobar integridad en sede pero NO es un sello electrónico).',
          'Ubicación de datos públicos sensibles (art. 46 bis LRJSP): Bases de datos de censos, padrones, datos fiscales y salud deben alojarse en territorio de la UE (y datos art. 9 RGPD / seguridad nacional en España si procede).',
        ],
      },
      {
        title: '3. OAMR, PAE, PAGe, Carpeta Ciudadana y DEHú',
        points: [
          'OAMR (art. 40 RD 203/2021): Creadas por Orden Ministerial previa autorización del Ministerio de Hacienda/Función Pública; desempeñan 10 funciones (letras a–j), entre ellas digitalización, copias auténticas, asistencia a no obligados, apoderamientos apud acta y otorgamiento de Cl@ve.',
          'PAE (Puntos de Atención al Emprendedor, Ley 14/2013 y RD 127/2015): Naturaleza mixta (pública o privada), usan CIRCE y el DUE (Documento Único Electrónico, GRATUITO en todo caso). Integran VUE y VUDS.',
          'PAGe (Punto de Acceso General electrónico, administracion.gob.es, art. 7 RD 203/2021 y Orden HAP/1949/2014): Puerta de entrada única con sede central https://sede.administracion.gob.es. Incluye Carpeta Ciudadana (art. 8: acceso para interesados, representantes y apoderados; consultar expedientes, notificaciones, datos y registros) y DEHú (Dirección Electrónica Habilitada única).',
          'ENI (RD 4/2010, Interoperabilidad) y ENS (RD 311/2022, Seguridad). Plataforma de Intermediación de Datos (PID) gestionada por SGAD/SEDIA (art. 62).',
        ],
      },
    ],
    keyData: [
      { label: 'Cambio de canal (art. 3.2)', value: 'Efectos al 5º DÍA HÁBIL siguiente' },
      { label: '5 actos firma obligatoria', value: 'SDRDR: Solicitudes, Declaraciones, Recursos, Desistir, Renunciar' },
      { label: 'OAMR (art. 40 RD 203/2021)', value: '10 funciones (a–j) · Creación por Orden Ministerial' },
      { label: 'PAE / DUE (RD 127/2015)', value: 'Naturaleza mixta pública/privada · DUE gratuito en todo caso' },
    ],
    matices: [
      'El CSV (Código Seguro de Verificación) es un sistema de firma válido para AAA (art. 42 LRJSP), pero NO es un sello electrónico.',
      'La Sede Electrónica Asociada tiene la consideración jurídica de sede electrónica a todos los efectos (art. 10.1 RD 203/2021).',
      'Para la identificación simple (art. 9) basta verificar identidad; la firma (art. 10) solo es obligatoria en los 5 supuestos tasados del art. 11.2 LPAC.',
    ],
    recuerda: [
      '5 actos que exigen FIRMA (art. 11.2): «SDRDR» (Solicitudes, Declaraciones responsables, Recursos, Desistir, Renunciar).',
      '2 Esquemas Nacionales: ENI = RD 4/2010 (Interoperabilidad) · ENS = RD 311/2022 (Seguridad).',
    ],
  },
  {
    id: 'B2-T05',
    block: 'B2',
    number: 5,
    title: 'Informática Básica y Seguridad',
    shortTitle: 'Informática Básica y Seguridad',
    pages: 49,
    difficulty: 2,
    keyNorms: ['ENS RD 311/2022', 'Reglamento eIDAS (910/2014) y eIDAS 2.0 (2024/1183)', 'Ley 6/2020'],
    summary:
      'Arquitectura Von Neumann, CPU, BIOS/UEFI, memorias y unidades de medida, almacenamiento (HDD vs SSD, RAID, nube), sistemas operativos, seguridad informática (ENS 5 dimensiones, malware, phishing, MFA) y firma electrónica eIDAS 2.0.',
    epigrafes: [
      {
        title: '1. Hardware, CPU, Memorias y Conectores',
        points: [
          'Arquitectura Von Neumann: CPU (ALU + Unidad de Control + Registros + Reloj), Memoria principal y E/S unidos por buses (datos, direcciones y control). CISC (x86) vs RISC (ARM).',
          'BIOS (legacy, MBR máx. 2,2 TB) vs UEFI (moderno, interfaz gráfica, Secure Boot, GPT >2,2 TB y hasta 128 particiones).',
          'Memoria VOLÁTIL (pierde datos sin corriente): Registros, Caché (SRAM), RAM (DRAM), CMOS (mantenida por pila) y Búfer. NO VOLÁTIL: ROM, PROM, EPROM, EEPROM/Flash.',
          'Unidades de almacenamiento (×1024 binario KiB/MiB/GiB vs ×1000 decimal): Byte (8 bits) → K-M-G-T-P-E-Z-Y (Kilo, Mega, Giga, Tera, Peta, Exa, Zetta, Yotta).',
          'Interfaces actuales: USB4 v2 (80 Gbps), Thunderbolt 5 (80/120 Gbps), HDMI 2.2 (96 Gbps), PCIe NVMe.',
        ],
      },
      {
        title: '2. Almacenamiento, Nube y Sistemas Operativos',
        points: [
          'HDD (discos magnéticos, pistas/sectores/clústeres, SÍ se desfragmenta) vs SSD (memoria flash NAND, interfaz SATA o NVMe PCIe, NO se desfragmenta — usa comando TRIM). Ópticos: CD (700 MB), DVD (4,7 GB), Blu-Ray (25 GB, láser azul 405 nm).',
          'RAID: RAID 0 (striping, velocidad, 0 redundancia), RAID 1 (mirroring, espejo), RAID 5 (paridad distribuida, mín. 3 discos). NAS (dispositivo conectado a LAN) vs SAN (red dedicada de almacenamiento).',
          'Cloud Computing: IaaS (infraestructura), CaaS (contenedores), PaaS (plataforma) y SaaS (software como servicio, p.ej. Microsoft 365).',
          'Sistema Operativo: Kernel (núcleo) + Shell (interfaz) + Sistema de archivos (NTFS predeterminado en Windows con permisos/cifrado/sin límite 4 GB; FAT32 límite 4 GB por archivo; exFAT para USB/SD). Hipervisor Tipo 1 (bare-metal, directo sobre hardware) vs Tipo 2 (hosted, sobre un SO).',
          'Software libre (4 libertades: usar, estudiar, distribuir, mejorar — puede ser de pago) ≠ Freeware (gratuito pero código cerrado).',
        ],
      },
      {
        title: '3. Seguridad de la Información, ENS y eIDAS 2.0',
        points: [
          'Tríada CIA (Confidencialidad, Integridad, Disponibilidad) ampliada en el ENS (RD 311/2022) a 5 DIMENSIONES (C-I-T-A-D): Confidencialidad, Integridad, Trazabilidad, Autenticidad y Disponibilidad. 7 principios, 15 requisitos, 3 categorías (Básica, Media, Alta). CCN-CERT (sector público).',
          'Malware: Virus (requiere archivo huésped/ejecución), Gusano (se autorreplica por red sin huésped), Troyano (apariencia legítima), Bomba lógica (se activa en fecha/evento), Zombie/Botnet, Spyware, Ransomware (cifra y pide rescate). ¡El PHISHING NO es malware, es ingeniería social!',
          'Autenticación multifactor (MFA): Algo que SABES (conocimiento: contraseña/PIN), algo que TIENES (posesión: móvil/DNIe/token) y algo que ERES (inherencia: huella/rostro).',
          'eIDAS (910/2014) + eIDAS 2.0 (Reglamento 2024/1183, crea la Cartera Europea de Identidad Digital EUDI Wallet) + Ley 6/2020. Firma electrónica cualificada = única equivalente jurídicamente a la manuscrita. 3 garantías de firma: Identificación, Integridad y No Repudio (I-I-NR).',
        ],
      },
    ],
    keyData: [
      { label: '5 Dimensiones ENS (RD 311/2022)', value: 'C-I-T-A-D (Confidencialidad, Integridad, Trazabilidad, Autenticidad, Disponibilidad)' },
      { label: 'Límite archivo FAT32', value: '4 GB por archivo (NTFS y exFAT superan ampliamente este límite)' },
      { label: 'HDD vs SSD', value: 'HDD: desfragmentar · SSD: NO desfragmentar (optimización TRIM)' },
      { label: 'eIDAS 2.0 (Regl. 2024/1183)', value: 'Cartera Europea de Identidad Digital (EUDI Wallet)' },
    ],
    matices: [
      'TRAMPA CLÁSICA: El Phishing NO es un tipo de malware (programa malicioso), sino una técnica de ingeniería social.',
      'Software libre NO significa gratuito: freeware es gratuito pero propietario; software libre garantiza las 4 libertades del código fuente.',
      'El virus necesita infectar un archivo/programa anfitrión y acción humana para propagarse; el gusano (worm) se propaga autónomamente por la red.',
    ],
    recuerda: [
      'Unidades memoria: «K-M-G-T-P-E-Z-Y» (Kilo, Mega, Giga, Tera, Peta, Exa, Zetta, Yotta).',
      '5 dimensiones ENS: «CITAD» (Confidencialidad, Integridad, Trazabilidad, Autenticidad, Disponibilidad).',
      'MFA: «Sabes – Tienes – Eres» (Conocimiento, Posesión, Inherencia).',
    ],
  },
  {
    id: 'B2-T06',
    block: 'B2',
    number: 6,
    title: 'El Entorno Windows 11',
    shortTitle: 'Entorno Windows 11',
    pages: 25,
    difficulty: 2,
    keyNorms: ['Windows 11 (24H2 / 25H2)'],
    summary:
      'Ediciones y requisitos mínimos de Windows 11 (TPM 2.0 y UEFI Secure Boot), gestión de ventanas y Snap Layouts, accesos directos, menús y cuadros de diálogo, Windows Hello, barra de tareas, escritorios virtuales y energía.',
    epigrafes: [
      {
        title: '1. Ediciones, requisitos mínimos e interfaces',
        points: [
          'Lanzamiento: 05/10/2021. Sistema de archivos predeterminado: NTFS.',
          'Requisitos mínimos (1–4–64): Procesador 64 bits ≥1 GHz y 2 núcleos, 4 GB RAM, 64 GB almacenamiento, firmware UEFI con Arranque Seguro (Secure Boot) y TPM 2.0 obligatorio.',
          'Ediciones: Home (sin BitLocker completo, sin Escritorio Remoto servidor RDP, sin Hyper-V ni unión a dominio), Pro, Enterprise, Education (Windows 11 SE fin de soporte en octubre 2026).',
          'Tipos de interfaz: GUI (gráfica), CLI (línea de comandos), NUI (natural/táctil) y VUI (voz).',
        ],
      },
      {
        title: '2. Ventanas, iconos, menús y cuadros de diálogo',
        points: [
          'Botones de ventana: Minimizar (oculta en barra de tareas, sigue abierta), Maximizar/Restaurar y Cerrar (finaliza la app).',
          'Snap Layouts (Win + Z) y Snap Groups (recuerda grupos de ventanas acopladas en la barra de tareas). Aero Snap activo; Aero Shake (agitar barra de título para minimizar el resto) viene DESACTIVADO por defecto en Windows 11; Aero Peek (Win + ,).',
          'Accesos directos: Identificados por una flecha curvada en esquina inferior izquierda; eliminar un acceso directo NO elimina el archivo/programa original.',
          'Menús contextuales: En Windows 11 es compacto por defecto («Mostrar más opciones» o Mayús + F10 para el clásico). Puntos suspensivos (...) indican que abre cuadro de diálogo; flecha (▶) abre submenú.',
          'Cuadros de diálogo: No tienen botones de maximizar/minimizar; bloquean la app (modales) hasta cerrarlos. Casillas de verificación (checkbox) = selección múltiple NO excluyente; botones de opción (radio) = selección única EXCLUYENTE.',
        ],
      },
      {
        title: '3. Escritorio, Barra de tareas, Escritorios virtuales y Energía',
        points: [
          'Barra de tareas: Fija en la parte inferior y centrada por defecto (no se puede mover lateral/superior de forma nativa). Menú Inicio sin Live Tiles (mosaicos dinámicos eliminados).',
          'Atajos esenciales: Win + A (Configuración rápida), Win + N (Centro de notificaciones y calendario), Win + W (Widgets), Win + Tab (Vista de tareas), Win + Ctrl + D (nuevo escritorio virtual), Win + Ctrl + F4 (cerrar escritorio virtual), Win + Ctrl + ←/→ (cambiar escritorio), Win + X (menú vínculo rápido), Ctrl + Mayús + Esc (Administrador de tareas — 7 pestañas), Win + L (bloquear sesión).',
          'Windows Hello: 6 modalidades biométricas/seguras (reconocimiento facial, huella, PIN, llave seguridad, etc.).',
          'Suspender (mantiene sesión en RAM con mínimo consumo; se pierde si hay corte eléctrico) ≠ Hibernar (guarda RAM en disco hiberfil.sys y apaga equipo; sin pérdida ante corte eléctrico).',
        ],
      },
    ],
    keyData: [
      { label: 'Requisitos Windows 11', value: '64 bits 1 GHz (2 núcleos) · 4 GB RAM · 64 GB · UEFI Secure Boot · TPM 2.0' },
      { label: 'Atajos barra / sistema', value: 'Win+Z (Snap) · Win+A (Config rápida) · Win+N (Notif.) · Win+W (Widgets)' },
      { label: 'Escritorios virtuales', value: 'Win+Tab (Vista) · Win+Ctrl+D (Nuevo) · Win+Ctrl+F4 (Cerrar)' },
      { label: 'Admin. tareas / Menú X', value: 'Ctrl+Mayús+Esc (Admin. tareas, 7 pestañas) · Win+X (Vínculo rápido)' },
    ],
    matices: [
      'Aero Shake viene DESACTIVADO por defecto en Windows 11 (hay que activarlo en Configuración > Sistema > Multitarea).',
      'Windows 11 Home NO incluye cifrado completo BitLocker, ni unión a dominio Active Directory, ni servidor de Escritorio Remoto (RDP), ni Hyper-V.',
      'Suspender guarda en RAM (vulnerable a corte de luz); Hibernar guarda en disco duro/SSD (consumo cero, inmune a corte de luz).',
    ],
    recuerda: [
      'Requisitos W11: «1–4–64 + UEFI + TPM 2.0».',
      'Atajos Win+Letra: «A = Ajustes rápidos · N = Notificaciones · W = Widgets · Z = Zonas (Snap) · L = Lock (Bloquear) · X = eXperto».',
    ],
  },
  {
    id: 'B2-T07',
    block: 'B2',
    number: 7,
    title: 'El Explorador de Windows, Accesorios y Herramientas',
    shortTitle: 'Explorador de Windows y Herramientas',
    pages: 42,
    difficulty: 2,
    keyNorms: ['Explorador de archivos Windows 11 (22H2–25H2)'],
    summary:
      'Explorador con pestañas, nombres/caracteres prohibidos, compresión nativa (ZIP/7z/TAR/RAR), búsqueda AQS, accesorios de Windows 11 (WordPad eliminado en 24H2, Recortes, Portapapeles Win+V) y herramientas administrativas del sistema.',
    epigrafes: [
      {
        title: '1. Explorador de archivos y gestión de ficheros',
        points: [
          'Atajo: Win + E. Pestañas incorporadas desde Windows 11 22H2 (18/10/2022): Ctrl + T (nueva pestaña), Ctrl + W (cerrar), Ctrl + Tab (cambiar).',
          'Panel de detalles (Alt + Mayús + P) y Panel de vista previa (Alt + P) son MUTUAMENTE EXCLUYENTES.',
          'Nombres y rutas: Máx. 255 caracteres por nombre; límite clásico MAX_PATH 260 caracteres. 9 caracteres PROHIBIDOS: \\ / : * ? " < > |. Palabras reservadas prohibidas: CON, PRN, AUX, NUL, COM1–9, LPT1–9. Separador de ruta: barra invertida (\\).',
          'Atajos clave: F2 (renombrar), Ctrl + Mayús + N (nueva carpeta), Ctrl + A (seleccionar todo), Mayús + clic (rango contiguo), Ctrl + clic (no contiguo), Supr (Papelera), Mayús + Supr (eliminación permanente sin Papelera — en unidades USB/SD la eliminación siempre es directa sin Papelera).',
          'Compresión nativa en Windows 11: Crear y descomprimir ZIP, 7z y TAR; archivos RAR SOLO descompresión nativa.',
        ],
      },
      {
        title: '2. Búsqueda AQS, Vistas y Accesorios de Windows 11',
        points: [
          'Búsqueda AQS (Advanced Query Syntax): Operador AND implícito (en mayúsculas AND, OR, NOT), comodines * (varios caracteres) y ? (un carácter), comillas "..." frase exacta, filtros ext:, tipo:, tamaño:, fechademodificación:. Indexación Clásico vs Mejorado.',
          '4 Bibliotecas (ocultas por defecto): Documentos, Imágenes, Música y Vídeos. Desanclar de Acceso rápido NO borra la carpeta original.',
          'Accesorios clave: Bloc de notas (con pestañas, autoguardado, Markdown y F5 inserta fecha/hora); WordPad ELIMINADO en Windows 11 24H2; Calculadora (6 modos); Herramienta Recortes (Win + Mayús + S captura / Win + Mayús + R grabación pantalla + OCR); Impr Pant (abre Recortes por defecto), Win + Impr Pant (guarda PNG en Capturas de pantalla), Alt + Impr Pant (solo ventana activa); Paint (capas y Cocreator en Copilot+ PC); Historial del Portapapeles Win + V (hasta 25 elementos); Asistencia Rápida (código 6 dígitos).',
          'Accesibilidad: Lupa (Win + +), Narrador (Win + Ctrl + Intro), Subtítulos en directo (Win + Ctrl + L).',
        ],
      },
      {
        title: '3. Herramientas del Sistema y Administración',
        points: [
          'Comandos/consolas clave: cleanmgr (Liberador espacio), dfrgui (Desfragmentar y optimizar unidades — ejecuta TRIM en SSD), taskmgr (Admin. tareas), devmgmt.msc (Admin. dispositivos: triángulo amarillo = problema de controlador/driver), wf.msc (Firewall Windows Defender con 3 perfiles: Dominio, Privado y Público), regedit (Editor Registro con 5 ramas HKEY), compmgmt.msc (Admin. equipos), msconfig (Configuración sistema), mdsched (Diagnóstico memoria), msinfo32 (Info sistema).',
          'Unidad de recuperación: Copia archivos del sistema para reinstalar Windows, pero NO copia archivos personales del usuario.',
          'Cuentas de usuario: Administrador (control total) vs Estándar (no puede instalar software de sistema ni cambiar configuración global sin UAC).',
        ],
      },
    ],
    keyData: [
      { label: '9 caracteres prohibidos', value: '\\  /  :  *  ?  "  <  >  |' },
      { label: 'Compresión nativa W11', value: 'ZIP, 7z y TAR (comprimir/descomprimir) · RAR (SOLO descomprimir)' },
      { label: 'Capturas y Portapapeles', value: 'Win+Mayús+S (Recortes) · Win+Mayús+R (Vídeo) · Win+V (25 elem.)' },
      { label: 'WordPad (W11 24H2)', value: 'ELIMINADO definitivamente desde Windows 11 24H2' },
    ],
    matices: [
      'ACTUALIZACIÓN 2026: WordPad fue ELIMINADO en Windows 11 24H2 (ya no forma parte de los accesorios de Windows 11).',
      'En Windows 11 el Panel de Detalles y el Panel de Vista Previa NO pueden estar abiertos simultáneamente (son mutuamente excluyentes).',
      'Los archivos eliminados en memorias USB o tarjetas SD NO van a la Papelera de Reciclaje: se borran permanentemente.',
      'El Portapapeles de Windows (Win + V) almacena hasta 25 elementos (el de Microsoft Office almacena 24).',
    ],
    recuerda: [
      'Portapapeles: «Windows 25 (Win+V) · Office 24».',
      'Comprimir W11: «ZIP-7z-TAR ida y vuelta; RAR solo de vuelta (descomprimir)».',
    ],
  },
  {
    id: 'B2-T08',
    block: 'B2',
    number: 8,
    title: 'Procesadores de Texto: Word 365',
    shortTitle: 'Word 365',
    pages: 49,
    difficulty: 2,
    keyNorms: ['Microsoft Word 365 (Interfaz en español)'],
    summary:
      'Configuración predeterminada (Aptos 12 pt, Normal.dotm), atajos de teclado en español, estilos y listas multinivel, saltos de sección, referencias (TOC, notas, índices), combinar correspondencia, revisión y vistas.',
    epigrafes: [
      {
        title: '1. Entorno, formato predeterminado y atajos en español',
        points: [
          'Valores por defecto en Word 365: Fuente Aptos (Cuerpo) 12 pt (desde julio 2023, sustituyendo a Calibri 11 pt), interlineado múltiple 1,16, espaciado posterior 8 pt, plantilla global Normal.dotm (si se borra, Word la regenera automáticamente). Zoom: 10% a 500%. Tamaño fuente: 1 a 1.638 pt.',
          'Portapapeles de Office: Hasta 24 elementos.',
          'Atajos en español (¡muy preguntados!): Ctrl+N (Negrita), Ctrl+K (Cursiva), Ctrl+S (Subrayado), Ctrl+Q (Izquierda), Ctrl+T (Centrar), Ctrl+D (Derecha), Ctrl+J (Justificar), Ctrl+Mayús+J (Distribuida), Ctrl+B (Buscar), Ctrl+L (Reemplazar), Ctrl+I (Ir a), Ctrl+U (Nuevo), Ctrl+A (Abrir), Ctrl+G (Guardar), F12 (Guardar como), Ctrl+E (Seleccionar todo), Ctrl+Intro (Salto de página), Mayús+Intro (Salto de línea manual), Ctrl+Tab (Tabulación dentro de tabla).',
        ],
      },
      {
        title: '2. Estilos, Tablas, Secciones y Referencias',
        points: [
          '5 tipos de estilos: Párrafo, Carácter, Vinculado (párrafo y carácter), Lista y Tabla. Listas multinivel: máximo 9 niveles.',
          'Tablas: Cuadrícula rápida 10×8, 9 alineaciones de celda. Gráfico (datos numéricos vinculados a Excel) ≠ SmartArt (diagramas visuales). 7 modos de ajuste de texto para imágenes.',
          'Saltos de sección (Página siguiente, Continua, Página par, Página impar): ¡Al ELIMINAR un salto de sección, el texto anterior adopta el formato (márgenes, orientación, encabezados) de la SECCIÓN POSTERIOR!',
          'Referencias: Tabla de Contenido (TOC, se basa en estilos Título y se actualiza con F9), Nota al pie (Alt+Ctrl+F), Nota al final (Alt+Ctrl+D), Marcar entrada de índice (Alt+Mayús+X), Marcar cita para tabla de autoridades (Alt+Mayús+I).',
          'Combinar correspondencia: 6 pasos del asistente (tipo doc., doc. inicial, destinatarios, escribir/campos, vista previa, finalizar y combinar).',
        ],
      },
      {
        title: '3. Extensiones, Revisión, Protección, Impresión y Vistas',
        points: [
          'Extensiones: .docx (documento), .docm (con macros), .dotx (plantilla), .dotm (plantilla con macros), .rtf (texto enriquecido), .odt (OpenDocument).',
          'Autoguardado (solo en OneDrive/SharePoint, en tiempo real) vs Autorrecuperación (local, cada 10 minutos por defecto, extensión .asd).',
          'Revisión: Editor/Ortografía (F7 — subrayado rojo ortografía, azul doble gramática, púrpura estilo/claridad), Control de cambios (Ctrl+Mayús+E), Comentarios (Ctrl+Alt+M).',
          'Protección: De las opciones de «Proteger documento», SOLO «Cifrar con contraseña» cifra realmente el contenido del archivo.',
          'Impresión personalizada de secciones: Sintaxis p7s3 (página 7 de la sección 3).',
          '5 Vistas: Modo de lectura, Diseño de impresión (predeterminada), Diseño web, Esquema y Borrador (+ Lector Inmersivo y Modo Concentración).',
        ],
      },
    ],
    keyData: [
      { label: 'Predeterminado Word 365', value: 'Aptos (Cuerpo) 12 pt · Interlineado 1,16 · Posterior 8 pt · Normal.dotm' },
      { label: 'Atajos Formato (ES)', value: 'Ctrl+N (Neg) · Ctrl+K (Curs) · Ctrl+S (Sub) · Ctrl+Q/T/D/J (Alineac.)' },
      { label: 'Atajos Archivo/Edición (ES)', value: 'Ctrl+U (Nuevo) · Ctrl+A (Abrir) · Ctrl+G (Guardar) · Ctrl+B/L/I (Bus/Reem/Ir)' },
      { label: 'Zoom / Fuente / Portapapeles', value: 'Zoom 10%–500% · Fuente 1–1.638 pt · Portapapeles Office: 24 elem.' },
    ],
    matices: [
      'TRAMPA CLÁSICA DE EXAMEN: Al borrar un salto de sección en Word, la sección anterior pierde su configuración y adopta el formato de la sección POSTERIOR (porque el formato de cada sección se guarda en el salto que la cierra).',
      'En Word en español, Ctrl+N es NEGRITA (NO Nuevo, que es Ctrl+U), Ctrl+A es ABRIR (NO Seleccionar todo, que es Ctrl+E) y Ctrl+S es SUBRAYADO (NO Guardar, que es Ctrl+G).',
      'La fuente predeterminada actual de Word 365 es Aptos 12 pt (ya NO es Calibri 11 pt).',
    ],
    recuerda: [
      'Alineaciones Word ES: «Q-T-D-J» (izQuierda, cenTrar, Derecha, Justificar).',
      'Notas: «F = Footnote (Alt+Ctrl+F pie) · D = enDnote (Alt+Ctrl+D final)».',
      'Extensiones: «d = documento, t = template (plantilla) · x = XML sin macros, m = con Macros».',
    ],
  },
  {
    id: 'B2-T09',
    block: 'B2',
    number: 9,
    title: 'Hojas de Cálculo: Excel 365',
    shortTitle: 'Excel 365',
    pages: 59,
    difficulty: 3,
    keyNorms: ['Microsoft Excel 365 (Interfaz y funciones en español)'],
    summary:
      'Dimensiones de hoja, referencias (relativas/absolutas/mixtas/3D), atajos, validación y protección, errores de fórmula, funciones clave (BUSCARX, SI, CONTAR/CONTARA, ENTERO/TRUNCAR, matriz dinámica), gráficos y Tablas Dinámicas.',
    epigrafes: [
      {
        title: '1. Estructura, edición, atajos y formato',
        points: [
          'Dimensiones: 16.384 columnas (de A hasta XFD) × 1.048.576 filas. Zoom: 10% a 400%. Barra de estado muestra por defecto Promedio, Recuento y Suma de la selección.',
          'Atajos esenciales: F2 (editar celda), F4 (ciclar referencias A1 → $A$1 → A$1 → $A1), Ctrl+1 (Formato de celdas), Ctrl+T o Ctrl+L (crear Tabla), Ctrl+E (Relleno rápido / Flash Fill), Ctrl+Mayús+L (activar/desactivar filtros), Mayús+F11 (insertar nueva hoja a la izquierda), Alt+F1 (gráfico incrustado en misma hoja), F11 (gráfico en hoja nueva), Alt+Intro (salto de línea dentro de una celda).',
          'Visualización ####: Ancho de columna insuficiente (o fecha/hora negativa). Combinar celdas conserva SOLO el valor de la celda superior izquierda y bloquea la ordenación/tablas.',
          'Inmovilizar fila 1 y columna A simultáneamente: Situar el cursor en B2 y pulsar Inmovilizar paneles.',
          'Fracciones: Escribir «0 4/5» (si escribes «4/5» Excel lo interpreta como fecha 4 de mayo).',
          'Protección: Marcar «Bloqueada» en Formato de celdas NO surte efecto hasta que se activa «Proteger hoja». Validación de datos: SOLO el estilo «Detener» impide introducir un dato no válido («Advertencia» e «Información» permiten aceptarlo).',
        ],
      },
      {
        title: '2. Fórmulas, errores y funciones estrella en examen AGE',
        points: [
          'Precedencia de operadores: Paréntesis → : espacio ; (referencia) → − (negación) → % → ^ (potencia) → * / → + − → & (concatenar) → comparaciones (=, <>, <, >).',
          'Referencias 3D: =SUMA(Hoja1:Hoja3!B5) suma B5 en todas las hojas contiguas entre Hoja1 y Hoja3.',
          'Errores típicos: #¡DIV/0! (división por 0), #¡VALOR! (tipo de argumento incorrecto), #¿NOMBRE? (función o rango mal escrito), #N/A (valor no encontrado en búsqueda), #¡REF! (referencia eliminada), #¡NUM! (número no válido/desbordamiento numérico), #¡NULO! (intersección de rangos vacíos), #¡DESBORDAMIENTO! (rango de matriz dinámica obstruido), #¡CALC! (error de cálculo en matriz).',
          'Trampas de funciones: ENTERO(-4,1) = -5 (redondea hacia abajo al entero inferior) vs TRUNCAR(-4,1) = -4 (corta decimales). CONTAR cuenta SOLO celdas con números; CONTARA cuenta TODAS las no vacías (incluye texto y errores). EXTRAE empieza en posición 1. ENCONTRAR distingue mayúsculas/minúsculas (sin comodines); HALLAR NO distingue y admite comodines (* y ?).',
          'Lógicas y Búsqueda: SI(prueba; verdadero) sin 3er argumento devuelve FALSO si no se cumple. BUSCARV solo busca hacia la DERECHA; BUSCARX (Excel 365) busca en cualquier dirección, tiene coincidencia exacta por defecto y argumento «si_no_se_encuentra».',
          'Fechas y Matriz dinámica (365): Fechas son números de serie (1 = 01/01/1900). SIFECHA calcula diferencia en años/meses/días. Funciones 365: FILTRAR, ORDENAR, UNICOS, LET, LAMBDA.',
        ],
      },
      {
        title: '3. Tablas, Gráficos, Tablas Dinámicas y Extensiones',
        points: [
          'Tablas de Excel (Ctrl+T): NO admiten celdas combinadas ni referencias estructuradas rotas; expanden fórmulas automáticamente.',
          'Gráficos: Histograma (agrupa en intervalos continuos; Pareto es subtipo de histograma) ≠ Columnas (categorías discretas). Circular solo representa 1 serie de datos; Anillos admite varias series. Minigráficos (3 tipos: Línea, Columna, Ganancia o pérdida).',
          'Tablas Dinámicas: NO se actualizan automáticamente al cambiar los datos origen (hay que pulsar Actualizar / Alt+F5). Los Gráficos Dinámicos NO admiten gráficos de Dispersión (XY), Burbujas ni Cotizaciones.',
          'Subtotales (esquema): Requieren ORDENAR previamente los datos por la columna de agrupación.',
          'Extensiones: .xlsx (libro), .xlsm (macros), .xlsb (binario), .xltx (plantilla), .csv (valores separados por delimitador). Historial de versiones y Mostrar cambios solo en OneDrive/SharePoint.',
        ],
      },
    ],
    keyData: [
      { label: 'Dimensiones hoja Excel', value: '16.384 columnas (XFD) × 1.048.576 filas' },
      { label: 'ENTERO vs TRUNCAR (-4,1)', value: 'ENTERO(-4,1) = -5 · TRUNCAR(-4,1) = -4' },
      { label: 'ENCONTRAR vs HALLAR', value: 'ENCONTRAR: distingue Mayús. (sin comodines) · HALLAR: no distingue (con * ?)' },
      { label: 'Atajos clave Excel', value: 'F4 (ref. $) · Ctrl+1 (Formato) · Ctrl+T (Tabla) · Alt+F1 / F11 (Gráfico)' },
    ],
    matices: [
      'TRAMPA RECURRENTE: ENTERO(-4,1) da -5 (siempre hacia menos infinito), mientras que TRUNCAR(-4,1) da -4.',
      'CONTAR ignora texto, celdas vacías y valores lógicos en rangos; CONTARA cuenta cualquier celda que NO esté vacía (incluso fórmulas que devuelvan "").',
      'En Validación de datos, solo el estilo «Detener» bloquea la entrada errónea; «Advertencia» e «Información» permiten guardarla.',
      'Las Tablas Dinámicas NUNCA se recalculan solas al modificar la tabla origen: hay que pulsar Actualizar.',
    ],
    recuerda: [
      'Inmovilizar fila 1 y col A: colócate en la esquina interior → celda B2.',
      'Errores clave: #N/A (no encontrado), #¿NOMBRE? (mal escrito), #¡REF! (celda borrada), #¡DESBORDAMIENTO! (rango matriz ocupado).',
    ],
  },
  {
    id: 'B2-T10',
    block: 'B2',
    number: 10,
    title: 'Bases de Datos Relacionales: Access 365',
    shortTitle: 'Access 365',
    pages: 55,
    difficulty: 3,
    keyNorms: ['Microsoft Access 365 (Interfaz y SQL en español)'],
    summary:
      'Objetos, límites técnicos (.accdb), tipos de datos y máscaras, consultas de selección y acción (QBE y SQL), funciones propias de Access frente a Excel, formularios vs informes y relaciones con integridad referencial.',
    epigrafes: [
      {
        title: '1. Objetos, límites, mantenimiento y tipos de datos',
        points: [
          'SGBDR con extensión .accdb (.accdt plantilla, .accde solo ejecución). 6 objetos: Tablas (único indispensable), Consultas, Formularios, Informes, Macros y Módulos.',
          'Límites clave: 2 GB tamaño máximo BD/tabla, 32.768 objetos, 255 usuarios concurrentes, 255 campos por tabla, 64 caracteres por nombre de campo/objeto, 32 índices por tabla, 10 campos en índice/clave principal, 4.096 tablas abiertas y 512 conexiones en M365.',
          '4 caracteres prohibidos en nombres: punto (.), exclamación (!), acento grave (`) y corchetes ([ ]).',
          'Mantenimiento: Compactar y reparar (reduce tamaño y corrige fragmentación). Cifrar con contraseña requiere abrir en MODO EXCLUSIVO (si se pierde, es irrecuperable). Dividir BD: Front-end (local: formularios/consultas/informes) + Back-end (_be.accdb en servidor con las tablas). Herramientas DARD: Dependencias de objetos, Analizar tabla, Analizar rendimiento y Documentador.',
          '13 tipos de datos + 2 específicos 365 (Número grande y Fecha/Hora extendida). Autonumeración se relaciona con clave externa tipo Número (Entero largo). Código postal debe ser Texto corto (nunca Número, perdería el 0 inicial) con máscara 00000 (0 = dígito obligatorio; 9 = dígito opcional). Nulo (ausencia de valor) ≠ "" (cadena vacía).',
        ],
      },
      {
        title: '2. Consultas QBE, Consultas de Acción, SQL y Funciones',
        points: [
          'Filtros (temporales sobre la vista) ≠ Consultas (objetos guardados). En cuadrícula QBE: criterios en la MISMA fila = operador lógico Y (AND); en filas DISTINTAS = O (OR). Comodines Access: * (varios), ? (uno), # (un dígito).',
          '4 Consultas de ACCIÓN (icono de exclamación !, IRREVERSIBLES sin copia de seguridad): Creación de tabla, Actualización, Datos anexados y Eliminación.',
          'SQL UNION: Elimina filas duplicadas; UNION ALL las conserva. Solo puede crearse en Vista SQL (no en QBE) y su resultado es de SOLO LECTURA.',
          'Equivalencias Access vs Excel (¡trampa clásica!): SIINM (Access) ↔ SI (Excel); FECHA() ↔ HOY(); DSUMA ↔ SUMAR.SI; IZQ/MEDIO/DER ↔ IZQUIERDA/EXTRAE/DERECHA; CADENA(n; texto) solo repite el PRIMER carácter de texto.',
        ],
      },
      {
        title: '3. Formularios, Informes y Relaciones',
        points: [
          'Formularios: 3 vistas (Formulario, Presentación, Diseño) y 5 secciones (Encabezado/Pie de formulario, Encabezado/Pie de página, Detalle — SIN secciones de grupo).',
          'Informes: 4 vistas (añade Vista previa de impresión / Presentación preliminar) y 7 secciones (añade Encabezado de grupo y Pie de grupo).',
          'Relaciones: 1:1, 1:N (la más habitual) y N:M (siempre requiere una tabla intermedia con clave principal compuesta por ambas claves externas).',
          'Integridad referencial (3 condiciones: campo coincidente es clave principal o índice único, mismo tipo de datos, ambas tablas en misma BD) + opciones en cascada (actualizar/eliminar en cascada). Tipos de combinación: INNER JOIN (coincidentes), LEFT JOIN (todos izquierda), RIGHT JOIN (todos derecha) y CROSS JOIN (producto cartesiano).',
        ],
      },
    ],
    keyData: [
      { label: 'Límites Access 365', value: '2 GB BD · 255 campos/tabla · 64 chars nombre · 32 índices · 10 campos/índice' },
      { label: '4 caracteres prohibidos', value: '. (punto)  ! (exclamación)  ` (acento grave)  [ ] (corchetes)' },
      { label: 'Formularios vs Informes', value: 'Formularios: 3 vistas / 5 secciones · Informes: 4 vistas / 7 secciones' },
      { label: 'Funciones Access vs Excel', value: 'SIINM (SI) · FECHA() (HOY) · DSUMA (SUMAR.SI) · Comodín # = 1 dígito' },
    ],
    matices: [
      'Una relación de varios a varios (N:M) NO se puede crear directamente en Access: exige crear una tabla intermedia con dos relaciones 1:N.',
      'El campo relacionado con un campo Autonumeración debe ser de tipo Número con tamaño de campo «Entero largo».',
      'En Access, la función condicional se llama SIINM (no SI) y la fecha actual es FECHA() (no HOY()).',
      'Las 4 consultas de acción (Creación, Actualización, Anexados, Eliminación) NO tienen Deshacer (Ctrl+Z).',
    ],
    recuerda: [
      'Herramientas BD: «DARD» (Dependencias, Analizar tabla, Analizar Rendimiento, Documentador).',
      'Máscara entrada: «0 = Obligatorio · 9 = opcional».',
      'Formularios «3–5» / Informes «4–7» (vistas–secciones).',
    ],
  },
  {
    id: 'B2-T11',
    block: 'B2',
    number: 11,
    title: 'Correo Electrónico, Teams y OneDrive (Outlook 365)',
    shortTitle: 'Outlook 365, Teams y OneDrive',
    pages: 44,
    difficulty: 2,
    keyNorms: ['Microsoft Outlook 365', 'Microsoft Teams', 'OneDrive y SharePoint'],
    summary:
      'Protocolos de correo (SMTP, POP3, IMAP, Exchange MAPI/HTTP), estructura del mensaje, carpetas virtuales y Autoarchivar, atajos y límites de adjuntos, Recuperación (Recall en la nube), Reglas, y almacenamiento compartido en Teams y OneDrive.',
    epigrafes: [
      {
        title: '1. Protocolos, estructura del mensaje y gestión del buzón',
        points: [
          'Dirección: usuario@dominio (máx. 254 caracteres según RFC 5321). Web-mail (navegador) vs Cliente de correo (app instalada).',
          'Protocolos: SMTP (envío — «Sale»), POP3 (descarga al cliente y borra del servidor por defecto — «Pesca»), IMAP (sincroniza en el servidor — «Inspecciona») y Exchange MAPI/HTTP (protocolo nativo Microsoft 365 con caché local .ost).',
          '3 partes del mensaje: Encabezado (Para, CC, Asunto, Fecha — ¡CCO NO aparece en el encabezado entregado!), Cuerpo y Sobre (información de enrutamiento).',
          'Carpetas de búsqueda: Carpetas VIRTUALES basadas en criterios; eliminar una Carpeta de búsqueda NO elimina los correos que mostraba (sí elimina correos si borras un mensaje dentro de ella).',
          'Autoarchivar (crea archivo .pst local): Desactivado por defecto (tiempos pred.: 6 meses Entrada/Borradores, 3 meses Salida, 2 meses Enviados/Eliminados).',
        ],
      },
      {
        title: '2. Atajos, Adjuntos, Recall, Reglas y Calendario',
        points: [
          'Atajos Outlook: Ctrl+Mayús+M (nuevo correo), Ctrl+R (responder), Ctrl+Mayús+R (responder a todos — NUNCA incluye destinatarios CCO), Ctrl+F (reenviar — SÍ incluye adjuntos, prefijo RV: frente a RE:), F9 (enviar y recibir todo), Ctrl+Mayús+B (Libreta de direcciones).',
          'Seguridad y límites Exchange Online: >120 extensiones bloqueadas (.exe, .bat, .js, .mdb, .pst...). Límite predeterminado 35/36 MB (configurable hasta 150 MB intra-tenant), máximo 250 archivos adjuntos.',
          'Confirmación de entrega (servidor destinatario lo recibió) ≠ Confirmación de lectura (destinatario lo abrió — puede rechazar enviarla).',
          'Recuperación de mensaje (Recall basado en la nube en Exchange Online): Funciona dentro de la misma organización/tenant si el correo no ha sido leído y sigue en la Bandeja de entrada; NO requiere que el destinatario tenga Outlook abierto.',
          'Reglas: Múltiples condiciones se evalúan con Y (AND); excepciones con O (OR). No son retroactivas salvo pulsar «Ejecutar reglas ahora». Formato condicional cambia solo la apariencia visual.',
          'Calendario: Cita (solo tú), Evento (dura todo el día, 24h), Reunión (invitas a otras personas) y Tiempo de enfoque.',
        ],
      },
      {
        title: '3. Almacenamiento en Microsoft Teams y OneDrive',
        points: [
          '¿Dónde se guardan los archivos compartidos en Teams? Chat 1 a 1 o grupal → OneDrive de la persona que comparte (carpeta «Microsoft Teams Chat Files»). Canal estándar → Sitio SharePoint del equipo. Canal privado o compartido → Sitio SharePoint independiente propio del canal.',
          'Iconos de estado de OneDrive: Nube azul (solo en línea, no ocupa espacio), Marca de verificación verde con fondo blanco (disponible localmente), Círculo verde relleno con marca blanca (conservar siempre en este dispositivo).',
          'Papelera de reciclaje de OneDrive: 93 días en OneDrive profesional/educativo (SharePoint) frente a 30 días en OneDrive personal.',
        ],
      },
    ],
    keyData: [
      { label: 'Protocolos correo', value: 'SMTP (Envía) · POP3 (Descarga) · IMAP (Sincroniza) · MAPI/HTTP (.ost)' },
      { label: 'Atajos Outlook', value: 'Ctrl+Mayús+M (Nuevo) · Ctrl+R (Resp) · Ctrl+Mayús+R (Todos) · Ctrl+F (Reenv)' },
      { label: 'Teams: dónde va el archivo', value: 'Chat → OneDrive emisor · Canal estándar → SharePoint equipo · Privado → SP propio' },
      { label: 'Papelera OneDrive', value: '93 días (profesional/trabajo) · 30 días (personal)' },
    ],
    matices: [
      'Al pulsar «Responder a todos» (Ctrl+Mayús+R), NUNCA se responde a quienes estaban en CCO (Copia Oculta). Al «Reenviar» (Ctrl+F) sí se mantienen los adjuntos originales (en Responder se eliminan).',
      'Eliminar una Carpeta de búsqueda NO borra los correos que contiene, pero eliminar un correo desde dentro de ella SÍ lo mueve a Elementos eliminados.',
      'El Recall basado en la nube de Microsoft 365 ya NO requiere que el destinatario tenga Outlook abierto (a diferencia del clásico).',
    ],
    recuerda: [
      'Protocolos: «SMTP Sale · POP3 Pesca · IMAP Inspecciona».',
      'Prefijos Outlook ES: «RE: Responder · RV: Reenviar».',
    ],
  },
  {
    id: 'B2-T12',
    block: 'B2',
    number: 12,
    title: 'Internet, Navegadores Web e Inteligencia Artificial',
    shortTitle: 'Internet, Web e IA (2026)',
    pages: 33,
    difficulty: 2,
    keyNorms: ['Reglamento IA (UE) 2024/1689', 'Reglamento (UE) 2026/1744 («Ómnibus digital sobre IA»)', 'RD 729/2023 (AESIA)'],
    summary:
      'Historia y arquitectura de Internet (TCP/UDP, IPv4/IPv6, DNS, URL, HTTP/HTTPS), navegadores y atajos, seguridad web, IA generativa y Copilot en el puesto de trabajo, y Reglamento Europeo de IA actualizado al Ómnibus Digital 2026/1744 y AESIA.',
    epigrafes: [
      {
        title: '1. Internet, Protocolos, DNS y Servicios Web',
        points: [
          'Hitos: ARPANET (1969), adopción TCP/IP (1983), World Wide Web creada por Tim Berners-Lee en el CERN (1989). Internet (red de redes) ≠ Web (servicio sobre HTTP/HTML).',
          'TCP (orientado a conexión, fiable, garantiza orden y entrega) vs UDP (sin conexión, más rápido, sin garantías: streaming/VoIP).',
          'IPv4 (32 bits, 4 octetos decimales, ~4.300 millones, agotado en 2019; rangos privados RFC 1918: 10.x, 172.16–31.x, 192.168.x) vs IPv6 (128 bits, hexadecimal).',
          'DNS (resuelve nombres en IPs): ICANN gestiona a nivel mundial; Red.es gestiona el dominio «.es» en España.',
          'URL: 7 componentes posibles (esquema, subdominio, dominio/TLD, puerto, ruta, ? consulta, # fragmento). SOLO son obligatorios el esquema y el dominio/TLD.',
          'HTTP vs HTTPS (TLS): El candado indica comunicación CIFRADA, pero NO garantiza que la web sea legítima ni libre de phishing.',
          'Internet (pública) vs Intranet (privada interna) vs Extranet (acceso controlado a terceros externos). FTP (puerto 21 sin cifrar), FTPS (sobre TLS), SFTP (sobre SSH). SEO (orgánico) vs SEM (pago).',
        ],
      },
      {
        title: '2. Navegadores Web, Atajos y Códigos HTTP',
        points: [
          'Motores de renderizado: Blink (Chrome, Edge, Opera, Brave), Gecko (Firefox), WebKit (Safari).',
          'Atajos universales: Ctrl+T (nueva pestaña), Ctrl+W (cerrar), Ctrl+Mayús+T (reabrir cerrada), Ctrl+H (historial), Ctrl+D (marcador), Ctrl+J (descargas), Ctrl+F (buscar), Ctrl+Mayús+R (recarga forzada sin caché). Ventana privada: Ctrl+Mayús+N (Edge/Chrome) vs Ctrl+Mayús+P (Firefox).',
          'Caché (guarda recursos estáticos para cargar más rápido) ≠ Cookies (pequeños archivos con datos de sesión/preferencias del usuario). El modo InPrivate/Incógnito NO oculta tu actividad frente al ISP, la red de la oficina ni los sitios web visitados.',
          'Códigos HTTP: 1xx (informativo), 2xx (éxito: 200 OK), 3xx (redirección: 301/302), 4xx (error cliente: 401 Unauthorized, 403 Forbidden [existe pero acceso denegado], 404 Not Found [no existe]), 5xx (error servidor: 500/503).',
        ],
      },
      {
        title: '3. IA en el puesto de trabajo y Reglamento IA actualizado a 2026',
        points: [
          'Conceptos: IA generativa, LLM (gran modelo de lenguaje), Prompt (petición), Contexto y Alucinación (respuesta falsa presentada con apariencia verosímil). 4 elementos de una buena petición: Objetivo, Contexto, Expectativas y Fuente.',
          'Ecosistema Microsoft: Copilot+ PC (exige NPU ≥40 TOPS); Microsoft 365 Copilot Chat (protección de datos empresariales, NO usa los datos para entrenar el modelo base) vs Microsoft 365 Copilot de pago (accede a documentos respetando permisos del usuario).',
          'Reglamento (UE) 2024/1689 (Ley de IA, vigor 01/08/2024, aplicación directa) modificado por Reglamento (UE) 2026/1744 («Ómnibus digital sobre IA»): Distingue proveedor vs responsable del despliegue (rol habitual de las Administraciones).',
          '4 niveles de riesgo (fechas actualizadas 2026): (1) Riesgo INACEPTABLE/prohibido (art. 5 — desde 02/12/2026 incluye deepfakes íntimos sin consentimiento); (2) Riesgo ALTO (retrasado por Ómnibus 2026/1744 a 02/12/2027 Anexo III, 02/08/2028 Anexo I y 02/08/2030 AAPP); (3) Riesgo de TRANSPARENCIA (art. 50, aplicable desde 02/08/2026); (4) Riesgo MÍNIMO.',
          'Art. 4 (alfabetización en IA): Tras el Ómnibus 2026 pasa a «apoyar la promoción» de la alfabetización. Autoridad nacional en España: AESIA (Agencia Española de Supervisión de la IA, sede en A Coruña, Estatuto RD 729/2023). Sin ley general española aprobada a dic. 2026 (proyecto decayó en oct. 2026). Límites complementarios: RGPD art. 22, LRJSP art. 41, Ley 15/2022 art. 23 y ENS.',
        ],
      },
    ],
    keyData: [
      { label: 'Motores navegadores', value: 'Blink (Chrome/Edge) · Gecko (Firefox) · WebKit (Safari)' },
      { label: 'Reglamento IA + Ómnibus 2026', value: 'Regl. 2024/1689 + Regl. 2026/1744 · AESIA (A Coruña, RD 729/2023)' },
      { label: 'Copilot+ PC / 4 elem. Prompt', value: 'NPU ≥40 TOPS · Objetivo, Contexto, Expectativas, Fuente' },
      { label: 'Códigos 403 vs 404', value: '403 Forbidden (existe, sin permiso) · 404 Not Found (no existe)' },
    ],
    matices: [
      'ACTUALIZACIÓN 2026 IMPRESCINDIBLE: El Reglamento (UE) 2026/1744 («Ómnibus digital sobre IA») retrasó las obligaciones de IA de alto riesgo (02/12/2027 Anexo III / 02/08/2028 Anexo I / 02/08/2030 AAPP) e incluyó los deepfakes íntimos sin consentimiento como práctica prohibida desde 02/12/2026.',
      'El candado HTTPS garantiza cifrado en tránsito, pero NUNCA garantiza que la web sea legítima o segura frente a phishing.',
      'En el navegador privado: Edge/Chrome usan Ctrl+Mayús+N, mientras que Firefox usa Ctrl+Mayús+P.',
    ],
    recuerda: [
      '4 elementos buena petición IA: «O-C-E-F» (Objetivo, Contexto, Expectativas, Fuente).',
      'Riesgos IA (4): «Inaceptable (prohibido) · Alto · Transparencia (art. 50) · Mínimo».',
      'DNS España: «ICANN mundo · Red.es España (.es)».',
    ],
  },
];
