import type { Question } from "../types";

export const sufferingQuestions: Question[] = [
  {
    slug: "problem-of-evil",
    category: "Suffering",
    title: "If God is good, why is there so much suffering?",
    heardAs: "A good God would stop this. A strong God could. He does not. So he is not both, or he is not there.",
    sayFirst:
      "I am not going to explain your pain away. If this is about a real loss, I would rather sit with you than win a syllogism. If you still want the question, I will not hide from it.",
    means:
      "This is the oldest and heaviest objection. Sometimes it is a philosophy class. Often it is a wound with a logical shape. Job’s friends brought arguments to a grave and God was angry with them.",
    commonGround: [
      "Suffering is not “fine.” The Bible is full of lament, not slogans.",
      "A God who does not care would not be the God of the Scriptures.",
      "Cheap answers insult the sufferer.",
    ],
    answer: [
      {
        heading: "The objection borrows a moral standard",
        paragraphs: [
          "To say the world is unjust is to say there is a real ought. Christians ask, gently, where that ought lives if the world is only accident. This does not dry anyone’s tears. It does mean the argument against God often uses a goodness it cannot quite explain without him. Say that softly, and not at a bedside.",
        ],
      },
      {
        heading: "God enters the evil instead of narrating it from a height",
        paragraphs: [
          "The Christian God is not a manager above the wreck. The Son takes flesh, weeps, is betrayed, and is crucified. The cross is not a diagram that makes a child’s suffering “worth it” in a sentence we are entitled to say. It is God taking the worst of human cruelty and the weight of sin into himself, and refusing to let death be the end.",
          "We are not given a ledger that justifies each sorrow. We are given a promise that evil is not original, not final, and not ignored. “I don’t know why this happened” can be said by a believer without lying.",
        ],
      },
    ],
    scriptures: [
      { ref: "Psalm 34:18 (KJV)", text: "The Lord is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit." },
      { ref: "John 11:35 (KJV)", text: "Jesus wept." },
      { ref: "Revelation 21:4 (KJV)", text: "And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying." },
    ],
    askThem: "Are you asking me for a system that makes this feel fair today, or will you let me tell you what God has already done inside suffering — and what he says he will end?",
    avoid: [
      "Appeal to emotion in either direction: do not say their grief makes God false, and do not say a verse cancels their grief.",
      "Tu quoque and trivia. Do not change the subject because the subject is heavy.",
    ],
    doNotSay: [
      "“Everything happens for a reason” as a way to skip compassion. Romans 8:28 is a promise for those who love God, not a phrase to toss on a fresh grave.",
      "“You need more faith, that is why you hurt.” That is cruelty.",
    ],
    related: ["unanswered-prayer", "hell-and-love", "why-the-cross"],
    tags: ["evil", "suffering", "theodicy", "job"],
  },
  {
    slug: "hell-and-love",
    category: "Suffering",
    title: "How can a loving God send people to hell?",
    heardAs: "Endless punishment for a short life is sadism. A loving God would not warn people with fire.",
    sayFirst:
      "If hell does not trouble you, you have not understood it. If it makes you cruel, you have not understood the cross. I will not describe it with relish, and I will not pretend Jesus avoided the subject.",
    means:
      "The person is often protecting a vision of love as “no final no.” They may also be thinking of a parent, or of themselves. Fear and anger both show up here. Treat both as human.",
    commonGround: [
      "Love does not delight in anyone’s ruin.",
      "Jesus is the one who speaks of final judgment more than anyone else in the New Testament.",
      "God’s people are sent to plead, not to gloat.",
    ],
    answer: [
      {
        heading: "Jesus did not whisper this",
        paragraphs: [
          "The pictures are terrible: outer darkness, fire, exclusion from the feast. The church has historically taught that judgment is real and final. God says he takes no pleasure in the death of the wicked, and he wills that people be saved and come to the knowledge of the truth. Hell is not a hobby of his. It is the settled refusal of the God who is life, by people who would not have him.",
          "A God who forced every heart would be a jailer, not a lover. A God who shrugged at evil would be a liar, not a judge. The refuge he offers is not a loophole. It is a person. The door is open now, and Christians beg people to come in. We do not threaten in order to control. We warn the way you shout at a child near a road.",
        ],
      },
      {
        heading: "How to say it",
        paragraphs: [
          "Never use hell as a weapon to humiliate a Muslim neighbor, a queer friend, or an angry skeptic. Say that Christ bore judgment so that all who turn to him need not bear it. Then offer him. If they weep or rage, stay kind. The doctrine is fire enough without your temper.",
        ],
      },
    ],
    scriptures: [
      { ref: "Ezekiel 33:11 (KJV)", text: "As I live, saith the Lord God, I have no pleasure in the death of the wicked; but that the wicked turn from his way and live." },
      { ref: "1 Timothy 2:4 (KJV)", text: "Who will have all men to be saved, and to come unto the knowledge of the truth." },
      { ref: "John 3:16 (KJV)", text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life." },
    ],
    askThem: "If God is holy enough to judge evil and loving enough to take judgment himself, what do you make of a Savior who warns and also says “come”?",
    avoid: [
      "Appeal to emotion as a full rebuttal, or as your method: their discomfort does not erase Jesus’ words, and your vivid threats do not make you faithful.",
      "No true Scotsman: “Anyone bothered by hell is not a real Christian.” Grief over judgment can be love.",
    ],
    doNotSay: [
      "Jokes about who is going to burn. If you can joke, you are not ready to speak.",
      "A private map of exactly who is in and out. The promise we are allowed to offer is Christ. The Judge of all the earth will do right.",
    ],
    related: ["why-the-cross", "jesus-the-only-way", "deeds-or-grace"],
    tags: ["hell", "judgment", "love", "wrath"],
  },
  {
    slug: "unanswered-prayer",
    category: "Suffering",
    title: "Why doesn’t God answer, or simply show himself?",
    heardAs: "I prayed. Nothing happened. If God wanted people to believe, he would not hide.",
    sayFirst:
      "I believe you that you asked. I will not tell you the silence was because you failed a formula. Silence is in the Psalms, and it is in Gethsemane.",
    means:
      "Unanswered prayer and divine hiddenness are personal before they are philosophical. The person may feel mocked by other Christians’ easy stories. They may also be asking why God does not end the debate with a public appearance.",
    commonGround: [
      "Some prayers in Scripture are refused, delayed, or answered in a form the asker did not want.",
      "Lament is faith, not the absence of it. Psalm 13 and Psalm 22 are in the Bible.",
      "A forced vision would not be the same thing as knowing a person.",
    ],
    answer: [
      {
        heading: "The cup Jesus asked to be spared",
        paragraphs: [
          "Jesus prayed that the cup would pass, and it did not, and that refusal is the way the world is saved. A no from God is not always a wall. Sometimes it is a wisdom we would not have chosen. Sometimes, honestly, we asked for a thing that would have harmed us or someone else, and we cannot see it yet. Sometimes we are simply not told. Do not fill the gap with blame.",
        ],
      },
      {
        heading: "Hiddenness is not absence of witnesses",
        paragraphs: [
          "God has not left only a private feeling. He has spoken in Scripture, and he has acted in the dated history of Israel and of Jesus. He also refuses to be a spectacle we summon to win an argument. People saw works in Galilee and still plotted. More light, by itself, does not cure a heart that does not want the light.",
          "If someone is grieving, say less of this. Presence first. The paragraph about evidence is for the person who asks for it, not for the person who needs a meal.",
        ],
      },
    ],
    scriptures: [
      { ref: "Psalm 13:1 (KJV)", text: "How long wilt thou forget me, O Lord? for ever? how long wilt thou hide thy face from me?" },
      { ref: "Luke 22:42 (KJV)", text: "Saying, Father, if thou be willing, remove this cup from me: nevertheless not my will, but thine, be done." },
      { ref: "John 20:29 (KJV)", text: "Jesus saith unto him, Thomas, because thou hast seen me, thou hast believed: blessed are they that have not seen, and yet have believed." },
    ],
    askThem: "What did you ask him for — and if he is a Father and not a vending machine, are you willing to hear a no that is still love?",
    avoid: [
      "No true Scotsman: “If you had real faith you would have been healed.” Jesus’ own prayer in the garden rebukes that cruelty.",
      "False dilemma: either God does every requested miracle on cue, or he is not there.",
    ],
    doNotSay: [
      "“You didn’t have enough faith.” Not at a hospital bed. Not as a reflex. It has shipwrecked people.",
      "A performance of certainty about their secret motives. You do not know why a particular prayer was not answered as they hoped.",
    ],
    related: ["problem-of-evil", "did-jesus-rise", "christians-are-hypocrites"],
    tags: ["prayer", "hiddenness", "lament", "gethsemane"],
  },
];
