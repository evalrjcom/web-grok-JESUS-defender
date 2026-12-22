import { createFileRoute } from "@tanstack/react-router";
import { Check, Crown, Footprints, ScrollText, Shield, ShieldCheck, Sword } from "lucide-react";
import { armorPassage, armorPieces, standingPrayer } from "@/data/armor";
import { PageHeader } from "@/components/page-header";
import { PrayerNames } from "@/components/prayer-names";
import { Scripture } from "@/components/scripture";
import { armorWorn, toggleArmor, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/armor")({
  component: ArmorPage,
});

const icons = {
  truth: ScrollText,
  righteousness: Shield,
  peace: Footprints,
  faith: ShieldCheck,
  salvation: Crown,
  word: Sword,
} as const;

function ArmorPage() {
  const progress = useProgress();
  const worn = new Set(armorWorn(progress));
  const ready = worn.size === armorPieces.length;

  return (
    <div>
      <PageHeader
        kicker="Ephesians 6"
        title="Put on the whole armor."
        lede="Be strong in the Lord, not in your comeback. This is a daily putting-on, kept only on this device. People are not the enemy you are dressing to fight."
      />

      <Scripture
        refText="Ephesians 6:12 (KJV)"
        text="For we wrestle not against flesh and blood, but against principalities, against powers, against the rulers of the darkness of this world, against spiritual wickedness in high places."
      />

      <div className="mt-4 flex items-center gap-3">
        <span className="flex gap-1" aria-hidden="true">
          {armorPieces.map((piece) => (
            <span
              key={piece.id}
              className={"h-1.5 w-6 rounded-full " + (worn.has(piece.id) ? "bg-accent" : "bg-line")}
            />
          ))}
        </span>
        <p className="text-sm text-muted tabular-nums">
          {worn.size} of {armorPieces.length} today
        </p>
      </div>

      <ul className="mt-6 space-y-3">
        {armorPieces.map((piece) => {
          const Icon = icons[piece.id as keyof typeof icons];
          const on = worn.has(piece.id);
          return (
            <li key={piece.id} className="rounded-xl border border-line bg-surface">
              <div className="flex items-stretch">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleArmor(piece.id)}
                  className="flex min-h-16 min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left"
                >
                  <Icon className="size-5 shrink-0 text-accent" strokeWidth={1.75} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-2xl leading-tight">
                      {piece.piece} of {piece.name.toLowerCase()}
                    </span>
                    <span className="text-sm text-muted">{piece.reference}</span>
                  </span>
                  <span
                    className={
                      "flex size-8 shrink-0 items-center justify-center rounded-full border tone " +
                      (on ? "scale-100 border-accent bg-accent text-on-accent" : "scale-90 border-line text-transparent")
                    }
                  >
                    <Check className="size-4" strokeWidth={2} />
                  </span>
                </button>
              </div>
              <details className="group border-t border-line">
                <summary className="flex min-h-11 items-center justify-between px-4 text-sm text-muted">
                  <span>How to wear it</span>
                  <span className="group-open:hidden">Show</span>
                  <span className="hidden group-open:inline">Hide</span>
                </summary>
                <div className="space-y-3 px-4 pb-4 text-sm leading-relaxed">
                  <p className="font-serif text-lg leading-snug text-fg italic">{piece.verse}</p>
                  <p>{piece.means}</p>
                  <p className="text-muted">{piece.notThis}</p>
                  <ul className="space-y-2">
                    {piece.putOn.map((step) => (
                      <li key={step} className="border-l border-line pl-3">
                        {step}
                      </li>
                    ))}
                  </ul>
                  <p className="text-accent">{piece.kindness}</p>
                </div>
              </details>
            </li>
          );
        })}
      </ul>

      <section className={"mt-6 rounded-xl border px-4 py-4 " + (ready ? "border-accent" : "border-line")}>
        <h2 className="font-serif text-2xl">Praying always</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Verse 18 is not a seventh decoration. It is how the armor is worn. Pray for the person you fear
          talking to, by name, before you talk about them.
        </p>
        <PrayerNames />
        {ready ? <p className="mt-4 font-serif text-xl leading-snug">{standingPrayer}</p> : null}
      </section>

      <details className="group mt-8 border-t border-line pt-4">
        <summary className="flex min-h-11 items-center justify-between">
          <span>Read Ephesians 6:10–18</span>
          <span className="text-sm text-muted">KJV</span>
        </summary>
        <div className="mt-3 space-y-3 font-serif text-lg leading-relaxed">
          {armorPassage.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </details>
    </div>
  );
}
