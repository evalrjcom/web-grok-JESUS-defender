import type { Question } from "../types";
import { gospelQuestions } from "./gospel";
import { islamQuestions } from "./islam";
import { lifeQuestions } from "./life";
import { pathQuestions } from "./paths";
import { sufferingQuestions } from "./suffering";

export const questions: Question[] = [
  ...islamQuestions,
  ...gospelQuestions,
  ...sufferingQuestions,
  ...pathQuestions,
  ...lifeQuestions,
];

const bySlug = new Map(questions.map((question) => [question.slug, question]));

export function getQuestion(slug: string) {
  return bySlug.get(slug);
}

export function relatedQuestions(question: Question) {
  return question.related
    .map((slug) => bySlug.get(slug))
    .filter((item): item is Question => Boolean(item));
}

export function questionMatches(question: Question, query: string) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const hay = [
    question.title,
    question.heardAs,
    question.means,
    question.category,
    question.sayFirst,
    ...question.tags,
  ]
    .join(" ")
    .toLowerCase();
  return words.every((word) => hay.includes(word));
}
