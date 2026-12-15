export const categories = [
  "Islam",
  "The gospel",
  "Scripture",
  "Suffering",
  "Other paths",
  "A good life",
] as const;

export type Category = (typeof categories)[number];

export type Question = {
  slug: string;
  category: Category;
  title: string;
  heardAs: string;
  sayFirst: string;
  means: string;
  commonGround: string[];
  answer: { heading: string; paragraphs: string[] }[];
  scriptures: { ref: string; text: string }[];
  askThem: string;
  avoid: string[];
  doNotSay: string[];
  related: string[];
  tags: string[];
};

export type ArmorPiece = {
  id: string;
  name: string;
  piece: string;
  reference: string;
  verse: string;
  means: string;
  notThis: string;
  putOn: string[];
  kindness: string;
};

export type Fallacy = {
  id: string;
  name: string;
  short: string;
  definition: string;
  why: string;
  fromOutside: string;
  fromInside: string;
  instead: string;
};

export type QuizItem = {
  id: string;
  line: string;
  speaker: string;
  choices: string[];
  answer: string;
  explain: string;
};

export type ValueOfGod = {
  id: string;
  name: string;
  means: string;
  inJesus: string;
  commend: string;
  scripture: { ref: string; text: string };
};

export type Scenario = {
  slug: string;
  title: string;
  who: string;
  theirLine: string;
  aim: string;
  steps: { title: string; body: string }[];
};
