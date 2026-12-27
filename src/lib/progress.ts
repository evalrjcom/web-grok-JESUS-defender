import { armorPieces } from "@/data/armor";
import { heartCheck } from "@/data/heart";
import { useSyncExternalStore } from "react";

export type Prayer = { id: string; name: string };

export type Progress = {
  armorDay: string;
  armorOn: string[];
  saved: string[];
  quiz: Record<string, string>;
  note: string;
  carried: string[];
  prayers: Prayer[];
  ready: string[];
};

const empty: Progress = {
  armorDay: "",
  armorOn: [],
  saved: [],
  quiz: {},
  note: "",
  carried: [],
  prayers: [],
  ready: [],
};

const KEY = "ready-defense-v1";
const NOTE_LIMIT = 4000;
const LIST_LIMIT = 80;
const QUIZ_LIMIT = 40;
const PRAYER_LIMIT = 30;
const pieceIds = new Set(armorPieces.map((piece) => piece.id));
const heartLines = new Set<string>(heartCheck);

function blank(): Progress {
  return { ...empty, armorOn: [], saved: [], quiz: {}, carried: [], prayers: [], ready: [] };
}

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

function cleanPrayers(value: unknown): Prayer[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const next: Prayer[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const record = item as { id?: unknown; name?: unknown };
    if (typeof record.id !== "string" || typeof record.name !== "string") continue;
    const id = record.id.slice(0, 40);
    const name = record.name.trim().replace(/\s+/g, " ").slice(0, 60);
    if (!id || !name || seen.has(id)) continue;
    seen.add(id);
    next.push({ id, name });
    if (next.length >= PRAYER_LIMIT) break;
  }
  return next;
}

function clean(parsed: Partial<Progress> | null): Progress {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return blank();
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
    armorOn: uniqueStrings(parsed.armorOn, pieceIds.size, pieceIds),
    saved: uniqueStrings(parsed.saved, LIST_LIMIT),
    quiz,
    note: typeof parsed.note === "string" ? parsed.note.slice(0, NOTE_LIMIT) : "",
    carried: uniqueStrings(parsed.carried, LIST_LIMIT),
    prayers: cleanPrayers(parsed.prayers),
    // Only the current checklist lines survive a rewrite of the copy.
    ready: uniqueStrings(parsed.ready, heartLines.size, heartLines),
  };
}

function read(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    const parsed = JSON.parse(raw) as Partial<Progress> | null;
    return clean(parsed);
  } catch {
    return blank();
  }
}

let state: Progress = blank();
const listeners = new Set<() => void>();
let noteTimer = 0;

function writeStorage() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* private mode or a full disk should not crash a conversation aid */
  }
}

if (typeof window !== "undefined") {
  state = read();
  const flush = () => writeStorage();
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });
  // Another tab wrote. Keep a note that has not reached disk yet.
  window.addEventListener("storage", (event) => {
    if (event.key !== KEY) return;
    const remote = read();
    if (noteTimer) remote.note = state.note;
    state = remote;
    emit();
  });
}

function emit() {
  // A listener may unsubscribe while we notify. Iterating the live Set skips the next one.
  for (const listener of [...listeners]) listener();
}

function persist(next: Progress) {
  state = next;
  if (typeof window !== "undefined") window.clearTimeout(noteTimer);
  noteTimer = 0;
  writeStorage();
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

function toggleCapped(list: string[], slug: string) {
  if (!slug || slug.length > 120) return list;
  if (list.includes(slug)) return list.filter((item) => item !== slug);
  // Append-then-slice dropped the new slug once the list was already full.
  return [slug, ...list].slice(0, LIST_LIMIT);
}

export function toggleSaved(slug: string) {
  if (!slug || slug.length > 120) return;
  persist({ ...state, saved: toggleCapped(state.saved, slug) });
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
  state = { ...state, note: note.slice(0, NOTE_LIMIT) };
  emit();
  if (typeof window === "undefined") return;
  window.clearTimeout(noteTimer);
  noteTimer = window.setTimeout(() => {
    noteTimer = 0;
    writeStorage();
  }, 400);
}

export function toggleCarried(slug: string) {
  if (!slug || slug.length > 120) return;
  persist({ ...state, carried: toggleCapped(state.carried, slug) });
}

export type PrayerResult = "added" | "duplicate" | "full" | "empty";

export function addPrayer(name: string): PrayerResult {
  const cleaned = name.trim().replace(/\s+/g, " ").slice(0, 60);
  if (!cleaned) return "empty";
  if (state.prayers.some((person) => person.name.toLowerCase() === cleaned.toLowerCase())) return "duplicate";
  if (state.prayers.length >= PRAYER_LIMIT) return "full";
  const id = newId();
  persist({ ...state, prayers: [...state.prayers, { id, name: cleaned }] });
  return "added";
}

function newId() {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  } catch {
    /* some browsers hide randomUUID outside a secure context */
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function removePrayer(id: string) {
  persist({ ...state, prayers: state.prayers.filter((person) => person.id !== id) });
}

export function toggleReady(line: string) {
  if (!heartLines.has(line)) return;
  const ready = state.ready.includes(line) ? state.ready.filter((item) => item !== line) : [...state.ready, line];
  persist({ ...state, ready });
}