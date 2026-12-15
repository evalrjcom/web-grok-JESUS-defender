import { useSyncExternalStore } from "react";
import { armorPieces } from "@/data/armor";

export type Progress = {
  armorDay: string;
  armorOn: string[];
  saved: string[];
  quiz: Record<string, string>;
  note: string;
};

const empty: Progress = {
  armorDay: "",
  armorOn: [],
  saved: [],
  quiz: {},
  note: "",
};

const KEY = "ready-defense-v1";
const NOTE_LIMIT = 4000;
const LIST_LIMIT = 80;
const QUIZ_LIMIT = 40;
const pieceIds = new Set(armorPieces.map((piece) => piece.id));

function uniqueStrings(value: unknown, limit: number, allow?: Set<string>) {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const next: string[] = [];
  for (const item of value) {
    if (typeof item !== "string" || item.length === 0 || item.length > 120) continue;
    if (allow && !allow.has(item)) continue;
    if (seen.has(item)) continue;
    seen.add(item);
    next.push(item);
    if (next.length >= limit) break;
  }
  return next;
}

function clean(parsed: Partial<Progress> | null): Progress {
  if (!parsed || typeof parsed !== "object") return { ...empty, armorOn: [], saved: [], quiz: {} };
  const quiz: Record<string, string> = {};
  if (parsed.quiz && typeof parsed.quiz === "object" && !Array.isArray(parsed.quiz)) {
    for (const [key, value] of Object.entries(parsed.quiz)) {
      if (typeof value !== "string" || key.length > 80 || value.length > 80) continue;
      quiz[key] = value;
      if (Object.keys(quiz).length >= QUIZ_LIMIT) break;
    }
  }
  return {
    armorDay: typeof parsed.armorDay === "string" ? parsed.armorDay.slice(0, 10) : "",
    // Unknown or repeated ids used to push the "n of 6" count past the real pieces.
    armorOn: uniqueStrings(parsed.armorOn, pieceIds.size, pieceIds),
    saved: uniqueStrings(parsed.saved, LIST_LIMIT),
    quiz,
    note: typeof parsed.note === "string" ? parsed.note.slice(0, NOTE_LIMIT) : "",
  };
}

function read(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...empty, armorOn: [], saved: [], quiz: {} };
    const parsed = JSON.parse(raw) as Partial<Progress> | null;
    return clean(parsed);
  } catch {
    return { ...empty, armorOn: [], saved: [], quiz: {} };
  }
}

let state: Progress = { ...empty, armorOn: [], saved: [], quiz: {} };
const listeners = new Set<() => void>();

if (typeof window !== "undefined") {
  state = read();
}

function emit() {
  for (const listener of listeners) listener();
}

function persist(next: Progress) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* private mode or a full disk should not crash a conversation aid */
  }
  emit();
}

export function todayKey() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export function armorWorn(progress: Progress) {
  if (progress.armorDay !== todayKey()) return [];
  return progress.armorOn;
}

export function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function getSnapshot() {
  return state;
}

export function getServerSnapshot(): Progress {
  return empty;
}

export function useProgress() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function toggleArmor(id: string) {
  if (!pieceIds.has(id)) return;
  const day = todayKey();
  const current = state.armorDay === day ? state.armorOn : [];
  const armorOn = current.includes(id) ? current.filter((piece) => piece !== id) : [...current, id];
  persist({ ...state, armorDay: day, armorOn });
}

export function toggleSaved(slug: string) {
  if (!slug || slug.length > 120) return;
  const saved = state.saved.includes(slug)
    ? state.saved.filter((item) => item !== slug)
    : [...state.saved, slug].slice(0, LIST_LIMIT);
  persist({ ...state, saved });
}

export function answerQuiz(id: string, choice: string) {
  if (!id || !choice || id.length > 80 || choice.length > 80) return;
  const quiz = { ...state.quiz, [id]: choice };
  const keys = Object.keys(quiz);
  if (keys.length > QUIZ_LIMIT) delete quiz[keys[0]];
  persist({ ...state, quiz });
}

export function resetQuiz() {
  persist({ ...state, quiz: {} });
}

export function setNote(note: string) {
  persist({ ...state, note: note.slice(0, NOTE_LIMIT) });
}
