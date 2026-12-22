import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Scripture } from "@/components/scripture";
import { values } from "@/data/values";

export const Route = createFileRoute("/values")({
  component: ValuesPage,
});

function ValuesPage() {
  return (
    <div>
      <PageHeader
        kicker="The God we defend"
        title="His values, shown in Jesus."
        lede="A defense that does not sound like God is not ready. Holiness, love, justice, mercy, truth, and faithfulness — commended without contempt."
      />
      <nav className="mb-6 flex gap-2 overflow-x-auto pb-1" aria-label="Values">
        {values.map((value) => (
          <a
            key={value.id}
            href={`#${value.id}`}
            className="shrink-0 rounded-full border border-line px-3 py-2 text-sm text-muted"
          >
            {value.name}
          </a>
        ))}
      </nav>
      <ul className="space-y-8">
        {values.map((value) => (
          <li key={value.id} id={value.id} className="scroll-mt-20 border-t border-line pt-6">
            <h2 className="font-serif text-4xl">{value.name}</h2>
            <p className="mt-3 max-w-prose leading-relaxed">{value.means}</p>
            <p className="mt-3 max-w-prose leading-relaxed text-muted">{value.inJesus}</p>
            <p className="mt-3 max-w-prose leading-relaxed text-accent">{value.commend}</p>
            <div className="mt-4">
              <Scripture refText={value.scripture.ref} text={value.scripture.text} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
