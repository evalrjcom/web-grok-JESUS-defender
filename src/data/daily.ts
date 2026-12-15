export const dailyWords = [
  {
    ref: "1 Peter 3:15",
    line: "Sanctify Christ as Lord in your heart before you sanctify your argument.",
  },
  {
    ref: "Ephesians 6:12",
    line: "You are not wrestling the person across the table. Remember that before you speak.",
  },
  {
    ref: "2 Timothy 2:24",
    line: "The Lord’s servant must not strive. If you need the last word, you are not ready.",
  },
  {
    ref: "Colossians 4:6",
    line: "Grace first, salt second. Speech that is only salt burns the hearer and the witness.",
  },
  {
    ref: "Proverbs 15:1",
    line: "A soft answer is not a weak answer. It is an answer that can still be heard.",
  },
  {
    ref: "James 1:19",
    line: "Be swift to hear. Most bad defenses are speeches that started too early.",
  },
  {
    ref: "Matthew 5:44",
    line: "Love the enemy and pray for the one who opposes you. Start with their name.",
  },
];

export function dailyWord(date = new Date()) {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const day = Math.floor((today - start) / 86400000);
  return dailyWords[((day % dailyWords.length) + dailyWords.length) % dailyWords.length];
}
