import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { meeknessFor } from "@/data/week";
import { categories } from "@/data/types";
import { getQuestion, questionMatches, questions } from "@/data/questions";
import { toggleSaved, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/questions/")({
  component: QuestionsPage,
});

function QuestionsPage() {
  const progress = useProgress();
  const today = meeknessFor();
  const todayQuestion = getQuestion(today.item.slug);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [onlySaved, setOnlySaved] = useState(false);

  const visible = useMemo(() => {
    return questions.filter((question) => {
      if (category !== "All" && question.category !== category) return false;
      if (onlySaved && !progress.saved.includes(question.slug)) return false;
      return questionMatches(question, query);
    });
  }, [category, onlySaved, progress.saved, query]);
  const showToday = Boolean(todayQuestion) && category === "All" && !onlySaved && query.trim() === "";
  const listed = showToday ? visible.filter((question) => question.slug !== todayQuestion?.slug) : visible;

  return (
    <div>
      <PageHeader
        kicker="A reason"
        title="Questions worth a meek answer."
        lede="Each one states the objection fairly, names common ground, gives a reason, and tells you what not to say. Start with the fear you actually have."
      />

      <div className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface px-3">
        <Search className="size-4 shrink-0 text-muted" />
        <label htmlFor="question-search" className="sr-only">
          Search questions
        </label>
        <input
          id="question-search"
          value={query}
          onChange={(event) => setQuery(event.target.value.slice(0, 80))}
          placeholder="Search: crucifixion, hell, grace…"
          autoComplete="off"
          autoCorrect="off"
          enterKeyHint="search"
          className="min-w-0 flex-1 bg-transparent py-3 text-base placeholder:text-muted"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="flex size-11 items-center justify-center text-muted"
          >
            <X className="size-4" />
          </button>
        ) : null}
      </div>
      {query.trim().length > 0 && !query.trim().split(/\s+/).some((word) => word.length > 1) ? (
        <p className="mt-2 text-sm text-muted">Type at least two letters.</p>
      ) : null}

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {["All", ...categories].map((item) => {
          const on = category === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={on}
              className={
                "shrink-0 rounded-full border px-3 py-2 text-sm tone " +
                (on ? "border-accent bg-accent text-on-accent" : "border-line text-muted")
              }
            >
              {item}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setOnlySaved((value) => !value)}
          aria-pressed={onlySaved}
          className={
            "shrink-0 rounded-full border px-3 py-2 text-sm tone " +
            (onlySaved ? "border-accent bg-accent text-on-accent" : "border-line text-muted")
          }
        >
          Saved
        </button>
      </div>

      <p className="mt-4 text-sm text-muted tabular-nums">
        {visible.length} of {questions.length}
      </p>

      {todayQuestion && category === "All" && !onlySaved && query.trim() === "" ? (
        <Link
          to="/questions/$slug"
          params={{ slug: todayQuestion.slug }}
          className="mt-3 block rounded-xl border border-accent bg-surface px-4 py-4"
        >
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">Today</p>
          <h2 className="mt-1 font-serif text-2xl leading-tight">{todayQuestion.title}</h2>
        </Link>
      ) : null}

      <ul key={`${category}-${onlySaved}-${query}`} className="rise-in mt-3 space-y-3">
        {listed.map((question) => {
          const saved = progress.saved.includes(question.slug);
          return (
            <li key={question.slug} className="rounded-xl border border-line">
              <div className="flex items-start gap-2 px-4 py-4">
                <Link to="/questions/$slug" params={{ slug: question.slug }} className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-widest text-accent uppercase">
                    {question.category}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl leading-tight">{question.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{question.heardAs}</p>
                </Link>
                <button
                  type="button"
                  aria-pressed={saved}
                  aria-label={saved ? "Remove saved question" : "Save question"}
                  onClick={() => toggleSaved(question.slug)}
                  className={"mt-1 flex size-11 items-center justify-center tone " + (saved ? "text-accent" : "text-muted")}
                >
                  <Bookmark className="size-5" fill={saved ? "currentColor" : "none"} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {visible.length === 0 ? (
        <p className="mt-8 text-muted">Nothing matches. Try a plainer word, or clear the saved filter.</p>
      ) : null}
    </div>
  );
}
