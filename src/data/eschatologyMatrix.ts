export interface EschatologyTraditionPerspective {
  tradition: 'Preterist' | 'Idealist' | 'Historicist' | 'Futurist';
  summary: string;
  principleStrength: string;
  principleCaution: string;
}

export interface OtPropheticRoot {
  prophet: 'Daniel' | 'Ezekiel' | 'Isaiah' | 'Zechariah';
  referenceLabel: string;
  bookId: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
  connection: string;
}

export interface RevelationUnitMatrix {
  unitId: string;
  perspectives: EschatologyTraditionPerspective[];
  otRoots: OtPropheticRoot[];
}

export const ESCHATOLOGY_UNIT_MATRICES: RevelationUnitMatrix[] = [
  {
    unitId: 'rev-1-3',
    perspectives: [
      {
        tradition: 'Preterist',
        summary: 'Highlights the seven actual first-century churches facing Domitian-era imperial pressure and synagogue exclusion.',
        principleStrength: 'Honors Principle 4 (Historical setting) & Principle 5 (Original audience).',
        principleCaution: 'Must not shrink Christ’s cosmic titles ("First and Last") into purely local history.',
      },
      {
        tradition: 'Idealist',
        summary: 'Sees the seven churches as recurring archetypes of faithful and compromising congregations across every generation.',
        principleStrength: 'Applies Principle 6 (Pastoral intent to comfort and warn).',
        principleCaution: 'Guard against erasing the concrete geography of western Asia Minor.',
      },
      {
        tradition: 'Historicist',
        summary: 'Reads the seven letters sequentially as seven chronological eras from apostolic times to the modern church.',
        principleStrength: 'Notices thematic parallels across church history.',
        principleCaution: 'Imposes a post-biblical timeline onto letters addressed simultaneously to seven real cities (Principle 5).',
      },
      {
        tradition: 'Futurist',
        summary: 'Treats chapters 1–3 as the present church age prior to chapters 4–19’s future tribulation.',
        principleStrength: 'Preserves expectation of Christ’s visible return.',
        principleCaution: 'Avoid disconnecting Jesus’ warnings in chs. 2–3 from the visions of endurance in chs. 4–22 (Principle 7).',
      },
    ],
    otRoots: [
      {
        prophet: 'Daniel',
        referenceLabel: 'Daniel 7:13–14',
        bookId: 'daniel',
        chapter: 7,
        startVerse: 13,
        endVerse: 14,
        connection: 'John’s "coming with the clouds" and "one like a son of man" (Rev 1:7, 13) directly fuses Daniel 7:13 with Daniel 10:5–6.',
      },
      {
        prophet: 'Zechariah',
        referenceLabel: 'Zechariah 4:2–6',
        bookId: 'zechariah',
        chapter: 4,
        startVerse: 2,
        endVerse: 6,
        connection: 'The golden lampstand fed by God’s Spirit becomes the seven lampstands of the churches.',
      },
      {
        prophet: 'Isaiah',
        referenceLabel: 'Isaiah 44:6',
        bookId: 'isaiah',
        chapter: 44,
        startVerse: 6,
        endVerse: 6,
        connection: 'YHWH’s exclusive title "the First and the Last" is spoken directly by the risen Jesus (Rev 1:17).',
      },
      {
        prophet: 'Ezekiel',
        referenceLabel: 'Ezekiel 1:26–28',
        bookId: 'ezekiel',
        chapter: 1,
        startVerse: 26,
        endVerse: 28,
        connection: 'The voice like rushing waters and radiant bronze glory shapes John’s Patmos vision.',
      },
    ],
  },
  {
    unitId: 'rev-4-5',
    perspectives: [
      {
        tradition: 'Preterist',
        summary: 'Views Christ’s enthronement as his ascension vindicating the Lamb over Jerusalem and Rome.',
        principleStrength: 'Anchors chapter 5 in Jesus’ completed historical cross and resurrection.',
        principleCaution: 'Keep the universal creation praise of 5:13 open to final consummation.',
      },
      {
        tradition: 'Idealist',
        summary: 'Understands the throne room as the timeless spiritual reality beneath earthly chaos—history is already governed from heaven.',
        principleStrength: 'Honors Principle 18 (Spiritual worldview) and Principle 11 (Symbolism).',
        principleCaution: 'Remember the scroll initiates concrete historical unfolding.',
      },
      {
        tradition: 'Historicist',
        summary: 'Interprets the throne room as the heavenly inauguration launching medieval and Reformation historical epochs.',
        principleStrength: 'Values worship as the hinge of providence.',
        principleCaution: 'Chapter 5 looks backward to Calvary ("you were slain"), not to a medieval date.',
      },
      {
        tradition: 'Futurist',
        summary: 'Reads "Come up here" (4:1) as either John’s prophetic rapture or preview before end-time judgments begin.',
        principleStrength: 'Maintains a literal future climax for the scroll’s final redemption.',
        principleCaution: '4:1 calls John personally into heaven to see symbols—not a secret church rapture proof-text (Principle 6).',
      },
    ],
    otRoots: [
      {
        prophet: 'Ezekiel',
        referenceLabel: 'Ezekiel 1:4–10',
        bookId: 'ezekiel',
        chapter: 1,
        startVerse: 4,
        endVerse: 10,
        connection: 'The emerald rainbow, crystal sea, and four living creatures (lion, ox, human, eagle) come straight from Ezekiel’s chariot-throne.',
      },
      {
        prophet: 'Isaiah',
        referenceLabel: 'Isaiah 6:1–3',
        bookId: 'isaiah',
        chapter: 6,
        startVerse: 1,
        endVerse: 3,
        connection: 'The ceaseless trisagion ("Holy, holy, holy") echoes Isaiah’s temple call.',
      },
      {
        prophet: 'Daniel',
        referenceLabel: 'Daniel 7:9–10',
        bookId: 'daniel',
        chapter: 7,
        startVerse: 9,
        endVerse: 10,
        connection: 'Courtroom thrones, myriads of attendants, and opened scrolls mirror Daniel’s heavenly court.',
      },
      {
        prophet: 'Zechariah',
        referenceLabel: 'Zechariah 4:10',
        bookId: 'zechariah',
        chapter: 4,
        startVerse: 10,
        endVerse: 10,
        connection: 'The seven eyes of the Lamb "sent into all the earth" derive directly from Zechariah’s seven eyes of YHWH.',
      },
    ],
  },
  {
    unitId: 'rev-6-8',
    perspectives: [
      {
        tradition: 'Preterist',
        summary: 'Connects the horsemen and cosmic shaking to the Jewish-Roman war (AD 66–70) and Nero’s instability.',
        principleStrength: 'Draws strong parallels with Jesus’ Olivet warnings (Matt 24).',
        principleCaution: 'The worldwide scale ("every island and mountain," 6:14) echoes prophets beyond Judea alone.',
      },
      {
        tradition: 'Idealist',
        summary: 'Reads the four horsemen as recurring patterns throughout the entire church age—conquest, war, scarcity, death—parallel to Matt 24:6–8.',
        principleStrength: 'Matches Principle 12 (Olivet Discourse) and comforts persecuted believers in any era.',
        principleCaution: 'Preserve forward urgency toward the sixth seal’s final Day of the Lord.',
      },
      {
        tradition: 'Historicist',
        summary: 'Maps the seals onto stages of Roman Empire decline from AD 96 through Constantine.',
        principleStrength: 'Takes first-century imperial context seriously.',
        principleCaution: 'Relies on subjective matching to Edward Gibbon’s history rather than OT prophetic idioms.',
      },
      {
        tradition: 'Futurist',
        summary: 'Places all seven seals inside a condensed seven-year future tribulation preceding Christ’s return.',
        principleStrength: 'Honors the dramatic crescendo at the sixth seal.',
        principleCaution: 'Notice the 144,000/great multitude interlude (ch. 7) explains how saints endure through suffering, not apart from it.',
      },
    ],
    otRoots: [
      {
        prophet: 'Zechariah',
        referenceLabel: 'Zechariah 6:1–8',
        bookId: 'zechariah',
        chapter: 6,
        startVerse: 1,
        endVerse: 8,
        connection: 'Colored patrol horses (red, black, white, dappled) sent across the earth originate in Zechariah 1 & 6.',
      },
      {
        prophet: 'Ezekiel',
        referenceLabel: 'Ezekiel 14:21',
        bookId: 'ezekiel',
        chapter: 14,
        startVerse: 21,
        endVerse: 21,
        connection: 'Sword, famine, wild beasts, and pestilence are YHWH’s classic four covenant judgments (Rev 6:8).',
      },
      {
        prophet: 'Isaiah',
        referenceLabel: 'Isaiah 34:4',
        bookId: 'isaiah',
        chapter: 34,
        startVerse: 4,
        endVerse: 4,
        connection: 'Stars falling and sky rolled up like a scroll (Rev 6:13–14) use Isaiah’s cosmic de-creation idiom.',
      },
      {
        prophet: 'Ezekiel',
        referenceLabel: 'Ezekiel 9:4–6',
        bookId: 'ezekiel',
        chapter: 9,
        startVerse: 4,
        endVerse: 6,
        connection: 'Sealing the foreheads of God’s faithful servants before judgment strikes echoes Ezekiel’s protective mark.',
      },
    ],
  },
  {
    unitId: 'rev-8-11',
    perspectives: [
      {
        tradition: 'Preterist',
        summary: 'Links the measuring of the temple (11:1–2) and two witnesses to Jerusalem before AD 70.',
        principleStrength: 'Accounts naturally for the Jerusalem temple standing in 11:1–2.',
        principleCaution: '"Measuring" echoes Ezekiel’s symbolic protection of the true covenant people, not necessarily stone walls.',
      },
      {
        tradition: 'Idealist',
        summary: 'Sees trumpets as recapitulating Exodus plagues—partial warnings calling idolaters to repent—while ch. 11 depicts the witnessing church.',
        principleStrength: 'Integrates Exodus typology and Principle 13 (Recapitulation/Parallelism).',
        principleCaution: 'Keep the climactic seventh trumpet (11:15) anchored in the real future consummation.',
      },
      {
        tradition: 'Historicist',
        summary: 'Identifies trumpets 1–6 with Gothic, Vandal, Saracen, and Ottoman invasions across Europe.',
        principleStrength: 'Sees long-range providence in history.',
        principleCaution: 'Turns universal prophetic imagery into strictly Mediterranean geopolitics.',
      },
      {
        tradition: 'Futurist',
        summary: 'Views the two witnesses as two literal end-time prophets in a rebuilt Jerusalem temple during 1,260 future days.',
        principleStrength: 'Takes the 3.5-year time marker seriously.',
        principleCaution: '11:4 explicitly identifies the witnesses as "the two olive trees and two lampstands"—symbols of the witnessing church (1:20).',
      },
    ],
    otRoots: [
      {
        prophet: 'Zechariah',
        referenceLabel: 'Zechariah 4:11–14',
        bookId: 'zechariah',
        chapter: 4,
        startVerse: 11,
        endVerse: 14,
        connection: 'The two witnesses ("two olive trees and two lampstands," Rev 11:4) directly quote Zechariah’s prophetic/royal witnesses.',
      },
      {
        prophet: 'Ezekiel',
        referenceLabel: 'Ezekiel 3:1–3',
        bookId: 'ezekiel',
        chapter: 3,
        startVerse: 1,
        endVerse: 3,
        connection: 'Eating the open scroll that tastes sweet like honey yet carries bitter woe (Rev 10:9–10).',
      },
      {
        prophet: 'Daniel',
        referenceLabel: 'Daniel 7:25',
        bookId: 'daniel',
        chapter: 7,
        startVerse: 25,
        endVerse: 25,
        connection: '"Time, times, and half a time" (42 months / 1,260 days) marks the finite season of oppression.',
      },
      {
        prophet: 'Ezekiel',
        referenceLabel: 'Ezekiel 40:3–5',
        bookId: 'ezekiel',
        chapter: 40,
        startVerse: 3,
        endVerse: 5,
        connection: 'Measuring the sanctuary with a reed signifies God’s boundary of spiritual preservation.',
      },
    ],
  },
  {
    unitId: 'rev-12-14',
    perspectives: [
      {
        tradition: 'Preterist',
        summary: 'Identifies the seven-headed beast with Rome’s emperors (Nero Caesar = 666 in Hebrew gematria) and the dragon’s defeat at the cross.',
        principleStrength: 'Explains "let the one who has understanding calculate the number" for a first-century audience (Principle 5).',
        principleCaution: 'Beasts recur whenever human empires deify themselves.',
      },
      {
        tradition: 'Idealist',
        summary: 'Sees chs. 12–14 as the spiritual backstory behind all persecution: Dragon (Satan), Sea Beast (coercive state), Land Beast (idolatrous propaganda).',
        principleStrength: 'Applies Principle 18 (Unseen powers) and equips believers under any authoritarian regime.',
        principleCaution: 'Still anticipates a final intensification before the harvest of ch. 14.',
      },
      {
        tradition: 'Historicist',
        summary: 'Historically identified the beasts with imperial Rome followed by medieval papal institutions.',
        principleStrength: 'Warns against religious-political coercion.',
        principleCaution: 'Confined 1,260 days to 1,260 years via day-year speculation not found in Revelation.',
      },
      {
        tradition: 'Futurist',
        summary: 'Expects a final personal Antichrist and False Prophet enforcing an economic mark in the end times.',
        principleStrength: 'Takes seriously the intensification of global deception before Christ’s return.',
        principleCaution: 'Chapter 12 explicitly begins back at Christ’s birth and ascension—proving chs. 12–14 are NOT purely future.',
      },
    ],
    otRoots: [
      {
        prophet: 'Daniel',
        referenceLabel: 'Daniel 7:2–8',
        bookId: 'daniel',
        chapter: 7,
        startVerse: 2,
        endVerse: 8,
        connection: 'Revelation 13 merges Daniel’s four beasts (lion, bear, leopard, ten-horned monster) into one composite beastly empire.',
      },
      {
        prophet: 'Isaiah',
        referenceLabel: 'Isaiah 27:1',
        bookId: 'isaiah',
        chapter: 27,
        startVerse: 1,
        endVerse: 1,
        connection: 'Leviathan the fleeing dragon-serpent stands behind the ancient serpent thrown down (Rev 12:9).',
      },
      {
        prophet: 'Isaiah',
        referenceLabel: 'Isaiah 63:2–3',
        bookId: 'isaiah',
        chapter: 63,
        startVerse: 2,
        endVerse: 3,
        connection: 'The winepress of divine wrath trampled outside the city (Rev 14:19–20) draws directly on Isaiah 63 & Joel 3.',
      },
    ],
  },
  {
    unitId: 'rev-15-19',
    perspectives: [
      {
        tradition: 'Preterist',
        summary: 'Reads Babylon either as apostate first-century Jerusalem or first-century Rome falling under divine judgment.',
        principleStrength: 'Matches 17:9 ("seven hills" of Rome) and 18:11–13 (Roman maritime luxury trade).',
        principleCaution: 'Babylon embodies every idolatrous world-city across history until 19:11.',
      },
      {
        tradition: 'Idealist',
        summary: 'Views Babylon as the timeless seductive power of imperial luxury, economic exploitation, and self-glorification exposed at Christ’s return.',
        principleStrength: 'Highlights Principle 17’s timeless warning against economic idolatry.',
        principleCaution: 'Keep 19:11–21 anchored as a real, decisive eschatological triumph.',
      },
      {
        tradition: 'Historicist',
        summary: 'Interpreted Babylon as corrupted ecclesiastical Rome overthrown across Reformation and post-Reformation eras.',
        principleStrength: 'Recognizes prophetic judgment against idolatrous compromise inside religion.',
        principleCaution: 'Over-narrows commercial imagery in ch. 18 that reflects global trade.',
      },
      {
        tradition: 'Futurist',
        summary: 'Sees the seven bowls and Armageddon as real end-time judgments immediately preceding Christ’s visible descent in ch. 19.',
        principleStrength: 'Preserves dramatic historical climax and Jesus’ personal victory.',
        principleCaution: 'Remember the Rider’s robe is ALREADY dipped in blood BEFORE the battle (19:13)—Christ conquers by his cross and spoken word (Principle 11).',
      },
    ],
    otRoots: [
      {
        prophet: 'Ezekiel',
        referenceLabel: 'Ezekiel 27:26–36',
        bookId: 'ezekiel',
        chapter: 27,
        startVerse: 26,
        endVerse: 36,
        connection: 'Merchants and sea captains weeping over Tyre’s ruined cargo directly underlie the lament over Babylon in Rev 18.',
      },
      {
        prophet: 'Isaiah',
        referenceLabel: 'Isaiah 21:9',
        bookId: 'isaiah',
        chapter: 21,
        startVerse: 9,
        endVerse: 9,
        connection: '"Fallen, fallen is Babylon!" is quoted verbatim by John’s angel (Rev 14:8; 18:2).',
      },
      {
        prophet: 'Zechariah',
        referenceLabel: 'Zechariah 12:11',
        bookId: 'zechariah',
        chapter: 12,
        startVerse: 11,
        endVerse: 11,
        connection: 'Har-Magedon ("Mount Megiddo") evokes Israel’s historic battlefields and Zechariah’s mourning.',
      },
    ],
  },
  {
    unitId: 'rev-20-22',
    perspectives: [
      {
        tradition: 'Preterist',
        summary: 'Partial Preterists affirm a future bodily return, resurrection, and New Creation while seeing ch. 20’s binding of Satan at Christ’s first coming.',
        principleStrength: 'Harmonizes Revelation 20 with Matthew 12:29 and John 12:31 (Principle 8).',
        principleCaution: 'Full Preterism over-spiritualizes the bodily resurrection and misses 21:1–4’s physical renewal.',
      },
      {
        tradition: 'Idealist',
        summary: 'Reads the 1,000 years (Amillennialism) as the current inter-advent reign of Christ and departed saints prior to final resurrection and New Creation.',
        principleStrength: 'Fits Revelation’s symbolic numbers (10 × 10 × 10 = complete season) and New Testament two-age structure (Principle 11 & 15).',
        principleCaution: 'Avoid flattening "first resurrection" hastily without explaining John 5:25–29.',
      },
      {
        tradition: 'Historicist',
        summary: 'Often Postmillennial: expects gospel growth to usher in an extended golden era of peace before Christ returns to renew creation.',
        principleStrength: 'High confidence in the Great Commission’s power.',
        principleCaution: 'Struggles to explain persecution prevailing right until the end in ch. 13 and ch. 20:8–9.',
      },
      {
        tradition: 'Futurist',
        summary: 'Historic or Dispensational Premillennialism: Christ returns *before* a literal thousand-year earthly reign, followed by final judgment and New Jerusalem.',
        principleStrength: 'Takes the sequential "then I saw" structure and two resurrections of 20:4–5 straightforwardly.',
        principleCaution: 'Ensure ch. 20 never eclipses the true climax of Scripture: God dwelling forever with humanity on a renewed earth (21:1–22:5).',
      },
    ],
    otRoots: [
      {
        prophet: 'Ezekiel',
        referenceLabel: 'Ezekiel 38:1–4',
        bookId: 'ezekiel',
        chapter: 38,
        startVerse: 1,
        endVerse: 4,
        connection: 'Gog and Magog symbolize final rebellious nations gathered against God’s city before fire consumes them (Rev 20:8–9).',
      },
      {
        prophet: 'Isaiah',
        referenceLabel: 'Isaiah 65:17–19',
        bookId: 'isaiah',
        chapter: 65,
        startVerse: 17,
        endVerse: 19,
        connection: 'New heavens and new earth where weeping is heard no more directly shape Revelation 21:1–4.',
      },
      {
        prophet: 'Ezekiel',
        referenceLabel: 'Ezekiel 47:1–12',
        bookId: 'ezekiel',
        chapter: 47,
        startVerse: 1,
        endVerse: 12,
        connection: 'The river of life flowing from the throne with trees bearing monthly healing fruit (Rev 22:1–2) fulfills Ezekiel’s temple river.',
      },
      {
        prophet: 'Daniel',
        referenceLabel: 'Daniel 12:1–2',
        bookId: 'daniel',
        chapter: 12,
        startVerse: 1,
        endVerse: 2,
        connection: 'The Book of Life and resurrection of righteous and wicked stand directly behind Revelation 20:11–15.',
      },
    ],
  },
];
