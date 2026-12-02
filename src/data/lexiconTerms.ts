import { LexiconTerm } from '../types/reader';

export const LEXICON_TERMS: LexiconTerm[] = [
  {
    id: 'hesed',
    transliteration: 'ḥesed',
    originalScript: 'חֶסֶד',
    language: 'Hebrew',
    gloss: 'Steadfast covenant loyalty, faithful lovingkindness',
    semanticNuance:
      'Far richer than fleeting affection, ḥesed names binding covenant commitment between loyal partners—often paired with emet ("truth/faithfulness") to describe God’s unwavering fidelity to Abraham and Israel despite human failure.',
    translationPitfall:
      'Often narrowed to "mercy" or "kindness," which hides the legal and covenantal promise underlying Psalms and the Prophets (Principles 2 & 9).',
    keywords: ['lovingkindness', 'mercy', 'steadfast love', 'kindness', 'covenant', 'goodness'],
    anchors: [
      { label: 'Exodus 34:6', bookId: 'exodus', chapter: 34, verse: 6 },
      { label: 'Psalm 136:1', bookId: 'psalms', chapter: 136, verse: 1 },
      { label: 'Micah 6:8', bookId: 'micah', chapter: 6, verse: 8 },
    ],
  },
  {
    id: 'yom',
    transliteration: 'yôm',
    originalScript: 'יוֹם',
    language: 'Hebrew',
    gloss: 'Day, daylight period, season, or epoch',
    semanticNuance:
      'Like English "day," yôm spans daylight hours (Gen 1:5a), a 24-hour solar cycle (Gen 1:5b), or an entire era ("in the day [yôm] YHWH God made earth and heavens," Gen 2:4). Context and literary genre govern its scope.',
    translationPitfall:
      'Assuming a word carries a single rigid dictionary meaning regardless of literary context ignores Principle 2 (grammar/context) and Principle 3 (genre).',
    keywords: ['day', 'days', 'evening', 'morning', 'beginning', 'generations'],
    anchors: [
      { label: 'Genesis 1:5', bookId: 'genesis', chapter: 1, verse: 5 },
      { label: 'Genesis 2:4', bookId: 'genesis', chapter: 2, verse: 4 },
      { label: 'Psalm 90:4', bookId: 'psalms', chapter: 90, verse: 4 },
    ],
  },
  {
    id: 'ruach',
    transliteration: 'rûaḥ',
    originalScript: 'רוּחַ',
    language: 'Hebrew',
    gloss: 'Breath, wind, life-giving Spirit',
    semanticNuance:
      'Unites physical wind, human breath, and God’s animating presence. In Genesis 1:2 and Ezekiel 37, rûaḥ links original creation with New Creation resurrection life.',
    translationPitfall:
      'Translating rûaḥ strictly as "wind" in Genesis 1:2 or strictly as an abstract "force" misses the echo of Exodus 15 and Ezekiel 37 across canonical theology (Principles 8 & 14).',
    keywords: ['spirit', 'wind', 'breath', 'breathed', 'prophesy'],
    anchors: [
      { label: 'Genesis 1:2', bookId: 'genesis', chapter: 1, verse: 2 },
      { label: 'Ezekiel 37:9', bookId: 'ezekiel', chapter: 37, verse: 9 },
    ],
  },
  {
    id: 'shalom',
    transliteration: 'šālôm',
    originalScript: 'שָׁלוֹם',
    language: 'Hebrew',
    gloss: 'Wholeness, flourishing, restored peace',
    semanticNuance:
      'Not merely the absence of war, šālôm describes every dimension of creation working in right harmony—material well-being, relational justice, and reconciled communion with God.',
    translationPitfall:
      'Reading "peace" as a purely inward, private feeling shrinks biblical hope into escapism instead of New Creation restoration (Principles 14 & 18).',
    keywords: ['peace', 'welfare', 'prosperity', 'wholeness', 'rest'],
    anchors: [
      { label: 'Numbers 6:26', bookId: 'numbers', chapter: 6, verse: 26 },
      { label: 'Isaiah 9:6', bookId: 'isaiah', chapter: 9, verse: 6 },
    ],
  },
  {
    id: 'tsedeqah-mishpat',
    transliteration: 'ṣĕdāqâ & mišpāṭ',
    originalScript: 'צְדָקָה וּמִשְׁפָּט',
    language: 'Hebrew',
    gloss: 'Righteousness and restorative justice',
    semanticNuance:
      'Paired repeatedly as a hendiadys in the Prophets: mišpāṭ means setting crooked social wrongs right (defending the vulnerable), while ṣĕdāqâ means faithful right-relatedness in community.',
    translationPitfall:
      'Splitting personal piety ("righteousness") from public neighbor-care ("justice") fractures what Hebrew prophets joined as one covenant ethic (Principles 9 & 10).',
    keywords: ['righteousness', 'justice', 'judgment', 'upright', 'just'],
    anchors: [
      { label: 'Amos 5:24', bookId: 'amos', chapter: 5, verse: 24 },
      { label: 'Isaiah 1:17', bookId: 'isaiah', chapter: 1, verse: 17 },
    ],
  },
  {
    id: 'bar-enosh',
    transliteration: 'bar ʾĕnāš',
    originalScript: 'בַּר אֱנָשׁ',
    language: 'Aramaic',
    gloss: 'Son of Man (human yet cloud-riding divine King)',
    semanticNuance:
      'In Daniel 7:13 (written in Imperial Aramaic), "one like a son of man" approaches the Ancient of Days on the clouds of heaven—imagery reserved strictly for YHWH in the Old Testament—providing the exact key to Jesus’ self-designation.',
    translationPitfall:
      'Treating "Son of Man" solely as a humble synonym for "ordinary human" misses Jesus’ unmistakable claim at his trial in Mark 14:62 (Principles 2 & 12).',
    keywords: ['son of man', 'clouds', 'ancient of days', 'dominion', 'everlasting'],
    anchors: [
      { label: 'Daniel 7:13', bookId: 'daniel', chapter: 7, verse: 13 },
      { label: 'Mark 14:62', bookId: 'mark', chapter: 14, verse: 62 },
    ],
  },
  {
    id: 'logos',
    transliteration: 'lógos',
    originalScript: 'λόγος',
    language: 'Greek',
    gloss: 'Word, creative Reason, self-revealing Speech',
    semanticNuance:
      'John 1:1 bridges Genesis 1 ("God said"), Jewish Wisdom/Memra theology, and Greek philosophical reason in one word: the eternal creative Speech of God took on human flesh.',
    translationPitfall:
      'Notice the Greek grammar of John 1:1: "the Word was with [pros] God, and the Word was God [theos without article as qualitative predicate]"—distinguishing Father and Son while affirming shared deity (Principle 2).',
    keywords: ['word', 'beginning', 'flesh', 'dwelling', 'reason'],
    anchors: [
      { label: 'John 1:1', bookId: 'john', chapter: 1, verse: 1 },
      { label: 'John 1:14', bookId: 'john', chapter: 1, verse: 14 },
    ],
  },
  {
    id: 'pistis',
    transliteration: 'pístis',
    originalScript: 'πίστις',
    language: 'Greek',
    gloss: 'Faith, covenant allegiance, trustworthiness',
    semanticNuance:
      'In first-century Greek, pístis never meant blind credulity without evidence; it meant loyal trust and relational fidelity grounded in a person’s proven faithfulness.',
    translationPitfall:
      'Modern culture redefines "faith" as believing without evidence—turning Paul’s "obedience of faith" (Rom 1:5) into mere mental opinion (Principles 1, 2 & 19).',
    keywords: ['faith', 'believe', 'faithful', 'faithfulness', 'trust', 'assurance'],
    anchors: [
      { label: 'Romans 1:5', bookId: 'romans', chapter: 1, verse: 5 },
      { label: 'Hebrews 11:1', bookId: 'hebrews', chapter: 11, verse: 1 },
    ],
  },
  {
    id: 'dikaiosyne',
    transliteration: 'dikaiosýnē',
    originalScript: 'δικαιοσύνη',
    language: 'Greek',
    gloss: 'Righteousness, covenant justification, moral rectitude',
    semanticNuance:
      'Translates Hebrew ṣĕdāqâ in the Septuagint and Romans: God’s covenant-keeping faithfulness by which He puts sinners right through Christ’s atoning death and resurrection.',
    translationPitfall:
      'Isolating law-court acquittal from Paul’s larger covenant story overlooks how God remains "just and the justifier" (Rom 3:26, Principles 9 & 14).',
    keywords: ['righteousness', 'justified', 'just', 'justification', 'uprightness'],
    anchors: [
      { label: 'Romans 3:26', bookId: 'romans', chapter: 3, verse: 26 },
      { label: '2 Corinthians 5:21', bookId: '2-corinthians', chapter: 5, verse: 21 },
    ],
  },
  {
    id: 'charis',
    transliteration: 'cháris',
    originalScript: 'χάρις',
    language: 'Greek',
    gloss: 'Grace, unmerited royal favor and empowering gift',
    semanticNuance:
      'In Greco-Roman patronage, cháris denoted generous benefaction initiating a grateful response; in Paul, God’s gift precedes human worth yet transforms believers into generous imitators.',
    translationPitfall:
      'Treating grace as mere permission to sin misses Paul’s relational logic in Romans 6 and Titus 2:11–12 (Principles 5 & 6).',
    keywords: ['grace', 'favor', 'gift', 'freely'],
    anchors: [
      { label: 'Ephesians 2:8', bookId: 'ephesians', chapter: 2, verse: 8 },
      { label: 'Titus 2:11', bookId: 'titus', chapter: 2, verse: 11 },
    ],
  },
  {
    id: 'agapao',
    transliteration: 'agápē / agapáō',
    originalScript: 'ἀγάπη',
    language: 'Greek',
    gloss: 'Self-giving covenant love',
    semanticNuance:
      'While early Greek used agapáō broadly, the New Testament fills it with Christ’s cross—deliberate, self-sacrificial commitment for the good of the beloved, even enemies.',
    translationPitfall:
      'Reducing biblical love to sentiment ignores the concrete action demanded in 1 Corinthians 13 and 1 John 3:16 (Principle 10).',
    keywords: ['love', 'loved', 'beloved', 'charity'],
    anchors: [
      { label: 'John 3:16', bookId: 'john', chapter: 3, verse: 16 },
      { label: '1 John 3:16', bookId: '1-john', chapter: 3, verse: 16 },
    ],
  },
  {
    id: 'metanoia',
    transliteration: 'metánoia',
    originalScript: 'μετάνοια',
    language: 'Greek',
    gloss: 'Repentance, transformative change of mind and allegiance',
    semanticNuance:
      'More than feeling guilty, metánoia signifies a decisive reorientation of thinking, loyalties, and direction—turning from idols or self-rule toward God’s Kingdom.',
    translationPitfall:
      'Hearing "repent" solely as emotional remorse misses Jesus’ Kingdom call to whole-life realignment (Principles 2 & 14).',
    keywords: ['repent', 'repentance', 'turn', 'turned'],
    anchors: [
      { label: 'Mark 1:15', bookId: 'mark', chapter: 1, verse: 15 },
      { label: 'Acts 17:30', bookId: 'acts', chapter: 17, verse: 30 },
    ],
  },
  {
    id: 'apokalypsis',
    transliteration: 'apokálypsis',
    originalScript: 'ἀποκάλυψις',
    language: 'Greek',
    gloss: 'Unveiling, disclosure of hidden spiritual reality',
    semanticNuance:
      'Literally "pulling back the curtain." In Revelation 1:1, the unveiling is "of Jesus Christ"—showing first-century churches who truly rules history behind Rome’s apparent power.',
    translationPitfall:
      'Modern English equates "apocalypse" with global nuclear ruin, reversing John’s pastoral purpose of hopeful unveiling (Principles 3, 6 & 11).',
    keywords: ['revelation', 'revealed', 'unveiling', 'appearing'],
    anchors: [
      { label: 'Revelation 1:1', bookId: 'revelation', chapter: 1, verse: 1 },
      { label: '1 Peter 1:7', bookId: '1-peter', chapter: 1, verse: 7 },
    ],
  },
  {
    id: 'parousia',
    transliteration: 'parousía',
    originalScript: 'παρουσία',
    language: 'Greek',
    gloss: 'Royal arrival, physical presence, coming of the King',
    semanticNuance:
      'In first-century civic life, parousía described an emperor’s ceremonial arrival when citizens went outside city gates (apantēsis, 1 Thess 4:17) to escort the king back into their city.',
    translationPitfall:
      'Reading 1 Thessalonians 4:17 as escaping earth forever misses the civic Greek imagery of welcoming the returning King down to reign (Principles 1 & 11).',
    keywords: ['coming', 'presence', 'clouds', 'meet', 'return'],
    anchors: [
      { label: '1 Thessalonians 4:15', bookId: '1-thessalonians', chapter: 4, verse: 15 },
      { label: 'Matthew 24:27', bookId: 'matthew', chapter: 24, verse: 27 },
    ],
  },
  {
    id: 'ekklesia',
    transliteration: 'ekklēsía',
    originalScript: 'ἐκκλησία',
    language: 'Greek',
    gloss: 'Called-out civic assembly, covenant congregation',
    semanticNuance:
      'Used in Greek cities for a gathered voting assembly (Acts 19:39) and in the Septuagint for Israel gathered before YHWH (Deut 9:10)—marking the church as Christ’s public people, not a brick building.',
    translationPitfall:
      'Equating "church" with real estate or denominational bureaucracy obscures New Testament community life (Principles 1 & 19).',
    keywords: ['church', 'churches', 'assembly', 'congregation'],
    anchors: [
      { label: 'Matthew 16:18', bookId: 'matthew', chapter: 16, verse: 18 },
      { label: 'Acts 19:39', bookId: 'acts', chapter: 19, verse: 39 },
    ],
  },
  {
    id: 'theopneustos',
    transliteration: 'theópneustos',
    originalScript: 'θεόπνευστος',
    language: 'Greek',
    gloss: 'God-breathed (divinely spirated Scripture)',
    semanticNuance:
      'Coined by Paul in 2 Timothy 3:16 combining theós (God) + pneō (breathe)—linking Scripture’s authority to God’s own creative breath (rûaḥ) working through human authors.',
    translationPitfall:
      'Confusing "inspired" with mechanical dictation erases the genuine human personalities, idioms, and genres that Principles 1–6 honor.',
    keywords: ['inspired', 'god-breathed', 'scripture', 'profit', 'teaching'],
    anchors: [
      { label: '2 Timothy 3:16', bookId: '2-timothy', chapter: 3, verse: 16 },
      { label: '2 Peter 1:21', bookId: '2-peter', chapter: 1, verse: 21 },
    ],
  },
];
