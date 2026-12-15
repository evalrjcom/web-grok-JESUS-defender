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

function fold(value: string) {
  return value.toLowerCase().replace(/['’`]/g, "");
}

function haystack(question: Question) {
  return fold(
    [
      question.title,
      question.heardAs,
      question.means,
      question.category,
      question.sayFirst,
      question.askThem,
      ...question.tags,
      ...question.commonGround,
      ...question.avoid,
      ...question.doNotSay,
      ...question.scriptures.flatMap((item) => [item.ref, item.text]),
      ...question.answer.flatMap((section) => [section.heading, ...section.paragraphs]),
    ].join(" "),
  );
}

const haystacks = new Map(questions.map((question) => [question.slug, haystack(question)]));

export function questionMatches(question: Question, query: string) {
  const tokens = fold(query).split(/\s+/).filter(Boolean);
  // One letter sits inside almost every sentence, so it is not a search.
  const words = tokens.filter((word) => word.length > 1);
  if (words.length === 0) return true;
  const hay = haystacks.get(question.slug) ?? haystack(question);
  return words.every((word) => hay.includes(word));
}
