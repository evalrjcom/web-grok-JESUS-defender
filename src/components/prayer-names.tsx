import { useState, type FormEvent } from "react";
import { addPrayer, removePrayer, useProgress, type PrayerResult } from "@/lib/progress";

const noticeFor: Partial<Record<PrayerResult, string>> = {
  duplicate: "That name is already on the list.",
  full: "Thirty names is the limit. Remove one before adding another.",
};

export function PrayerNames() {
  const progress = useProgress();
  const [name, setName] = useState("");
  const [notice, setNotice] = useState<PrayerResult | null>(null);

  function add(event: FormEvent) {
    event.preventDefault();
    const result = addPrayer(name);
    setNotice(result);
    // Clearing on a refusal made the name vanish as if it had been stored.
    if (result === "added") setName("");
  }

  return (
    <div>
      <form onSubmit={add} className="mt-3 flex gap-2">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Name to pray for</span>
          <input
            value={name}
            onChange={(event) => {
              setName(event.target.value.slice(0, 60));
              setNotice(null);
            }}
            maxLength={60}
            placeholder="Their name"
            autoComplete="name"
            autoCapitalize="words"
            enterKeyHint="done"
            className="min-h-11 w-full rounded-xl border border-line bg-bg px-3 text-base"
          />
        </label>
        <button
          type="submit"
          disabled={name.trim().length === 0}
          className="min-h-11 shrink-0 rounded-full bg-accent px-4 text-sm text-on-accent disabled:opacity-40"
        >
          Add
        </button>
      </form>
      {notice && noticeFor[notice] ? <p className="mt-2 text-sm text-muted">{noticeFor[notice]}</p> : null}
      {progress.prayers.length === 0 ? (
        <p className="mt-3 text-sm text-muted">No names yet. Add the person before you answer them.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {progress.prayers.map((person) => (
            <li key={person.id} className="rise-in flex min-h-11 items-center justify-between gap-3">
              <span className="font-serif text-xl">{person.name}</span>
              <button
                type="button"
                onClick={() => removePrayer(person.id)}
                aria-label={`Remove ${person.name}`}
                className="min-h-11 shrink-0 text-sm text-muted"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}