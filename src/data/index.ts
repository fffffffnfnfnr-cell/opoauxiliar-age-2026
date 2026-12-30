import { SYLLABUS_BLOQUE_1 } from './syllabusBloque1';
import { SYLLABUS_BLOQUE_2 } from './syllabusBloque2';
import { QUESTIONS_BLOQUE_1A } from './questionsBloque1A';
import { QUESTIONS_BLOQUE_1B } from './questionsBloque1B';
import { QUESTIONS_BLOQUE_2A } from './questionsBloque2A';
import { QUESTIONS_BLOQUE_2B } from './questionsBloque2B';
import { QUESTIONS_SERIES_B1A } from './questionsSeriesB1A';
import { QUESTIONS_SERIES_B1B } from './questionsSeriesB1B';
import { QUESTIONS_SERIES_B2A } from './questionsSeriesB2A';
import { QUESTIONS_SERIES_B2B } from './questionsSeriesB2B';
import { QUESTIONS_EXTRA_2026 } from './questionsExtra2026';
import { QUESTIONS_SERIES2_B1A } from './questionsSeries2B1A';
import { QUESTIONS_SERIES2_B1B } from './questionsSeries2B1B';
import { QUESTIONS_SERIES2_MIX } from './questionsSeries2Mix';
import { QUESTIONS_SERIES2_B2B } from './questionsSeries2B2B';
import { QUESTIONS_B1T01_PACK1 } from './questionsB1T01_Pack1';
import { QUESTIONS_B1T01_PACK2 } from './questionsB1T01_Pack2';
import { QUESTIONS_B1T01_PACK3 } from './questionsB1T01_Pack3';
import { QUESTIONS_B1T01_PACK4 } from './questionsB1T01_Pack4';
import { QUESTIONS_B1T01_PACK5 } from './questionsB1T01_Pack5';
import { FLASHCARDS } from './flashcards';
import { Topic, Question } from '../types';

export const ALL_TOPICS: Topic[] = [...SYLLABUS_BLOQUE_1, ...SYLLABUS_BLOQUE_2];

export const TOPICS_BY_ID: Record<string, Topic> = Object.fromEntries(
  ALL_TOPICS.map((t) => [t.id, t])
);

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_BLOQUE_1A,
  ...QUESTIONS_BLOQUE_1B,
  ...QUESTIONS_BLOQUE_2A,
  ...QUESTIONS_BLOQUE_2B,
  ...QUESTIONS_SERIES_B1A,
  ...QUESTIONS_SERIES_B1B,
  ...QUESTIONS_SERIES_B2A,
  ...QUESTIONS_SERIES_B2B,
  ...QUESTIONS_EXTRA_2026,
  ...QUESTIONS_SERIES2_B1A,
  ...QUESTIONS_SERIES2_B1B,
  ...QUESTIONS_SERIES2_MIX,
  ...QUESTIONS_SERIES2_B2B,
  ...QUESTIONS_B1T01_PACK1,
  ...QUESTIONS_B1T01_PACK2,
  ...QUESTIONS_B1T01_PACK3,
  ...QUESTIONS_B1T01_PACK4,
  ...QUESTIONS_B1T01_PACK5,
];

export const ALL_FLASHCARDS = FLASHCARDS;

export {
  SYLLABUS_BLOQUE_1,
  SYLLABUS_BLOQUE_2,
};
