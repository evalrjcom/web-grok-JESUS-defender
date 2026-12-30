import type { ScanHit } from "./scanner";

const prefixFor: Record<string, string> = {
  "ad-hominem": "I don’t want to attack you. The claim I am unsure about is this: ",
  "hasty-generalization": "I should not say “all.” About this person, or this text, I mean: ",
  bandwagon: "A crowd is not my reason. What I can actually say is: ",
  genetic: "Even if that is how I came to it, the question is whether it is true. ",
  "tu-quoque": "That failure is real, and it does not answer the question. ",
  "false-dilemma": "There may be another door. I am not asking you to pick only one of these: ",
  "no-true-scotsman": "I should say what I mean by the word before I take it back. ",
  circular: "I don’t want the book to be my only reason. One public reason is: ",
  equivocation: "Let me define the word before I use it. ",
  "category-error": "I may be treating different kinds of things as the same. ",
  emotion: "The feeling is real. It is not the whole argument. ",
  "false-authority": "A title does not finish it. What was actually shown is: ",
  "chronological-snobbery": "The date is not the referee. The reason is: ",
};

export function softenLine(input: string, hits: ScanHit[]): string | null {
  if (hits.length === 0) return null;
  if (hits.some((hit) => hit.severity === "posture")) {
    return "Delete that line. Do not polish a slur. Start with their name, then: “Help me understand what you mean.”";
  }
  const source = (typeof input === "string" ? input : "").slice(0, 2000);
  const body = source
    .replace(/\b(idiots?|stupid|morons?|brainwashed|sheeple|retarded)\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([,.!?])/g, "$1")
    .replace(/,?\s*\byou\b\s*[.!?]*$/i, "")
    .replace(/[,:;]\s*$/g, "")
    .trim();
  const prefix = prefixFor[hits[0]?.fallacyId ?? ""] ?? "Say it more slowly. ";
  const words = body.split(/\s+/).filter(Boolean);
  const line = words.length >= 4 ? `${prefix}${body}` : prefix.replace(/:\s*$/, ".");
  return line.slice(0, 500);
}
