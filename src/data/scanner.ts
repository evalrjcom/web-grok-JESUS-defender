export type ScanHit = {
  fallacyId: string;
  note: string;
  severity: "pattern" | "posture";
};

const MAX_SCAN = 2000;

const rules: { test: RegExp; fallacyId: string; note: string; severity: ScanHit["severity"] }[] = [
  {
    // No trailing \b on the last stem: a word boundary there missed the full slur after a short prefix.
    test: /\b(moon god|all muslims are terrorists|all muslims are animals|you people are animals|ragheads?|towel\s?heads?|go back to your country|sand\s*nigg\w*)/i,
    fallacyId: "hasty-generalization",
    note: "This fails meekness before it fails logic. It lumps persons into a slur or a cartoon. Delete it. People are neighbors. A slur is not a defense of Jesus.",
    severity: "posture",
  },
  {
    // "dumb" was dropped: it flagged ordinary lines ("a dumb question") that are not an attack on a person.
    test: /\b(idiot|stupid|moron|brainwashed|sheeple|retarded)\b/i,
    fallacyId: "ad-hominem",
    note: "The sentence attacks a mind instead of a claim. If this was said to you, you are not free to return it.",
    severity: "pattern",
  },
  {
    test: /\b(all (christians|muslims|jews|atheists|religious people)|you people always|those people always)\b/i,
    fallacyId: "hasty-generalization",
    note: "“All” and “always” usually outrun the evidence. Speak about this person, this text, this act.",
    severity: "pattern",
  },
  {
    test: /\b(everyone knows|everybody knows|no (intelligent|rational) person|the whole world agrees)\b/i,
    fallacyId: "bandwagon",
    note: "A crowd is being asked to do the work of a reason.",
    severity: "pattern",
  },
  {
    // "born again" is ordinary Christian speech, not a genetic fallacy. The lookahead leaves that phrase alone.
    test: /\b(you only believe|raised (christian|muslim|that way)|because you were born(?! again)|because your parents)\b/i,
    fallacyId: "genetic",
    note: "Origin is being used as if it settled truth. Ask whether the claim stands even after the biography is granted.",
    severity: "pattern",
  },
  {
    test: /\b(what about the crusades|your priests|look at your own|you did it too|cleaner than thou)\b/i,
    fallacyId: "tu-quoque",
    note: "If failure is being used to dodge the question, that is tu quoque. If it is a real wound, answer the history briefly and do not hide. Then return to what was asked.",
    severity: "pattern",
  },
  {
    // "or you open John" is a choice of books, not a trap. Flag only a fork that condemns the person.
    test: /\beither you\b[\s\S]{0,160}\bor you\s+(?:are|have|must|don'?t|cannot|can'?t|will|reject|hate|deny)\b/i,
    fallacyId: "false-dilemma",
    note: "“Either you … or” may be hiding another door. Check before you accept the fork.",
    severity: "pattern",
  },
  {
    // "no true" alone matched "no true peace". Keep it to the group-redefinition shape.
    test: /\b(no true (christian|muslim|believer|scotsman)|true muslim would never|true believer never)\b/i,
    fallacyId: "no-true-scotsman",
    note: "The group is being redefined so a counterexample cannot count. Ask how the group was defined in the first place.",
    severity: "pattern",
  },
  {
    test: /\b((bible|qur['’]?an|quran|koran) is true because)\b/i,
    fallacyId: "circular",
    note: "A book’s claim about itself can be the start of trust, but as the only reason it leaves the other person outside the circle. Bring public reasons too.",
    severity: "pattern",
  },
  {
    test: /\b(god had a (baby|wife)|literally (had|has) a son|sexual relation with mary)\b/i,
    fallacyId: "equivocation",
    note: "“Son” may have slid into a biological sense Christians also deny. Define the word before you swing it.",
    severity: "pattern",
  },
  {
    test: /\b(who (created|made) god)\b/i,
    fallacyId: "category-error",
    note: "This treats the Creator as one more created thing. The claim may still be questioned. It cannot be closed by that assumption.",
    severity: "pattern",
  },
  {
    test: /\b(makes me (angry|sick|uncomfortable)|feels? (wrong|true|offensive) so)\b/i,
    fallacyId: "emotion",
    note: "A real feeling showed up. Honor it, and do not let it be the referee.",
    severity: "pattern",
  },
  {
    test: /\b(scientist (proved|says)|my (imam|pastor|priest|sheikh) said so that settles|einstein proved)\b/i,
    fallacyId: "false-authority",
    note: "A title is being asked to finish a question it may not even be about. Ask what was actually shown.",
    severity: "pattern",
  },
  {
    test: /\b(people back then|primitive people|in this day and age we know better)\b/i,
    fallacyId: "chronological-snobbery",
    note: "The calendar is being used as a referee. First-century people knew corpses stay dead.",
    severity: "pattern",
  },
];

export function scanLine(input: string): ScanHit[] {
  // Callers can hand this a number or null from a bad paste. trim() would throw.
  const text = (typeof input === "string" ? input : "").trim().slice(0, MAX_SCAN);
  if (text.length < 12) return [];
  const hits: ScanHit[] = [];
  const seen = new Set<string>();
  for (const rule of rules) {
    if (seen.has(rule.fallacyId)) continue;
    // A future /g flag would skip the next sentence via lastIndex. Reset it every time.
    rule.test.lastIndex = 0;
    if (!rule.test.test(text)) continue;
    seen.add(rule.fallacyId);
    hits.push({ fallacyId: rule.fallacyId, note: rule.note, severity: rule.severity });
    if (hits.length >= 5) break;
  }
  return hits;
}
