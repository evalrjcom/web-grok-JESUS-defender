import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Bookmark } from "lucide-react";
import { Scripture } from "@/components/scripture";
import { CopyLine, Speak } from "@/components/speak";
import { getQuestion, questions, relatedQuestions } from "@/data/questions";
import { toggleCarried, toggleSaved, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/questions/$slug")({
  component: QuestionPage,
  head: ({ params }) => {
    const question = getQuestion(params.slug);
    return {
      meta: [{ title: question ? `${question.title} — Ready Defense` : "Question — Ready Defense" }],
    };
  },
});

function QuestionPage() {
  const { slug } = Route.useParams();
  const question = getQuestion(slug);
  const progress = useProgress();

  if (!question) {
    return (
      <div>
        <h1 className="font-serif text-4xl">That question is not in the library.</h1>
        <Link to="/questions" className="mt-4 inline-flex min-h-11 items-center text-accent">
          Back to the questions
        </Link>
      </div>
    );
  }

  const saved = progress.saved.includes(question.slug);
  const carried = progress.carried.includes(question.slug);
  const related = relatedQuestions(question);
  const verse = question.scriptures[0];

  return (
    <article>
      <Link to="/questions" className="inline-flex min-h-11 items-center gap-1 text-sm text-muted">
        <ArrowLeft className="size-4" />
        All questions
      </Link>
      <p className="mt-3 text-xs font-semibold tracking-widest text-accent uppercase">{question.category}</p>
      <div className="mt-2 flex items-start justify-between gap-3">
        <h1 className="font-serif text-4xl leading-tight font-medium text-balance">{question.title}</h1>
        <button
          type="button"
          aria-pressed={saved}
          aria-label={saved ? "Remove saved question" : "Save question"}
          onClick={() => toggleSaved(question.slug)}
          className={"flex size-11 shrink-0 items-center justify-center tone " + (saved ? "text-accent" : "text-muted")}
        >
          <Bookmark className="size-5" fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <section id="say" className="mt-5 scroll-mt-20 rounded-xl border border-line bg-surface px-4 py-4">
        <h2 className="text-xs font-semibold tracking-widest text-accent uppercase">Say this first</h2>
        <p className="mt-2 font-serif text-2xl leading-snug">{question.sayFirst}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Speak text={question.sayFirst} label="Hear this line" />
          <CopyLine text={question.sayFirst} />
        </div>
      </section>

      <section id="ask" className="mt-3 scroll-mt-20 rounded-xl border border-accent px-4 py-4">
        <h2 className="text-xs font-semibold tracking-widest text-accent uppercase">Then ask, and wait</h2>
        <p className="mt-2 font-serif text-2xl leading-snug">{question.askThem}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Speak text={question.askThem} label="Hear the question" />
          <CopyLine text={question.askThem} />
        </div>
      </section>

      <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 text-sm" aria-label="On this answer">
        <a href="#reason" className="shrink-0 rounded-full border border-line px-3 py-2">
          The reason
        </a>
        {verse ? (
          <a href="#carry" className="shrink-0 rounded-full border border-line px-3 py-2">
            A verse
          </a>
        ) : null}
        <a href="#unsaid" className="shrink-0 rounded-full border border-line px-3 py-2">
          Leave unsaid
        </a>
      </nav>

      <figure className="mt-6 rounded-xl border border-line px-4 py-4">
        <figcaption className="text-xs font-semibold tracking-widest text-muted uppercase">How it is often said</figcaption>
        <blockquote className="mt-2 font-serif text-2xl leading-snug">{question.heardAs}</blockquote>
      </figure>

      <section className="mt-8 max-w-prose">
        <h2 className="font-serif text-2xl">What they often mean</h2>
        <p className="mt-2 leading-relaxed text-muted">{question.means}</p>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl">Common ground</h2>
        <ul className="mt-3 space-y-2">
          {question.commonGround.map((item) => (
            <li key={item} className="border-l border-line pl-3 leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div id="reason" className="scroll-mt-20">
      {question.answer.map((section) => (
        <section key={section.heading} className="mt-8 max-w-prose">
          <h2 className="font-serif text-2xl">{section.heading}</h2>
          <div className="mt-2 space-y-3 leading-relaxed">
            {section.paragraphs.map((paragraph, index) => (
              <p key={`${section.heading}-${index}`}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}
      </div>

      <section className="mt-8 space-y-4">
        <h2 className="font-serif text-2xl">Scripture</h2>
        {question.scriptures.map((item) => (
          <Scripture key={item.ref} refText={item.ref} text={item.text} />
        ))}
      </section>

      {verse ? (
        <section id="carry" className="mt-8 scroll-mt-20 rounded-xl border border-line px-4 py-4">
          <h2 className="font-serif text-2xl">The verse to carry</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {verse.ref}. Say it until you no longer need the screen. Then mark it.
          </p>
          <button
            type="button"
            aria-pressed={carried}
            onClick={() => toggleCarried(question.slug)}
            className={
              "mt-3 min-h-11 rounded-full border px-4 text-sm tone " +
              (carried ? "border-accent bg-accent text-on-accent" : "border-line")
            }
          >
            {carried ? "I can say this" : "I can’t say this yet"}
          </button>
        </section>
      ) : null}

      <section id="unsaid" className="mt-8 scroll-mt-20 grid gap-4 sm:grid-cols-2">
        <div>
          <h2 className="font-serif text-2xl">Fallacies to avoid</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            {question.avoid.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-2xl">Leave this unsaid</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            {question.doNotSay.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-serif text-2xl">Nearby</h2>
          <ul className="mt-3 space-y-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link to="/questions/$slug" params={{ slug: item.slug }} className="inline-flex min-h-11 items-center text-accent">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="mt-10 text-sm leading-relaxed text-muted">
        A pastoral summary for conversation, not a substitute for the Scriptures. {questions.length} answers
        are in this library. If a detail is disputed, slow down rather than bluff. KJV quotations are public
        domain. The commissioning passage on the home screen is NKJV.
      </p>
    </article>
  );
}
