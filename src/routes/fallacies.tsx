import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { fallacies, fallacyById, quiz } from "@/data/fallacies";
import { scanLine } from "@/data/scanner";
import { softenLine } from "@/data/soften";
import { answerQuiz, resetQuiz, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/fallacies")({
  component: FallaciesPage,
});

type Mode = "library" | "spot" | "scan";

function FallaciesPage() {
  const [mode, setMode] = useState<Mode>("library");
  const [draft, setDraft] = useState("");
  const progress = useProgress();
  const hits = useMemo(() => scanLine(draft), [draft]);
  const kinder = useMemo(() => softenLine(draft, hits), [draft, hits]);
  const marked = quiz.filter((item) => progress.quiz[item.id]).length;

  return (
    <div>
      <PageHeader
        kicker="Logic in meekness"
        title="Name the bad move. Including yours."
        lede="A fallacy is a shortcut that skips the truth. Spotting one is not permission to sneer. If the line was said to you, you still answer with meekness."
      />

      <div className="grid grid-cols-3 gap-2">
        {(
          [
            ["library", "Library"],
            ["spot", "Spot it"],
            ["scan", "Scan"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            aria-pressed={mode === id}
            className={
              "min-h-11 rounded-full border text-sm tone " +
              (mode === id ? "border-accent bg-accent text-on-accent" : "border-line text-muted")
            }
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "library" ? (
        <ul className="mt-6 space-y-4">
          {fallacies.map((item) => (
            <li key={item.id} className="rounded-xl border border-line px-4 py-4">
              <h2 className="font-serif text-2xl">{item.name}</h2>
              <p className="text-sm text-accent">{item.short}</p>
              <p className="mt-2 leading-relaxed">{item.definition}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.why}</p>
              <details className="group mt-3">
                <summary className="flex min-h-11 items-center justify-between text-sm text-muted">
                  <span>From both sides</span>
                  <span className="group-open:hidden">Show</span>
                  <span className="hidden group-open:inline">Hide</span>
                </summary>
                <p className="mt-2 text-sm leading-relaxed">
                  <span className="text-muted">From outside: </span>
                  {item.fromOutside}
                </p>
                <p className="mt-2 text-sm leading-relaxed">
                  <span className="text-muted">From inside the church: </span>
                  {item.fromInside}
                </p>
              </details>
              <p className="mt-3 text-sm leading-relaxed text-accent">{item.instead}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {mode === "spot" ? (
        <div className="mt-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted tabular-nums">
              {marked} of {quiz.length} marked
            </p>
            <button type="button" onClick={() => resetQuiz()} className="min-h-11 text-sm text-accent">
              Reset
            </button>
          </div>
          <ul className="mt-2 space-y-5">
            {quiz.map((item) => {
              const chosen = progress.quiz[item.id];
              return (
                <li key={item.id} className="rounded-xl border border-line px-4 py-4">
                  <p className="text-xs tracking-widest text-muted uppercase">{item.speaker}</p>
                  <p className="mt-2 font-serif text-xl leading-snug">{item.line}</p>
                  <div className="mt-3 grid gap-2">
                    {item.choices.map((choice) => {
                      const fallacy = fallacyById[choice];
                      const selected = chosen === choice;
                      const correct = choice === item.answer;
                      const show = Boolean(chosen);
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => answerQuiz(item.id, choice)}
                          className={
                            "min-h-11 rounded-lg border px-3 py-2 text-left text-sm " +
                            (show && correct
                              ? "border-accent text-fg"
                              : selected
                                ? "border-line text-muted"
                                : "border-line")
                          }
                        >
                          {fallacy?.name ?? choice}
                          {show && correct ? " — this one" : ""}
                        </button>
                      );
                    })}
                  </div>
                  {chosen ? <p className="mt-3 text-sm leading-relaxed text-muted">{item.explain}</p> : null}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {mode === "scan" ? (
        <div className="mt-6">
          <label className="block">
            <span className="text-sm text-muted">Paste a sentence — yours or theirs</span>
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value.slice(0, 2000))}
              maxLength={2000}
              rows={5}
              placeholder="Write the line you are about to send, or the line you were sent."
              className="mt-2 w-full rounded-xl border border-line bg-surface px-3 py-3 text-base leading-relaxed"
            />
          </label>
          {draft.length > 1600 ? (
            <p className="mt-2 text-sm text-muted tabular-nums">{draft.length} of 2000 characters.</p>
          ) : null}
          {draft.trim().length < 12 ? (
            <p className="mt-3 text-sm text-muted">Write a full sentence. Short phrases are not enough to judge.</p>
          ) : hits.length === 0 ? (
            <p className="mt-4 leading-relaxed">
              No common pattern stood out. That does not mean the line is true. It means these markers were not
              in the wording. Restate it fairly, then answer one point.
            </p>
          ) : (
            <ul className="rise-in mt-4 space-y-3">
              {hits.map((hit) => {
                const fallacy = fallacyById[hit.fallacyId];
                return (
                  <li key={hit.fallacyId} className="rounded-xl border border-line px-4 py-4">
                    <p className="text-xs tracking-widest text-accent uppercase">
                      {hit.severity === "posture" ? "Meekness first" : "Possible pattern"}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl">{fallacy?.name ?? "Check this"}</h2>
                    <p className="mt-2 text-sm leading-relaxed">{hit.note}</p>
                  </li>
                );
              })}
            </ul>
          )}
          {kinder ? (
            <div className="rise-in mt-4 rounded-xl border border-line bg-surface px-4 py-4">
              <p className="text-xs tracking-widest text-accent uppercase">Say it kinder</p>
              <p className="mt-2 leading-relaxed">{kinder}</p>
            </div>
          ) : null}
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Possible patterns only. Context can change the verdict. Use this to slow down, not to score points.
            Naming a fallacy is not permission to sneer.
          </p>
        </div>
      ) : null}
    </div>
  );
}
