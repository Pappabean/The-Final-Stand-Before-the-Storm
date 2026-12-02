import { ApologeticsQuestion, ApologeticsTrackId } from '../types/reader';

export interface ApologeticsTrackMeta {
  id: ApologeticsTrackId;
  title: string;
  shortLabel: string;
  description: string;
}

export const APOLOGETICS_TRACKS: ApologeticsTrackMeta[] = [
  {
    id: 'evil-justice',
    title: 'Evil, Suffering, and Divine Justice',
    shortLabel: 'Evil & Justice',
    description:
      'The problem of pain, divine hiddenness, Old vs. New Testament portraits of God, warfare commands, and final judgment.',
  },
  {
    id: 'existence-worldviews',
    title: 'Existence, Attributes, and Worldviews',
    shortLabel: 'Existence & Worldviews',
    description:
      'Philosophical reasons for God, free will vs. divine foreknowledge, objective moral truth, and secular alternatives.',
  },
  {
    id: 'scripture-canon',
    title: 'Scripture, Canon, and History',
    shortLabel: 'Scripture & Canon',
    description:
      'Manuscript transmission, textual variants, canon formation, alleged contradictions, archaeology, and literary genre.',
  },
  {
    id: 'jesus-salvation',
    title: 'Jesus, Resurrection, and Salvation',
    shortLabel: 'Jesus & Salvation',
    description:
      'Historical bedrock for Jesus and the resurrection, deity claims, fulfilled prophecy, and those who have never heard.',
  },
  {
    id: 'science-practical',
    title: 'Science, Miracles, and Practical Objections',
    shortLabel: 'Science & Practice',
    description:
      'Creation and natural science, philosophical possibility of miracles, religious hypocrisy, and intra-faith diversity.',
  },
];

export const APOLOGETICS_QUESTIONS: ApologeticsQuestion[] = [
  // =========================================================================
  // TRACK 1: Evil, Suffering, and Divine Justice
  // =========================================================================
  {
    id: 'evil-problem-suffering',
    trackId: 'evil-justice',
    shortTitle: 'The Problem of Evil & Suffering',
    question: 'If God is all-good and all-powerful, why does horrific evil and innocent suffering exist?',
    postureNote:
      'Suffering is rarely first an abstract puzzle—it is a wound. Begin by honoring grief alongside Scripture’s own laments before offering logical distinctions.',
    sixtySecondSummary: {
      objectionFraming:
        'An all-powerful God could stop evil, and an all-good God would want to stop evil—yet evil persists, suggesting God lacks either power, goodness, or existence.',
      coreResponse:
        'Scripture never treats suffering as illusory or trivial; instead it distinguishes between creating genuine moral agents (whose love requires real choice) and temporarily permitting rebellion while God himself enters human agony on the cross to defeat evil without erasing humanity.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Distinguish logical contradiction from evidential mystery.',
        rationale:
          'Even atheist philosopher J. L. Mackie acknowledged Alvin Plantinga’s Free Will Defense: there is no logical contradiction in God having morally sufficient reasons to permit temporary evil.',
        principleIds: [18],
      },
      {
        stepNumber: 2,
        claim: 'Love and moral responsibility require authentic freedom.',
        rationale:
          'A world populated only by pre-programmed automata cannot experience genuine love, courage, or moral faithfulness. Creating free creatures introduces the real risk of rebellion.',
        principleIds: [6, 9],
      },
      {
        stepNumber: 3,
        claim: 'Biblical narrative takes place inside a Cosmic Rebellion worldview.',
        rationale:
          'Following Principle 18, the biblical authors do not picture a neat clockwork world; unseen powers and human sin actively fracture creation until Christ’s final renewal.',
        principleIds: [14, 18],
      },
      {
        stepNumber: 4,
        claim: 'The cross proves God is not indifferent to pain.',
        rationale:
          'Rather than watching from a safe distance, God in Christ personally absorbs injustice, betrayal, and death—anchoring hope in bodily resurrection and cosmic restoration.',
        principleIds: [8, 15],
      },
    ],
    principleProofs: [
      {
        principleId: 3,
        howItProvesPoint:
          'Reading Job and Psalms as wisdom poetry and lament (not flat legal contracts) refutes the simplistic assumption that suffering always equals personal punishment.',
      },
      {
        principleId: 14,
        howItProvesPoint:
          'Placing pain inside the grand biblical arc—Creation, Fall, Redemption, New Creation—shows present evil is an intruder awaiting judgment, not God’s final design.',
      },
      {
        principleId: 18,
        howItProvesPoint:
          'Recognizing the authors’ spiritual worldview accounts for cosmic opposition (Satan/principalities) alongside human moral evil.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Job 38:1–7',
        bookId: 'job',
        bookName: 'Job',
        chapter: 38,
        startVerse: 1,
        endVerse: 7,
        contextExplanation:
          'After 35 chapters of honest protest, God does not give Job a neat formula; he expands Job’s horizon to cosmic wisdom far beyond finite human vantage points.',
        originalLanguageNote:
          'Hebrew "etsah" (counsel/design) in 38:2 highlights coherent divine governance even when unseen by sufferers.',
        principleIds: [3, 6, 18],
      },
      {
        label: 'Romans 8:18–23',
        bookId: 'romans',
        bookName: 'Romans',
        chapter: 8,
        startVerse: 18,
        endVerse: 23,
        contextExplanation:
          'Paul situates present groaning within creation’s temporary subjection to futility while awaiting bodily redemption.',
        principleIds: [7, 8, 14],
      },
      {
        label: 'John 11:33–36',
        bookId: 'john',
        bookName: 'John',
        chapter: 11,
        startVerse: 33,
        endVerse: 36,
        contextExplanation:
          'Even knowing he is minutes away from raising Lazarus, Jesus weeps and burns with anger at death’s intrusion.',
        originalLanguageNote:
          'Greek "embrimaomai" conveys deep indignation at death as an enemy.',
        principleIds: [2, 6, 15],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'Natural disasters like childhood cancer or tsunamis involve no human free choice—how can free will explain gratuitous natural evil?',
        directResponse:
          'Three complementary realities matter: (1) Scripture links physical creation’s groaning to spiritual rupture (Rom 8:20; Gen 3); (2) stable natural laws required for coherent moral agency entail physical hazards (gravity, fire, cellular mutation); and (3) finite minds cannot reliably judge from local pain that God lacks overarching redeeming ends.',
        principleIds: [8, 14, 18],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Free Will & Soul-Making Theodicy',
        summary:
          'Emphasizes creaturely freedom and moral growth as goods worth the risk of permitting fallenness.',
        proponentsOrTradition: 'Irenaeus, C. S. Lewis, Alvin Plantinga',
      },
      {
        positionTitle: 'Sovereign Glory & Greater-Good Theodicy',
        summary:
          'Holds that God sovereignly ordains even the permission of evil to display justice, mercy, and the cross.',
        proponentsOrTradition: 'Augustine, Reformed Tradition',
      },
      {
        positionTitle: 'Pastoral / Anti-Theodicy Realism',
        summary:
          'Warns against tidy intellectual systems; stresses lament, solidarity with victims, and eschatological victory.',
        proponentsOrTradition: 'N. T. Wright, Nicholas Wolterstorff',
      },
    ],
    scholarlySources: [
      'Alvin Plantinga, God, Freedom, and Evil (1974)',
      'N. T. Wright, Evil and the Justice of God (2006)',
      'Eleonore Stump, Wandering in Darkness (2010)',
    ],
    videoResources: [
      {
        title: 'If God, Why Evil?',
        speaker: 'Dr. Frank Turek',
        channel: 'Compass Bible Church',
        url: 'https://www.youtube.com/watch?v=V2eNyrknOAk',
        note: 'Explains the Free Will Defense and why calling evil "evil" presupposes an objective standard of goodness.',
      },
      {
        title: 'Why Does God Allow So Much Suffering and Evil?',
        speaker: 'John MacArthur',
        channel: 'Ligonier Ministries',
        url: 'https://www.youtube.com/watch?v=6LFzk1afiD8',
        note: 'Biblical theology of the Fall, divine sovereignty, and trusting God’s character through grief.',
      },
      {
        title: 'Why Would a Good God Allow Evil?',
        speaker: 'Dr. Voddie Baucham',
        channel: 'Saved Skeptic',
        url: 'https://www.youtube.com/watch?v=SG1XFi_SbEM',
        note: 'Challenges flawed assumptions behind the question from a biblical worldview perspective.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'evil-divine-hiddenness',
    trackId: 'evil-justice',
    shortTitle: 'Divine Hiddenness & Non-Belief',
    question: 'Why doesn’t a loving God make His existence unmistakably obvious to every sincere seeker?',
    postureNote:
      'Take honest, non-resistant doubt seriously. Many people genuinely ache for clarity without arrogance.',
    sixtySecondSummary: {
      objectionFraming:
        'If God desires a loving relationship with everyone, no sincere person open to relationship should lack decisive awareness of God—yet honest non-believers exist.',
      coreResponse:
        'Knowing God is not merely registering an inescapable physical fact like gravity; biblical faith is covenantal trust. Too much raw coercion overwhelms human freedom, so God gives sufficient light to draw willing hearts while leaving room for genuine consent.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Covenant relationship requires space for uncoerced love.',
        rationale:
          'If God’s overwhelming glory appeared unmistakably in the sky at every moment, human obedience could become survival-driven compliance rather than free trust.',
        principleIds: [9, 18],
      },
      {
        stepNumber: 2,
        claim: 'God reveals himself through historical, relational, and moral signs.',
        rationale:
          'Scripture points to cosmos, conscience, Israel’s story, and Jesus—clear enough for seekers, humble enough not to force the unwilling.',
        principleIds: [8, 15],
      },
      {
        stepNumber: 3,
        claim: 'Even believers experience seasons of felt silence ("the hidden God").',
        rationale:
          'Isaiah 45:15 and Psalm 22 show hiddenness is an expected feature of faith in a fallen world, purifying love from mere transactional comfort.',
        principleIds: [3, 6],
      },
    ],
    principleProofs: [
      {
        principleId: 6,
        howItProvesPoint:
          'Jesus’ parables explicitly explain why truth is veiled in stories: to expose heart posture rather than overwhelm crowds with spectacle.',
      },
      {
        principleId: 9,
        howItProvesPoint:
          'Within covenant theology, God seeks faithful partners rather than terrified subjects.',
      },
      {
        principleId: 15,
        howItProvesPoint:
          'Progressive revelation culminates in the humble incarnation—God veiled in human flesh rather than blinding majesty.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Matthew 13:10–16',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 13,
        startVerse: 10,
        endVerse: 16,
        contextExplanation:
          'Jesus explains why he speaks in parables: open seekers receive deeper insight while hardened listeners remain uncoerced.',
        principleIds: [3, 6, 12],
      },
      {
        label: 'Acts 17:26–28',
        bookId: 'acts',
        bookName: 'Acts',
        chapter: 17,
        startVerse: 26,
        endVerse: 28,
        contextExplanation:
          'Paul tells Athenian philosophers that God arranged history "so that they should seek God, if perhaps they might grope for Him and find Him."',
        originalLanguageNote:
          'Greek "pselaphao" (grope/feel around) acknowledges real epistemic effort while affirming God is "not far from each one of us."',
        principleIds: [1, 2, 5],
      },
      {
        label: 'Psalm 13:1–6',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 13,
        startVerse: 1,
        endVerse: 6,
        contextExplanation:
          'David’s fourfold "Until when?" demonstrates that experiencing God’s hiddenness is part of honest biblical prayer, not an anomaly.',
        principleIds: [3, 13],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'Knowledge doesn’t erase freedom—the demons believe and still rebel (James 2:19), and Paul encountered a blinding light yet stayed free. Why not give everyone Paul’s evidence?',
        directResponse:
          'Notice two points: (1) Paul was already deeply immersed in Jewish Scripture and violently persecuting believers; his Damascus encounter was a unique apostolic commissioning, not typical conversion. (2) Mere factual certainty ("demons believe and shudder") still differs from trust—and God knows precisely what timing and degree of light best nurtures genuine repentance over a whole life.',
        principleIds: [5, 6, 8],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Epistemic Distance / Pascalian View',
        summary:
          'God calibrates evidence so there is enough light for those wanting to see and enough shadow for those preferring autonomy.',
        proponentsOrTradition: 'Blaise Pascal, Paul Moser, Michael Murray',
      },
      {
        positionTitle: 'Noetic Effects of Sin View',
        summary:
          'Argues human bias and spiritual blindness, rather than lack of evidence, distort perception until healed by grace.',
        proponentsOrTradition: 'Reformed Epistemology (Alvin Plantinga)',
      },
    ],
    scholarlySources: [
      'Paul K. Moser, The Elusive God (2008)',
      'Daniel Howard-Snyder & Paul Moser (eds.), Divine Hiddenness (2002)',
    ],
    videoResources: [
      {
        title: '3 BIG Reasons Why God May Choose to Hide Himself',
        speaker: 'Dr. Frank Turek',
        channel: 'CrossExamined',
        url: 'https://www.youtube.com/watch?v=xHonBsH6N30',
        note: 'Examines why overwhelming coercion would undermine voluntary love and why evidence already suffices for seekers.',
      },
      {
        title: 'Divine Hiddenness of God',
        speaker: 'Dr. William Lane Craig',
        channel: 'Reasonable Faith',
        url: 'https://www.youtube.com/watch?v=d8EZBX8ZbWQ',
        note: 'Distinguishes mere intellectual awareness of God from loving covenant trust.',
      },
      {
        title: 'The Hiddenness of God',
        speaker: 'Dr. Tim Keller',
        channel: 'Timothy Keller Teaching',
        url: 'https://www.youtube.com/watch?v=HndT36WIM-U',
        note: 'Explores God’s "clue strategy" in Scripture and why humility opens spiritual perception.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'evil-ot-violence-warfare',
    trackId: 'evil-justice',
    shortTitle: 'OT Warfare Commands & Ancient Norms',
    question: 'Why does the Old Testament seem harsh—depicting Canaanite warfare commands and ancient social laws—compared to Jesus?',
    postureNote:
      'Never dismiss moral revulsion at violence. Wrestling seriously with Joshua and Deuteronomy is a sign of a healthy conscience shaped by Jesus himself.',
    sixtySecondSummary: {
      objectionFraming:
        'God in the Old Testament commands the destruction of entire Canaanite cities and regulates slavery and patriarchy, seeming morally incompatible with Jesus’ command to love enemies.',
      coreResponse:
        'Applying Principles 1, 2, 9, 13, 15, 16, and 17 transforms how these texts read: ancient Near Eastern conquest rhetoric uses hyperbolic military idioms, God waited over 400 years before judging entrenched child sacrifice, and Mosaic civil statutes incrementally restrained—not endorsed as timeless ideals—harsh ancient customs.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Read ancient Near Eastern warfare idioms in their own genre (Principles 1, 2, 11).',
        rationale:
          'Ancient victory inscriptions routinely declared "not a soul left alive" even when subsequent chapters show those same populations alive and thriving (e.g., Joshua 10–11 vs. Judges 1).',
        principleIds: [1, 2, 10],
      },
      {
        stepNumber: 2,
        claim: 'Distinguish temporary civic concession from timeless moral ideal (Principles 16, 17).',
        rationale:
          'Jesus explicitly taught in Matthew 19:8 that Moses regulated certain customs "because of the hardness of your hearts," not because God created them as ideals.',
        principleIds: [15, 16, 17],
      },
      {
        stepNumber: 3,
        claim: 'Judgment fell only after four centuries of patience and applied equally to Israel.',
        rationale:
          'Genesis 15:16 shows God delaying judgment until Canaanite practices (including infant sacrifice, Deut 12:31) reached full measure—and warning Israel of the exact same exile if they imitated those sins (Lev 18:24–28).',
        principleIds: [4, 8, 9],
      },
    ],
    principleProofs: [
      {
        principleId: 1,
        howItProvesPoint:
          'Understanding Ancient Near Eastern war hyperbole and covenant suzerainty laws prevents reading 14th-century BC battle rhetoric like modern literal war reports.',
      },
      {
        principleId: 15,
        howItProvesPoint:
          'Progressive revelation explains how God met ancient tribes within Bronze Age structures while guiding Israel toward universal enemy-love in Christ.',
      },
      {
        principleId: 17,
        howItProvesPoint:
          'Separating culturally bounded case laws (debt servitude, levirate marriage) from transcultural moral commands reveals the protective, humanizing trajectory of Torah.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Genesis 15:16',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 15,
        startVerse: 16,
        endVerse: 16,
        contextExplanation:
          'God explains a 400-year delay before Israel inherits Canaan because "the iniquity of the Amorite is not yet full"—showing moral patience, not ethnic favoritism.',
        principleIds: [4, 8, 9],
      },
      {
        label: 'Deuteronomy 12:29–31',
        bookId: 'deuteronomy',
        bookName: 'Deuteronomy',
        chapter: 12,
        startVerse: 29,
        endVerse: 31,
        contextExplanation:
          'Clarifies the concrete reason for Canaanite dispossession: entrenched practices like burning sons and daughters in ritual fire.',
        principleIds: [1, 4, 6],
      },
      {
        label: 'Matthew 19:7–9',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 19,
        startVerse: 7,
        endVerse: 9,
        contextExplanation:
          'Jesus provides the canonical hermeneutical key for Mosaic social concessions: tolerated temporarily due to human hardness, superseded by Edenic creation intent.',
        principleIds: [8, 15, 17],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'Even if hyperbole explains some verses, why didn’t God simply forbid slavery outright or avoid any warfare commands altogether?',
        directResponse:
          'Biblical law operated as progressive reform inside real ancient economies: Torah forbade kidnapping-based slavery on pain of death (Exod 21:16), protected runaway slaves from return (Deut 23:15–16—unique in the ancient world), and capped Hebrew debt service. Regarding warfare, God’s moral governance in history sometimes employed human armies (as later with Assyria and Babylon against Israel itself) before Christ disarmed the church’s mission.',
        principleIds: [1, 15, 17],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Ancient Near Eastern Hyperbole & Judicial Mandate',
        summary:
          'Holds God issued genuine judicial mandates against entrenched evil, expressed through conventional ANE hyperbole ("utterly destroy") aimed primarily at fortified military strongholds and idolatrous shrines.',
        proponentsOrTradition: 'Paul Copan, Kenneth Kitchen, John Walton',
      },
      {
        positionTitle: 'Cruciform Accommodation / Trajectory Reading',
        summary:
          'Emphasizes that ancient authors attributed tribal victory norms to God while progressive revelation in Christ fully unveils God’s nonviolent enemy-love.',
        proponentsOrTradition: 'Greg Boyd, Peter Enns (debated within evangelicalism)',
      },
    ],
    scholarlySources: [
      'Paul Copan, Is God a Moral Monster? (2011)',
      'Christopher J. H. Wright, Old Testament Ethics for the People of God (2004)',
    ],
    videoResources: [
      {
        title: 'Is God a Moral Monster? A Conversation with Dr. Paul Copan',
        speaker: 'Dr. Paul Copan',
        channel: 'Apologetics Academy',
        url: 'https://www.youtube.com/watch?v=YU7CEl55qXY',
        note: 'Applies Ancient Near Eastern historical setting and war hyperbole (Principles 1 & 15) to Canaanite conquest texts.',
      },
      {
        title: 'Did God Sanction Slavery in the Old Testament?',
        speaker: 'Dr. Paul Copan',
        channel: 'Biola University',
        url: 'https://www.youtube.com/watch?v=CyLpygp4eSE',
        note: 'Distinguishes Ancient Near Eastern debt-servitude regulations from chattel slavery.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'evil-hell-judgment',
    trackId: 'evil-justice',
    shortTitle: 'Divine Judgment & Hell',
    question: 'How can a God of infinite mercy consign people to eternal judgment or hell?',
    postureNote:
      'Discuss eternal judgment with solemn humility—never triumphalism. Jesus spoke urgently of judgment precisely because he wept over lost cities.',
    sixtySecondSummary: {
      objectionFraming:
        'Infinite punishment for finite temporal sins appears wildly disproportionate and incompatible with unconditional divine love.',
      coreResponse:
        'Biblical judgment is not arbitrary torture inflicted on eager penitents; it is God’s righteous refusal to leave injustice unaddressed combined with honoring human refusal of his grace. Moreover, Scripture uses diverse apocalyptic metaphors—fire, darkness, destruction—around which faithful Christians hold distinct exegetical views.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Justice is an indispensable dimension of love.',
        rationale:
          'A God who never judges persistent cruelty, exploitation, and unrepentant harm would be morally indifferent to victims.',
        principleIds: [8, 14],
      },
      {
        stepNumber: 2,
        claim: 'Distinguish symbolic apocalyptic language from wooden literalism (Principles 3, 11).',
        rationale:
          'Darkness (Matt 25:30) and fire (Matt 25:41) cannot both be flatly physical at once; both symbolize solemn exclusion from God’s life-giving presence.',
        principleIds: [3, 11],
      },
      {
        stepNumber: 3,
        claim: 'Judgment aligns with persistent rejection of grace ("the doors are locked from the inside").',
        rationale:
          'In C. S. Lewis’s famous phrase, humanity ultimately consists of those who say to God "Your will be done" and those to whom God sorrowfully says "Your will be done."',
        principleIds: [6, 18],
      },
    ],
    principleProofs: [
      {
        principleId: 2,
        howItProvesPoint:
          'Studying Greek words like "aionios" (eternal/age-to-come) and "apoleia" (destruction/ruin) shows why faithful exegetes weigh both endless existence and final destruction.',
      },
      {
        principleId: 11,
        howItProvesPoint:
          'Gehenna (Jerusalem’s valley of burning refuse/past idolatry) functions symbolically across the Gospels rather than as a cartoonish pitchfork underworld.',
      },
      {
        principleId: 19,
        howItProvesPoint:
          'Comparing English renderings of "Sheol," "Hades," and "Gehenna" prevents collapsing intermediate death and final judgment into one blurred idea.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Matthew 25:31–46',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 25,
        startVerse: 31,
        endVerse: 46,
        contextExplanation:
          'Jesus’ judgment scene ties final destiny directly to concrete treatment of the hungry, stranger, sick, and imprisoned—using parallel terms "eternal punishment" and "eternal life."',
        principleIds: [3, 10, 13],
      },
      {
        label: '2 Peter 3:9',
        bookId: '2-peter',
        bookName: '2 Peter',
        chapter: 3,
        startVerse: 9,
        endVerse: 9,
        contextExplanation:
          'Explains why judgment delays: God is patient, "not wishing any to perish, but all to come to conversion."',
        principleIds: [6, 8],
      },
      {
        label: 'Romans 2:5–8',
        bookId: 'romans',
        bookName: 'Romans',
        chapter: 2,
        startVerse: 5,
        endVerse: 8,
        contextExplanation:
          'Links final judgment strictly to truth and patient justice—"according to his works"—never arbitrary favoritism.',
        principleIds: [8, 14],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'If God loves everyone and wants all saved, why wouldn’t God eventually persuade or heal every hardened heart after death?',
        directResponse:
          'Christian traditions weigh this seriously: classical views hold that free moral agency can permanently reject love and that eternal punishment reflects the gravity of rejecting infinite Goodness; conditionalists argue the wicked genuinely perish ("second death") rather than endure unending torment; while hopeful universalists trust restorative mercy without guaranteeing presumption.',
        principleIds: [8, 11, 16],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Eternal Conscious Torment (Traditional View)',
        summary:
          'Interprets Matthew 25:46 and Revelation 14:11 / 20:10 as unending conscious separation and sorrow.',
        proponentsOrTradition: 'Augustine, Aquinas, Mainstream Catholic/Protestant Orthodoxy',
      },
      {
        positionTitle: 'Conditional Immortality / Annihilationism',
        summary:
          'Holds that immortality is a gift only in Christ; the unrepentant suffer just judgment ending in true destruction ("second death," Rom 6:23; Matt 10:28).',
        proponentsOrTradition: 'John Stott, Edward Fudge, Clark Pinnock',
      },
      {
        positionTitle: 'Cautious / Hopeful Universalism',
        summary:
          'Hopes or argues that Christ’s redemptive victory ultimately heals and reconciles all creation (Col 1:20), while affirming solemn post-mortem purification.',
        proponentsOrTradition: 'Gregory of Nyssa, Hans Urs von Balthasar, David Bentley Hart',
      },
    ],
    scholarlySources: [
      'Preston Sprinkle (ed.), Four Views on Hell (2nd ed., 2016)',
      'Edward Fudge, The Fire That Consumes (3rd ed., 2011)',
    ],
    videoResources: [
      {
        title: 'The Truth About Hell, Part 1 (Selected Scriptures)',
        speaker: 'John MacArthur',
        channel: 'Grace to You',
        url: 'https://www.youtube.com/watch?v=JsSwjI9BfwY',
        note: 'Expository overview of what Jesus and Scripture teach about final justice and divine holiness.',
      },
      {
        title: 'Does God Send People to Hell for Not Believing in Jesus?',
        speaker: 'Dr. Frank Turek',
        channel: 'CrossExamined / Skywalk Media',
        url: 'https://www.youtube.com/watch?v=7E6pIK4TDwg',
        note: 'Explains why final judgment honors human moral freedom rather than forcing compulsory communion.',
      },
    ],
    updatedAt: '2026-12-02',
  },

  // =========================================================================
  // TRACK 2: Existence, Attributes, and Worldviews
  // =========================================================================
  {
    id: 'existence-arguments-god',
    trackId: 'existence-worldviews',
    shortTitle: 'Arguments For & Against God’s Existence',
    question: 'Are there rational arguments for God’s existence, or is belief merely wishful thinking?',
    postureNote:
      'Arguments don’t convert hearts alone, yet they clear intellectual roadblocks by showing theism fits reality’s deepest features more coherently than materialism.',
    sixtySecondSummary: {
      objectionFraming:
        'Skeptics argue religious belief stems from psychological comfort or "God-of-the-gaps" ignorance, whereas science explains the universe strictly through matter and natural law.',
      coreResponse:
        'The strongest arguments do not plug gaps in physics—they ask why anything exists at all (contingency), why the universe began (cosmological), why physical constants permit life (fine-tuning), and why objective moral obligations and conscious reason exist.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Cosmological / Contingency Argument: Why is there something rather than nothing?',
        rationale:
          'Everything inside the universe is contingent (could have failed to exist or been different). A complete explanation of contingent reality points to a necessary, non-contingent foundation.',
        principleIds: [8, 18],
      },
      {
        stepNumber: 2,
        claim: 'Kalam Argument: Whatever begins to exist has a cause; the universe began.',
        rationale:
          'Both philosophical impossibilities of traversing an actual infinite past and standard Big Bang cosmology point to a finite temporal beginning rooted outside space-time-matter.',
        principleIds: [14],
      },
      {
        stepNumber: 3,
        claim: 'Teleological (Fine-Tuning) & Moral Arguments.',
        rationale:
          'Life-permitting constants and universal moral intuition ("torturing infants for fun is objectively wrong") make deep sense if reality flows from a rational, good Mind rather than blind chemical accidents.',
        principleIds: [1, 17],
      },
    ],
    principleProofs: [
      {
        principleId: 1,
        howItProvesPoint:
          'In Acts 17, Paul engages Greek Stoics and Epicureans using shared philosophical observation ("in Him we live and move") before introducing Jesus—modeling culturally fluent apologetics.',
      },
      {
        principleId: 8,
        howItProvesPoint:
          'Scripture teaches both general revelation (creation declaring God’s glory) and special revelation (Word and Christ), harmonizing reason and faith.',
      },
      {
        principleId: 18,
        howItProvesPoint:
          'Biblical writers assume a purposeful, ordered Creator rather than blind fate or competing pagan deities.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Romans 1:19–20',
        bookId: 'romans',
        bookName: 'Romans',
        chapter: 1,
        startVerse: 19,
        endVerse: 20,
        contextExplanation:
          'Paul affirms that God’s eternal power and divine nature are clearly perceived through what has been made.',
        principleIds: [6, 8],
      },
      {
        label: 'Psalm 19:1–4',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 19,
        startVerse: 1,
        endVerse: 4,
        contextExplanation:
          'Hebrew poetry celebrating wordless cosmic testimony ("the heavens declare") before turning to Torah’s verbal light.',
        principleIds: [3, 13],
      },
      {
        label: 'Acts 17:24–28',
        bookId: 'acts',
        bookName: 'Acts',
        chapter: 17,
        startVerse: 24,
        endVerse: 28,
        contextExplanation:
          'Paul quotes pagan poets Aratus and Epimenides to establish common philosophical ground around one Creator.',
        principleIds: [1, 5, 6],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          '"Who created God?"—and couldn’t a multiverse explain fine-tuning without needing an intelligent Designer?',
        directResponse:
          'First, the premise is "everything that *begins* or is *contingent* requires a cause/explanation"—an eternal, necessary God never began. Second, any multiverse-generating mechanism would itself require precise physical laws and initial conditions to produce life-permitting universes, pushing the need for explanation back one step.',
        principleIds: [18],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Classical / Evidential Natural Theology',
        summary:
          'Uses deductive and cumulative probabilistic arguments (Aquinas, William Lane Craig, Richard Swinburne) to show theism is rationally superior.',
        proponentsOrTradition: 'Thomistic & Classical Apologetics',
      },
      {
        positionTitle: 'Reformed / Presuppositional Epistemology',
        summary:
          'Holds belief in God can be "properly basic" without prior syllogisms, and critiques autonomous human reason apart from revelation.',
        proponentsOrTradition: 'Alvin Plantinga, Cornelius Van Til',
      },
    ],
    scholarlySources: [
      'William Lane Craig, Reasonable Faith (3rd ed., 2008)',
      'Edward Feser, Five Proofs of the Existence of God (2017)',
      'Timothy Keller, The Reason for God (2008)',
    ],
    videoResources: [
      {
        title: 'I Don’t Have Enough Faith To Be An Atheist (Full Lecture)',
        speaker: 'Dr. Frank Turek',
        channel: 'Revival Christian Fellowship',
        url: 'https://www.youtube.com/watch?v=0fd7bvruM8U',
        note: 'Walks through the Cosmological, Teleological (Fine-Tuning), Moral, and Historical Resurrection arguments.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'existence-free-will-sovereignty',
    trackId: 'existence-worldviews',
    shortTitle: 'Free Will vs. Divine Foreknowledge',
    question: 'If God already knows everything we will do, are our choices truly free—and is God unfair in salvation?',
    postureNote:
      'Believers themselves hold humble, differing frameworks here. Avoid making one philosophical resolution a test of Christian fellowship.',
    sixtySecondSummary: {
      objectionFraming:
        'If God infallibly knows tomorrow’s choice today, it seems impossible to choose otherwise—meaning human freedom is an illusion and divine judgment unfair.',
      coreResponse:
        'Knowing an event in advance does not *cause* it, any more than a reliable barometer causes rain or watching a recorded game determines the players’ moves. Scripture affirms both God’s unshakeable sovereign purpose and genuine human accountability.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Distinguish chronological causation from timeless knowledge.',
        rationale:
          'God does not foresee the future because he coerces it; rather, God’s timeless awareness encompasses all free human choices as they genuinely occur.',
        principleIds: [2, 18],
      },
      {
        stepNumber: 2,
        claim: 'Scripture teaches compatibilist-style concurrence without excusing sin.',
        rationale:
          'Genesis 50:20 ("you meant evil… God meant it for good") and Acts 2:23 show God’s redemptive plan weaving through real, responsible human agency.',
        principleIds: [8, 10],
      },
      {
        stepNumber: 3,
        claim: 'Read Romans 9–11 continuously rather than ripping verse 21 out of flow (Principle 7).',
        rationale:
          'Reading Romans 9 alongside chapters 10 and 11 shows Paul is addressing God’s covenantal faithfulness to Israel and Gentile inclusion—ending in 11:32 with mercy on all, not mechanical fatalism.',
        principleIds: [7, 9, 13],
      },
    ],
    principleProofs: [
      {
        principleId: 7,
        howItProvesPoint:
          'Continuous reading of Romans 9–11 prevents isolating clay-and-potter imagery from Paul’s urgent missionary call ("whoever calls on the name of the Lord," 10:13).',
      },
      {
        principleId: 9,
        howItProvesPoint:
          'Covenant election in the Bible is primarily corporate election *for blessing the nations* (Abraham -> Israel -> Messiah -> Church), not arbitrary exclusion.',
      },
      {
        principleId: 12,
        howItProvesPoint:
          'Paul’s potter metaphor in Romans 9 alludes directly to Jeremiah 18:1–10—where the potter explicitly *changes* course when nations repent!',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Genesis 50:19–20',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 50,
        startVerse: 19,
        endVerse: 20,
        contextExplanation:
          'Joseph holds both brothers’ real moral intent ("you intended evil") and God’s sovereign providence ("God intended it for good") together without contradiction.',
        principleIds: [6, 8, 10],
      },
      {
        label: 'Jeremiah 18:5–10',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 18,
        startVerse: 5,
        endVerse: 10,
        contextExplanation:
          'The Old Testament source behind Romans 9:21 demonstrates that the divine Potter responds dynamically to human repentance or stubbornness.',
        principleIds: [8, 12],
      },
      {
        label: 'Acts 2:23',
        bookId: 'acts',
        bookName: 'Acts',
        chapter: 2,
        startVerse: 23,
        endVerse: 23,
        contextExplanation:
          'Peter affirms both "the determinate counsel and foreknowledge of God" and genuine moral guilt for crucifying Jesus.',
        principleIds: [8, 14],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'If God couldn’t be wrong about what I’ll eat for breakfast tomorrow, then I cannot possibly choose differently—so libertarian freedom fails.',
        directResponse:
          'Notice modal logic’s scope fallacy: "Necessarily, if God knows X, X happens" does NOT equal "If God knows X, X happens *by necessity*." My free choice tomorrow is what grounds God’s timeless knowledge today, not the reverse.',
        principleIds: [18],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Molinism (Middle Knowledge)',
        summary:
          'God knows what every free creature *would* freely do in any circumstance and actualizes a world achieving his redemptive purposes without coercion.',
        proponentsOrTradition: 'Luis de Molina, William Lane Craig, Alvin Plantinga',
      },
      {
        positionTitle: 'Reformed Compatibilism',
        summary:
          'Freedom means acting without external compulsion according to one’s deepest desires; God sovereignly renews fallen desires by grace.',
        proponentsOrTradition: 'Augustine, John Calvin, Jonathan Edwards',
      },
      {
        positionTitle: 'Classical Arminian / Wesleyan Foreknowledge',
        summary:
          'God’s exhaustive foreknowledge encompasses libertarian human choices enabled universally by prevenient grace.',
        proponentsOrTradition: 'Jacobus Arminius, John Wesley, Roger Olson',
      },
    ],
    scholarlySources: [
      'James Beilby & Paul Eddy (eds.), Divine Foreknowledge: Four Views (2001)',
      'N. T. Wright, The Letter to the Romans (NIB Commentary)',
    ],
    videoResources: [
      {
        title: 'Does God Choose Who Gets Saved? Predestination vs. Free Will',
        speaker: 'John MacArthur',
        channel: 'Dial In Ministries',
        url: 'https://www.youtube.com/watch?v=88WvD_Tvv_o',
        note: 'Presents the Reformed view holding together divine sovereign election and human responsibility.',
      },
      {
        title: 'How Can Free Will and God’s Foreknowledge Coexist?',
        speaker: 'Dr. Frank Turek',
        channel: 'CrossExamined / Daily Reflection',
        url: 'https://www.youtube.com/watch?v=TPv06B4UmG8',
        note: 'Shows why knowing a future free choice does not causally force that choice.',
      },
      {
        title: 'Divine Foreknowledge & Molinism',
        speaker: 'Dr. William Lane Craig',
        channel: 'Closer To Truth',
        url: 'https://www.youtube.com/watch?v=eMki6PUqiNw',
        note: 'Philosophical exposition of Middle Knowledge and libertarian agency.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'existence-truth-worldviews',
    trackId: 'existence-worldviews',
    shortTitle: 'Objective Truth, Morality & Secularism',
    question: 'Isn’t truth relative to culture—and can secular humanism ground dignity and human rights without God?',
    postureNote:
      'Affirm freely that atheists and secularists genuinely live moral, compassionate lives! The question is not whether non-believers can *be* good, but which worldview best *accounts* for objective moral obligation.',
    sixtySecondSummary: {
      objectionFraming:
        'Truth claims in religion reflect cultural conditioning, and secular humanism champions universal human rights purely through empathy and social evolution without invoking God.',
      coreResponse:
        'Relativism collapses on itself ("is it objectively true that there is no objective truth?"). Meanwhile, moral realism requires an ontological anchor higher than accidental evolutionary survival instincts—which Scripture grounds in the Imago Dei (humanity bearing God’s image).',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Distinguish moral *epistemology* (knowing right/wrong) from moral *ontology* (why moral duties exist).',
        rationale:
          'Everyone can recognize human dignity through conscience (Rom 2:14–15). Yet on strict materialism, "rights" are useful evolutionary fictions rather than binding metaphysical truths.',
        principleIds: [8, 17],
      },
      {
        stepNumber: 2,
        claim: 'Distinguish cultural diversity of application from universal moral reality (Principle 17).',
        rationale:
          'C. S. Lewis noted that even cultures differing on details appeal to a shared standard of fairness whenever someone cries "that’s unjust!"',
        principleIds: [1, 17],
      },
      {
        stepNumber: 3,
        claim: 'Historical roots of equal human dignity trace back to Genesis 1:26–27.',
        rationale:
          'Historians like Tom Holland document how Western concepts of universal human rights—protecting the weak, enslaved, and marginalized—emerged directly from Judeo-Christian Imago Dei theology.',
        principleIds: [4, 9, 14],
      },
    ],
    principleProofs: [
      {
        principleId: 1,
        howItProvesPoint:
          'Unlike surrounding ancient Near Eastern myths where only kings bore a god’s image, Genesis 1:27 democratizes the divine image to every man and woman.',
      },
      {
        principleId: 17,
        howItProvesPoint:
          'Principle 17 clarifies why timeless moral norms (justice, mercy, truthfulness) stand above shifting cultural fashions.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Genesis 1:26–27',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 1,
        startVerse: 26,
        endVerse: 27,
        contextExplanation:
          'Establishes universal human equality and dignity before any tribe, class, or empire.',
        principleIds: [1, 9, 17],
      },
      {
        label: 'Romans 2:14–15',
        bookId: 'romans',
        bookName: 'Romans',
        chapter: 2,
        startVerse: 14,
        endVerse: 15,
        contextExplanation:
          'Affirms that people without written biblical law still carry moral law inscribed in conscience.',
        principleIds: [8, 17],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'Euthyphro Dilemma: Is something good merely because God commands it (making morality arbitrary), or does God command it because it’s independently good (making morality higher than God)?',
        directResponse:
          'This is a false dilemma that ignores a third option: goodness is neither arbitrary whim nor an external standard above God; goodness is rooted in God’s own eternal, loving character (compassion, truth, justice). God commands what is good because God *is* Good.',
        principleIds: [8, 18],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Natural Law Realism',
        summary:
          'Reason and conscience universally apprehend foundational moral truths inscribed by the Creator in human nature.',
        proponentsOrTradition: 'Thomas Aquinas, C. S. Lewis, John Finnis',
      },
      {
        positionTitle: 'Divine Character / Modified Command Ethics',
        summary:
          'Moral obligations flow from the loving commands of an essentially good and just God.',
        proponentsOrTradition: 'Robert Merrihew Adams, William Alston',
      },
    ],
    scholarlySources: [
      'C. S. Lewis, Mere Christianity (Book I, 1952)',
      'Tom Holland, Dominion: How the Christian Revolution Remade the World (2019)',
    ],
    videoResources: [
      {
        title: 'Is God’s Morality Truly Objective?',
        speaker: 'Dr. Frank Turek',
        channel: 'CrossExamined / Daily Reflection',
        url: 'https://www.youtube.com/watch?v=vwfImOzPjUg',
        note: 'Answers the Euthyphro dilemma by grounding objective goodness in God’s unchanging character.',
      },
      {
        title: 'Answering an Atheist’s Biggest Objections to Objective Truth & Morality',
        speaker: 'Dr. Frank Turek',
        channel: 'Maybe God Podcast',
        url: 'https://www.youtube.com/watch?v=Zhg0BiO2F4U',
        note: 'Distinguishes knowing morality from grounding objective moral duties without God.',
      },
    ],
    updatedAt: '2026-12-02',
  },

  // =========================================================================
  // TRACK 3: Scripture, Canon, and History
  // =========================================================================
  {
    id: 'scripture-manuscript-reliability',
    trackId: 'scripture-canon',
    shortTitle: 'Manuscript Reliability & Textual Variants',
    question: 'Haven’t the biblical manuscripts been copied and altered so many times over centuries that we can’t know the original words?',
    postureNote:
      'Never exaggerate ("zero errors!") or panic about variants. Principle 20 celebrates transparent manuscript comparison rather than hiding it.',
    sixtySecondSummary: {
      objectionFraming:
        'We lack the original autographs, and surviving New Testament manuscripts contain hundreds of thousands of variants—so how can anyone trust today’s text?',
      coreResponse:
        'Counting "400,000 variants" sounds alarming only until you realize the NT has ~5,800 Greek manuscripts (more than any ancient work by orders of magnitude): one spelling difference across 3,000 copies counts as 3,000 variants! Over 99% of variants are trivial spelling/word-order shifts, and zero core Christian doctrines hang on any disputed variant.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Compare manuscript volume and time-gap against other ancient histories.',
        rationale:
          'Tacitus, Caesar, and Plato survive in 10–250 copies written 700–1,400 years after the originals; the NT boasts ~5,800 Greek manuscripts (plus 10,000+ Latin and early versions), with fragments (P52) within decades.',
        principleIds: [20],
      },
      {
        stepNumber: 2,
        claim: 'Because copying was decentralized across continents, no single editor could rewrite the text.',
        rationale:
          'Unlike an empire-controlled revision, manuscripts spread independently across Egypt, Syria, Greece, Italy, and North Africa—allowing scholars to spot and isolate late scribal expansions (like the Comma Johanneum in 1 John 5:7).',
        principleIds: [4, 20],
      },
      {
        stepNumber: 3,
        claim: 'Dead Sea Scrolls (Qumran) confirmed extraordinary Old Testament preservation.',
        rationale:
          'Discoveries pushing Hebrew manuscripts 1,000 years earlier than the Masoretic Text showed remarkably faithful transmission (e.g., the Great Isaiah Scroll matches Masoretic Isaiah word-for-word over 95% of the text, mostly orthographic shifts).',
        principleIds: [19, 20],
      },
    ],
    principleProofs: [
      {
        principleId: 19,
        howItProvesPoint:
          'Understanding why modern translations bracket Mark 16:9–20 or John 7:53–8:11 shows scholarly honesty in action, not cover-up.',
      },
      {
        principleId: 20,
        howItProvesPoint:
          'Textual criticism compares Papyrus P46, P66, P75, Sinaiticus, and Vaticanus to reconstruct the earliest reading with high confidence.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Luke 1:1–4',
        bookId: 'luke',
        bookName: 'Luke',
        chapter: 1,
        startVerse: 1,
        endVerse: 4,
        contextExplanation:
          'Luke emphasizes orderly investigation grounded in living eyewitnesses and written sources circulating early.',
        historicalEvidenceNote:
          'Matched by external patristic citations (Irenaeus, Clement, Tertullian) reconstructing virtually the entire NT even if manuscripts vanished.',
        principleIds: [4, 5, 6],
      },
      {
        label: '1 Corinthians 15:3–8',
        bookId: '1-corinthians',
        bookName: '1 Corinthians',
        chapter: 15,
        startVerse: 3,
        endVerse: 8,
        contextExplanation:
          'Written c. AD 53–55, Paul cites an even earlier oral creed he "received" within 3–5 years of the crucifixion—demonstrating stable early transmission.',
        principleIds: [2, 4, 20],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'Even if 99% of variants are minor, isn’t the earliest century of copying—before our large papyri around AD 200—the period when big changes like John 7:53–8:11 or Mark 16:9–20 crept in?',
        directResponse:
          'Notice how we *know* John 7:53–8:11 and Mark 16:9–20 are later additions: precisely because our earliest Alexandrian manuscripts and early church fathers lack them! That proves our manuscript method detects additions reliably rather than concealing them.',
        principleIds: [19, 20],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Reasoned Eclecticism (Critical Text)',
        summary:
          'Weighs earliest Alexandrian papyri alongside internal scribal probabilities (basis of most modern academic translations).',
        proponentsOrTradition: 'Bruce Metzger, Daniel Wallace, UBS/NA28',
      },
      {
        positionTitle: 'Byzantine / Majority Text Tradition',
        summary:
          'Gives greater weight to broad numerical consensus across medieval Greek Byzantine manuscripts.',
        proponentsOrTradition: 'Eastern Orthodox Liturgical & Majority Text Scholars',
      },
    ],
    scholarlySources: [
      'Bruce M. Metzger & Bart D. Ehrman, The Text of the New Testament (4th ed., 2005)',
      'Peter J. Gurry & Elijah Hixson (eds.), Myths and Mistakes in New Testament Textual Criticism (2019)',
    ],
    videoResources: [
      {
        title: 'Why I Choose to Believe the Bible',
        speaker: 'Dr. Voddie Baucham',
        channel: 'Grace Family Baptist Church',
        url: 'https://www.youtube.com/watch?v=nMfKlqMNnw0',
        note: 'Classic presentation on manuscript reliability, eyewitness proximity, and internal biblical coherence.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'scripture-canon-formation',
    trackId: 'scripture-canon',
    shortTitle: 'Canon Formation & Excluded Texts',
    question: 'Didn’t Emperor Constantine or political church councils arbitrarily pick the Bible books and suppress Gnostic gospels?',
    postureNote:
      'Clarify historical timeline facts gently: the core New Testament was recognized organically by churches two centuries before Nicaea.',
    sixtySecondSummary: {
      objectionFraming:
        'Power-hungry bishops at Nicaea (AD 325) allegedly voted on which gospels made the cut while banning rival texts like the Gospel of Thomas or Mary.',
      coreResponse:
        'Constantine and the Council of Nicaea never voted on the biblical canon at all (Nicaea addressed Christ’s divinity vs. Arius). Nearly 85% of the NT—the four Gospels, Acts, and 13 Pauline letters—was already treated as authoritative Scripture across distant churches by AD 150–200, while Gnostic texts appeared much later and contradicted apostolic witness.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Check the chronology of Nicaea (AD 325) vs. early canon lists.',
        rationale:
          'The Muratorian Fragment (~AD 170–200), Irenaeus (AD 180, insisting on *four* Gospels), and Papyrus P45/P46/P75 prove churches recognized the core canon long before Christianity became legal.',
        principleIds: [4, 20],
      },
      {
        stepNumber: 2,
        claim: 'Councils recognized authority rather than inventing it.',
        rationale:
          'Just as astronomers recognize planets rather than creating them, fourth-century synods (Hippo, Carthage) formally ratified books already read liturgically across churches.',
        principleIds: [5, 8],
      },
      {
        stepNumber: 3,
        claim: 'Three transparent historical criteria governed recognition.',
        rationale:
          '(1) Apostolicity (first-century apostolic circle), (2) Orthodoxy (harmony with existing OT/apostolic rule of faith—Principle 8), and (3) Catholicity (widespread early public reading across diverse regions).',
        principleIds: [5, 8, 15],
      },
    ],
    principleProofs: [
      {
        principleId: 4,
        howItProvesPoint:
          'Checking actual fourth-century historical records dismantles popular fiction about Constantine inventing the Bible.',
      },
      {
        principleId: 8,
        howItProvesPoint:
          'Excluded texts like the Gospel of Thomas (denying creation’s goodness, claiming women must become male to enter life, Logion 114) clashed directly with Old Testament creation and apostolic witness.',
      },
    ],
    scripturalAnchors: [
      {
        label: '2 Peter 3:15–16',
        bookId: '2-peter',
        bookName: '2 Peter',
        chapter: 3,
        startVerse: 15,
        endVerse: 16,
        contextExplanation:
          'Shows Paul’s letters already collected and classed alongside "the rest of the Scriptures" within the first century.',
        principleIds: [4, 8],
      },
      {
        label: '1 Timothy 5:18',
        bookId: '1-timothy',
        bookName: '1 Timothy',
        chapter: 5,
        startVerse: 18,
        endVerse: 18,
        contextExplanation:
          'Quotes Deuteronomy 25:4 and Luke 10:7 side-by-side under the single authoritative formula "the Scripture says."',
        principleIds: [8, 12],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'What about disputed books like Hebrews, James, 2 Peter, Revelation, or the Shepherd of Hermas—and why do Catholic/Orthodox Bibles include Deuterocanonical (Apocryphal) books while Protestants don’t?',
        directResponse:
          'Transparency builds trust: a handful of "spoken-against" (*antilegomena*) NT books took longer to gain universal recognition precisely because churches verified apostolic credentials rigorously before accepting them. Regarding OT Apocrypha, the Hebrew Tanakh recognized 24 books (our 39 OT books), which Jesus affirmed ("Law, Prophets, and Psalms," Luke 24:44), while Greek Septuagint codices bundled helpful intertestamental Jewish writings.',
        principleIds: [4, 8, 20],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Protestant 66-Book Canon',
        summary:
          'Follows Jesus and the Palestinian Hebrew canon for the Old Testament (39 books) plus the 27-book New Testament.',
        proponentsOrTradition: 'Reformed, Baptist, Evangelical, Anglican (Article VI)',
      },
      {
        positionTitle: 'Roman Catholic & Orthodox Wider Canons',
        summary:
          'Include the Greek Septuagint Deuterocanonical books (e.g., Tobit, Wisdom, 1–2 Maccabees) as part of the Old Testament.',
        proponentsOrTradition: 'Roman Catholic & Eastern Orthodox Churches',
      },
    ],
    scholarlySources: [
      'Michael J. Kruger, Canon Revisited (2012)',
      'F. F. Bruce, The Canon of Scripture (1988)',
    ],
    videoResources: [
      {
        title: 'The Definition of Canon: The New Testament Canon',
        speaker: 'Dr. Michael Kruger',
        channel: 'Ligonier Ministries',
        url: 'https://www.youtube.com/watch?v=SqiXb0jN5tI',
        note: 'Explains how early churches organically recognized apostolic writings long before fourth-century councils.',
      },
      {
        title: 'Can I Trust the Bible? Episode 3: The Council of Nicaea',
        speaker: 'Wes Huff',
        channel: 'Apologetics Canada',
        url: 'https://www.youtube.com/watch?v=lpsKNd8tqHI',
        note: 'Debunks myths about Constantine selecting the Bible and explains why Gnostic texts were excluded.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'scripture-contradictions-genre',
    trackId: 'scripture-canon',
    shortTitle: 'Alleged Contradictions & Literary Genre',
    question: 'Don’t the Gospels and Old Testament books contradict each other on dates, numbers, and eyewitness details?',
    postureNote:
      'Never force harmonizations that distort plain grammar. Honest attention to ancient biography conventions and genre resolves real puzzles cleanly.',
    sixtySecondSummary: {
      objectionFraming:
        'Matthew and Luke differ on Jesus’ genealogies and nativity details; Judas’s death differs between Matthew 27 and Acts 1; and Kings vs. Chronicles show differing troop/age numbers.',
      coreResponse:
        'Applying Principles 1, 3, 6, 7, 10, and 20 exposes modern anachronisms: ancient Greco-Roman biographies ("bioi") grouped events topically rather than rigidly chronologically, complementary eyewitness reports highlight distinct angles (like two courtroom testimonies), and a tiny handful of scribal numeral copy slips affect zero doctrines.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Independent witnesses naturally notice complementary details (Principle 5).',
        rationale:
          'When Matthew highlights one angel/blind man and Luke/Mark mention two or a young man inside the tomb, omitting a companion is not denying them—verbatim identical stories would actually signal collusion.',
        principleIds: [3, 5, 6],
      },
      {
        stepNumber: 2,
        claim: 'Ancient biography arranged material thematically rather than by modern stopwatch (Principle 3).',
        rationale:
          'In Matthew 4 vs. Luke 4, Luke reorders Jesus’ temptation sequence to climax in Jerusalem’s temple—matching Luke’s theological geography rather than contradicting Matthew.',
        principleIds: [3, 6, 13],
      },
      {
        stepNumber: 3,
        claim: 'Distinguish genuine complementary scenes from minor copyist numeral slips (Principle 20).',
        rationale:
          'In 2 Kings 8:26 vs. 2 Chronicles 22:2 (Ahaziah aged 22 vs. 42), Hebrew alphabetical letter-numerals (*kaph* = 20 vs. *mem* = 40) easily blurred in copying—a copyist slip resolved via textual criticism.',
        principleIds: [2, 20],
      },
    ],
    principleProofs: [
      {
        principleId: 3,
        howItProvesPoint:
          'Identifying ancient Greco-Roman biography (*bios*) explains thematic ordering and paraphrased speech summaries before recording technology existed.',
      },
      {
        principleId: 10,
        howItProvesPoint:
          'Examining lexical nuance (e.g., legal royal line vs. biological line in genealogies, or two phases of Judas’s death/burial purchase) reveals complementary fit.',
      },
      {
        principleId: 20,
        howItProvesPoint:
          'Admitting rare Hebrew numeral scribal errors honors manuscript evidence instead of defending indefensible copy typos.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Matthew 27:5',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 27,
        startVerse: 5,
        endVerse: 5,
        contextExplanation:
          'Records Judas’s initial act (hanging himself), while Acts 1:18 describes the subsequent physical aftermath and priests buying the field with his returned silver.',
        principleIds: [5, 6, 10],
      },
      {
        label: 'Acts 1:18–19',
        bookId: 'acts',
        bookName: 'Acts',
        chapter: 1,
        startVerse: 18,
        endVerse: 19,
        contextExplanation:
          'Luke emphasizes the grotesque fate of Judas’s fallen body and why Jerusalem residents called the plot "Field of Blood."',
        principleIds: [3, 6, 10],
      },
      {
        label: 'John 20:1–12',
        bookId: 'john',
        bookName: 'John',
        chapter: 20,
        startVerse: 1,
        endVerse: 12,
        contextExplanation:
          'Notice John 20:2 ("we do not know where they laid him")—Mary’s plural "we" quietly confirms other women were present with her just as the Synoptics report!',
        principleIds: [7, 10],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'What about Luke 2:2 placing Quirinius’s census under Herod the Great (who died ~4 BC) when Quirinius governed Syria in AD 6?',
        directResponse:
          'Scholars recognize this as a genuine historical question. Two principled explanations exist: (1) Luke’s Greek *prote* ("before" or "first") can read "this census took place *before* Quirinius was governing Syria" (just as *protos* means "before" in John 1:15, 30), or (2) Quirinius held an earlier military command/legateship in the East around 6–4 BC prior to his AD 6 governorship.',
        principleIds: [2, 4, 20],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Chicago Statement Inerrancy (Original Autographs)',
        summary:
          'Affirms Scripture is completely truthful in all it intends to assert, allowing phenomenological language, topical ordering, and rare later copyist slips.',
        proponentsOrTradition: 'Evangelical Biblical Scholarship (ICBI 1978)',
      },
      {
        positionTitle: 'Infallibility / Redemptive Sufficiency',
        summary:
          'Holds Scripture is completely reliable in its theological and redemptive witness while allowing minor incidental historical inaccuracies.',
        proponentsOrTradition: 'Mainline & Moderate Evangelical Scholars (e.g., Michael Bird)',
      },
    ],
    scholarlySources: [
      'Craig Blomberg, The Historical Reliability of the New Testament (2016)',
      'Richard Burridge, What Are the Gospels? (2004)',
    ],
    videoResources: [
      {
        title: '8 Reasons Why We Can Trust the Gospel Writers',
        speaker: 'Dr. Frank Turek',
        channel: 'CrossExamined',
        url: 'https://www.youtube.com/watch?v=VIfI0QVlolE',
        note: 'Explains independent eyewitness differences, topical arrangement (Principle 3), and undesigned coincidences.',
      },
    ],
    updatedAt: '2026-12-02',
  },

  // =========================================================================
  // TRACK 4: Jesus, Resurrection, and Salvation
  // =========================================================================
  {
    id: 'jesus-resurrection-evidence',
    trackId: 'jesus-salvation',
    shortTitle: 'Historical Evidence & Resurrection Theories',
    question: 'What serious historical evidence exists that Jesus rose bodily—and why do alternative theories fail?',
    postureNote:
      'Focus first on facts accepted by nearly all critical historians (believers and skeptics alike), then ask which explanation accounts for every fact without straining history.',
    sixtySecondSummary: {
      objectionFraming:
        'Dead people don’t rise; the resurrection stories sound like pious legends, grief hallucinations, or stolen-body rumors invented decades later.',
      coreResponse:
        'Using the "Minimal Facts" shared by virtually all critical historians—Jesus’ death by crucifixion, the empty tomb discovered by women, early resurrection creed within 3–5 years (1 Cor 15), disciples’ sincere transformation, and conversions of skeptics Paul and James—every naturalistic hypothesis collapses against at least one bedrock fact.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Fact 1 & 2: Public Roman crucifixion and early empty tomb discovered by women.',
        rationale:
          'In first-century Judea, female testimony carried low legal weight (Principle 1). No fabricator inventing a believable resurrection hoax would make Mary Magdalene and women the primary witnesses.',
        principleIds: [1, 4, 5],
      },
      {
        stepNumber: 2,
        claim: 'Fact 3: Early pre-Pauline creed in 1 Corinthians 15:3–7 dates within 3–5 years of Calvary.',
        rationale:
          'Too early for gradual legend-building to displace living eyewitnesses—most of the 500 witnesses Paul names were still alive to verify or refute the claim.',
        principleIds: [4, 20],
      },
      {
        stepNumber: 3,
        claim: 'Fact 4: Conversion of hostile persecutor Saul and skeptical brother James.',
        rationale:
          'Grief bereavement visions do not happen to enemies rejoicing in Jesus’ death (Paul) or skeptical family members (James, John 7:5), nor do visions empty a physical tomb or happen to groups simultaneously.',
        principleIds: [5, 6],
      },
      {
        stepNumber: 4,
        claim: 'Why Hallucination, Swoon, and Conspiracy fail.',
        rationale:
          'People do not die willingly for a hoax they knowingly concocted; a half-dead bleeding scourged survivor would not inspire worship as "Lord of Life"; and private subjective visions leave a verifiable corpse inside Joseph of Arimathea’s tomb.',
        principleIds: [4, 18],
      },
    ],
    principleProofs: [
      {
        principleId: 1,
        howItProvesPoint:
          'First-century Jewish resurrection expectation meant bodily raising of *all* righteous dead at history’s end—never an isolated Messiah rising mid-history alone—making invention implausible.',
      },
      {
        principleId: 4,
        howItProvesPoint:
          'Corroborated outside the Bible by Tacitus, Josephus, Pliny, and Lucian regarding Jesus’ crucifixion under Pilate and early worship of Christ.',
      },
      {
        principleId: 12,
        howItProvesPoint:
          'First Corinthians 15 ties resurrection directly to "according to the Scriptures" (Ps 16:10; Isa 53)—connecting OT expectation with historical event.',
      },
    ],
    scripturalAnchors: [
      {
        label: '1 Corinthians 15:3–8',
        bookId: '1-corinthians',
        bookName: '1 Corinthians',
        chapter: 15,
        startVerse: 3,
        endVerse: 8,
        contextExplanation:
          'The earliest surviving historical document of the resurrection, employing technical rabbinic transmission terms ("delivered" and "received").',
        originalLanguageNote:
          'Greek "paralambano" / "paradidomi" correspond to Hebrew *qibbel* / *masar* for carefully guarded oral tradition.',
        principleIds: [1, 2, 4, 20],
      },
      {
        label: 'Luke 24:1–11',
        bookId: 'luke',
        bookName: 'Luke',
        chapter: 24,
        startVerse: 1,
        endVerse: 11,
        contextExplanation:
          'Records both the women’s priority as witnesses and the apostles’ initial skepticism ("these words seemed to them like nonsense").',
        principleIds: [1, 5, 6],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'Humean objection: Any natural explanation—even an improbable combination of grief visions plus a lost or moved body—is automatically more probable than a miracle.',
        directResponse:
          'That objection assumes naturalism *in advance* (circular reasoning). If a Creator exists who already brought the cosmos into existence, raising Jesus to vindicate his mission is no harder than creating a star—and fits every historical datum cleanly without inventing ad-hoc conspiracies.',
        principleIds: [18],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Minimal Facts Historical Approach',
        summary:
          'Argues strictly from core facts granted by virtually all critical scholars regardless of religious stance.',
        proponentsOrTradition: 'Gary Habermas, Michael Licona',
      },
      {
        positionTitle: 'Full Narrative / Worldview Inference',
        summary:
          'Examines the resurrection within the broader Second Temple Jewish context explaining the sudden birth of the church.',
        proponentsOrTradition: 'N. T. Wright, Richard Bauckham',
      },
    ],
    scholarlySources: [
      'N. T. Wright, The Resurrection of the Son of God (2003)',
      'Michael R. Licona, The Resurrection of Jesus: A New Historiographical Approach (2010)',
    ],
    videoResources: [
      {
        title: 'The Resurrection of Jesus: The Minimal Facts Approach',
        speaker: 'Dr. Gary Habermas',
        channel: 'Lanier Theological Library',
        url: 'https://www.youtube.com/watch?v=c1f3cWAhZds',
        note: 'Lays out the historical facts granted by critical scholars across the ideological spectrum.',
      },
      {
        title: 'Which Best Explains the Evidence — Resurrection or No?',
        speaker: 'Dr. Frank Turek',
        channel: 'CrossExamined',
        url: 'https://www.youtube.com/watch?v=K0LTybIJMb8',
        note: 'Tests hallucination, swoon, and legend theories against 1 Corinthians 15 and the empty tomb.',
      },
      {
        title: 'What Counts as "Historical Fact" for the Resurrection of Jesus?',
        speaker: 'Dr. William Lane Craig',
        channel: 'Reasonable Faith',
        url: 'https://www.youtube.com/watch?v=_A12jkbPOuI',
        note: 'Explains historical criteria of authenticity and inference to the best explanation.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'jesus-deity-prophecy',
    trackId: 'jesus-salvation',
    shortTitle: 'Jesus’ Deity Claims & Fulfilled Prophecy',
    question: 'Did Jesus ever actually claim to be divine—and didn’t the Gospel writers force Old Testament verses out of context?',
    postureNote:
      'Acknowledge honestly that Jesus rarely walked around saying the modern three-word English sentence "I am God"—instead he acted and spoke in ways every first-century Jew recognized as claiming Yahweh’s unique prerogatives.',
    sixtySecondSummary: {
      objectionFraming:
        'Deity was supposedly invented decades later by Gentile Christians (especially in John’s Gospel), and NT quotes like Hosea 11:1 ("Out of Egypt I called my son") twist Israel’s history into predictions about Jesus.',
      coreResponse:
        'Even the earliest Gospel (Mark) shows Jesus forgiving sins that only God can forgive, claiming authority over Torah and Sabbath, and applying Daniel 7:13’s divine cloud-rider to himself before the Sanhedrin. And NT "fulfillment" (*pleroo*) uses Principle 9 & 12’s *typological* pattern—Jesus recapitulates Israel’s entire story faithfully.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Implicit & explicit divine claims appear in the earliest Synoptic strata.',
        rationale:
          'Mark 2:5–10 (forgiving sins), Mark 14:61–64 (combining Daniel 7:13 + Psalm 110:1, provoking immediate blasphemy charge), and Matthew 11:27 predate John’s Gospel.',
        principleIds: [5, 12, 15],
      },
      {
        stepNumber: 2,
        claim: 'Early Jewish monotheists worshipped Jesus within 20 years (Philippians 2:6–11).',
        rationale:
          'Devout Torah-keeping Jews would never compromise the Shema (Deut 6:4)—yet Paul quotes Isaiah 45:23 ("every knee shall bow" to Yahweh) and applies it directly to Jesus.',
        principleIds: [8, 9, 12],
      },
      {
        stepNumber: 3,
        claim: 'Understand typological fulfillment ("pleroo") vs. flat prediction.',
        rationale:
          'When Matthew 2:15 quotes Hosea 11:1 ("Out of Egypt I called My son"), he knows Hosea originally spoke of Israel’s Exodus (Principle 6)—and presents Jesus as the true Israelite Son repeating and completing Israel’s story.',
        principleIds: [9, 12, 14],
      },
    ],
    principleProofs: [
      {
        principleId: 12,
        howItProvesPoint:
          'Intertextual echoes (Isaiah 53, Psalm 22, Daniel 7, Psalm 110) show Jesus and the apostles reading Israel’s Scriptures Christocentrically rather than arbitrarily.',
      },
      {
        principleId: 15,
        howItProvesPoint:
          'Progressive revelation clarifies how Israel’s one God (YHWH) unfolds internally as Father, incarnate Son, and Spirit without becoming three gods.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Mark 14:61–64',
        bookId: 'mark',
        bookName: 'Mark',
        chapter: 14,
        startVerse: 61,
        endVerse: 64,
        contextExplanation:
          'At his trial, Jesus answers "Are you the Messiah?" with "I am" plus Daniel 7:13 (riding heaven’s clouds—an attribute reserved solely for God in OT Scripture), triggering immediate condemnation for blasphemy.',
        principleIds: [5, 12],
      },
      {
        label: 'Philippians 2:6–11',
        bookId: 'philippians',
        bookName: 'Philippians',
        chapter: 2,
        startVerse: 6,
        endVerse: 11,
        contextExplanation:
          'Pre-Pauline hymn (c. AD 40s–50s) attributing Isaiah 45:23’s exclusive worship of Yahweh to Jesus Christ.',
        principleIds: [2, 8, 12],
      },
      {
        label: 'Isaiah 53:4–7',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 53,
        startVerse: 4,
        endVerse: 7,
        contextExplanation:
          'Written centuries before Roman crucifixion, the Suffering Servant bears iniquities, stays silent like a lamb, and justifies many.',
        principleIds: [12, 14, 15],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'Doesn’t Mark 10:18 ("Why do you call me good? No one is good except God alone") show Jesus denying divinity?',
        directResponse:
          'Read in context (Principle 6): a rich ruler flattered Jesus casually as "Good Teacher" while refusing to follow him. Jesus wasn’t denying his goodness or deity—he was pressing the young man’s superficial category: "Wait—do you realize what calling someone truly Good implies?"',
        principleIds: [5, 6, 10],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Early High Christology (Divine Identity)',
        summary:
          'Shows Jesus was included inside Israel’s unique divine identity (Yahweh) from the earliest post-Easter Christian worship.',
        proponentsOrTradition: 'Richard Bauckham, Larry Hurtado',
      },
      {
        positionTitle: 'Functional / Messianic-Trajectory Emphasis',
        summary:
          'Highlights how earliest witnesses moved from Jesus’ Spirit-anointed Sonship and resurrection enthronement toward full Nicene ontological clarity.',
        proponentsOrTradition: 'James D. G. Dunn (with Nicene consensus)',
      },
    ],
    scholarlySources: [
      'Richard Bauckham, Jesus and the God of Israel (2008)',
      'Larry Hurtado, Lord Jesus Christ: Devotion to Jesus in Earliest Christianity (2003)',
    ],
    videoResources: [
      {
        title: 'Most Ancient Prophecy Is About Jesus!',
        speaker: 'Dr. Voddie Baucham',
        channel: 'Hope Reformed Baptist Church',
        url: 'https://www.youtube.com/watch?v=ph2k6nSw_Kg',
        note: 'Traces redemptive-historical fulfillment from Genesis through the Prophets into the Gospels (Principles 12 & 15).',
      },
      {
        title: 'Challenge: Jesus Never Claimed to Be God!',
        speaker: 'Dr. Frank Turek',
        channel: 'CrossExamined',
        url: 'https://www.youtube.com/watch?v=xSKboin5VOA',
        note: 'Shows how Jesus’ implicit and explicit claims (Mark 14:61–64; John 8:58) provoked accusations of blasphemy.',
      },
      {
        title: 'Jesus Is God',
        speaker: 'John MacArthur',
        channel: 'The Master’s Seminary',
        url: 'https://www.youtube.com/watch?v=P7yvLm6qsMY',
        note: 'Textual exposition of Jesus’ divine attributes, worship, and titles in the New Testament.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'jesus-exclusivity-never-heard',
    trackId: 'jesus-salvation',
    shortTitle: 'Exclusivity & Those Who Have Never Heard',
    question: 'Isn’t it narrow and unjust to say salvation is only through Jesus when billions have never heard the gospel?',
    postureNote:
      'This objection comes from a noble moral instinct: confidence that the Judge of all the earth will do right (Gen 18:25). Start by affirming God’s fairness and love for every nation.',
    sixtySecondSummary: {
      objectionFraming:
        'Claiming Jesus is the only way seems both arrogant toward sincere followers of other faiths and cruel toward people born in places or eras without access to the gospel.',
      coreResponse:
        'First, every major worldview (including atheism and pluralism) is exclusive about truth—what matters is whether a claim is *true*, and Jesus’ exclusive claim ("I am the way") is paired with the most radically *inclusive* invitation ("whoever comes"). Second, Scripture holds people accountable only to the light they actually received (Rom 1–2; Luke 12:48), trusting God’s perfect justice.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Distinguish truth-exclusivity from arrogant hostility.',
        rationale:
          'Saying two contradictory statements about ultimate reality cannot both be true is simple logic—not personal superiority. Christians believe Jesus is unique not because Christians are better, but because none of us could save ourselves.',
        principleIds: [6, 16],
      },
      {
        stepNumber: 2,
        claim: 'God judges with complete equity according to light received.',
        rationale:
          'Old Testament believers like Abraham, Ruth, Rahab, and Job were saved on the basis of Christ’s cross before ever knowing the name "Jesus of Nazareth"—by responding in faith to the revelation they had.',
        principleIds: [8, 9, 15],
      },
      {
        stepNumber: 3,
        claim: 'Salvation is *exclusively accomplished* by Christ, yet God is not bound to ignore sincere seekers.',
        rationale:
          'As C. S. Lewis and Acts 10 (Cornelius) illustrate, God seeks every genuine responder to general revelation—while still urgently sending the gospel so people can know Christ fully.',
        principleIds: [8, 14],
      },
    ],
    principleProofs: [
      {
        principleId: 8,
        howItProvesPoint:
          'Reading John 14:6 alongside Abraham (Rom 4), Cornelius (Acts 10), and Romans 2 balances Christ’s unique mediation with God’s impartial fairness.',
      },
      {
        principleId: 9,
        howItProvesPoint:
          'God’s Abrahamic covenant always aimed at "every tribe and nation" (Gen 12:3; Rev 7:9)—never hoarding grace for one ethnic slice.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'John 14:6',
        bookId: 'john',
        bookName: 'John',
        chapter: 14,
        startVerse: 6,
        endVerse: 6,
        contextExplanation:
          'Spoken to troubled disciples—not as a club against outsiders, but as assurance that in seeing Jesus they truly see the Father.',
        principleIds: [5, 6, 8],
      },
      {
        label: 'Acts 10:34–35',
        bookId: 'acts',
        bookName: 'Acts',
        chapter: 10,
        startVerse: 34,
        endVerse: 35,
        contextExplanation:
          'Peter declares God shows no partiality, welcoming those in every nation who fear him and practice righteousness—then sends Peter to share Jesus clearly.',
        principleIds: [8, 9],
      },
      {
        label: 'Luke 12:47–48',
        bookId: 'luke',
        bookName: 'Luke',
        chapter: 12,
        startVerse: 47,
        endVerse: 48,
        contextExplanation:
          'Jesus explicitly teaches graduated accountability proportioned to how much knowledge someone actually possessed.',
        principleIds: [6, 8],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'If someone could be saved without hearing the gospel, doesn’t that destroy missionary urgency—or even make sharing the gospel risky if they might reject it?',
        directResponse:
          'No—the Bible teaches fallen humanity universally suppresses even general light (Rom 1–3), so nobody is innocently "neutral" apart from grace; and knowing Christ personally transforms guilt, shame, and fear into adopted joy right now, which is why Cornelius still needed Peter to preach Jesus!',
        principleIds: [7, 8],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Restrictivism (Explicit Faith Required)',
        summary:
          'Holds explicit hearing and trust in Jesus in this life is necessary (Rom 10:14), motivating urgent global missions.',
        proponentsOrTradition: 'Traditional Reformed & Baptist Missions Theology',
      },
      {
        positionTitle: 'Accessibilism / Inclusivism (Christ-Centered)',
        summary:
          'Christ alone saves (no other religion saves on its own merits), yet God may graciously apply Christ’s atonement to those who trust the true light they had.',
        proponentsOrTradition: 'C. S. Lewis, John Sanders, Vatican II (Lumen Gentium 16)',
      },
      {
        positionTitle: 'Post-Mortem Evangelization Hypothesis',
        summary:
          'Suggests those who never genuinely heard in life may encounter Christ clearly after death (citing 1 Pet 3:18–20; 4:6).',
        proponentsOrTradition: 'George MacDonald, Gabriel Fackre',
      },
    ],
    scholarlySources: [
      'Dennis Okholm & Timothy Phillips (eds.), Four Views on Salvation in a Pluralistic World (1996)',
      'Christopher J. H. Wright, Salvation Belongs to Our God (2007)',
    ],
    videoResources: [
      {
        title: 'What About Those Who Have Never Heard?',
        speaker: 'Dr. Frank Turek',
        channel: 'CrossExamined',
        url: 'https://www.youtube.com/watch?v=yQISdCWQhRg',
        note: 'Applies Romans 1–2 and Acts 17 to show God judges people fairly by the light they have and meets genuine seekers.',
      },
    ],
    updatedAt: '2026-12-02',
  },

  // =========================================================================
  // TRACK 5: Science, Miracles, and Practical Objections
  // =========================================================================
  {
    id: 'science-genesis-compatibility',
    trackId: 'science-practical',
    shortTitle: 'Science, Genesis & Faith Compatibility',
    question: 'Does modern science (cosmology, geology, biology) disprove the Bible’s creation account?',
    postureNote:
      'Refuse the false choice between "honest science" and "faithful Scripture." Modern empirical science grew largely out of the biblical conviction that a rational Creator ordered a law-governed cosmos.',
    sixtySecondSummary: {
      objectionFraming:
        'Genesis 1 describes a six-day creation about 6,000 years ago, whereas physics and biology show a 13.8-billion-year cosmos and gradual biological development.',
      coreResponse:
        'Conflict arises only when Genesis 1 is forced into modern Western laboratory journalism instead of being read in its Ancient Near Eastern literary genre (Principles 1, 3, 13). Genesis 1–2 answers *Who* created and *Why* (functional temple inauguration, Sabbath rhythm, human dignity), leaving *how* and *how long* open across faithful Christian views.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Read Genesis 1 inside its Ancient Near Eastern world (Principle 1).',
        rationale:
          'Surrounding Mesopotamian myths pictured warring gods shaping humans out of slain rebel blood as slave labor. Genesis 1 polemically proclaims one transcendent God creating effortlessly by speech, crowning humans as royal image-bearers.',
        principleIds: [1, 4, 18],
      },
      {
        stepNumber: 2,
        claim: 'Notice the symmetrical literary architecture of Days 1–6 (Principles 10, 13).',
        rationale:
          'Genesis 1:2 begins "unformed and unfilled" (*tohu wabohu*): Days 1–3 form three realms (Light, Sky/Sea, Land); Days 4–6 fill those exact three realms (Luminaries, Birds/Fish, Animals/Humans), climaxing in Day 7 Sabbath rest—matching ancient temple dedication.',
        principleIds: [2, 3, 13],
      },
      {
        stepNumber: 3,
        claim: 'Science describes *mechanisms*; theology describes *agency, purpose, and meaning*.',
        rationale:
          'Explaining how a kettle boils via thermodynamics never refutes that John put the kettle on to make tea for Mary.',
        principleIds: [6, 8],
      },
    ],
    principleProofs: [
      {
        principleId: 1,
        howItProvesPoint:
          'Ancient Hebrews had no modern scientific vocabulary for galaxies or genomes—God spoke into their actual cosmological world to teach true theology.',
      },
      {
        principleId: 3,
        howItProvesPoint:
          'Recognizing Genesis 1’s elevated liturgical prose prevents demanding modern astrophysics benchmarks from an ancient sanctuary-inauguration hymn.',
      },
      {
        principleId: 13,
        howItProvesPoint:
          'The two-triad parallelism (Forming Days 1–3 ↔ Filling Days 4–6) shows theological artistry was the author’s structural focus.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Genesis 1:1–5',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 1,
        startVerse: 1,
        endVerse: 5,
        contextExplanation:
          'Notice light and "day/night" appear on Day 1 while sun, moon, and stars are appointed on Day 4—a textual clue since Augustine (AD 400) that the days carry theological-liturgical meaning.',
        originalLanguageNote:
          'Hebrew *yom* ("day") spans 24 hours, daylight hours, or an epoch/era (cf. Gen 2:4 "in the *day* God made earth and heavens").',
        principleIds: [2, 3, 13],
      },
      {
        label: 'Psalm 104:1–9',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 104,
        startVerse: 1,
        endVerse: 9,
        contextExplanation:
          'Poetic parallel to Genesis 1 celebrating ongoing divine sustenance within natural processes.',
        principleIds: [3, 8, 12],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'If Genesis isn’t literal 24-hour journalism, doesn’t that turn Adam, the Fall, and sin into pure myth and undermine Paul’s theology in Romans 5?',
        directResponse:
          'Not at all: even Christians accepting an ancient cosmos affirm real historical rebellion at the dawn of moral humanity, real fallenness, and a real Adam & Christ parallel (Rom 5)—just as Augustine held an instantaneous/non-24-hour reading of Days 1–6 sixteen centuries before Darwin while staunchly affirming original sin.',
        principleIds: [3, 8, 14],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Young-Earth Creationism (YEC)',
        summary:
          'Reads Genesis days as consecutive 24-hour periods several thousand years ago.',
        proponentsOrTradition: 'Ken Ham, Kurt Wise',
      },
      {
        positionTitle: 'Old-Earth / Day-Age & Cosmic Temple',
        summary:
          'Accepts a 13.8-billion-year universe while reading Genesis days as long epochs (Hugh Ross) or liturgical functional inauguration (John Walton).',
        proponentsOrTradition: 'John Walton, Hugh Ross, C. John Collins',
      },
      {
        positionTitle: 'Evolutionary Creation (Theistic Evolution)',
        summary:
          'God created the cosmos and guided biological diversity through evolutionary processes, while affirming God’s image, historical moral fall, and resurrection.',
        proponentsOrTradition: 'Francis Collins, Denis Alexander, BioLogos',
      },
    ],
    scholarlySources: [
      'John H. Walton, The Lost World of Genesis One (2009)',
      'Francis Collins, The Language of God (2006)',
      'John C. Lennox, Seven Days That Divide the World (2011)',
    ],
    videoResources: [
      {
        title: 'Genesis & the Days of Creation, Part 1',
        speaker: 'Prof. John Lennox',
        channel: 'Larry Alex Taunton',
        url: 'https://www.youtube.com/watch?v=5aeqx7UvXAk',
        note: 'Examines Hebrew yom (Principle 2), literary structure (Principle 13), and harmony between science and Scripture.',
      },
      {
        title: 'In the Beginning, God Created... (Genesis Exposition)',
        speaker: 'Dr. Voddie Baucham',
        channel: 'Grace Family Baptist Church',
        url: 'https://www.youtube.com/watch?v=sN8eJgbJS60',
        note: 'Represents the historic six-day creation perspective anchored in creation ex nihilo.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'science-miracles-possibility',
    trackId: 'science-practical',
    shortTitle: 'Philosophical Possibility of Miracles',
    question: 'Don’t miracles violate the laws of nature, making them scientifically impossible?',
    postureNote:
      'Clarify what "laws of nature" actually are: descriptive habits of a closed system, not cosmic police banning an Author from acting inside his story.',
    sixtySecondSummary: {
      objectionFraming:
        'David Hume argued miracles violate universal laws of nature established by uniform experience, so testimony for a miracle can never outweigh the natural evidence against it.',
      coreResponse:
        'Natural laws describe what happens *when no outside agent intervenes* (like gravity governing an apple unless someone catches it). They do not forbid a Creator from introducing a new event—and Hume’s "uniform experience" begs the very question in dispute by assuming nobody has ever observed a miracle.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Laws of nature are conditional ("ceteris paribus"), not coercive.',
        rationale:
          'If you drop a coin, gravity pulls it downward unless your hand catches it. Catching it doesn’t break physics; it adds an agent. Likewise, if God exists, divine action introduces an input without "breaking" reality.',
        principleIds: [18],
      },
      {
        stepNumber: 2,
        claim: 'Biblical miracles are rare, purposeful "signs" (Greek *semeia*), not random magic.',
        rationale:
          'Notice miracles cluster around pivotal covenant eras (Exodus, Elijah/Elisha, Jesus/Apostles) to authenticate God’s redemptive message—not as everyday whims.',
        principleIds: [2, 6, 9],
      },
      {
        stepNumber: 3,
        claim: 'Hume’s probability argument commits circular reasoning.',
        rationale:
          'Saying "we have uniform experience against miracles" ignores credible historical testimonies by assuming beforehand that every miracle report must be false.',
        principleIds: [4, 20],
      },
    ],
    principleProofs: [
      {
        principleId: 2,
        howItProvesPoint:
          'John’s Gospel calls miracles *semeia* ("signs") and *erga* ("works")—pointing beyond spectacle to Jesus’ messianic identity.',
      },
      {
        principleId: 18,
        howItProvesPoint:
          'Within a biblical worldview, nature isn’t an autonomous competitor to God; regular natural law itself is God’s ordinary faithfulness (Col 1:17).',
      },
    ],
    scripturalAnchors: [
      {
        label: 'John 20:30–31',
        bookId: 'john',
        bookName: 'John',
        chapter: 20,
        startVerse: 30,
        endVerse: 31,
        contextExplanation:
          'Explicitly states the authorial intent (Principle 6) behind recorded signs: cultivating trusting life in Jesus, not collecting magic tricks.',
        principleIds: [2, 6],
      },
      {
        label: 'Acts 2:22',
        bookId: 'acts',
        bookName: 'Acts',
        chapter: 2,
        startVerse: 22,
        endVerse: 22,
        contextExplanation:
          'Appeals publicly to "miracles, wonders, and signs" performed in front of a knowledgeable first-century Jerusalem crowd.',
        principleIds: [4, 5],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'Why don’t we see undeniable public miracles today—like amputated limbs regrowing on camera—if God still heals?',
        directResponse:
          'Notice two truths: (1) Even in the Bible, miracles were concentrated at redemptive turning points rather than universal shields against aging or mortality (Paul left Trophimus sick, 2 Tim 4:20); and (2) carefully documented medical healings *do* still exist globally (cataloged by Craig Keener’s two-volume academic study), though believers vary on how common miraculous gifts remain today.',
        principleIds: [6, 16],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Continuationism',
        summary:
          'Holds miraculous gifts of healing, prophecy, and tongues continue throughout the church age alongside ordinary providence.',
        proponentsOrTradition: 'Pentecostal, Charismatic, Third-Wave Evangelical',
      },
      {
        positionTitle: 'Cessationism',
        summary:
          'Holds foundational apostolic sign-gifts served specifically to validate new Scripture and ceased with the apostles, though God still answers prayer.',
        proponentsOrTradition: 'Classic Reformed & Dispensational Traditions',
      },
    ],
    scholarlySources: [
      'C. S. Lewis, Miracles (1947)',
      'Craig S. Keener, Miracles: The Credibility of the New Testament Accounts (2 vols., 2011)',
    ],
    videoResources: [
      {
        title: 'Do Miracles Go Against Logic?',
        speaker: 'Dr. Frank Turek',
        channel: 'CrossExamined',
        url: 'https://www.youtube.com/watch?v=vLS-J3TVRPU',
        note: 'Shows why a Creator who authored natural laws can act within creation without contradiction.',
      },
      {
        title: 'Doctrine of Creation Part 17: David Hume’s Abject Failure',
        speaker: 'Dr. William Lane Craig',
        channel: 'Reasonable Faith',
        url: 'https://www.youtube.com/watch?v=zCrQF7W5naE',
        note: 'Philosophical refutation of Hume’s circular probability argument against miracles.',
      },
      {
        title: 'Responding to Hume’s Argument Against Miracles',
        speaker: 'Prof. John Lennox',
        channel: 'Practical Wisdom',
        url: 'https://www.youtube.com/watch?v=btK5NZFhawA',
        note: 'Distinguishes descriptive scientific laws from closed-system philosophical naturalism.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    id: 'practical-hypocrisy-church-history',
    trackId: 'science-practical',
    shortTitle: 'Religious Hypocrisy & Denominations',
    question: 'If Christianity is true, why are Christians often hypocritical, divided into thousands of denominations, and stained by historical abuses?',
    postureNote:
      'Repent before defending. Never excuse abuse in Jesus’ name—Jesus himself reserved his fiercest rebukes for religious hypocrisy.',
    sixtySecondSummary: {
      objectionFraming:
        'Crusades, Inquisition, slavery complicity, abuse scandals, and fragmented denominations suggest religion harms society rather than transforming lives.',
      coreResponse:
        'Abuses committed in Jesus’ name are judged *by Jesus’ own teachings*, proving the standard itself is innocent ("abuse does not abolish true use"). Moreover, the existence of counterfeit bills proves real currency exists—while denominational diversity reflects secondary disputes over governance/sacraments around a remarkably unified core Creed.',
    },
    argumentSteps: [
      {
        stepNumber: 1,
        claim: 'Distinguish Jesus’ own standard from hypocrites claiming his label (Principle 16).',
        rationale:
          'When people condemn religious abuse, they are actually using Jesus’ moral standard (humility, truth, protecting the vulnerable) to expose those violating it!',
        principleIds: [6, 16],
      },
      {
        stepNumber: 2,
        claim: 'Tell the whole historical story—including reform and abolition.',
        rationale:
          'Alongside tragic failures (which Scripture itself predicts in Matt 7:21–23), Christian conviction also birthed hospitals, universal literacy, orphanages, and abolitionists like William Wilberforce and Harriet Tubman.',
        principleIds: [4, 17],
      },
      {
        stepNumber: 3,
        claim: 'Clarify the "30,000 denominations" myth.',
        rationale:
          'That often-repeated statistic counts independent parishes and national branches (e.g., German vs. Brazilian Lutherans) separately. Roughly 95%+ of Christians share the exact Apostles’ and Nicene Creeds, differing on secondary matters (baptism mode, church governance, spiritual gifts).',
        principleIds: [8, 17],
      },
    ],
    principleProofs: [
      {
        principleId: 16,
        howItProvesPoint:
          'Descriptive warnings in the NT (wolves in sheep’s clothing, Corinth’s divisions, Galatia’s legalism) never prescribe or excuse hypocrisy—they expose it.',
      },
      {
        principleId: 17,
        howItProvesPoint:
          'Distinguishing timeless essential doctrine (the Cross, Resurrection, Love) from secondary ecclesiastical traditions models theological charity.',
      },
    ],
    scripturalAnchors: [
      {
        label: 'Matthew 7:15–23',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 7,
        startVerse: 15,
        endVerse: 23,
        contextExplanation:
          'Jesus explicitly warns beforehand that false actors will claim his name without obeying him—evaluating truth by genuine fruit.',
        principleIds: [6, 16],
      },
      {
        label: '1 Corinthians 1:10–13',
        bookId: '1-corinthians',
        bookName: '1 Corinthians',
        chapter: 1,
        startVerse: 10,
        endVerse: 13,
        contextExplanation:
          'Shows apostolic rebuke of partisan factions ("I follow Paul… I follow Apollos") from the church’s earliest decade.',
        principleIds: [4, 6, 8],
      },
    ],
    counterObjections: [
      {
        steelManObjection:
          'If the Holy Spirit truly indwells believers, shouldn’t Christians be visibly much kinder and more ethical than their secular neighbors?',
        directResponse:
          'Yes—where hypocrisy persists unrepented, it deserves honest accountability! At the same time, notice the hospital analogy: a hospital looks full of sick people precisely because healing begins inside—and sociological studies regularly show practicing believers give generously and volunteer at high rates while still wrestling with lifelong sanctification.',
        principleIds: [14, 16],
      },
    ],
    intraTraditionPerspectives: [
      {
        positionTitle: 'Mere Christianity / Creeds-First Ecumenism',
        summary:
          'Unites around historic Nicene essentials while practicing charitable freedom on secondary denominational distinctives.',
        proponentsOrTradition: 'C. S. Lewis, Augustine ("In essentials unity, in non-essentials liberty")',
      },
      {
        positionTitle: 'High Ecclesiology Traditions',
        summary:
          'Views visible historic institutional continuity (apostolic succession) as vital to guarding truth and unity.',
        proponentsOrTradition: 'Roman Catholic, Eastern Orthodox, Historic Anglican',
      },
    ],
    scholarlySources: [
      'John Dickson, Bullies and Saints: An Honest Look at the Good and Evil of Christian History (2021)',
      'David Bentley Hart, Atheist Delusions (2009)',
    ],
    videoResources: [
      {
        title: 'How to Respond to "Christians Are Hypocrites!"',
        speaker: 'Dr. Frank Turek',
        channel: 'CrossExamined',
        url: 'https://www.youtube.com/watch?v=aye6nor49YY',
        note: 'Separates the truth of Jesus and the gospel from the moral failures of flawed followers (Principle 16).',
      },
    ],
    updatedAt: '2026-12-02',
  },
];
