export const meeknessWeek = [
  {
    day: "Truth",
    pieceId: "truth",
    piece: "truth",
    slug: "is-jesus-only-a-prophet",
    title: "Is Jesus only a prophet?",
  },
  {
    day: "Righteousness",
    pieceId: "righteousness",
    piece: "righteousness",
    slug: "trinity-and-tawhid",
    title: "Isn’t the Trinity three gods?",
  },
  {
    day: "Peace",
    pieceId: "peace",
    piece: "peace",
    slug: "was-jesus-crucified",
    title: "Was Jesus really crucified?",
  },
  {
    day: "Faith",
    pieceId: "faith",
    piece: "faith",
    slug: "problem-of-evil",
    title: "If God is good, why is there so much suffering?",
  },
  {
    day: "Salvation",
    pieceId: "salvation",
    piece: "salvation",
    slug: "deeds-or-grace",
    title: "Are we accepted by faith or by deeds?",
  },
  {
    day: "The word",
    pieceId: "word",
    piece: "the word",
    slug: "is-the-bible-corrupted",
    title: "Has the Bible been corrupted?",
  },
  {
    day: "Prayer",
    pieceId: null,
    piece: "prayer",
    slug: "did-jesus-rise",
    title: "Did Jesus really rise from the dead?",
  },
] as const;

export function meeknessFor(date = new Date()) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const today = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const day = Math.floor((today - start) / 86400000);
  const index = ((day % meeknessWeek.length) + meeknessWeek.length) % meeknessWeek.length;
  return { index, item: meeknessWeek[index] ?? meeknessWeek[0] };
}
