import { PrincipleCategory } from '../types/reader';

export interface SymbolEntry {
  symbol: string;
  firstCenturyMeaning: string;
  oldTestamentRoots: string;
  misreadingToAvoid: string;
}

export interface PrincipleLensNote {
  category: PrincipleCategory;
  principleNumbers: number[];
  analysis: string;
}

export interface RevelationStudyUnit {
  id: string;
  unitNumber: number;
  title: string;
  reference: string;
  startChapter: number;
  endChapter: number;
  genreFocus: string;
  covenantHorizon: string;
  overview: string;
  symbols: SymbolEntry[];
  principleLenses: PrincipleLensNote[];
  descriptiveVsPrescriptive: string;
  translationAndManuscriptNote: string;
}

export const REVELATION_STUDY_UNITS: RevelationStudyUnit[] = [
  {
    id: 'rev-1-3',
    unitNumber: 1,
    title: 'Patmos Vision & Letters to the Seven Churches',
    reference: 'Revelation 1–3',
    startChapter: 1,
    endChapter: 3,
    genreFocus: 'Apocalyptic Epistolary Prophecy (1:1–5)',
    covenantHorizon: 'Risen Messiah Walking Among His Covenant Lampstands',
    overview:
      'John writes from exile on the Roman island of Patmos to seven actual congregations along a circular postal route in western Asia Minor. Before unfolding cosmic visions of empire and judgment, Jesus speaks personally into each church’s compromise, fear, wealth, or endurance—revealing that faithfulness in ordinary civic life is the center of Christian eschatology.',
    symbols: [
      {
        symbol: 'Seven Golden Lampstands & Seven Stars',
        firstCenturyMeaning:
          'Explicitly interpreted in 1:20: the seven lampstands are the churches shining in a dark empire, and the seven stars are their messengers/angels held securely in Christ’s right hand.',
        oldTestamentRoots:
          'Exodus 25:31–40 (tabernacle menorah) and Zechariah 4:2–10 (seven-branched lampstand fed by the Spirit).',
        misreadingToAvoid:
          'Do not treat the seven churches solely as seven future eras of church history; they were concrete first-century communities facing local Roman pressures (Principle 5).',
      },
      {
        symbol: 'Sharp Two-Edged Sword from the Mouth',
        firstCenturyMeaning:
          'Christ confronts compromise not with Roman legions, but with the piercing truth of his spoken prophetic word.',
        oldTestamentRoots:
          'Isaiah 11:4 ("strike the earth with the rod of his mouth") and Isaiah 49:2 ("made my mouth like a sharp sword").',
        misreadingToAvoid:
          'Avoid literalizing a physical steel blade; apocalyptic imagery visualizes spiritual authority and truthfulness (Principle 11).',
      },
      {
        symbol: 'White Robes, Hidden Manna & New Name',
        firstCenturyMeaning:
          'Promises of vindication, spiritual nourishment, and civic belonging for believers barred from idolatrous trade guilds.',
        oldTestamentRoots:
          'Exodus 16:32–34 (manna), Isaiah 62:2 & 65:15 (new name), Daniel 12:1 (book of life).',
        misreadingToAvoid:
          'Understand these promises as covenantal rewards for faithful endurance rather than merit badges earned apart from grace (Principle 9).',
      },
    ],
    principleLenses: [
      {
        category: 'Historical & Cultural World',
        principleNumbers: [1, 4, 5, 18],
        analysis:
          'Roman Asia Minor cities competed fiercely for imperial temple honors ("neokoros"). Trade guilds, Pergamum’s monumental Zeus altar ("Satan’s throne"), Smyrna’s poverty, and Laodicea’s lukewarm mineral aqueducts explain every local detail Jesus addresses (Principles 1, 4, 5, 18).',
      },
      {
        category: 'Literary & Linguistic Craft',
        principleNumbers: [2, 3, 6, 7, 10, 13],
        analysis:
          'Notice how Revelation identifies itself simultaneously as apocalypse, prophecy, and circular letter (1:1–4). Each of the seven messages follows an identical seven-part structural symmetry—with the call "Let anyone who has an ear listen" pivoting from warning to promise (Principles 3, 6, 13).',
      },
      {
        category: 'Canonical & Covenantal Story',
        principleNumbers: [8, 9, 11, 12, 14, 15],
        analysis:
          'The exalted Son of Man combines Daniel 7:13 (clouds of heaven), Daniel 10:5–6 (bronze feet and blazing eyes), and Ezekiel 1:24 (roaring waters)—showing Jesus sharing the eternal majesty of Yahweh ("First and Last," Isa 44:6) (Principles 8, 11, 12, 15).',
      },
      {
        category: 'Application & Textual Integrity',
        principleNumbers: [16, 17, 19, 20],
        analysis:
          'While specific references to Nicolaitans or Jezebel reflect first-century Asia Minor disputes, the summons to repent of lukewarm self-sufficiency and hold fast to Jesus’ word carries transcultural force (Principles 16, 17).',
      },
    ],
    descriptiveVsPrescriptive:
      'Jesus’ rebukes of Pergamum and Thyatira diagnose specific historic compromises with civic idolatry; the enduring prescription is exclusive covenant loyalty and repentance ("the one who conquers").',
    translationAndManuscriptNote:
      'In Revelation 1:5, earliest Greek manuscripts read "freed us (lysanti) from our sins by his blood" rather than "washed us (lousanti)"—a subtle single-vowel variant reflecting Exodus liberation imagery (Principles 19, 20).',
  },
  {
    id: 'rev-4-5',
    unitNumber: 2,
    title: 'The Heavenly Throne Room & the Slain Lamb',
    reference: 'Revelation 4–5',
    startChapter: 4,
    endChapter: 5,
    genreFocus: 'Throne-Room Liturgical Vision',
    covenantHorizon: 'Sovereign Creator & Davidic Messiah Opening History’s Scroll',
    overview:
      'Before a single seal breaks or trumpet sounds, John is summoned upward into heaven’s worship hall to re-anchor the church’s imagination. Reality is not governed from Rome’s Palatine Hill; it rests around God’s emerald throne, where the promised Lion of Judah conquers precisely by standing as a slaughtered Lamb.',
    symbols: [
      {
        symbol: 'Twenty-Four Elders & Four Living Creatures',
        firstCenturyMeaning:
          'Heavenly council representing the wholeness of God’s redeemed people (12 tribes + 12 apostles) alongside all animated creation praising the Creator.',
        oldTestamentRoots:
          'Ezekiel 1:5–28 (four creatures), Isaiah 6:1–4 ("Holy, holy, holy"), and 1 Chronicles 24 (24 priestly courses).',
        misreadingToAvoid:
          'Avoid inventing speculative modern political analogies for the sea of glass or elders; this is liturgical sanctuary imagery countering Caesar’s court ceremonies (Principles 1, 11).',
      },
      {
        symbol: 'Scroll Sealed with Seven Seals',
        firstCenturyMeaning:
          'God’s complete redemptive and judicial purpose for history—locked until a worthy covenant mediator executes it.',
        oldTestamentRoots:
          'Ezekiel 2:9–10 (scroll written inside and outside) and Daniel 12:4, 9 (sealed scroll).',
        misreadingToAvoid:
          'The scroll is not a hidden timeline of modern newspapers; it unfolds God’s kingdom justice and vindication of suffering witnesses (Principle 6).',
      },
      {
        symbol: 'Lion of Judah / Standing Slain Lamb',
        firstCenturyMeaning:
          'The decisive hermeneutical key to the entire book: John hears "Lion" and turns to see a "Lamb looking as though slain"—power redefined as self-giving sacrifice.',
        oldTestamentRoots:
          'Genesis 49:9 (Lion of Judah), Isaiah 11:1 (Root of Jesse), Exodus 12 (Passover lamb), and Isaiah 53:7 (lamb led to slaughter).',
        misreadingToAvoid:
          'Never separate the conquering Lion from the slain Lamb; Revelation never abandons cross-shaped victory for worldly violence (Principles 8, 14).',
      },
    ],
    principleLenses: [
      {
        category: 'Historical & Cultural World',
        principleNumbers: [1, 4, 5, 18],
        analysis:
          'Imperial liturgy hailed Domitian as "Our Lord and God" (Dominus et Deus) and carried incense before his throne. Revelation 4–5 directly parodies and dethrones Roman court titles by casting crowns exclusively before the Creator and the Lamb (Principles 1, 4, 5, 18).',
      },
      {
        category: 'Literary & Linguistic Craft',
        principleNumbers: [2, 3, 6, 7, 10, 13],
        analysis:
          'Chapters 4 and 5 form one continuous two-act worship symphony ("You are worthy" in 4:11 echoed by "Worthy is the Lamb" in 5:9, 12). Note the audio-visual pattern ("I heard... then I saw") that reinterprets messianic power (Principles 2, 7, 10, 13).',
      },
      {
        category: 'Canonical & Covenantal Story',
        principleNumbers: [8, 9, 11, 12, 14, 15],
        analysis:
          'Every tribe, language, people, and nation (5:9) directly fulfills the Abrahamic covenant promise (Gen 12:3) and Daniel 7:14’s universal kingdom through Exodus Passover redemption ("purchased with your blood") (Principles 8, 9, 12, 14, 15).',
      },
      {
        category: 'Application & Textual Integrity',
        principleNumbers: [16, 17, 19, 20],
        analysis:
          'Worship in heaven is descriptive of spiritual reality and prescriptive for earthly endurance: when power looks overwhelming, churches anchor fear in liturgy before the throne (Principles 16, 17).',
      },
    ],
    descriptiveVsPrescriptive:
      'Heaven’s unceasing hymns establish the theological posture of eschatological study: awe, humility, and confidence that history rests in the Lamb’s pierced hands.',
    translationAndManuscriptNote:
      'In Revelation 5:9–10, early manuscripts vary between "purchased us for God" vs. "purchased for God [persons from every tribe]" and "they will reign" vs. "we reign"—NRSVue carefully follows the best Alexandrian witness (Codex Alexandrinus & Sinaiticus) (Principles 19, 20).',
  },
  {
    id: 'rev-6-8',
    unitNumber: 3,
    title: 'Seven Seals & the Countless Multitude',
    reference: 'Revelation 6:1–8:1',
    startChapter: 6,
    endChapter: 8,
    genreFocus: 'Symbolic Judgment Cycle & Interlude Vision',
    covenantHorizon: 'Martyr Vindication & Covenant Sealing Before Wrath',
    overview:
      'As the Lamb breaks the first six seals, history’s familiar cycles of conquest, war, famine, and death are exposed as bounded under divine sovereignty. An intentional pause between the sixth and seventh seals answers the terrified question "Who can stand?" by revealing God’s sealed people sheltered across every nation.',
    symbols: [
      {
        symbol: 'The Four Horsemen (Conquest, War, Famine, Death)',
        firstCenturyMeaning:
          'Recurrent disasters unleashed by human imperial ambition (Parthian cavalry bows, civil strife, grain inflation, pestilence) permitted within God’s measured bounds.',
        oldTestamentRoots:
          'Zechariah 1:8–11 and 6:1–8 (colored patrol horses), Ezekiel 14:21 (sword, famine, wild beasts, plague).',
        misreadingToAvoid:
          'Avoid equating the white horseman of 6:2 with Christ (who rides in ch. 19); in sequence with war, famine, and death, 6:2 represents predatory imperial conquest (Principle 10).',
      },
      {
        symbol: '144,000 Sealed Tribes / Countless White-Robed Crowd',
        firstCenturyMeaning:
          'The same "heard vs. saw" literary pattern as chapter 5: John hears a military-style census of Israel’s 12 tribes (144,000), then turns and sees an uncountable multi-ethnic multitude wearing washed robes.',
        oldTestamentRoots:
          'Numbers 1 (military numbering of tribes), Ezekiel 9:4 (forehead mark sparing the faithful), Exodus 19 (garments washed).',
        misreadingToAvoid:
          'Do not divide the 144,000 and the great multitude into two competing salvation tiers; together they depict the complete covenant church protected spiritually amid tribulation (Principles 11, 13).',
      },
      {
        symbol: 'Darkened Sun, Blood Moon & Fallen Stars (Sixth Seal)',
        firstCenturyMeaning:
          'Classic prophetic metaphor signaling the collapse of proud earthly regimes before divine judgment—not necessarily astronomical extinction.',
        oldTestamentRoots:
          'Isaiah 13:10, Isaiah 34:4, and Joel 2:31 (standard Old Testament "Day of the Lord" cosmic-unmaking poetry).',
        misreadingToAvoid:
          'Reading prophetic cosmic-collapse poetry as literal meteor physics ignores how Isaiah and Joel used these exact lines for historical falls of Babylon and Edom (Principles 3, 11, 12).',
      },
    ],
    principleLenses: [
      {
        category: 'Historical & Cultural World',
        principleNumbers: [1, 4, 5, 18],
        analysis:
          'A day’s wage (denarius) buying barely one measure of wheat while olive oil and wine stay untouched (6:6) mirrors real Roman Mediterranean famine decrees when imperial estates protected luxury cash crops while peasant grain spiked (Principles 1, 4).',
      },
      {
        category: 'Literary & Linguistic Craft',
        principleNumbers: [2, 3, 6, 7, 10, 13],
        analysis:
          'The seventh seal opens into thirty minutes of awed silence (8:1)—proving the seals, trumpets, and bowls are overlapping spiral perspectives ("recapitulation") rather than a rigid flat calendar (Principles 7, 13).',
      },
      {
        category: 'Canonical & Covenantal Story',
        principleNumbers: [8, 9, 11, 12, 14, 15],
        analysis:
          'The sixth seal echoes Jesus’ Olivet Discourse sequence (Mark 13 / Matt 24: wars, famines, earthquakes, darkened stars) while the martyrs under the altar recall Abel’s crying blood and Psalm 79 (Principles 8, 12, 14).',
      },
      {
        category: 'Application & Textual Integrity',
        principleNumbers: [16, 17, 19, 20],
        analysis:
          'Being "sealed" never exempts believers from earthly hardship or martyrdom (6:9–11; 7:14); rather, it guarantees their spiritual preservation through tribulation into the Shepherd’s care (7:15–17) (Principles 16, 17).',
      },
    ],
    descriptiveVsPrescriptive:
      'The martyrs’ cry "How long?" legitimizes honest lament over unresolved injustice while calling believers to patient witness until the full number of fellow servants is complete.',
    translationAndManuscriptNote:
      'Notice the Greek participle in 7:14 ("the ones coming out of the great ordeal") and NRSVue’s rendering of 7:15 ("shelter them" — literally "pitch his tent over them," skenosei, echoing John 1:14) (Principles 2, 19).',
  },
  {
    id: 'rev-8-11',
    unitNumber: 4,
    title: 'Seven Trumpets & the Prophetic Witnesses',
    reference: 'Revelation 8:2–11:19',
    startChapter: 8,
    endChapter: 11,
    genreFocus: 'Exodus Warning Plagues & Prophetic Commission',
    covenantHorizon: 'Merciful Warnings Calling Nations to Repentance',
    overview:
      'Triggered by the prayers of the saints ascending from the golden altar, seven trumpets sound measured partial judgments ("one-third") modeled on Egypt’s Exodus plagues. Yet even severe warnings fail to break hard hearts—showing why God commissions his prophetic church (the Two Witnesses) to testify faithfully in the public square.',
    symbols: [
      {
        symbol: 'Fractional "One-Third" Trumpet Plagues',
        firstCenturyMeaning:
          'Partial, bounded warnings (unlike total destruction) intended to awaken idolaters to repent (9:20–21).',
        oldTestamentRoots:
          'Exodus 7–10 (hail, bloodied waters, darkness, locusts) and Ezekiel 5:1–12 (thirds).',
        misreadingToAvoid:
          'Avoid mapping locust-cavalry imagery onto modern helicopters or missiles; John uses Joel 1–2’s demonic-storm vocabulary for spiritual deception and terror (Principles 11, 12).',
      },
      {
        symbol: 'The Sweet-and-Bitter Little Scroll',
        firstCenturyMeaning:
          'God’s prophetic message tastes sweet as honey in promise, yet turns bitter in the stomach because faithful witness entails suffering and rejection.',
        oldTestamentRoots:
          'Ezekiel 2:8–3:3 (eating God’s honey-sweet scroll before confronting rebellious Israel).',
        misreadingToAvoid:
          'Do not separate prophetic truth from prophetic cost; eating the scroll binds the messenger personally to the message (Principle 6).',
      },
      {
        symbol: 'Measuring the Temple & the Two Witnesses',
        firstCenturyMeaning:
          'Measured inner sanctuary signifies the church’s unshakeable spiritual security even while its outer body faces rejection ("trampled 42 months"). Two witnesses represent the prophetic church testifying in the Spirit’s power like Moses and Elijah.',
        oldTestamentRoots:
          'Ezekiel 40–48 (measuring the temple), Zechariah 4:1–14 (two olive trees and lampstands), and Daniel 7:25 / 12:7 (time, times, half a time = 42 months / 1,260 days).',
        misreadingToAvoid:
          'Forty-two months / 1,260 days functions symbolically across Revelation as the whole church age of suffering witness—borrowed from Antiochus’s 3.5-year temple desecration in Daniel (Principles 11, 12).',
      },
    ],
    principleLenses: [
      {
        category: 'Historical & Cultural World',
        principleNumbers: [1, 4, 5, 18],
        analysis:
          'First-century readers lived under rumor of Parthian cavalry crossing the Euphrates frontier (9:14) and recognized "the great city spiritually called Sodom and Egypt, where also their Lord was crucified" (11:8) as any corrupt earthly power resisting God’s prophets (Principles 1, 4, 18).',
      },
      {
        category: 'Literary & Linguistic Craft',
        principleNumbers: [2, 3, 6, 7, 10, 13],
        analysis:
          'Just as chapter 7 paused before the seventh seal, chapters 10–11 pause before the seventh trumpet—forming an exact structural parallel that spotlights the church’s prophetic vocation during crisis (Principles 7, 10, 13).',
      },
      {
        category: 'Canonical & Covenantal Story',
        principleNumbers: [8, 9, 11, 12, 14, 15],
        analysis:
          'In 11:13, unlike the hardened survivors of 9:20–21, the witnesses’ Christ-like death and vindication finally cause terrified onlookers to "give glory to the God of heaven"—showing suffering witness succeeds where mere plagues cannot (Principles 8, 14, 15).',
      },
      {
        category: 'Application & Textual Integrity',
        principleNumbers: [16, 17, 19, 20],
        analysis:
          'The seventh trumpet hymn (11:15) celebrates Christ’s reign already breaking in; believers live between the already of his kingdom and its visible consummation (Principles 16, 17).',
      },
    ],
    descriptiveVsPrescriptive:
      'Fire from the witnesses’ mouths symbolizes the consuming authority of prophetic proclamation (Jer 5:14), never an excuse for Christians to wield physical violence.',
    translationAndManuscriptNote:
      'In Revelation 11:15, NRSVue translates "The kingdom of the world has become the kingdom of our Lord" (singular basileia in top manuscripts like Sinaiticus, Alexandrinus, and P47) rather than plural "kingdoms" (Principles 19, 20).',
  },
  {
    id: 'rev-12-14',
    unitNumber: 5,
    title: 'Cosmic Conflict: Woman, Dragon & Beasts',
    reference: 'Revelation 12–14',
    startChapter: 12,
    endChapter: 14,
    genreFocus: 'Mythopoeic Apocalyptic Drama',
    covenantHorizon: 'Satan Cast Down & Faith Endurance Under Imperial Coercion',
    overview:
      'At the architectural center of Revelation (chapters 12–14), the veil pulls back completely on the unseen spiritual war behind Roman persecution. An ancient dragon enraged by the Messiah’s ascension empowers a tyrannical state (Beast from the Sea) and state-sponsored propaganda/cult (Beast from the Land)—yet the Lamb’s followers conquer by blood, testimony, and refusing the beast’s allegiance.',
    symbols: [
      {
        symbol: 'Woman Clothed with Sun, Moon & Twelve Stars',
        firstCenturyMeaning:
          'God’s covenant community (Israel bringing forth the Messiah and continuing as the church) guarded in the wilderness during dragon pursuit.',
        oldTestamentRoots:
          'Genesis 37:9 (sun, moon, eleven stars symbolizing Israel), Genesis 3:15 (woman’s seed crushing the serpent), Isaiah 26:17 & 66:7–8.',
        misreadingToAvoid:
          'Avoid collapsing the woman into a single late-modern political nation or forgetting her Old Testament covenant roots in Genesis 3 and 37 (Principles 9, 12).',
      },
      {
        symbol: 'Seven-Headed Sea Beast & Lamb-Horned Land Beast',
        firstCenturyMeaning:
          'The Sea Beast merges all four empires of Daniel 7 into Rome’s blasphemous sovereign claim; the Land Beast represents Asia Minor’s local imperial priesthood enforcing emperor worship and economic boycotts.',
        oldTestamentRoots:
          'Daniel 7:1–8 (lion, bear, leopard, ten-horned beast rising from the chaotic sea) and Job 40–41 (Leviathan/Behemoth).',
        misreadingToAvoid:
          'Do not reduce the beasts to barcodes or speculative tech; in the first century, the "mark" (charagma, Roman imperial seal) parodied the Lamb’s forehead seal (14:1) and Deuteronomy 6’s phylacteries—signifying total economic and ideological allegiance (Principles 1, 5, 11).',
      },
      {
        symbol: 'The Number 666 (Gematria)',
        firstCenturyMeaning:
          'In Hebrew gematria, "Nero Caesar" (NRWN QSR) sums to 666—linking Domitian’s persecution to the enduring archetype of Nero-like imperial blasphemy falling permanently short of divine seven (777).',
        oldTestamentRoots:
          '1 Kings 10:14 (666 talents of gold symbolizing Solomon’s compromised empire) and Genesis creation’s sixth day falling short of Sabbath seven.',
        misreadingToAvoid:
          'First-century readers calculated 666 using ancient letter-numbers rather than modern English ASCII or global ID rumors (Principles 1, 2, 5).',
      },
    ],
    principleLenses: [
      {
        category: 'Historical & Cultural World',
        principleNumbers: [1, 4, 5, 18],
        analysis:
          'In Roman cities, coins stamped with Caesar’s divine titles and guild feasts honoring emperor statues made buying and selling nearly impossible for conscientious Christians refusing idol homage (13:17). Chapter 12 explicitly reveals unseen angelic powers behind political realities (Principles 1, 4, 5, 18).',
      },
      {
        category: 'Literary & Linguistic Craft',
        principleNumbers: [2, 3, 6, 7, 10, 13],
        analysis:
          'Notice the deliberate unholy trinity parody: Dragon + Sea Beast + Land Beast ("false prophet") parody Father, slain-and-raised Son ("wound healed," 13:3), and Spirit. Meanwhile 12:11 ("they conquered him by the blood of the Lamb and the word of their testimony") provides the book’s thematic thesis (Principles 6, 10, 13).',
      },
      {
        category: 'Canonical & Covenantal Story',
        principleNumbers: [8, 9, 11, 12, 14, 15],
        analysis:
          'Chapter 12 fulfills Genesis 3:15’s promise against the ancient serpent and Isaiah 25:8’s defeat of death, while chapter 14 pairs Joel 3’s harvest sickle with the Lamb standing securely upon Mount Zion (Psalm 2) (Principles 8, 9, 12, 14).',
      },
      {
        category: 'Application & Textual Integrity',
        principleNumbers: [16, 17, 19, 20],
        analysis:
          'Revelation 13:10 and 14:12 state the explicit ethical call for every generation facing idolatrous state or economic coercion: "Here is a call for the endurance and faith of the saints" (Principles 16, 17).',
      },
    ],
    descriptiveVsPrescriptive:
      'Believers are explicitly forbidden from taking up the sword ("if you kill with the sword, with the sword you must be killed," 13:10); conquest comes strictly through faithful witness and endurance.',
    translationAndManuscriptNote:
      'In Revelation 13:18, some early manuscripts (including Papyrus 115 and Codex Ephraemi) read "616" instead of "666"—fitting the Latin spelling of Nero Caesar ("NRW QSR") dropped of one Hebrew nun (50), strongly confirming the first-century gematria reference (Principle 20).',
  },
  {
    id: 'rev-15-19',
    unitNumber: 6,
    title: 'Seven Bowls & the Fall of Babylon',
    reference: 'Revelation 15–19',
    startChapter: 15,
    endChapter: 19,
    genreFocus: 'Exodus Judgment Songs & Prophetic Dirge Over Empire',
    covenantHorizon: 'Babylon’s Collapse & the Marriage Supper of the Lamb',
    overview:
      'Singing the Song of Moses and the Lamb beside a fiery sea, the saints witness the seven final bowls bring unrepentant imperial cruelty to its end. Chapters 17–18 unmask seductive "Babylon" (Rome’s exploitative empire) through merchant laments over lost cargo, clearing the stage for heaven’s fourfold Hallelujah and the Word of God’s victorious return.',
    symbols: [
      {
        symbol: 'Harlot Babylon & the Seven Hills',
        firstCenturyMeaning:
          'Rome—built on seven hills, intoxicated by luxury trade and martyr blood—standing as the timeless archetype of oppressive, idolatrous civilization.',
        oldTestamentRoots:
          'Isaiah 21:9 ("Fallen, fallen is Babylon!"), Jeremiah 50–51, and Ezekiel 27 (merchants weeping over Tyre’s sunken luxury cargo).',
        misreadingToAvoid:
          'Chapter 17:9 explicitly identifies the seven heads as seven hills/kings in John’s day ("five have fallen, one is"), anchoring the symbol in first-century Rome rather than distant modern guesses (Principles 1, 4, 11).',
      },
      {
        symbol: 'Armageddon (Har-Magedon)',
        firstCenturyMeaning:
          'Literally "Mount of Megiddo," Israel’s storied battlefield pass where Sisera, Gideon, and Josiah fought—symbolizing the final decisive muster of evil crushed by the Word of God alone.',
        oldTestamentRoots:
          'Judges 5:19 (Megiddo), Zechariah 12:11, and Ezekiel 38–39 (defeat of Gog’s coalition).',
        misreadingToAvoid:
          'Notice no actual battle fighting occurs in 19:19–21: the Rider’s robe is already dipped in his own blood *before* engaging the armies (19:13), conquering purely by the sword of his spoken word (Principles 10, 11).',
      },
      {
        symbol: 'Fine Linen Bride vs. Scarlet Harlot',
        firstCenturyMeaning:
          'Two contrasting cities/women compete for human loyalty: Babylon decked in stolen purple and gold versus the Lamb’s Bride clothed in simple, bright linen ("the righteous deeds of the saints").',
        oldTestamentRoots:
          'Isaiah 61:10 and Ezekiel 16 (covenant bride adorned by God).',
        misreadingToAvoid:
          'Read 18:4 ("Come out of her, my people") as moral and spiritual separation from exploitative idolatry rather than geographical panic (Principle 17).',
      },
    ],
    principleLenses: [
      {
        category: 'Historical & Cultural World',
        principleNumbers: [1, 4, 5, 18],
        analysis:
          'The cargo inventory in 18:12–13—cinnamon, marble, purple dye, ivory, chariots, and "human lives" (enslaved people)—matches Pliny’s Roman import tariffs to the letter, exposing an economy built on human trafficking (Principles 1, 4, 5).',
      },
      {
        category: 'Literary & Linguistic Craft',
        principleNumbers: [2, 3, 6, 7, 10, 13],
        analysis:
          'Chapter 18 adapts Isaiah and Ezekiel’s mocking funeral dirge ("Alas, alas, the great city!"), contrasting kings’, merchants’, and sailors’ weeping with heaven’s only New Testament occurrences of "Hallelujah!" (19:1–6) (Principles 3, 10, 13).',
      },
      {
        category: 'Canonical & Covenantal Story',
        principleNumbers: [8, 9, 11, 12, 14, 15],
        analysis:
          'The Song of Moses and the Lamb (15:3–4) unites Sinai’s Red Sea deliverance (Exod 15) with New Covenant fulfillment—declaring all nations will come and worship before God’s righteous acts (Principles 8, 9, 12, 14).',
      },
      {
        category: 'Application & Textual Integrity',
        principleNumbers: [16, 17, 19, 20],
        analysis:
          '19:10 ("Worship God! For the testimony of Jesus is the spirit of prophecy") guards against angel veneration and centers all biblical prophecy squarely on bearing witness to Jesus (Principles 8, 17).',
      },
    ],
    descriptiveVsPrescriptive:
      'God’s command "Come out of her, my people" (18:4) prescribes concrete moral discernment regarding complicity in dehumanizing wealth and idolatrous power.',
    translationAndManuscriptNote:
      'Notice NRSVue’s rendering of 18:13 ("slaves—and human lives" for somaton kai psychas anthropon), bringing out the stinging critique of Rome trading bodies and souls as cargo (Principle 19).',
  },
  {
    id: 'rev-20-22',
    unitNumber: 7,
    title: 'Millennium, Judgment & the New Creation',
    reference: 'Revelation 20–22',
    startChapter: 20,
    endChapter: 22,
    genreFocus: 'Apocalyptic Vindication & New-Creation Epilogue',
    covenantHorizon: 'Eden Restored & Unending Face-to-Face Covenant Presence',
    overview:
      'Revelation reaches its grand canonical resolution: evil is decisively judged, death and Hades vanish forever, and heaven descends to wed a renewed earth. Rather than escaping material creation, redeemed humanity walks inside a radiant garden-city where Eden’s river and tree of life heal the nations under God’s unveiled face.',
    symbols: [
      {
        symbol: 'The Thousand Years (Millennium) & Bound Dragon',
        firstCenturyMeaning:
          'The sole passage in the Bible mentioning a "thousand years" (symbolic number of completeness: 10 × 10 × 10) highlights that martyred witnesses who seemed defeated under Rome actually reign with Christ rather than remaining lost.',
        oldTestamentRoots:
          'Daniel 7:9–27 (thrones set, judgment given to the saints), Psalm 90:4 ("a thousand years in your sight"), and Ezekiel 37–39.',
        misreadingToAvoid:
          'Across Christian tradition (amillennial, postmillennial, historic premillennial), remember Principle 3 & 11: building an entire rigid prophetic chart from one symbolic apocalyptic paragraph while overriding clearer epistolary texts violates canonical proportion (Principles 3, 8, 11).',
      },
      {
        symbol: 'New Jerusalem Descending as a Cube-Shaped Garden-City',
        firstCenturyMeaning:
          'Measuring 12,000 stadia in length, width, and height—a vast perfect cube—signifies that the entire redeemed cosmos has become the Holy of Holies, needing no separate temple building because God and the Lamb are its temple.',
        oldTestamentRoots:
          '1 Kings 6:20 (cube-shaped Most Holy Place), Ezekiel 40–48 (measured city, healing river), Isaiah 54:11–12 & 65:17 (gemstone city, new heavens/earth), Genesis 2:9–10 (tree and river of life).',
        misreadingToAvoid:
          'Do not imagine heaven as a floating disembodied cloud realm; Revelation ends with heaven coming *down* to earth so God dwells permanently among humanity (21:3) (Principles 14, 15).',
      },
      {
        symbol: 'Leaves of the Tree for the Healing of the Nations',
        firstCenturyMeaning:
          'Genesis’s barred tree of life reopens along Main Street, bearing monthly fruit and leaves that heal fractured ethnic and national wounds.',
        oldTestamentRoots:
          'Genesis 2:9; 3:22–24 and Ezekiel 47:12 (trees beside the temple river bearing monthly fruit and healing leaves).',
        misreadingToAvoid:
          'Notice how Genesis 1–3 and Revelation 21–22 bookend the entire Bible—reconciling creation rather than discarding it (Principles 8, 13, 14).',
      },
    ],
    principleLenses: [
      {
        category: 'Historical & Cultural World',
        principleNumbers: [1, 4, 5, 18],
        analysis:
          'Open city gates never shut at night (21:25) and absence of the chaotic sea (21:1) offered profound peace to ancient readers terrified by night raids, walled sieges, and treacherous Mediterranean shipwrecks (Principles 1, 4, 18).',
      },
      {
        category: 'Literary & Linguistic Craft',
        principleNumbers: [2, 3, 6, 7, 10, 13],
        analysis:
          'Revelation closes as an epistolary blessing just as it began (1:3–4 ↔ 22:7, 20–21), forming a tight inclusio around the whole scroll and urging readers not to seal up its words (contrast Dan 12:4) because the time is near (Principles 6, 7, 12, 13).',
      },
      {
        category: 'Canonical & Covenantal Story',
        principleNumbers: [8, 9, 11, 12, 14, 15],
        analysis:
          'Every covenant promise converges in 21:3 ("God’s home is among mortals... they will be his peoples, and God himself will be with them"): Edenic presence, Abrahamic nations, Mosaic tabernacle, Davidic throne, and New Covenant intimacy (Principles 8, 9, 14, 15).',
      },
      {
        category: 'Application & Textual Integrity',
        principleNumbers: [16, 17, 19, 20],
        analysis:
          'The book ends not with date-setting curiosity, but with an open invitation ("Let everyone who is thirsty come," 22:17) and hopeful longing ("Amen. Come, Lord Jesus!") paired with warning against distorting its testimony (Principles 16, 17).',
      },
    ],
    descriptiveVsPrescriptive:
      'Apocalyptic visions of New Creation inspire faithful patience, ethical integrity ("outside are falsehood..."), and evangelistic hospitality ("Come!") right now in the present age.',
    translationAndManuscriptNote:
      'In Revelation 21:3, the earliest manuscripts read plural "peoples" (laoi—"they will be his peoples") emphasizing multi-ethnic inclusion, and in 22:14 read "Blessed are those who wash their robes" rather than "keep his commandments" (Principles 19, 20).',
  },
];
