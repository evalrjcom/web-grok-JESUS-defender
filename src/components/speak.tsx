import { useEffect, useId, useRef, useState } from "react";

// Safari drops an utterance that nothing still references. One shared slot also stops the other line.
let activeUtterance: SpeechSynthesisUtterance | null = null;
let activeId: string | null = null;
const speechListeners = new Set<() => void>();

function notifySpeech() {
  for (const listener of [...speechListeners]) listener();
}

function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function Speak({ text, label }: { text: string; label: string }) {
  const id = useId();
  const [, redraw] = useState(0);
  const supported = canSpeak();

  useEffect(() => {
    const listener = () => redraw((value) => value + 1);
    speechListeners.add(listener);
    return () => {
      speechListeners.delete(listener);
      if (activeId === id && canSpeak()) {
        window.speechSynthesis.cancel();
        activeUtterance = null;
        activeId = null;
        // Other Hear buttons on the page were still showing Stop.
        notifySpeech();
      }
    };
  }, [id]);

  if (!supported) return null;

  const speaking = activeId === id;

  function toggle() {
    if (!canSpeak()) return;
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      activeUtterance = null;
      activeId = null;
      notifySpeech();
      return;
    }
    synth.cancel();
    synth.resume();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92;
    utterance.onend = () => {
      // Compared, not only assigned, so a bundler cannot drop the retainer.
      if (activeUtterance !== utterance) return;
      activeUtterance = null;
      activeId = null;
      notifySpeech();
    };
    utterance.onerror = () => {
      if (activeUtterance !== utterance) return;
      activeUtterance = null;
      activeId = null;
      notifySpeech();
    };
    activeUtterance = utterance;
    activeId = id;
    notifySpeech();
    try {
      synth.speak(utterance);
    } catch {
      // A thrown speak() used to leave the button on Stop with nothing playing.
      activeUtterance = null;
      activeId = null;
      notifySpeech();
    }
  }

  return (
    <button type="button" onClick={toggle} className="min-h-11 rounded-full border border-line px-4 text-sm text-accent">
      {speaking ? "Stop" : label}
    </button>
  );
}

export function CopyLine({ text }: { text: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("no clipboard");
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 1600);
  }

  return (
    <button type="button" onClick={() => void copy()} className="min-h-11 rounded-full border border-line px-4 text-sm text-muted">
      {status === "copied" ? "Copied" : status === "failed" ? "Couldn’t copy" : "Copy"}
    </button>
  );
}