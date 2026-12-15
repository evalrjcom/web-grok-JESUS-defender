import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Scale, Footprints, MessageCircle } from "lucide-react";
import { dailyWord } from "@/data/daily";
import { meeknessFor, meeknessWeek } from "@/data/week";
import { values } from "@/data/values";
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
    title: "Put on the armor",
    body: "Truth, righteousness, peace, faith, salvation, the word — and prayer. Not a costume. A way to stand.",
  },
  {
    to: "/questions",
    icon: MessageCircle,
    title: "Hard questions",
    body: "Islam, the cross, suffering, other paths, and the moral charges. Steelman first. One reason. Then quiet.",
  },
  {
    to: "/fallacies",
    icon: Scale,
    title: "Spot the fallacy",
    body: "Name the bad move, including the ones Christians make. Logic is a servant, not a club.",
  },
  {
    to: "/practice",
    icon: Footprints,
    title: "Walk it out",
    body: "A shape for real conversations: lunch, the crucifixion, a wound, the doorstep, a grave.",
  },
] as const;

function Home() {
  const word = dailyWord();
  const progress = useProgress();
  const worn = armorWorn(progress).length;
  const today = meeknessFor();

  return (
    <div className="space-y-10">
      <section>
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">1 Peter 3:15</p>
        <h1 className="mt-3 max-w-prose font-serif text-4xl leading-tight font-medium text-balance sm:text-5xl">
          Always be ready to give a defense, with meekness and fear.
        </h1>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
          A reason for the hope that is in you. Not a sneer. Not a panic. Christ sanctified in the heart first,
          then a gentle answer for anyone who asks — Muslim neighbor, skeptic, family, stranger.
        </p>
      </section>

      <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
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

      <section className="border-y border-line py-5">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">People are not the enemy</p>
        <p className="mt-2 max-w-prose leading-relaxed">
          “We wrestle not against flesh and blood.” Muslims, atheists, family who argue — they are neighbors,
          made in God’s image. The armor is for standing in an evil day, not for crushing a person. Lies are
          the target. The person is someone Christ told you to love.
        </p>
        <p className="mt-3 text-sm text-muted">{word.ref}. {word.line}</p>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="font-serif text-3xl">If you only have five minutes</h2>
          <Link to="/armor" className="text-sm text-accent">
            {worn}/6 on
          </Link>
        </div>
        <ol className="space-y-3">
          <li className="flex gap-3">
            <span className="font-serif text-2xl text-accent">1</span>
            <p>Pray, then put on truth and the helmet. You are not your last argument.</p>
          </li>
          <li className="flex gap-3">
            <span className="font-serif text-2xl text-accent">2</span>
            <p>Open the question you most fear. Read “say this first” and the question to ask them. Stop there.</p>
          </li>
          <li className="flex gap-3">
            <span className="font-serif text-2xl text-accent">3</span>
            <p>Check your own sentence for a fallacy before you check theirs.</p>
          </li>
        </ol>
      </section>

      <section>
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">This day</p>
        <h2 className="mt-2 font-serif text-3xl">A week of meekness</h2>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
          One piece, one question, then it repeats. A missed day is not a score.
        </p>
        <div className="mt-4 rounded-xl border border-line bg-surface px-4 py-4">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">{today.item.day}</p>
          <p className="mt-2 font-serif text-2xl leading-tight">{today.item.title}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            <Link
              to="/questions/$slug"
              params={{ slug: today.item.slug }}
              className="inline-flex min-h-11 items-center text-sm text-accent"
            >
              Open the question
            </Link>
            {today.item.pieceId ? (
              <Link to="/armor" className="inline-flex min-h-11 items-center text-sm text-accent">
                Put on {today.item.piece}
              </Link>
            ) : (
              <Link to="/practice" className="inline-flex min-h-11 items-center text-sm text-accent">
                Pray a name
              </Link>
            )}
          </div>
        </div>
        <ol className="mt-4 space-y-2 text-sm">
          {meeknessWeek.map((item, index) => (
            <li key={item.day} className={index === today.index ? "text-fg" : "text-muted"}>
              {item.day}. {item.title}
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-3">
        {doors.map((door) => {
          const Icon = door.icon;
          return (
            <Link
              key={door.to}
              to={door.to}
              className="flex min-h-11 items-start gap-3 rounded-xl border border-line bg-surface px-4 py-4"
            >
              <Icon className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.75} />
              <span>
                <span className="block font-serif text-2xl leading-tight">{door.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{door.body}</span>
              </span>
              <ArrowRight className="mt-1 size-4 shrink-0 text-muted" />
            </Link>
          );
        })}
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-serif text-3xl">What God is like</h2>
          <Link to="/values" className="text-sm text-accent">
            All six
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {values.slice(0, 3).map((value) => (
            <Link key={value.id} to="/values" className="rounded-xl border border-line px-4 py-4">
              <p className="font-serif text-2xl">{value.name}</p>
              <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted">{value.commend}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-prose space-y-3">
        <h2 className="font-serif text-3xl">A covenant for the mouth</h2>
        <ul className="space-y-2 text-sm leading-relaxed text-muted">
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
