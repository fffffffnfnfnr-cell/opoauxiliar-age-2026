import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Clock,
  Keyboard,
  Scale,
  Search,
  Sparkles,
  BookMarked,
} from 'lucide-react';
import { TabId } from '../types';

interface CheatSheetViewProps {
  onNavigate: (tab: TabId, opts?: { topicId?: string }) => void;
}

type CategoryKey = 'all' | 'plazos' | 'mayorias' | 'multas' | 'atajos' | 'trampas';

interface CheatRow {
  category: Exclude<CategoryKey, 'all'>;
  topicId: string;
  concept: string;
  value: string;
  note: string;
}

const CHEAT_ROWS: CheatRow[] = [
  // PLAZOS Y SILENCIOS
  { category: 'plazos', topicId: 'B1-T01', concept: 'Detención preventiva (art. 17.2 CE)', value: 'Máx. 72 horas', note: 'Prorrogable 48h solo en terrorismo (art. 55.2 + juez).' },
  { category: 'plazos', topicId: 'B1-T02', concept: 'Recurso de inconstitucionalidad (LOTC)', value: '3 meses (9m bilateral)', note: '9 meses si hay Comisión Bilateral Estado–CCAA (art. 33.2).' },
  { category: 'plazos', topicId: 'B1-T03', concept: 'Veto / enmiendas Senado (art. 90 CE)', value: '2 meses · 20d naturales urg.', note: '¡Ojo! En urgentes son 20 días NATURALES, no hábiles.' },
  { category: 'plazos', topicId: 'B1-T03', concept: 'Convalidación Decreto-ley (art. 86 CE)', value: '30 días (solo Congreso)', note: 'El Senado no interviene en la convalidación.' },
  { category: 'plazos', topicId: 'B1-T07', concept: 'Acceso info pública (Ley 19/2013)', value: '1 mes (+1m) · Silencio NEGATIVO', note: 'Reclamación potestativa CTBG: 1m interponer / 3m resolver.' },
  { category: 'plazos', topicId: 'B1-T11', concept: 'Notificación electrónica LPAC (art. 43.2)', value: '10 días NATURALES rechazo', note: 'Papel: 2º intento en 3 días siguientes y franja ≥3h distinta.' },
  { category: 'plazos', topicId: 'B1-T11', concept: 'Tramitación simplificada / defecto LPAC', value: '30 días / 3 meses defecto', note: 'Plazo máximo reglamentario general: 6 meses (salvo ley/UE).' },
  { category: 'plazos', topicId: 'B1-T11', concept: 'Alzada / Reposición / Revisión (LPAC)', value: 'Alz 1m→3m · Rep 1m→1m · Rev 4a/3m→3m', note: 'Doble silencio en alzada contra silencio negativo = POSITIVO.' },
  { category: 'plazos', topicId: 'B1-T11', concept: 'Lesividad anulables / Revisión nulos', value: 'Lesividad: 4 años (6m) · Nulos: siempre (6m)', note: 'Nulos exige dictamen FAVORABLE del Consejo de Estado.' },
  { category: 'plazos', topicId: 'B1-T12', concept: 'Brecha de seguridad AEPD / Derechos ARSLIPO', value: '72 horas · 1 mes (+2m)', note: 'Videovigilancia: supresión máx. 1 mes. Morosos: máx. 5 años.' },
  { category: 'plazos', topicId: 'B1-T13', concept: 'Interinos (VETA-9, art. 10 TREBEP)', value: 'Vac. 3a · Prog. 3a+12m · Acum. 9m/18m', note: 'OEP: ejecución improrrogable en 3 años.' },
  { category: 'plazos', topicId: 'B1-T14', concept: 'Permisos nacimiento y fallecimiento (RDL 42/2026)', value: '20 sem. (34 monop.) · 10 días fallec. 1º', note: '¡Novedad 2026! Antes eran 16 semanas.' },
  { category: 'plazos', topicId: 'B1-T15', concept: 'Ciclo PGE (art. 134 CE y LGP)', value: 'Antes 1 oct → 1 ene · Cta. Gral. 31 oct (TCu 6m)', note: 'Prórroga automática si no se aprueban antes del 1 de enero.' },
  { category: 'plazos', topicId: 'B1-T16', concept: 'Dependencia SAAD (Ley 39/2006)', value: 'Residencia 5a (2 ant.) · Resolución 3 meses', note: 'Nuevo Grado III+ (ELA) por RDL 11/2025; AVD por Ley 4/2026.' },
  { category: 'plazos', topicId: 'B2-T02', concept: 'Quejas y Sugerencias (RD 951/2005)', value: '20 días hábiles (+10d aclar.)', note: 'NO son recurso ni interrumpen plazos. Cartas act. mín. cada 3 años.' },
  { category: 'plazos', topicId: 'B2-T02', concept: 'Derecho de Petición (LO 4/2001)', value: '10d acuse · 15d subs. · 45d háb. inadm. · 3m fondo', note: '45d admisión = silencio POSITIVO · 3m fondo = silencio NEGATIVO.' },
  { category: 'plazos', topicId: 'B2-T03', concept: 'Acceso Archivos (RD 1708/2011) y Copias (LPAC)', value: 'Archivos: 1m (+1m) POSITIVO · Copias: 15d', note: 'Datos sensibles archivo: 25 años fallecimiento / 50 años doc.' },
  { category: 'plazos', topicId: 'B2-T04', concept: 'Cambio de canal electrónico/papel (RD 203/2021)', value: '5º día hábil siguiente', note: 'Solo personas físicas no obligadas (art. 3.2 RD 203/2021).' },

  // MAYORÍAS Y QUÓRUM
  { category: 'mayorias', topicId: 'B1-T02', concept: 'Reforma CE Ordinaria (art. 167)', value: '3/5 cada Cámara (o M.A. Sen + 2/3 Cong)', note: 'Referéndum facultativo si pide 1/10 Cámara en 15 días. Incluye art. 14.' },
  { category: 'mayorias', topicId: 'B1-T02', concept: 'Reforma CE Agravada (art. 168)', value: '2/3 ambas → Disolución → 2/3 → Referéndum', note: 'Total, Preliminar, arts. 15–29 y Título II (Corona).' },
  { category: 'mayorias', topicId: 'B1-T03', concept: 'Ley Orgánica (art. 81 CE)', value: 'Mayoría ABSOLUTA Congreso (conjunto)', note: 'Votación final sobre el conjunto del proyecto.' },
  { category: 'mayorias', topicId: 'B1-T03', concept: 'Defensor del Pueblo (LO 3/1981)', value: '3/5 Congreso + 3/5 Senado', note: '2ª ronda: 3/5 Congreso + Mayoría Absoluta Senado. 5 años.' },
  { category: 'mayorias', topicId: 'B1-T04', concept: 'Vocales CGPJ (20) y Magistrados TC (12)', value: '3/5 Cámaras (y 3/5 CGPJ para sus 2 TC)', note: 'CGPJ: 5 años · TC: 9 años (renov. 1/3 cada 3 años).' },
  { category: 'mayorias', topicId: 'B1-T05', concept: 'Investidura / Confianza / Censura', value: 'Inv: M.A. (48h Simple) · Conf: Simple · Cens: M.A.', note: 'Censura: ≥1/10 Diputados, 5 días espera (2 alt.), constructiva.' },
  { category: 'mayorias', topicId: 'B1-T05', concept: 'Estados art. 116 CE (Alarma/Excepción/Sitio)', value: 'Alarma: Gob 15d · Exc: Gob+Cong 30d · Sitio: Cong M.A.', note: 'Art. 17.3 CE SOLO suspendible en estado de SITIO.' },
  { category: 'mayorias', topicId: 'B1-T09', concept: 'Art. 155 CE / Leyes Armonización (art. 150.3)', value: 'Art. 155: M.A. Senado · Armoniz.: M.A. CADA Cámara', note: 'Alteración límites provinciales: Ley Orgánica (art. 141.1).' },
  { category: 'mayorias', topicId: 'B1-T10', concept: 'Doble mayoría cualificada Consejo UE', value: '55% Estados (mín. 15) + 65% población UE', note: 'Minoría de bloqueo ≥4 Estados. Consejo Europeo: consenso.' },

  // MULTAS, PRESCRIPCIONES Y CIFRAS 2026
  { category: 'multas', topicId: 'B1-T14', concept: 'Prescripción Disciplinaria (art. 97 TREBEP)', value: 'Faltas: 3a–2a–6m · Sanciones: 3a–2a–1a', note: '¡Trampa clásica! Faltas leves 6 meses vs sanciones leves 1 año.' },
  { category: 'multas', topicId: 'B1-T07', concept: 'Prescripción Buen Gobierno (Ley 19/2013)', value: '5 años (MG) · 3 años (G) · 1 año (L)', note: 'Mismo plazo para infracciones y para sanciones.' },
  { category: 'multas', topicId: 'B1-T16', concept: 'Multas Ley 15/2022 (Igualdad de trato)', value: '300–10.000 € · 40.000 € · 500.000 €', note: 'Regla 3–10–40–500. Funcionario siempre en grado máximo.' },
  { category: 'multas', topicId: 'B1-T16', concept: 'Multas Ley 4/2023 (LGTBI)', value: '200–2.000 € · 10.000 € · 150.000 €', note: 'Consejo Ministros si >100.000 €. Prescr.: 3a-2a-9m / 2a-1a-6m.' },
  { category: 'multas', topicId: 'B1-T16', concept: 'Multas y cuotas TRLGDPD (Ley 4/2026)', value: '301–30K–90K–1M € · ≥2% empleo · ≥4% vivienda', note: 'EIDIS sustituyen a CEE (≥70% discapacidad).' },
  { category: 'multas', topicId: 'B1-T15', concept: 'Límites LGP y LOEPSF', value: 'Contingencia 2% · Anticipos 1% · Plurian. 70-60-50-50', note: 'Deuda 60% = 44% AGE + 13% CCAA + 3% EELL. Déficit 0,4%.' },
  { category: 'multas', topicId: 'B1-T10', concept: 'Cifras UE 2026', value: '27 Estados · 21 Eurozona (Bulgaria) · PE 720 (ES 61)', note: 'TG TJUE asume prejudiciales en 6 materias (Regl. 2024/2019).' },
  { category: 'multas', topicId: 'B2-T09', concept: 'Dimensiones Excel 365 y Límites Access 365', value: 'Excel: 16.384 (XFD) × 1.048.576 · Access: 2 GB / 255 campos', note: 'Access: 64 chars nombre · 32 índices · 10 campos/índice · 4 prohib.: . ! ` [ ]' },
  { category: 'multas', topicId: 'B2-T12', concept: 'Reglamento IA + Ómnibus 2026/1744', value: 'Alto riesgo: dic 2027 / ago 2028 / ago 2030 AAPP', note: 'Deepfakes íntimos prohibidos 02/12/2026 · AESIA A Coruña · NPU ≥40 TOPS.' },

  // ATAJOS DE TECLADO MAESTROS
  { category: 'atajos', topicId: 'B2-T06', concept: 'Windows 11 — Entorno y Ventanas', value: 'Win+Z (Snap) · Win+A (Ajustes) · Win+N (Notif) · Win+W (Widgets)', note: 'Ctrl+Mayús+Esc (Admin. tareas) · Win+X (Vínculo rápido) · Win+Ctrl+D (Escritorio).' },
  { category: 'atajos', topicId: 'B2-T07', concept: 'Windows 11 — Explorador y Recortes', value: 'Win+E (Expl) · F2 (Renom) · Ctrl+Mayús+N (Carp) · Win+V (25 elem)', note: 'Win+Mayús+S (Recorte) · Win+Mayús+R (Vídeo) · Alt+P / Alt+Mayús+P (excluyentes).' },
  { category: 'atajos', topicId: 'B2-T08', concept: 'Word 365 (ES) — Archivo y Búsqueda', value: 'Ctrl+U (Nuevo) · Ctrl+A (Abrir) · Ctrl+G (Guardar) · Ctrl+E (Todo)', note: 'Ctrl+B (Panel Navegación/Buscar) · Ctrl+L (Reemplazar) · Ctrl+I (Ir a) · F12 (Guardar como).' },
  { category: 'atajos', topicId: 'B2-T08', concept: 'Word 365 (ES) — Formato, Notas y Revisión', value: 'Ctrl+N/K/S (Neg/Cur/Sub) · Ctrl+Q/T/D/J (Alineac.)', note: 'Alt+Ctrl+F (Pie) · Alt+Ctrl+D (Final) · Ctrl+Mayús+E (Cambios) · Ctrl+Tab (Tab en tabla).' },
  { category: 'atajos', topicId: 'B2-T09', concept: 'Excel 365 (ES) — Fórmulas, Tablas y Gráficos', value: 'F2 (Editar) · F4 ($ Ref.) · Ctrl+1 (Formato) · Ctrl+T (Tabla)', note: 'Alt+Intro (Salto línea celda) · Ctrl+E (Flash Fill) · Alt+F1 (Gráf. misma hoja) · F11 (Hoja nueva).' },
  { category: 'atajos', topicId: 'B2-T11', concept: 'Outlook 365 (ES) — Correo', value: 'Ctrl+Mayús+M (Nuevo) · Ctrl+R (Resp) · Ctrl+Mayús+R (Todos) · Ctrl+F (Reenv)', note: 'F9 (Enviar/Recibir) · Ctrl+Mayús+B (Libreta direcciones). RE: vs RV: (mantiene adjuntos).' },
  { category: 'atajos', topicId: 'B2-T12', concept: 'Navegadores Web (Edge / Chrome / Firefox)', value: 'Ctrl+Mayús+T (Reabrir) · Ctrl+Mayús+R (Sin caché)', note: 'Privado: Ctrl+Mayús+N (Edge/Chrome) vs Ctrl+Mayús+P (Firefox).' },

  // COMPARATIVAS TRAMPA
  { category: 'trampas', topicId: 'B1-T07', concept: 'Silencio: Transparencia vs Archivos vs Petición', value: 'Transp.: NEGATIVO · Archivos: POSITIVO · Petición: POS (45d) / NEG (3m)', note: 'Tres normas con plazos parecidos y sentidos de silencio opuestos.' },
  { category: 'trampas', topicId: 'B1-T02', concept: 'Regente vs Tutor del Rey menor (arts. 59–60)', value: 'Regente: español · Tutor: español DE NACIMIENTO', note: 'Ambos mayores de edad. Incompatible salvo padre/madre/ascendientes.' },
  { category: 'trampas', topicId: 'B1-T08', concept: 'Subdirector General vs resto Directivos AGE', value: 'Directivo SÍ · Alto cargo NO (art. 55.6 LRJSP)', note: 'Y Secretarios Generales NO necesitan ser funcionarios A1.' },
  { category: 'trampas', topicId: 'B2-T07', concept: 'Portapapeles Windows vs Portapapeles Office', value: 'Windows (Win+V): 25 elementos · Office: 24 elementos', note: 'WordPad fue eliminado en Windows 11 24H2.' },
  { category: 'trampas', topicId: 'B2-T09', concept: 'ENTERO vs TRUNCAR · CONTAR vs CONTARA', value: 'ENTERO(-4,1)=-5 · TRUNCAR(-4,1)=-4', note: 'CONTAR solo números · CONTARA todas las no vacías.' },
  { category: 'trampas', topicId: 'B2-T10', concept: 'Access 365 vs Excel 365 (Funciones y Vistas)', value: 'SIINM↔SI · FECHA()↔HOY() · Formularios 3–5 vs Informes 4–7', note: 'Clave externa de Autonumeración = Número (Entero largo).' },
  { category: 'trampas', topicId: 'B2-T11', concept: 'Teams: ¿Dónde se guarda cada archivo?', value: 'Chat → OneDrive emisor · Canal est. → SharePoint equipo', note: 'Canal privado → SharePoint propio. Papelera trabajo: 93d (personal 30d).' },
];

const CATS: { id: CategoryKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'all', label: 'Todo', icon: BookMarked },
  { id: 'plazos', label: 'Plazos y Silencios', icon: Clock },
  { id: 'mayorias', label: 'Mayorías', icon: Scale },
  { id: 'multas', label: 'Multas y Cifras 2026', icon: Sparkles },
  { id: 'atajos', label: 'Atajos de Teclado', icon: Keyboard },
  { id: 'trampas', label: 'Comparativas Trampa', icon: AlertTriangle },
];

export const CheatSheetView: React.FC<CheatSheetViewProps> = ({ onNavigate }) => {
  const [cat, setCat] = useState<CategoryKey>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEAT_ROWS.filter((row) => {
      if (cat !== 'all' && row.category !== cat) return false;
      if (!q) return true;
      return `${row.topicId} ${row.concept} ${row.value} ${row.note}`.toLowerCase().includes(q);
    });
  }, [cat, query]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
              <Sparkles className="h-3 w-3" /> Consulta exprés y repaso de última vuelta
            </div>
            <h1 className="mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
              Chuleta Maestra 2026 — Plazos, Mayorías, Multas y Atajos
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Todos los datos críticos y comparativas trampa de los 28 temas reunidos en una sola tabla filtrable.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar plazo, Ctrl+, silencio, 2026..."
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {CATS.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  cat === c.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-stone-100 text-slate-700 hover:bg-stone-200 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-[11px] font-bold uppercase text-slate-500 dark:bg-slate-900/50 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Tema</th>
                <th className="px-4 py-3">Concepto</th>
                <th className="px-4 py-3">Dato / Regla exacta 2026</th>
                <th className="px-4 py-3">Matiz / Trampa</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-slate-700">
              {filtered.map((row, idx) => (
                <tr key={idx} className="hover:bg-stone-50/70 dark:hover:bg-slate-700/30">
                  <td className="whitespace-nowrap px-4 py-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('syllabus', { topicId: row.topicId })}
                      className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300"
                    >
                      {row.topicId}
                    </button>
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">{row.concept}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-800 dark:text-emerald-300">{row.value}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.note}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                    No hay resultados para «{query}».
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
