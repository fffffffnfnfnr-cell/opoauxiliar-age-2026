export type BlockId = 'B1' | 'B2';

export type ProfileId = 'hugo' | 'alba';

export interface ProfileMeta {
  id: ProfileId;
  name: string;
  initial: string;
  accent: 'emerald' | 'violet';
  tagline: string;
}

export type TopicStatus = 'pendiente' | 'en_curso' | 'repasando' | 'dominado';

export type TabId =
  | 'dashboard'
  | 'ranking'
  | 'planner'
  | 'syllabus'
  | 'cheatsheet'
  | 'tests'
  | 'simulacros'
  | 'psychotech'
  | 'flashcards'
  | 'stats';

export interface TopicEpigrafe {
  title: string;
  points: string[];
}

export interface TopicKeyData {
  label: string;
  value: string;
}

export interface Topic {
  id: string;
  block: BlockId;
  number: number;
  title: string;
  shortTitle: string;
  pages: number;
  difficulty: 1 | 2 | 3;
  keyNorms: string[];
  summary: string;
  epigrafes: TopicEpigrafe[];
  keyData: TopicKeyData[];
  matices: string[];
  recuerda: string[];
}

export interface Question {
  id: string;
  topicId: string;
  block: BlockId;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  tag?: string;
}

export interface Flashcard {
  id: string;
  topicId: string;
  block: BlockId;
  front: string;
  back: string;
  hint?: string;
}

export interface SM2State {
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReviewDate: string; // YYYY-MM-DD
  lastReviewed?: string;
}

export type PsychotechCategory =
  | 'series_numericas'
  | 'series_alfabeticas'
  | 'calculo'
  | 'ecuaciones'
  | 'tablas_datos'
  | 'verbal_ortografia'
  | 'codigos_atencion'
  | 'ordenacion_archivo';

export interface TablePayload {
  title: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface PsychotechQuestion {
  id: string;
  category: PsychotechCategory;
  question: string;
  context?: string;
  tableData?: TablePayload;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface PlanConfig {
  startDate: string; // YYYY-MM-DD
  examDate: string; // YYYY-MM-DD
  hoursPerDay: number;
  studyDays: number[]; // 0=Dom, 1=Lun ... 6=Sab
  vueltas: 2 | 3;
  includePsychotech: boolean;
  includeSimulacros: boolean;
}

export type PlanTaskType =
  | 'estudio'
  | 'repaso'
  | 'test'
  | 'psicotecnicos'
  | 'simulacro';

export interface PlanTask {
  id: string;
  date: string; // YYYY-MM-DD
  vuelta: 1 | 2 | 3;
  type: PlanTaskType;
  topicId?: string;
  title: string;
  description: string;
  durationMinutes: number;
  completed: boolean;
}

export interface SimulacroPartScore {
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  netCorrect: number;
  scoreOver50: number;
  passed: boolean;
  b1Correct?: number;
  psicoCorrect?: number;
}

export interface SimulacroResult {
  id: string;
  date: string; // ISO
  mode: 'completo' | 'parte1' | 'parte2' | 'oficial2025';
  durationSeconds: number;
  parte1?: SimulacroPartScore;
  parte2?: SimulacroPartScore;
  totalScore: number;
  maxScore: number;
  passed: boolean;
}

export interface QuestionStats {
  seen: number;
  correct: number;
  wrong: number;
  inErrorNotebook: boolean;
  lastAnswered?: string;
}

export interface TopicTestResult {
  bestScore: number; // 0..10
  lastScore: number; // 0..10
  attempts: number;
  lastDate: string; // YYYY-MM-DD
}

export interface PsychotechCategoryStats {
  attempted: number;
  correct: number;
}

export interface AppState {
  version: number;
  lastUpdated?: number;
  explicitResetAt?: number;
  darkMode: boolean;
  dailyGoalMinutes: number;
  topicStatus: Record<string, TopicStatus>;
  topicNotes: Record<string, string>;
  topicLastPage: Record<string, number>;
  topicTestResults: Record<string, TopicTestResult>;
  questionStats: Record<string, QuestionStats>;
  flashcardSM2: Record<string, SM2State>;
  planConfig: PlanConfig;
  planTasks: PlanTask[];
  studyMinutesByDate: Record<string, number>;
  simulacroHistory: SimulacroResult[];
  psychotechStats: Record<PsychotechCategory, PsychotechCategoryStats>;
}
