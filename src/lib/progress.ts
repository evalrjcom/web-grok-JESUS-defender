import { useSyncExternalStore } from "react";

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

function clean(parsed: Partial<Progress> | null): Progress {
  if (!parsed) return empty;
  const quiz: Record<string, string> = {};
  if (parsed.quiz && typeof parsed.quiz === "object") {
    for (const [k, v] of Object.entries(parsed.quiz)) {
      if (typeof v === "string") quiz[k] = v;
    }
  }
  return {
    armorDay: typeof parsed.armorDay === "string" ? parsed.armorDay : "",
    armorOn: Array.isArray(parsed.armorOn)
      ? parsed.armorOn.filter((x): x is string => typeof x === "string")
      : [],
    saved: Array.isArray(parsed.saved)
      ? parsed.saved.filter((x): x is string => typeof x === "string")
      : [],
    quiz,
    note: typeof parsed.note === "string" ? parsed.note.slice(0, 4000) : "",
  };
}

function read(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    return clean(JSON.parse(raw) as Partial<Progress>);
  } catch {
    return empty;
  }
}

let state: Progress = empty;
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

export function getServerSnapshot() {
  return empty;
}

export function useProgress() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function toggleArmor(id: string) {
  const day = todayKey();
  const current = state.armorDay === day ? state.armorOn : [];
  const armorOn = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
  persist({ ...state, armorDay: day, armorOn });
}

export function toggleSaved(slug: string) {
  const saved = state.saved.includes(slug)
    ? state.saved.filter((x) => x !== slug)
    : [...state.saved, slug];
  persist({ ...state, saved });
}

export function answerQuiz(id: string, choice: string) {
  persist({ ...state, quiz: { ...state.quiz, [id]: choice } });
}

export function resetQuiz() {
  persist({ ...state, quiz: {} });
}

export function setNote(note: string) {
  persist({ ...state, note: note.slice(0, 4000) });
}
