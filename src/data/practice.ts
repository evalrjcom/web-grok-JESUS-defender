import type { Scenario } from "./types";

export const heartCheck = [
  "Have I prayed, or am I only armed with opinions?",
  "Can I say their view in words they would sign?",
  "Am I trying to win a person, or a point?",
  "Is my conscience clear toward them?",
  "Am I willing to be quiet after one reason?",
  "Do I remember that flesh and blood is not the enemy?",
];

export const scenarios: Scenario[] = [
  {
    slug: "lunch",
    title: "Lunch with a Muslim friend",
    who: "A colleague who honors Jesus as a prophet",
    theirLine: "We love Jesus too. He is Messiah, born of Mary. Why do you insult God by turning a man into God?",
    aim: "Leave with the friendship warmer, one definition clarified, and a door open to read a chapter later. Do not aim to close the Trinity in forty minutes.",
    steps: [
      {
        title: "Thank them for the honor they already give Jesus",
        body: "Say that you are glad Jesus is not an insult in their mouth. Mean it. Many Christians never get that far and start correcting before they have listened.",
      },
      {
        title: "Restate the charge until they own it",
        body: "“You believe there is one God, that Jesus is his Messiah and a true messenger, and that calling him God divides God or adds a creature to him. Is that fair?” Wait. Let them edit you.",
      },
      {
        title: "Agree where the Qur’an is rejecting a thing you also reject",
        body: "God did not take a wife. The Son is not a biological product. A trinity of God, Jesus, and Mary is not the Christian faith. Say those sentences out loud. Watch the room change.",
      },
      {
        title: "Offer one reason, not a stack",
        body: "Thomas says “My Lord and my God,” and Jesus receives it. A prophet was obliged to tear his clothes at that sentence. Ask what a mere prophet should have said. Then stop.",
      },
      {
        title: "Invite a slower reading",
        body: "“Could we read John 1 next week, a chapter, not a debate club?” If they say no, thank them for lunch. The gospel of peace knows how to walk away without a last shot.",
      },
    ],
  },
  {
    slug: "crucifixion",
    title: "“He was not really crucified”",
    who: "Someone quoting the Qur’an with sincerity",
    theirLine: "The Qur’an says they did not kill him or crucify him. It was made to appear so. Your book was changed.",
    aim: "Treat their book as something they love, and still ask which witnesses stood close to the event.",
    steps: [
      {
        title: "Do not mock the verse",
        body: "They are not playing a game. Say you know 4:157 matters in their faith, and you are not here to sneer at Muhammad. Sneering ends the talk and disobeys Peter.",
      },
      {
        title: "Ask a timing question",
        body: "The Gospels, the sermons in Acts, and Paul’s letters in the 50s all say Jesus was publicly crucified. Roman and Jewish sources that do not love the church say the same kind of thing. The Qur’an is six centuries later. Ask, gently, how a later denial outweighs the earlier witnesses.",
      },
      {
        title: "Separate corruption from disagreement",
        body: "Manuscripts from before Islam already contain the cross and the resurrection. Disagreement with the Qur’an is not the same thing as a text that was edited later to create those claims.",
      },
      {
        title: "One question, then quiet",
        body: "“If the earliest people who named his friends and his executioner say he died, what would it take for you to look at their pages with me?” Offer a date. Do not add a speech.",
      },
    ],
  },
  {
    slug: "wound",
    title: "Someone the church hurt",
    who: "A friend who left after hypocrisy or abuse",
    theirLine: "Don’t talk to me about Jesus. I watched his people lie, and one of them hurt me.",
    aim: "Be a different kind of religious person in the room. The syllabus can wait.",
    steps: [
      {
        title: "Believe the wound before you defend the faith",
        body: "Say you are sorry. Do not add “but the church isn’t perfect” in the same breath. Ask what they need you to hear. If a crime is in the story, do not bury it in theology. Point them toward safety and, when it is your place, toward justice.",
      },
      {
        title: "Agree with Jesus against the mask",
        body: "Jesus’ hardest words were for religious pretenders. A hypocrite does not make him false. He hates the thing that hurt them. You can say that without recruiting them.",
      },
      {
        title: "Do not make yourself the hero",
        body: "You are not the repair. Offer presence. If they ask later why you still trust him, say that he is better than his people, and that you are one of the people who needs forgiving.",
      },
    ],
  },
  {
    slug: "all-paths",
    title: "“All sincere paths lead to God”",
    who: "A relative who wants peace at the table",
    theirLine: "I respect that you love Jesus. I respect my friend’s faith too. As long as someone is sincere, God will accept them.",
    aim: "Refuse both contempt and the soft lie that sincerity saves.",
    steps: [
      {
        title: "Honor the motive",
        body: "They are often trying to stop religious people from despising each other. Agree with that aim. Despising is a sin. Then distinguish despising a person from testing a claim.",
      },
      {
        title: "Use a plain picture",
        body: "Two doctors can both be sincere while one medicine is wrong. Sincerity does not correct the dose. You are not calling their friend stupid. You are saying truth is not the same as warmth.",
      },
      {
        title: "Put the claim back on Jesus",
        body: "This is not your pride. Jesus said he is the way, the truth, and the life, and that no one comes to the Father except through him. Ask whether that sentence is the sort of sentence a mere moral teacher survives.",
      },
      {
        title: "Stay at the table",
        body: "If they flinch, do not chase them around the room with Acts 4:12. Pass the bread. The verse will still be true after dessert.",
      },
    ],
  },
  {
    slug: "doorstep",
    title: "A Bible in a different gospel",
    who: "A Jehovah’s Witness or a Latter-day Saint at the door",
    theirLine: "We believe in Jesus too. May we share a message from the Bible?",
    aim: "Be the gentlest person on the street, and do not pretend the difference is small.",
    steps: [
      {
        title: "Welcome them as people",
        body: "Offer water. Learn their names. They are often braver and kinder than the church members who hide behind the blinds. Do not open with a trap.",
      },
      {
        title: "Ask which Jesus",
        body: "Is Jesus eternal God, or a created being? Is his one sacrifice enough, or is there another book and another law that finishes what he did not? Ask one of those, and listen.",
      },
      {
        title: "Open the apostle, not a rant",
        body: "Read John 1:1–14 or Galatians 1:8 together, slowly. Paul says even an angel with another gospel is not to be received. Say you are bound to the apostolic Jesus, and you are not free to add a later revelation that undoes him.",
      },
      {
        title: "End without a slam",
        body: "If the talk has nowhere left to go, bless them and say you are not interested in another gospel. Shut the door like a Christian, not like a winner.",
      },
    ],
  },
  {
    slug: "grief",
    title: "“Where was God?”",
    who: "Someone in real pain, not a hobbyist skeptic",
    theirLine: "If God is good and strong, why this? I prayed. Nothing changed.",
    aim: "Do not be Job’s friend. Reasons come after presence, and sometimes they should not come today.",
    steps: [
      {
        title: "Sit down",
        body: "Do not lead with a theodicy. Say “I don’t know why this happened” if that is true. It is allowed. Bring food, not a chart.",
      },
      {
        title: "Refuse the cruel verse",
        body: "Do not tell them their faith was too small to be healed. That sentence has crushed people. Jesus rebuked storms and also wept at a grave. Both are his.",
      },
      {
        title: "When they ask for a reason, give a small one",
        body: "The Christian God is not above suffering, commenting. He entered it. The cross does not explain their particular loss. It does say God keeps company with the crushed and will not let death be the last word.",
      },
      {
        title: "Pray a short prayer only if they want it",
        body: "Ask. A forced prayer is a performance. A wanted prayer is armor for both of you.",
      },
    ],
  },
];
