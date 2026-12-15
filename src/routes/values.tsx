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
      <ul className="space-y-8">
        {values.map((value) => (
          <li key={value.id} className="border-t border-line pt-6">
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
