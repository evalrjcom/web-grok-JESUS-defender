import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Footprints, MessageCircle, Scale, Shield } from "lucide-react";
import { armorPieces } from "@/data/armor";
import { dailyWord } from "@/data/daily";
import { meeknessFor, meeknessWeek } from "@/data/week";
import { armorWorn, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/")({
  component: Home,
});

const charge = [
  "And who is he who will harm you if you become followers of what is good? But even if you should suffer for righteousness’ sake, you are blessed. “And do not be afraid of their threats, nor be troubled.”",
  "But sanctify the Lord God in your hearts, and always be ready to give a defense to everyone who asks you a reason for the hope that is in you, with meekness and fear; having a good conscience, that when they defame you as evildoers, those who revile your good conduct in Christ may be ashamed.",
  "For it is better, if it is the will of God, to suffer for doing good than for doing evil.",
];

const doors = [
  {
    to: "/armor",
    icon: Shield,
    title: "Armor",
    body: "Truth, righteousness, peace, faith, salvation, the word — and prayer.",
  },
  {
    to: "/questions",
    icon: MessageCircle,
    title: "Questions",
    body: "Steelman first. One reason. Then quiet.",
  },
  {
    to: "/fallacies",
    icon: Scale,
    title: "Logic",
    body: "Name the bad move, including your own.",
  },
  {
    to: "/practice",
    icon: Footprints,
    title: "Walk",
    body: "A shape for a real conversation.",
  },
] as const;

function Home() {
  const word = dailyWord();
  const progress = useProgress();
  const wornIds = new Set(armorWorn(progress));
  const today = meeknessFor();

  return (
    <div className="space-y-8">
      <section>
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">1 Peter 3:15</p>
        <h1 className="mt-3 max-w-prose font-serif text-4xl leading-tight font-medium text-balance sm:text-5xl">
          Always be ready to give a defense, with meekness and fear.
        </h1>
        <p className="mt-4 max-w-prose leading-relaxed text-muted">
          The person across from you is a neighbor, not the enemy. One true sentence. Then be quiet.
        </p>
      </section>

      <section className="rounded-xl border border-accent bg-surface px-4 py-5">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">Today · {today.item.day}</p>
        <h2 className="mt-2 font-serif text-3xl leading-tight">{today.item.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {word.ref}. {word.line}
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Link
            to="/questions/$slug"
            params={{ slug: today.item.slug }}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-4 text-sm font-medium text-on-accent"
          >
            Open the question
          </Link>
          {today.item.pieceId ? (
            <Link
              to="/armor"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-4 text-sm"
            >
              Put on {today.item.piece}
            </Link>
          ) : (
            <Link
              to="/practice"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-4 text-sm"
            >
              Pray a name
            </Link>
          )}
        </div>
        <Link to="/armor" className="mt-4 flex min-h-11 items-center gap-3 text-sm text-muted">
          <span className="flex gap-1" aria-hidden="true">
            {armorPieces.map((piece) => (
              <span
                key={piece.id}
                className={"size-2 rounded-full " + (wornIds.has(piece.id) ? "bg-accent" : "bg-line")}
              />
            ))}
          </span>
          {wornIds.size} of 6 on today
        </Link>
      </section>

      <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
        {[
          ["Meekness", "Strength on a leash"],
          ["Fear of the Lord", "People are not the threat"],
          ["Good conscience", "Live what you defend"],
          ["No reviling", "Bless when they defame"],
        ].map(([title, line]) => (
          <div key={title} className="bg-bg px-3 py-4">
            <p className="font-serif text-xl leading-tight">{title}</p>
            <p className="mt-1 text-sm text-muted">{line}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="font-serif text-3xl">Where to go</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {doors.map((door) => {
            const Icon = door.icon;
            return (
              <Link
                key={door.to}
                to={door.to}
                className="flex min-h-28 flex-col justify-between rounded-xl border border-line bg-surface p-4"
              >
                <Icon className="size-5 text-accent" strokeWidth={1.75} />
                <span className="mt-4 flex items-end justify-between gap-2">
                  <span className="font-serif text-2xl leading-tight">{door.title}</span>
                  <ArrowRight className="mb-1 size-4 shrink-0 text-muted" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <details className="group border-t border-line pt-4">
        <summary className="flex min-h-11 items-center justify-between gap-3">
          <span className="font-medium">The rest of this week</span>
          <span className="text-sm text-muted group-open:hidden">Show</span>
          <span className="hidden text-sm text-muted group-open:inline">Hide</span>
        </summary>
        <p className="mt-2 text-sm text-muted">It repeats. A missed day is not a score.</p>
        <ol className="mt-3 space-y-2 text-sm">
          {meeknessWeek.map((item, index) => (
            <li key={item.day}>
              <Link
                to="/questions/$slug"
                params={{ slug: item.slug }}
                className={
                  "inline-flex min-h-11 items-center " + (index === today.index ? "text-fg" : "text-muted")
                }
              >
                {item.day}. {item.title}
              </Link>
            </li>
          ))}
        </ol>
      </details>

      <section className="max-w-prose">
        <h2 className="font-serif text-3xl">A covenant for the mouth</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
          <li>We will not mock Muhammad, the Qur’an, or Muslim people.</li>
          <li>We will not hide what Scripture says to keep a false peace.</li>
          <li>We will steelman a view before we answer it.</li>
          <li>We would rather lose an argument than lose a person.</li>
          <li>We will not use “Allah is a moon god,” collective blame, or slurs. Those are not defenses.</li>
          <li>The prepared answers live on this device. None of them replaces prayer.</li>
        </ul>
      </section>

      <details className="group max-w-prose border-t border-line pt-4">
        <summary className="flex min-h-11 items-center justify-between gap-3">
          <span className="font-medium">Read 1 Peter 3:13–17</span>
          <span className="text-sm text-muted group-open:hidden">Show</span>
          <span className="hidden text-sm text-muted group-open:inline">Hide</span>
        </summary>
        <div className="mt-3 space-y-3 font-serif text-xl leading-snug">
          {charge.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">1 Peter 3:13–17, New King James Version.</p>
      </details>
    </div>
  );
}