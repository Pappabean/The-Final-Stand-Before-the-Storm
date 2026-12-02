import {
  ApologeticsFlashcard,
  ApologeticsScenario,
  ApologeticsStudyPath,
} from '../types/reader';

export const APOLOGETICS_STUDY_PATHS: ApologeticsStudyPath[] = [
  {
    id: 'path-suffering-justice',
    title: 'Wrestling with Suffering & Divine Justice',
    subtitle:
      'Move from abstract puzzles to pastoral wisdom—anchoring grief, divine hiddenness, Old Testament conquest texts, and judgment inside the 20 Principles.',
    estimatedMinutes: 25,
    principleFocus: [1, 3, 14, 15, 17, 18],
    steps: [
      {
        id: 'step-sj-1',
        title: '01. Why Pain Exists in a Good Creation',
        questionId: 'evil-problem-suffering',
        focusPrompt:
          'Compare Job 38’s poetic genre (Principle 3) and Romans 8’s cosmic rebellion worldview (Principle 18). Notice why Scripture never offers shallow karma formulas.',
        reflectionQuestion:
          'When someone asks about innocent suffering, how does honoring their grief before giving a free-will defense change the conversation?',
      },
      {
        id: 'step-sj-2',
        title: '02. When God Feels Silent',
        questionId: 'evil-divine-hiddenness',
        focusPrompt:
          'Study Jesus’ parable rationale in Matthew 13:10–16 (Principle 6) and Psalm 13’s honest lament.',
        reflectionQuestion:
          'Why is uncoerced covenant trust different from undeniable sensory force?',
      },
      {
        id: 'step-sj-3',
        title: '03. Hard Old Testament Texts & Progressive Revelation',
        questionId: 'evil-ot-violence-warfare',
        focusPrompt:
          'Apply Principles 1, 15, and 17 to Genesis 15:16, Deuteronomy 12:31, and Matthew 19:8.',
        reflectionQuestion:
          'How do Ancient Near Eastern war hyperbole and Mosaic "hardness of heart" concessions protect us from caricaturing Israel’s God?',
      },
      {
        id: 'step-sj-4',
        title: '04. Mercy, Justice & Final Accountability',
        questionId: 'evil-hell-judgment',
        focusPrompt:
          'Examine symbolic apocalyptic metaphors (Principle 11) and compare the three historic Christian views on final judgment.',
        reflectionQuestion:
          'How can believers speak honestly about judgment without sounding callous or smug?',
      },
    ],
  },
  {
    id: 'path-trust-scripture',
    title: 'Why Trust the Manuscripts & Canon?',
    subtitle:
      'Examine textual criticism, early papyri, canon recognition before Nicaea, and genre conventions in the Gospels.',
    estimatedMinutes: 20,
    principleFocus: [3, 4, 5, 8, 19, 20],
    steps: [
      {
        id: 'step-ts-1',
        title: '01. Counting Variants Honestly (Principle 20)',
        questionId: 'scripture-manuscript-reliability',
        focusPrompt:
          'Review why 5,800 decentralized Greek manuscripts create numerous minor spelling variants while locking in >99% textual stability.',
        reflectionQuestion:
          'If a friend asks about bracketed verses like John 7:53–8:11, how does explaining textual criticism build *more* trust rather than less?',
      },
      {
        id: 'step-ts-2',
        title: '02. Did Constantine Invent the Bible?',
        questionId: 'scripture-canon-formation',
        focusPrompt:
          'Trace second-century witnesses (Muratorian Fragment, Irenaeus, 2 Pet 3:16) proving canonical recognition long predated Nicaea (Principle 4).',
        reflectionQuestion:
          'Why did early churches exclude later Gnostic writings using Principle 8 (Canonical Context)?',
      },
      {
        id: 'step-ts-3',
        title: '03. Harmonizing Gospels Without Twisting Text',
        questionId: 'scripture-contradictions-genre',
        focusPrompt:
          'Apply Principle 3 (ancient biography conventions) and Principle 10 (lexical precision) to Matthew 27 vs. Acts 1 and John 20:2.',
        reflectionQuestion:
          'Why do slight differences in independent eyewitness accounts actually strengthen historical credibility?',
      },
    ],
  },
  {
    id: 'path-jesus-resurrection',
    title: 'Jesus, Resurrection & Global Grace',
    subtitle:
      'Evaluate the minimal historical facts for Easter, Jesus’ divine identity inside Jewish monotheism, and those who never heard.',
    estimatedMinutes: 20,
    principleFocus: [1, 4, 8, 9, 12, 15],
    steps: [
      {
        id: 'step-jr-1',
        title: '01. The Minimal Historical Facts of Easter',
        questionId: 'jesus-resurrection-evidence',
        focusPrompt:
          'Trace 1 Corinthians 15:3–8 back within 3–5 years of Calvary and see why women witnesses (Luke 24) refute invention.',
        reflectionQuestion:
          'Which naturalistic alternative (Hallucination, Swoon, Conspiracy) do you hear most often—and which historical fact breaks it?',
      },
      {
        id: 'step-jr-2',
        title: '02. High Christology Inside Jewish Monotheism',
        questionId: 'jesus-deity-prophecy',
        focusPrompt:
          'Examine Mark 14:61–64 and Philippians 2:6–11 using Principle 12 (Intertextual Links to Dan 7:13 & Isa 45:23).',
        reflectionQuestion:
          'How does reading "fulfillment" typologically (Principle 9 & 12) answer the claim that Matthew twisted Hosea 11:1?',
      },
      {
        id: 'step-jr-3',
        title: '03. Fairness Toward Those Who Never Heard',
        questionId: 'jesus-exclusivity-never-heard',
        focusPrompt:
          'Study Acts 10:34–35 and Luke 12:47–48 alongside Principle 8 (Scripture interpreting Scripture).',
        reflectionQuestion:
          'How do you hold together Christ’s unique sufficiency (John 14:6) with complete confidence in God’s fairness?',
      },
    ],
  },
  {
    id: 'path-science-worldviews',
    title: 'Reason, Science & Honest Culture Dialogue',
    subtitle:
      'Engage materialism, objective morality, Genesis & cosmology, miracles, and religious hypocrisy with intellectual honesty.',
    estimatedMinutes: 25,
    principleFocus: [1, 3, 6, 13, 16, 17, 18],
    steps: [
      {
        id: 'step-sw-1',
        title: '01. Contingency, Fine-Tuning & Moral Realism',
        questionId: 'existence-arguments-god',
        focusPrompt:
          'Follow Paul’s Mars Hill method in Acts 17:24–28 (Principle 1 & 5): build common bridges before making distinct claims.',
        reflectionQuestion:
          'Why is "Who created God?" a category mistake regarding necessary vs. contingent existence?',
      },
      {
        id: 'step-sw-2',
        title: '02. Genesis 1 & Scientific Integrity',
        questionId: 'science-genesis-compatibility',
        focusPrompt:
          'Observe the Form/Fill liturgical architecture of Genesis 1 (Principle 13) and its contrast with Mesopotamian myths (Principle 1).',
        reflectionQuestion:
          'Why is separating *Who/Why* from *How/How long* essential for young students entering science?',
      },
      {
        id: 'step-sw-3',
        title: '03. Addressing Hypocrisy Without Defensiveness',
        questionId: 'practical-hypocrisy-church-history',
        focusPrompt:
          'Apply Principle 16 (Descriptive vs. Prescriptive) to Matthew 7:15–23 and 1 Corinthians 1.',
        reflectionQuestion:
          'Why does condemning church hypocrisy actually appeal to Jesus’ own moral ethic?',
      },
    ],
  },
];

export const APOLOGETICS_FLASHCARDS: ApologeticsFlashcard[] = [
  {
    id: 'fc-1',
    category: 'Core Objection',
    trackId: 'evil-justice',
    front: 'What is the key difference between the *logical* and *evidential* problem of evil?',
    back: 'The logical problem claims God and evil are logically contradictory (refuted by the Free Will Defense: God can have morally sufficient reasons to permit freedom/evil). The evidential problem asks whether specific intense or natural suffering makes God *improbable*.',
    principleIds: [14, 18],
  },
  {
    id: 'fc-2',
    category: 'Core Objection',
    trackId: 'evil-justice',
    front: 'How do Principles 1 and 15 help explain Old Testament conquest rhetoric in Joshua?',
    back: 'Principle 1 recognizes Ancient Near Eastern military hyperbole ("left no survivor" as standard battle idiom—even when later chapters show cities inhabited). Principle 15 traces progressive revelation from Bronze Age civil accommodation toward Jesus’ enemy-love.',
    principleIds: [1, 15, 17],
  },
  {
    id: 'fc-3',
    category: 'Anchor Passage',
    trackId: 'evil-justice',
    front: 'Matthew 19:8 — What hermeneutical rule does Jesus give for reading difficult Mosaic civil laws?',
    back: 'Moses permitted certain practices "because of the hardness of your hearts," not because God designed them as timeless ideals. This distinguishes temporary cultural regulation from creation’s moral intent (Principles 15, 16, 17).',
    principleIds: [15, 16, 17],
    anchorRef: { label: 'Matthew 19:8', bookId: 'matthew', chapter: 19, startVerse: 8, endVerse: 8 },
  },
  {
    id: 'fc-4',
    category: 'Key Term',
    trackId: 'evil-justice',
    front: 'Define "Conditional Immortality" (Annihilationism) vs. "Eternal Conscious Torment."',
    back: 'Traditionalism holds the unrepentant experience unending conscious separation. Conditionalism holds immortality is a gift strictly in Christ, so judgment ends in actual irreversible destruction ("second death"). Both affirm real, solemn divine justice.',
    principleIds: [2, 11, 19],
  },
  {
    id: 'fc-5',
    category: 'Logical Fallacy',
    trackId: 'existence-worldviews',
    front: 'What category error does the objection "If God created the universe, who created God?" commit?',
    back: 'It confuses *contingent* things (which begin to exist and need an external cause) with an *eternal, necessary* Creator who never began to exist. Asking what caused an uncaused necessary Being is like asking "who is the bachelor’s wife?"',
    principleIds: [18],
  },
  {
    id: 'fc-6',
    category: 'Logical Fallacy',
    trackId: 'existence-worldviews',
    front: 'How do you answer the Euthyphro False Dilemma ("Is good arbitrary or above God?")?',
    back: 'Expose the omitted third option: moral goodness is grounded in God’s own eternal, unchanging loving character. God neither invents arbitrary rules nor bows to an external standard above himself.',
    principleIds: [8, 18],
  },
  {
    id: 'fc-7',
    category: 'Anchor Passage',
    trackId: 'existence-worldviews',
    front: 'Jeremiah 18:5–10 — Why is this passage essential for reading Romans 9 continuously?',
    back: 'Paul’s potter-and-clay imagery in Romans 9 echoes Jeremiah 18 directly—where God explicitly explains that the divine Potter turns from threatened judgment whenever a nation repents (Principles 7 & 12).',
    principleIds: [7, 12],
    anchorRef: { label: 'Jeremiah 18:7–10', bookId: 'jeremiah', chapter: 18, startVerse: 7, endVerse: 10 },
  },
  {
    id: 'fc-8',
    category: 'Key Term',
    trackId: 'existence-worldviews',
    front: 'Distinguish Moral *Epistemology* from Moral *Ontology*.',
    back: 'Epistemology asks *how we know* right from wrong (atheists and believers alike know it via conscience, Rom 2:14–15). Ontology asks *why objective moral duties truly exist*—which materialism struggles to ground without God.',
    principleIds: [8, 17],
  },
  {
    id: 'fc-9',
    category: 'Logical Fallacy',
    trackId: 'existence-worldviews',
    front: 'What is the Modal Scope Fallacy in the Foreknowledge vs. Free Will debate?',
    back: 'Confusing "Necessarily, if God knows X, X happens" (true by definition of knowledge) with "If God knows X, X happens *by fatalistic necessity*" (false—knowledge records a free choice rather than forcing it).',
    principleIds: [2, 18],
  },
  {
    id: 'fc-10',
    category: 'Core Objection',
    trackId: 'scripture-canon',
    front: 'Why does the figure "400,000 NT textual variants" actually reflect manuscript *abundance*, not chaos?',
    back: 'Because we possess ~5,800 Greek NT manuscripts (far more than any ancient text). One minor spelling difference copied across 2,000 medieval manuscripts counts as 2,000 variants. Less than 1% are both early and meaningful, and zero core doctrines are affected.',
    principleIds: [20],
  },
  {
    id: 'fc-11',
    category: 'Key Term',
    trackId: 'scripture-canon',
    front: 'What was Papyrus 52 (P52) and why does it matter?',
    back: 'A small fragment of John 18 (dated c. AD 110–150) found in Egypt—proving John’s Gospel was already circulating far outside Ephesus within decades of composition.',
    principleIds: [4, 20],
  },
  {
    id: 'fc-12',
    category: 'Core Objection',
    trackId: 'scripture-canon',
    front: 'Did Emperor Constantine and the Council of Nicaea (AD 325) decide which books belong in the Bible?',
    back: 'No. Nicaea addressed the deity of Christ against Arius, not the canon. Over 85% of the NT (Four Gospels, Acts, 13 Pauline letters) was already recognized across distant churches by AD 150–200 (Muratorian Fragment, Irenaeus).',
    principleIds: [4, 5],
  },
  {
    id: 'fc-13',
    category: 'Key Term',
    trackId: 'scripture-canon',
    front: 'What is Greco-Roman *bios* (ancient biography) and how does Principle 3 resolve Gospel differences?',
    back: 'Ancient biographies grouped events and teachings *topically* (not always strictly chronologically) and paraphrased speeches faithfully without quotation marks—explaining differences like Matt 4 vs. Luke 4 temptation order.',
    principleIds: [3, 6],
  },
  {
    id: 'fc-14',
    category: 'Logical Fallacy',
    trackId: 'scripture-canon',
    front: 'What is the "Silencing / Omission Fallacy" when reading parallel Gospel accounts?',
    back: 'Assuming that if Mark mentions one demoniac or angel and Matthew mentions two, they contradict each other. Omitting a secondary companion to spotlight a main speaker is normal selective reporting, not denial.',
    principleIds: [5, 10],
  },
  {
    id: 'fc-15',
    category: 'Anchor Passage',
    trackId: 'jesus-salvation',
    front: '1 Corinthians 15:3–8 — Why do virtually all historians date this resurrection creed within years of Calvary?',
    back: 'Paul says he "delivered what he also received" (*paralambano*/*paradidomi*, technical oral tradition terms), likely learned from Peter and James in Jerusalem c. AD 35—far too early for legend to overwrite living eyewitnesses.',
    principleIds: [2, 4, 20],
    anchorRef: { label: '1 Corinthians 15:3–8', bookId: '1-corinthians', chapter: 15, startVerse: 3, endVerse: 8 },
  },
  {
    id: 'fc-16',
    category: 'Core Objection',
    trackId: 'jesus-salvation',
    front: 'Why do women discovering the empty tomb (Luke 24:1–11) strongly favor historical authenticity?',
    back: 'In first-century Judean/Roman courts, women’s testimony was routinely discounted (Principle 1). An invented hoax designed to persuade skeptics would have placed Peter or John—never women—at the empty tomb first.',
    principleIds: [1, 4, 5],
  },
  {
    id: 'fc-17',
    category: 'Key Term',
    trackId: 'jesus-salvation',
    front: 'What is "Typological Fulfillment" (Principle 12) in Matthew 2:15 quoting Hosea 11:1?',
    back: 'Matthew knows Hosea spoke originally of Israel’s Exodus (Principle 6), and shows Jesus as the faithful Son recapitulating Israel’s story—coming out of Egypt to fulfill Israel’s vocation where ancient Israel stumbled.',
    principleIds: [6, 9, 12],
  },
  {
    id: 'fc-18',
    category: 'Anchor Passage',
    trackId: 'jesus-salvation',
    front: 'Mark 14:61–64 — Why did the High Priest tear his robes at Jesus’ trial?',
    back: 'Jesus fused Daniel 7:13 (the divine Son of Man riding heaven’s clouds) with Psalm 110:1 (seated at God’s right hand)—a claim to share Yahweh’s cosmic throne that the Sanhedrin immediately understood as blasphemy unless true.',
    principleIds: [5, 12],
    anchorRef: { label: 'Mark 14:61–64', bookId: 'mark', chapter: 14, startVerse: 61, endVerse: 64 },
  },
  {
    id: 'fc-19',
    category: 'Core Objection',
    trackId: 'jesus-salvation',
    front: 'How does Principle 8 reconcile John 14:6 ("I am the way") with people who never heard the gospel?',
    back: 'Christ’s atonement is the sole basis of all salvation (including OT saints like Abraham or Job before Jesus’ birth), while Luke 12:47–48 and Acts 10:34–35 affirm God judges everyone equitably according to the revelation they actually received.',
    principleIds: [8, 9, 15],
  },
  {
    id: 'fc-20',
    category: 'Key Term',
    trackId: 'science-practical',
    front: 'Explain the literary "Forming & Filling" symmetry of Genesis 1 (Principle 13).',
    back: 'Genesis 1:2 begins "formless and empty" (*tohu wabohu*). Days 1–3 form three realms (Light, Sky/Waters, Dry Land); Days 4–6 populate those exact three realms (Sun/Stars, Birds/Fish, Land Animals/Humans), culminating in Sabbath rest.',
    principleIds: [2, 3, 13],
  },
  {
    id: 'fc-21',
    category: 'Logical Fallacy',
    trackId: 'science-practical',
    front: 'Why is "Genetic Fallacy" or "Chronological Snobbery" relevant in science-and-faith debates?',
    back: 'Dismissing a view solely because of its ancient origin ("ancient Hebrews believed it, so it’s primitive")—or assuming modern science disproves teleology because it explains physical mechanisms—confuses *mechanism* with *ultimate agency*.',
    principleIds: [1, 18],
  },
  {
    id: 'fc-22',
    category: 'Core Objection',
    trackId: 'science-practical',
    front: 'How do you respond to David Hume’s claim that miracles violate the laws of nature?',
    back: 'Natural laws describe closed systems *when no outside agent intervenes*. Just as catching a falling ball doesn’t "break" gravity, a Creator acting inside nature introduces a new input rather than contradicting physics—and Hume’s "uniform experience" begs the question.',
    principleIds: [18],
  },
  {
    id: 'fc-23',
    category: 'Logical Fallacy',
    trackId: 'science-practical',
    front: 'What is the "Abusus non tollit usum" principle regarding religious hypocrisy?',
    back: '"Abuse does not abolish proper use." Hypocrites claiming Christ’s name are condemned *by Jesus’ own standard* (Matt 7:15–23), showing the counterfeit exposes—not disproves—the authentic moral truth of the gospel.',
    principleIds: [6, 16],
  },
  {
    id: 'fc-24',
    category: 'Logical Fallacy',
    trackId: 'scripture-canon',
    front: 'What is the "Straw Man" vs. "Steel Man" method in apologetic dialogue?',
    back: 'A Straw Man attacks a distorted, weak caricature of a critic’s argument. Steel-Manning states the skeptic’s strongest possible objection fairly before answering—building trust and intellectual honesty.',
    principleIds: [6, 19],
  },
];

export const APOLOGETICS_SCENARIOS: ApologeticsScenario[] = [
  {
    id: 'scen-suffering-friend',
    trackId: 'evil-justice',
    title: 'Coffee with a Grieving Friend',
    setting: 'A close friend whose father recently passed away asks quietly over coffee:',
    initialPrompt:
      '“I’m not trying to debate you, honestly. I just don’t get how you can worship a God who has all the power in the universe and watched my dad suffer like that without stepping in.”',
    followUpPushback:
      '“I appreciate you not giving me a canned line. Still, if God really hates suffering like you say, why wait until some future resurrection to fix it instead of preventing agony right now?”',
    followUpGuidance:
      'Stay gentle (1 Pet 3:15). Acknowledge that timing is the sharpest part of the evidential mystery (Job 38; Ps 13), point to God absorbing suffering on the cross rather than ignoring it, and avoid pretending we have a neat calculation for individual timing.',
    principleIds: [3, 6, 14, 18],
    options: [
      {
        id: 'opt-grief-1',
        approachLabel: 'Immediate Logical Syllogism',
        responseText:
          '“Actually, Alvin Plantinga solved the logical problem of evil back in 1974—free will requires God to permit natural consequences, and Romans 8:28 promises everything works out for good.”',
        clarityNote: 'Philosophically accurate on free will, but drops Romans 8:28 abruptly.',
        toneFeedback:
          'Feels clinical and dismissive during active grief. Leading with an academic refutation when a friend says "I’m not trying to debate" breaks trust.',
        blindSpots:
          'Ignores Principle 3 & 6: Scripture itself sits in lament (Ps 13; John 11:35) before offering theological explanation.',
        principleIds: [3, 6],
        isBalanced: false,
      },
      {
        id: 'opt-grief-2',
        approachLabel: 'Empathetic Lament + Cross-Centered Hope',
        responseText:
          '“I’m so sorry—honestly, watching someone you love suffer feels brutal, and I don’t pretend to have a tidy answer for why God didn’t step in there. What keeps me anchored isn’t a neat formula, though: in John 11, Jesus stood at Lazarus’s grave and wept with anger at death itself. Christianity says God hates suffering enough to step into it on a cross and promise an end to death, even while we honestly grieve the wait.”',
        clarityNote: 'Connects empathy directly to John 11:33–36 and Principle 14 (Cosmic Hope).',
        toneFeedback:
          'Warm, humble, non-defensive—creates genuine openness for the deeper follow-up question.',
        blindSpots:
          'Be ready next if your friend presses the *timing* question ("why wait?"), without slipping into clichés like "God needed another angel."',
        principleIds: [3, 6, 14, 18],
        isBalanced: true,
      },
      {
        id: 'opt-grief-3',
        approachLabel: 'Stoic / Karma Pivot',
        responseText:
          '“We live in a fallen world where everyone dies eventually, and maybe God allowed it to draw your family closer together spiritually.”',
        clarityNote: 'Vague and speculative about God’s hidden motives in a specific death.',
        toneFeedback:
          'Implies God harmed the friend’s father to teach a spiritual lesson—the exact error Job’s friends made!',
        blindSpots:
          'Violates Job 42:7 and Principle 3: never invent specific divine reasons behind someone else’s bereavement.',
        principleIds: [3, 16],
        isBalanced: false,
      },
    ],
  },
  {
    id: 'scen-bible-changed',
    trackId: 'scripture-canon',
    title: 'Classmate on Textual Variants & Constantine',
    setting: 'During a university seminar break, a classmate points to a viral video:',
    initialPrompt:
      '“Wait—you read the Bible seriously? Bart Ehrman says there are more variants in the New Testament than words in it, and didn’t Constantine cut out all the other gospels at Nicaea anyway?”',
    followUpPushback:
      '“Okay, maybe Constantine didn’t pick the books—but still, if scribes added the ending of Mark and the woman caught in adultery centuries later, how do you know earlier scribes didn’t invent the resurrection too?”',
    followUpGuidance:
      'Explain how *knowing* Mark 16:9–20 is late actually proves our manuscript method works: decentralized copying across Egypt, Syria, and Italy preserved early copies (P46, P66, P75, 1 Cor 15 creed) that expose later additions cleanly.',
    principleIds: [4, 19, 20],
    options: [
      {
        id: 'opt-ms-1',
        approachLabel: 'Blanket Denial ("Zero Errors!")',
        responseText:
          '“That’s completely false atheist propaganda—God supernaturally prevented any scribe from ever changing a single letter of the Bible.”',
        clarityNote: 'Factually untrue; anyone opening a study Bible footnote sees bracketed variants immediately.',
        toneFeedback:
          'Defensive and brittle—undermines credibility as soon as the classmate checks a footnote on Mark 16 or John 8.',
        blindSpots:
          'Ignores Principle 19 & 20: textual criticism is an ally of truth, not an enemy.',
        principleIds: [19, 20],
        isBalanced: false,
      },
      {
        id: 'opt-ms-2',
        approachLabel: 'Transparent Manuscript & Timeline Explanation',
        responseText:
          '“Two really interesting points there—first, Nicaea in AD 325 actually debated Jesus’ divinity, never the canon; churches were already reading the four Gospels and Paul’s letters by AD 150–200. Second, Ehrman himself agrees 99%+ of those variants are spelling or word-order shifts caused because we have ~5,800 Greek manuscripts! Having more copies creates more countable differences, which ironically lets scholars verify the earliest wording much better than any other ancient book.”',
        clarityNote: 'Separates Nicaea myth from canon history and explains variant math cleanly.',
        toneFeedback:
          'Calm, accurate, cites a skeptical scholar fairly, and respects Principle 4 & 20.',
        blindSpots:
          'Be ready for the follow-up on meaningful variants like John 7:53–8:11 by pointing to decentralized manuscripts.',
        principleIds: [4, 19, 20],
        isBalanced: true,
      },
    ],
  },
  {
    id: 'scen-resurrection-skeptic',
    trackId: 'jesus-salvation',
    title: 'Colleague Skeptical of Miracles & Easter',
    setting: 'Over lunch, an analytical engineer asks about the resurrection:',
    initialPrompt:
      '“Jesus seems like an amazing moral teacher, and I grant he probably existed. But come on—dead bodies stay dead. Isn’t a grief hallucination or a late legend way more plausible than a literal resurrection?”',
    followUpPushback:
      '“Wait, people sincerely believe UFO sightings or visions of Elvis too—sincerity doesn’t prove a physical miracle happened.”',
    followUpGuidance:
      'Agree that sincerity alone doesn’t prove truth—and show why Easter goes beyond individual sincerity: (1) group appearances (1 Cor 15:6), (2) conversion of enemies/skeptics (Paul & James) who weren’t grieving, and (3) a verifiable empty tomb in Jerusalem.',
    principleIds: [1, 4, 5, 18],
    options: [
      {
        id: 'opt-res-1',
        approachLabel: 'Faith Leap Without History',
        responseText:
          '“You can’t prove the resurrection historically anyway—it’s just something you feel in your heart by faith if you open up to God.”',
        clarityNote: 'Yields the historical ground unnecessarily.',
        toneFeedback:
          'Friendly, but contradicts Paul in 1 Cor 15:14–17—who staked Christian faith on a checkable public historical event.',
        blindSpots:
          'Overlooks Principles 4 & 5: Luke 1:1–4 and 1 Cor 15:3–8 deliberately appeal to living public witnesses.',
        principleIds: [4, 5],
        isBalanced: false,
      },
      {
        id: 'opt-res-2',
        approachLabel: 'Minimal Facts + Worldview Bridge',
        responseText:
          '“You’re right that normally dead people stay dead—even the disciples thought so at first (Luke 24:11)! What makes historians pause are four facts almost everyone grants: Jesus died publicly under Pilate; his tomb was reported empty first by women (unlikely to invent in that culture); within 3–5 years Paul records a creed claiming group appearances; and hostile persecutor Paul plus skeptical brother James suddenly staked their lives on seeing him. Grief hallucinations don’t strike enemies, happen to groups, or empty tombs—so the real question is whether a Creator could raise Jesus to vindicate him.”',
        clarityNote: 'Uses shared historical bedrock plus Principle 1 (women witnesses) cleanly.',
        toneFeedback:
          'Respectful of scientific normality while exposing why naturalistic theories strain the data.',
        blindSpots:
          'Avoid sounding like history *forces* faith mathematically; invite them to read 1 Cor 15 or Luke 24 in full.',
        principleIds: [1, 4, 5, 18],
        isBalanced: true,
      },
    ],
  },
  {
    id: 'scen-ot-warfare',
    trackId: 'evil-justice',
    title: 'Young Adult Troubled by Joshua & Old Testament Laws',
    setting: 'A thoughtful Christian college student pulls you aside after reading Joshua:',
    initialPrompt:
      '“Honestly, reading the Old Testament is shaking my faith. God telling Israel to wipe out Canaanite towns—and tolerating slavery in Exodus—feels completely opposite to Jesus loving enemies. Did God change?”',
    followUpPushback:
      '“Even if some Joshua lines used ancient war hyperbole, why use violence at all instead of converting the Canaanites peacefully like Jonah did in Nineveh?”',
    followUpGuidance:
      'Affirm her conscience! Point to Genesis 15:16 (400 years of patience), Rahab/Gibeonites spared when turning to Israel’s God, and Israel facing the exact same judgment via Assyria/Babylon when practicing child sacrifice—before Christ inaugurated the non-national New Covenant church.',
    principleIds: [1, 2, 9, 15, 16, 17],
    options: [
      {
        id: 'opt-ot-1',
        approachLabel: '20-Principles Lens (Context + Progressive Revelation)',
        responseText:
          '“First, don’t suppress that question—having your conscience bothered by violence means Jesus’ teaching is shaping you! Look through Principles 1, 15, and 17: (1) Joshua uses standard Ancient Near Eastern war hyperbole ("not a soul left alive") even though Judges 1 shows those same cities still full of people; (2) Genesis 15:16 and Deut 12:31 show God waited 400 years before judging entrenched child sacrifice; and (3) Jesus himself says in Matt 19:8 that Mosaic civil laws restrained human hardness incrementally until the New Covenant.”',
        clarityNote: 'Grounds the entire response directly in Principles 1, 15, 16, and 17 plus Matthew 19:8.',
        toneFeedback:
          'Validates the student’s moral honesty while giving concrete textual keys to keep reading.',
        blindSpots:
          'Encourage her to read Joshua 2 (Rahab) and Leviticus 18:24–28 in context to see God’s impartiality.',
        principleIds: [1, 2, 9, 15, 16, 17],
        isBalanced: true,
      },
      {
        id: 'opt-ot-2',
        approachLabel: 'Dismissive Old Testament Rejection',
        responseText:
          '“Yeah, the Old Testament God was pretty tribal and harsh—just stick to Jesus in the Gospels and ignore Joshua.”',
        clarityNote: 'Re-invents Marcionism—splitting the God of Israel from the Father of Jesus.',
        toneFeedback:
          'Appeals superficially to modern ears, but undermines Jesus himself—who loved, quoted, and fulfilled Torah and the Prophets.',
        blindSpots:
          'Violates Principles 8, 9, and 15: Scripture is one unified covenantal revelation culminating in Christ.',
        principleIds: [8, 9, 15],
        isBalanced: false,
      },
    ],
  },
  {
    id: 'scen-science-genesis',
    trackId: 'science-practical',
    title: 'STEM Student Torn Between Science & Genesis',
    setting: 'A biology major asks anxiously:',
    initialPrompt:
      '“My professor says anyone who reads Genesis literally has to reject astrophysics and geology. Do I have to choose between honest science and trusting the Bible?”',
    followUpPushback:
      '“Wait—if Genesis 1 isn’t a 24-hour science textbook, aren’t we just changing the Bible to fit whatever science says this century?”',
    followUpGuidance:
      'Show from church history (Augustine, AD 400, literally 1,400 years before Darwin!) that readers noticed Day 1 light vs. Day 4 sun and the forming/filling symmetry purely from the Hebrew text itself (Principles 3 & 13).',
    principleIds: [1, 2, 3, 13, 18],
    options: [
      {
        id: 'opt-sci-1',
        approachLabel: 'Genre & Temple Architecture Approach',
        responseText:
          '“Not at all! Notice Principles 1, 3, and 13 right inside Genesis 1: Days 1–3 form three realms and Days 4–6 fill those exact three realms, leading into Day 7 Sabbath rest—ancient Near Eastern temple inauguration literature. Even Augustine in AD 400 noticed light appears on Day 1 before the sun on Day 4, concluding these aren’t ordinary 24-hour clock days. Science studies *how* and *when* nature runs; Genesis proclaims *Who* created and *Why* humanity bears God’s image.”',
        clarityNote: 'Uses internal textual symmetry and pre-modern church history to reassure without compromising Scripture.',
        toneFeedback:
          'Warm, scholarly, removes unnecessary false conflict.',
        blindSpots:
          'Also acknowledge kindly that sincere believers hold different views on origins (YEC, OEC, Evolutionary Creation) around shared Nicene essentials.',
        principleIds: [1, 3, 13],
        isBalanced: true,
      },
      {
        id: 'opt-sci-2',
        approachLabel: 'All-or-Nothing Ultimatum',
        responseText:
          '“Yes—if you don’t believe the universe is 6,000 years old, the entire Bible and the resurrection collapse like dominoes.”',
        clarityNote: 'Makes an extra-biblical age calculation a test of Christian orthodoxy.',
        toneFeedback:
          'Often drives thoughtful STEM students needlessly away from Jesus over a non-essential timeline debate.',
        blindSpots:
          'Violates Principle 3 (Literary Genre) and Principle 2 (Hebrew *yom* semantic range).',
        principleIds: [2, 3],
        isBalanced: false,
      },
    ],
  },
  {
    id: 'scen-exclusivity-neighbor',
    trackId: 'jesus-salvation',
    title: 'Neighbor on Exclusivity & Other Faiths',
    setting: 'A kind neighbor of another background asks sincerely:',
    initialPrompt:
      '“I respect your faith, and you’re always loving to our family. But isn’t it arrogant to say Jesus is the *only* way—what about billions of sincere people who never even heard of him?”',
    followUpPushback:
      '“So if God judges people fairly by the light they have, why bother telling anyone about Jesus at all?”',
    followUpGuidance:
      'Explain clearly: nobody earns salvation by goodness—every person falls short even of their own conscience (Rom 2–3), so Christ’s cross is humanity’s sole rescue. Knowing Jesus personally brings forgiveness, assurance, and Spirit-empowered joy right now (Acts 10).',
    principleIds: [5, 6, 8, 9, 15],
    options: [
      {
        id: 'opt-ex-1',
        approachLabel: 'Truth-Claim + Impartial Justice Distinction',
        responseText:
          '“I really appreciate your honesty—it comes from caring about fairness, and Genesis 18:25 says the Judge of all the earth *will* always do what is right. Christianity isn’t saying Christians are better people; it says *none* of us can fix our own brokenness, and God himself stepped in through Jesus to rescue the world. At the same time, Scripture teaches God judges people fairly according to the light they actually received (Luke 12:48; Acts 10:34–35)—just like Abraham and Job trusted God’s mercy long before knowing Jesus’ earthly name.”',
        clarityNote: 'Separates truth exclusivity from personal arrogance and anchors fairness in Luke 12:48 & Acts 10.',
        toneFeedback:
          'Humble, respectful, and Christ-centered without sounding evasive.',
        blindSpots:
          'Stay clear in the follow-up that no other religion saves on its own merits; grace always flows from Christ’s cross.',
        principleIds: [5, 8, 9, 15],
        isBalanced: true,
      },
      {
        id: 'opt-ex-2',
        approachLabel: 'Pluralist Retreat ("All Paths Same")',
        responseText:
          '“Oh, I don’t really think Jesus is the only way—all religions are just different mountain paths to the same God.”',
        clarityNote: 'Contradicts major religions’ own mutually exclusive claims about God and Jesus.',
        toneFeedback:
          'Sounds polite on the surface, but patronizes every religion by claiming none of them actually mean what they say about ultimate reality.',
        blindSpots:
          'Directly contradicts John 14:6 and Acts 4:12.',
        principleIds: [6, 8],
        isBalanced: false,
      },
    ],
  },
];
