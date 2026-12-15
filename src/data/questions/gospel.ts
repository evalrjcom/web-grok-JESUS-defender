import type { Question } from "../types";

export const gospelQuestions: Question[] = [
  {
    slug: "did-jesus-rise",
    category: "The gospel",
    title: "Did Jesus really rise from the dead?",
    heardAs: "Dead people stay dead. The resurrection is a legend that grew because his friends could not cope.",
    sayFirst:
      "You are right about the ordinary world. Dead people stay dead. That is why this claim is either the turning of history or a thing we should refuse. I do not want you to leap past your mind.",
    means:
      "The objection is often a worldview speaking: miracles do not happen, so the evidence must have another explanation. Sometimes it is grief. Sometimes it is a fair demand for witnesses.",
    commonGround: [
      "Corpses do not ordinarily leave tombs.",
      "Legends do grow, and we should ask how fast.",
      "Sincerity in the disciples is not the same thing as truth, but it rules some theories out.",
    ],
    answer: [
      {
        heading: "What even many skeptics grant",
        paragraphs: [
          "Jesus was crucified. His followers, very soon, sincerely believed they had met him alive. Paul the persecutor and James the skeptical brother became witnesses and sufferers for that claim. The preaching began in Jerusalem, where the body and the enemies were, not in a distant country centuries later. Those are public, discussable facts. The resurrection is the explanation that holds them.",
        ],
      },
      {
        heading: "The usual alternatives are thinner than they sound",
        paragraphs: [
          "A swoon does not survive Roman execution and then inspire worship. A stolen body requires despairing disciples to become fearless liars and to die for a trick they invented. Shared hallucinations do not eat fish, do not produce an empty tomb, and do not convert an enemy by a vision that then matches the others. A late legend does not fit letters written while the witnesses and the opponents were still alive, nor a creed Paul says he received.",
          "None of this is a mathematical proof. It is a historical case strong enough that you do not have to put your mind away. Faith, in the Christian sense, is trust in the person those facts present. It is not a decision to ignore them.",
        ],
      },
    ],
    scriptures: [
      { ref: "1 Corinthians 15:3–6 (KJV)", text: "Christ died for our sins according to the scriptures; And that he was buried, and that he rose again the third day … and that he was seen of Cephas, then of the twelve … After that, he was seen of above five hundred brethren at once." },
      { ref: "Romans 1:4 (KJV)", text: "Declared to be the Son of God with power, according to the spirit of holiness, by the resurrection from the dead." },
    ],
    askThem: "Which alternative do you actually hold — swoon, theft, hallucination, or legend — and can it explain the enemies who became witnesses?",
    avoid: [
      "Chronological snobbery: “Ancient people believed anything.” They knew graves. The resurrection scandalized them.",
      "Circular reasoning alone. The resurrection is one of the public reasons for trusting the Scriptures, not only a doctrine you quote from them.",
    ],
    doNotSay: [
      "“You just have to have faith, so stop asking.” That insults the person and misnames faith.",
      "Invented physical details of the resurrection body beyond what the texts say.",
    ],
    related: ["was-jesus-crucified", "can-we-trust-the-gospels", "did-paul-invent-christianity"],
    tags: ["resurrection", "easter", "hallucination", "1 corinthians 15"],
  },
  {
    slug: "did-paul-invent-christianity",
    category: "The gospel",
    title: "Didn’t Paul invent Christianity?",
    heardAs: "Jesus was a Jewish teacher. Paul turned him into a dying and rising god for gentiles.",
    sayFirst:
      "Paul is a sharp mind and an easy villain in that story. Let’s see whether the message he preached was already in the mouths of the people who walked with Jesus.",
    means:
      "The theory tries to save a Jesus someone likes — a moral rabbi — by blaming the cross and the deity claims on a later convert. It often comes from documentaries more than from Paul’s letters.",
    commonGround: [
      "Paul’s letters are real, early, and argumentative. He is not a plaster saint in his own pages.",
      "The gospel did move into gentile cities, and that caused real fights.",
      "We should distinguish Jesus’ words from later reflection, and then notice how early the reflection is.",
    ],
    answer: [
      {
        heading: "Paul says he submitted the gospel to the apostles",
        paragraphs: [
          "In Galatians he is jealous for a gospel he did not invent, and he says he laid it before the leaders in Jerusalem. He rebukes Peter. That is not the tone of a man quietly replacing the original movement. The creed he quotes in 1 Corinthians 15 — death, burial, resurrection, appearances — is a paragraph he “received,” which means it was already in circulation.",
        ],
      },
      {
        heading: "The sermons before his mission already preach the cross",
        paragraphs: [
          "Acts presents Peter preaching the death and resurrection of Jesus in Jerusalem before Paul’s journeys. Even if a person dates the Gospels later than Paul, Mark already has Jesus predicting his death, speaking of a ransom, and standing before the high priest with a claim that tears the courtroom. The moral-only Jesus has to be built by cutting those scenes out first.",
        ],
      },
    ],
    scriptures: [
      { ref: "Galatians 1:11–12 (KJV)", text: "But I certify you, brethren, that the gospel which was preached of me is not after man. For I neither received it of man, neither was I taught it, but by the revelation of Jesus Christ." },
      { ref: "1 Corinthians 15:11 (KJV)", text: "Therefore whether it were I or they, so we preach, and so ye believed." },
    ],
    askThem: "If Paul invented the cross, why does he say the other apostles preach the same thing, and why does he hand on a creed he had to receive?",
    avoid: [
      "False authority: a popular author is not a rebuttal of Galatians. Read the letter.",
      "Ad hominem against Paul — his temper, his past — as if those replaced the text.",
    ],
    doNotSay: [
      "“Paul never met Jesus, so he does not count.” Paul claims he did meet the risen Jesus, and the other apostles gave him the right hand of fellowship. Deal with that claim.",
    ],
    related: ["did-jesus-rise", "can-we-trust-the-gospels", "is-jesus-only-a-prophet"],
    tags: ["paul", "galatians", "creed", "acts"],
  },
  {
    slug: "can-we-trust-the-gospels",
    category: "Scripture",
    title: "Can we trust the Gospels?",
    heardAs: "They were written decades later by anonymous believers who wanted a legend, not a record.",
    sayFirst:
      "Decades matter, and bias matters. I do not want you to trust four books only because I love them. I want you to see what kind of documents they are.",
    means:
      "The objection assumes late anonymous myth-making with no access to witnesses. Some of that picture is a caricature of how ancient biography worked. Some of it is a fair demand: who wrote, how soon, and did they flatten the awkward parts?",
    commonGround: [
      "Every historian has a point of view. A point of view is not the same as fiction.",
      "We should prefer earlier sources to later ones.",
      "Embarrassing details are a useful test.",
    ],
    answer: [
      {
        heading: "Close, attributed, and awkwardly honest",
        paragraphs: [
          "The Gospels are ancient biographies connected, from the earliest church discussion, to apostles or their companions: Matthew, Mark with Peter’s preaching, Luke the researcher, John the witness. Even on later scholarly dates they fall within a lifetime of the events, and Luke says he drew on eyewitnesses and ministers of the word. That is not “centuries of telephone.”",
          "They keep material a propaganda office would sand down: the disciples’ dullness, Peter’s denial, women as the first witnesses in a culture that discounted them, Jesus’ family thinking he was beside himself, the cry of forsakenness. Myths usually flatter the founders. These books expose them.",
        ],
      },
      {
        heading: "Four voices are a feature",
        paragraphs: [
          "The Gospels do not read as one memorized script. They select, arrange, and emphasize. That is what witnesses do. Where they stand together — identity, cross, empty tomb, appearances — the event is hard to dissolve. Where a detail is tense, say so. Bluffing is worse than a difficulty.",
        ],
      },
    ],
    scriptures: [
      { ref: "Luke 1:1–3 (KJV)", text: "Even as they delivered them unto us, which from the beginning were eyewitnesses, and ministers of the word. It seemed good to me also … to write unto thee in order." },
      { ref: "John 21:24 (KJV)", text: "This is the disciple which testifieth of these things, and wrote these things: and we know that his testimony is true." },
    ],
    askThem: "What kind of difference would actually show you a legend — and do the Gospels look like that, or like witnesses who still remember the embarrassing parts?",
    avoid: [
      "Special pleading: demanding courtroom transcripts of Jesus while accepting far thinner sources for other ancient figures you like.",
      "Quote mining a skeptical scholar’s doubt and hiding the same scholar’s admission that Jesus existed, taught, and was crucified.",
    ],
    doNotSay: [
      "“The Gospels were written the week of the resurrection by men taking notes in Greek shorthand.” Do not invent a stricter history than we have.",
    ],
    related: ["bible-contradictions", "is-the-bible-corrupted", "did-jesus-rise"],
    tags: ["gospels", "luke", "eyewitness", "reliability"],
  },
  {
    slug: "bible-contradictions",
    category: "Scripture",
    title: "What about contradictions in the Bible?",
    heardAs: "The Bible contradicts itself on every other page. A flawed book cannot be God’s word.",
    sayFirst:
      "Bring the actual pair of verses. A pile of links is not yet a contradiction, and I do not want to wave a pious hand over a real problem. Let’s look at one.",
    means:
      "Some lists are recycled and sloppy. Some name real tensions: different numbers, different details at the tomb, Judas’ death, the hard contrast between judgment in one passage and mercy in another. The person may be testing whether you have ever noticed.",
    commonGround: [
      "God does not lie. A real, flat contradiction in what he teaches would matter.",
      "Partial reports of the same event often sound different without being false.",
      "We should not harmonize by inventing a story the text does not suggest.",
    ],
    answer: [
      {
        heading: "A method, before a list",
        paragraphs: [
          "Ask: is this a difference in detail, a difference in purpose, or a real collision in what is being taught? Witnesses name different women at the tomb because each writer emphasizes who he is following. John stays with Mary Magdalene. That is selection. The spine — empty tomb, confusion, then Jesus — is shared.",
          "Matthew says Judas hanged himself. Acts says he fell and burst open. A serious reading is that both can describe one miserable end, a hanging and a later fall. I should not pretend that sentence is the only reading ever offered, or build a faith on winning that detail. Both texts agree on the thing they are telling: a betrayer’s death and a field of blood.",
        ],
      },
      {
        heading: "What we should not claim",
        paragraphs: [
          "Copies differ in small ways. A few passages are disputed. Christians who say “there is not a single difference anywhere” are setting their friend up to feel betrayed by a footnote. The doctrines of Christ’s person, death, and resurrection do not depend on the lines printed in brackets.",
          "If you do not know, say so, and go look. A faith that survives questions is stronger than a faith that panics at them.",
        ],
      },
    ],
    scriptures: [
      { ref: "John 10:35 (KJV)", text: "The scripture cannot be broken." },
      { ref: "2 Timothy 3:16 (KJV)", text: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness." },
    ],
    askThem: "Can we take your strongest pair of passages, read both in full, and see whether they collide or whether each is telling part of the same thing?",
    avoid: [
      "Special pleading: “difficulties in my book are always context; difficulties in yours are always fatal.”",
      "Straw man lists. Do not deny a tension you have not opened.",
    ],
    doNotSay: [
      "“There are absolutely no difficulties, and if you see one you are rebellious.” That is fear, not truth.",
    ],
    related: ["can-we-trust-the-gospels", "is-the-bible-corrupted", "old-testament-violence"],
    tags: ["contradictions", "judas", "tomb", "variants"],
  },
  {
    slug: "isaiah-53-and-israel",
    category: "Scripture",
    title: "Why don’t Jewish people receive Jesus as Messiah?",
    heardAs: "Isaiah 53 is about Israel, not Jesus. Christians took our Scriptures and aimed them at your doctrine.",
    sayFirst:
      "I do not want to speak as if Jewish readers have not read their own book. Many have, carefully. And gentile Christians are warned not to boast against the branches.",
    means:
      "A common and serious Jewish reading takes the servant of Isaiah as Israel, or as a righteous remnant, suffering among the nations. Christians who do not know that reading sound careless. The disagreement is a reading of Israel’s own prophets, and it must be carried without contempt.",
    commonGround: [
      "The Scriptures of Israel are a gift, not a prop Christians invented.",
      "The Messiah was to come from Israel, in David’s line.",
      "Arrogance toward Jewish people is a sin, not a strategy. Romans 11 says plainly: do not boast.",
    ],
    answer: [
      {
        heading: "Hear the corporate reading, then look at the servant",
        paragraphs: [
          "Israel is called the Lord’s servant earlier in Isaiah, and Israel suffers among the nations. That background is real. In chapter 53 the servant is righteous, silent before shearers, wounded for others’ transgressions, assigned a grave with the wicked and with the rich, and by his knowledge he makes many righteous. The same book also charges Israel with rebellion. A servant who is himself in need of redemption does not easily wear all of those lines.",
          "The earliest Christians, themselves Israelites, read the passage of Jesus. Philip does so on the road with the Ethiopian, from Isaiah 53. Peter says, “Who his own self bare our sins in his own body on the tree.” This is not a medieval overlay. It is a first-century Jewish reading of a Jewish text, centered on a Jewish Messiah.",
        ],
      },
      {
        heading: "How to speak",
        paragraphs: [
          "Do not talk as if Jewish people are a sermon illustration for hardness. Paul would rather be accursed for their sake, and he says they are beloved for the fathers’ sake. Pray. Read Isaiah with a Jewish friend if you are given that honor. Argue the text. Refuse every slur, every conspiracy, every joke. Those are not zeal for the Messiah. They are a denial of him.",
        ],
      },
    ],
    scriptures: [
      { ref: "Isaiah 53:5 (KJV)", text: "But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed." },
      { ref: "Romans 11:18 (KJV)", text: "Boast not against the branches. But if thou boast, thou bearest not the root, but the root thee." },
    ],
    askThem: "In Isaiah 53, who is the righteous one who bears others’ sins — a nation the same chapter’s book calls rebellious, or a servant who stands in its place?",
    avoid: [
      "Straw man: pretending no informed Jew has a servant-as-Israel reading. They do. Answer it.",
      "Ad hominem and worse: ethnic contempt dressed up as evangelism.",
    ],
    doNotSay: [
      "“The Jews killed Jesus, so they are cursed.” Gentile soldiers killed him, Jewish leaders handed him over, and the theological truth is sharper than ethnicity: our sins held him there. The New Testament does not license hatred of a people.",
    ],
    related: ["is-jesus-only-a-prophet", "why-the-cross", "old-testament-violence"],
    tags: ["isaiah 53", "judaism", "messiah", "romans 11"],
  },
  {
    slug: "does-science-disprove-the-bible",
    category: "Scripture",
    title: "Doesn’t science disprove the Bible?",
    heardAs: "Genesis is a myth. Biology and physics have retired God. Serious people do not bring a Bible into the real world.",
    sayFirst:
      "I am not your physics professor, and I will not pretend to be. The gospel does not ask you to hate the created world. It asks you to receive the God who made it, and the Son who rose inside it.",
    means:
      "Often “science” here means a philosophy: the physical world is all there is, so a resurrection or a Creator is ruled out before the evidence about Jesus is heard. Sometimes it means a real conflict with a timeline of Genesis the person was handed as if it were the gospel itself.",
    commonGround: [
      "The world is ordered and worth studying.",
      "Christians have been wrong when they tied the faith to a bad reading of nature.",
      "Honesty about what a text is for is a virtue.",
    ],
    answer: [
      {
        heading: "Separate the gospel from a timeline war",
        paragraphs: [
          "Christians disagree about the days of Genesis. That debate is allowed. It is not the message by which you are saved. Do not make a young-earth chart, or an old-earth chart, into the door of the kingdom. The door is Christ. If you have a conviction about Genesis 1, hold it with humility and do not despise a brother who reads it differently.",
        ],
      },
      {
        heading: "Method is not a worldview",
        paragraphs: [
          "Science studies regular causes inside creation. It does not, by its method, announce that nothing exists beyond those causes. A physicist can measure a world God sustains. When someone says science has disproved God, ask which experiment did that. Often the sentence is a philosophy wearing a lab coat — a false authority, or a category error.",
          "The resurrection is a historical claim about a dated weekend, not a claim that chemistry has no laws. The laws describe the ordinary. A God who made the ordinary is not trapped in it. You still test the witnesses.",
        ],
      },
    ],
    scriptures: [
      { ref: "Psalm 19:1 (KJV)", text: "The heavens declare the glory of God; and the firmament sheweth his handywork." },
      { ref: "John 1:3 (KJV)", text: "All things were made by him; and without him was not any thing made that was made." },
    ],
    askThem: "Are you asking me to deny that the world is orderly, or are you asking whether an orderly world can be a creation — and whether Jesus rose in it?",
    avoid: [
      "False dilemma: “Scripture or science,” as if the God of truth owned only one of them.",
      "Chronological snobbery, and its mirror: mocking scientists, or mocking believers who are not scientists.",
    ],
    doNotSay: [
      "A lecture of half-remembered physics. If you do not know, say so. Offer Jesus, who does not require you to bluff a laboratory.",
    ],
    related: ["did-jesus-rise", "problem-of-evil", "can-we-trust-the-gospels"],
    tags: ["science", "genesis", "creation", "miracles"],
  },
];
