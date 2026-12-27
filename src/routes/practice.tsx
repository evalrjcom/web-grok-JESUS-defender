import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { PrayerNames } from "@/components/prayer-names";
import { Scripture } from "@/components/scripture";
import { heartCheck, scenarios } from "@/data/practice";
import { setNote, toggleReady, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/practice")({
  component: PracticePage,
});

function PracticePage() {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const progress = useProgress();
  const scenario = scenarios[index];
  // A bad index or an empty script used to read .title off undefined and blank the page.
  if (!scenario || scenario.steps.length === 0) {
    return (
      <div>
        <PageHeader kicker="2 Timothy 2" title="Nothing to walk through yet." />
      </div>
    );
  }
  const safeStep = Math.min(step, scenario.steps.length - 1);
  const current = scenario.steps[safeStep];
  if (!current) {
    return (
      <div>
        <PageHeader kicker="2 Timothy 2" title="Nothing to walk through yet." />
      </div>
    );
  }

  function choose(next: number) {
    setIndex(next);
    setStep(0);
  }

  return (
    <div>
      <PageHeader
        kicker="2 Timothy 2"
        title="A shape, not a script."
        lede="The Lord’s servant must not strive, but be gentle, able to teach, patient, correcting opponents with meekness — in case God grants repentance."
      />

      <Scripture
        refText="Colossians 4:6 (KJV)"
        text="Let your speech be alway with grace, seasoned with salt, that ye may know how ye ought to answer every man."
      />

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
        {scenarios.map((item, itemIndex) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => choose(itemIndex)}
            className={
              "shrink-0 rounded-full border px-3 py-2 text-sm tone " +
              (itemIndex === index ? "border-accent bg-accent text-on-accent" : "border-line text-muted")
            }
          >
            {item.title}
          </button>
        ))}
      </div>

      <section key={scenario.slug} className="rise-in mt-6 rounded-xl border border-line bg-surface px-4 py-4">
        <p className="text-xs tracking-widest text-muted uppercase">{scenario.who}</p>
        <blockquote className="mt-2 font-serif text-2xl leading-snug">{scenario.theirLine}</blockquote>
        <p className="mt-3 text-sm leading-relaxed text-muted">{scenario.aim}</p>
      </section>

      <section className="mt-4">
        <div key={`${scenario.slug}-${safeStep}`} className="rise-in">
          <p className="text-sm text-muted tabular-nums">
            Step {safeStep + 1} of {scenario.steps.length}
          </p>
          <h2 className="mt-1 font-serif text-3xl leading-tight">{current.title}</h2>
          <p className="mt-3 max-w-prose leading-relaxed">{current.body}</p>
        </div>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            disabled={safeStep === 0}
            onClick={() => setStep((value) => Math.max(0, value - 1))}
            className="min-h-11 rounded-full border border-line px-4 text-sm disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            disabled={safeStep >= scenario.steps.length - 1}
            onClick={() => setStep((value) => Math.min(scenario.steps.length - 1, value + 1))}
            className={
              "min-h-11 flex-1 rounded-full px-4 text-sm " +
              (safeStep >= scenario.steps.length - 1
                ? "border border-line text-muted"
                : "bg-accent text-on-accent")
            }
          >
            {safeStep >= scenario.steps.length - 1 ? "End of this shape" : "Next step"}
          </button>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-3xl">Before you speak</h2>
        <ul className="mt-3 space-y-2">
          {heartCheck.map((item) => {
            const on = progress.ready.includes(item);
            return (
              <li key={item}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleReady(item)}
                  className="flex min-h-11 w-full items-start gap-3 rounded-xl border border-line px-3 py-3 text-left"
                >
                  <span
                    className={
                      "mt-0.5 size-4 shrink-0 rounded-full border " + (on ? "border-accent bg-accent" : "border-line")
                    }
                  />
                  <span className="leading-relaxed">{item}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl">Who I am praying for</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          The same names sit with the armor. Pray them before you answer them.
        </p>
        <PrayerNames />
      </section>

      <section className="mt-8">
        <label className="block">
          <span className="font-serif text-2xl">What I want to remember</span>
          <textarea
            value={progress.note}
            onChange={(event) => setNote(event.target.value)}
            maxLength={4000}
            rows={4}
            placeholder="A name to pray for. A sentence I will not say. A chapter we agreed to read."
            autoComplete="off"
            className="mt-2 w-full rounded-xl border border-line bg-surface px-3 py-3 text-base leading-relaxed"
          />
        </label>
        <p className="mt-2 text-sm text-muted">Kept on this device. Saved shortly after you pause.</p>
      </section>
    </div>
  );
}
