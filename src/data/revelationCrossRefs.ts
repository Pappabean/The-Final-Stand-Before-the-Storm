export interface CrossReferenceTarget {
  label: string;
  bookId: string;
  bookName: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
  connectionNote: string;
}

export interface RevelationVerseCrossRef {
  unitId: string;
  chapter: number;
  revelationRef: string;
  phrase: string;
  targets: CrossReferenceTarget[];
}

export const REVELATION_CROSS_REFS: RevelationVerseCrossRef[] = [
  // =========================================================================
  // UNIT 1: Revelation 1–3
  // =========================================================================
  {
    unitId: 'rev-1-3',
    chapter: 1,
    revelationRef: 'Rev 1:1',
    phrase: '“what must shortly come to pass”',
    targets: [
      {
        label: 'Daniel 2:28–29',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 2,
        startVerse: 28,
        endVerse: 29,
        connectionNote:
          'Daniel tells Nebuchadnezzar that God reveals "what must be in the latter days"—John adapts this phrase to announce that the end-time clock has begun.',
      },
      {
        label: 'Amos 3:7',
        bookId: 'amos',
        bookName: 'Amos',
        chapter: 3,
        startVerse: 7,
        endVerse: 7,
        connectionNote:
          'God discloses his prophetic counsel to his servants the prophets before acting in history.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 1,
    revelationRef: 'Rev 1:3',
    phrase: '“blessed is he who is reading… and those hearing… for the time is near”',
    targets: [
      {
        label: 'Luke 11:28',
        bookId: 'luke',
        bookName: 'Luke',
        chapter: 11,
        startVerse: 28,
        endVerse: 28,
        connectionNote:
          'Jesus’ beatitude on those who hear the word of God and keep it.',
      },
      {
        label: 'Romans 13:11–12',
        bookId: 'romans',
        bookName: 'Romans',
        chapter: 13,
        startVerse: 11,
        endVerse: 12,
        connectionNote:
          'Apostolic urgency that salvation is nearer than when believers first trusted.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 1,
    revelationRef: 'Rev 1:4–5',
    phrase: '“who is, and who was, and who is coming… seven Spirits… faithful witness, firstborn of the dead”',
    targets: [
      {
        label: 'Exodus 3:14–15',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 3,
        startVerse: 14,
        endVerse: 15,
        connectionNote:
          'The eternal covenant name YHWH ("I AM WHO I AM") unpacked across past, present, and coming faithfulness.',
      },
      {
        label: 'Psalm 89:27',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 89,
        startVerse: 27,
        endVerse: 27,
        connectionNote:
          'Davidic covenant title naming the Messiah "firstborn, highest of the kings of the earth" (cf. Ps 89:37 "faithful witness").',
      },
      {
        label: 'Psalm 89:36–37',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 89,
        startVerse: 36,
        endVerse: 37,
        connectionNote:
          'The enduring Davidic throne established like the "faithful witness in the sky."',
      },
      {
        label: 'Colossians 1:18',
        bookId: 'colossians',
        bookName: 'Colossians',
        chapter: 1,
        startVerse: 18,
        endVerse: 18,
        connectionNote:
          'Christ as "the firstborn from the dead" so he might hold preeminence over all things.',
      },
      {
        label: 'Isaiah 11:2',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 11,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'The sevenfold fullness of the Spirit resting upon the Davidic Branch (echoed in Zechariah 4).',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 1,
    revelationRef: 'Rev 1:5–6',
    phrase: '“freed us from our sins by His blood, and made us kings and priests”',
    targets: [
      {
        label: 'Exodus 19:5–6',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 19,
        startVerse: 5,
        endVerse: 6,
        connectionNote:
          'Sinai’s foundational promise that redeemed Israel would serve as "a kingdom of priests and a holy nation."',
      },
      {
        label: 'Isaiah 61:6',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 61,
        startVerse: 6,
        endVerse: 6,
        connectionNote:
          'Restored covenant people called "priests of YHWH" and ministers of God.',
      },
      {
        label: '1 Peter 2:9',
        bookId: '1-peter',
        bookName: '1 Peter',
        chapter: 2,
        startVerse: 9,
        endVerse: 9,
        connectionNote:
          'Peter applies the same Exodus 19 royal-priesthood title to the multi-ethnic church.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 1,
    revelationRef: 'Rev 1:7',
    phrase: '“He comes with the clouds… every eye will see Him, even those who pierced Him”',
    targets: [
      {
        label: 'Daniel 7:13–14',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 13,
        endVerse: 14,
        connectionNote:
          'Daniel’s vision of "one like a Son of Man" arriving with heaven’s clouds to receive eternal dominion.',
      },
      {
        label: 'Zechariah 12:10',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 12,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Prophecy of tribes mourning when looking upon the one whom they pierced.',
      },
      {
        label: 'Matthew 24:30',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 24,
        startVerse: 30,
        endVerse: 30,
        connectionNote:
          'Jesus combines Daniel 7:13 and Zechariah 12:10 in the Olivet Discourse—the exact fusion John repeats here.',
      },
      {
        label: 'John 19:37',
        bookId: 'john',
        bookName: 'John',
        chapter: 19,
        startVerse: 37,
        endVerse: 37,
        connectionNote:
          'Johannine Gospel citation of Zechariah 12:10 at the crucifixion of Jesus.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 1,
    revelationRef: 'Rev 1:8, 17',
    phrase: '“the Alpha and the Omega… the First and the Last”',
    targets: [
      {
        label: 'Isaiah 44:6',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 44,
        startVerse: 6,
        endVerse: 6,
        connectionNote:
          'Yahweh declares himself "the First and the Last" beside whom there is no other God.',
      },
      {
        label: 'Isaiah 48:12',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 48,
        startVerse: 12,
        endVerse: 12,
        connectionNote:
          'God’s sovereign self-declaration as First and Last who laid earth’s foundations.',
      },
      {
        label: 'Isaiah 41:4',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 41,
        startVerse: 4,
        endVerse: 4,
        connectionNote:
          'The Lord calling generations from the beginning—the First and with the last.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 1,
    revelationRef: 'Rev 1:12–16',
    phrase: '“seven golden lampstands… Son of Man… hair white like wool… burnished bronze… sharp two-edged sword”',
    targets: [
      {
        label: 'Daniel 7:9',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 9,
        endVerse: 9,
        connectionNote:
          'The Ancient of Days’ hair white like pure wool—transferred in Revelation 1 directly onto the risen Jesus.',
      },
      {
        label: 'Daniel 10:5–6',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 10,
        startVerse: 5,
        endVerse: 6,
        connectionNote:
          'Linen robe, golden belt, flaming eyes, bronze feet, and roaring voice from Daniel’s river vision.',
      },
      {
        label: 'Exodus 25:31–37',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 25,
        startVerse: 31,
        endVerse: 37,
        connectionNote:
          'The seven-branched golden tabernacle lampstand signifying God’s covenant light.',
      },
      {
        label: 'Ezekiel 1:24',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 1,
        startVerse: 24,
        endVerse: 24,
        connectionNote:
          'Voice of the Almighty like the roar of many rushing waters.',
      },
      {
        label: 'Isaiah 49:2',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 49,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'The Lord’s Servant whose mouth is shaped into a sharp sword of prophetic truth.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 1,
    revelationRef: 'Rev 1:17–18',
    phrase: '“Do not fear… I have the keys of Hades and of death”',
    targets: [
      {
        label: 'Daniel 10:12',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 10,
        startVerse: 12,
        endVerse: 12,
        connectionNote:
          'Prophetic reassurance "Do not fear" after falling overwhelmed before the heavenly vision.',
      },
      {
        label: 'Hosea 13:14',
        bookId: 'hosea',
        bookName: 'Hosea',
        chapter: 13,
        startVerse: 14,
        endVerse: 14,
        connectionNote:
          'God’s sovereign mastery over Death and Sheol ("Where, O Death, are your plagues?").',
      },
      {
        label: '1 Corinthians 15:54–57',
        bookId: '1-corinthians',
        bookName: '1 Corinthians',
        chapter: 15,
        startVerse: 54,
        endVerse: 57,
        connectionNote:
          'Paul’s resurrection triumph over Death and Hades through Christ.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 2,
    revelationRef: 'Rev 2:7',
    phrase: '“eat from the tree of life, which is in the paradise of God”',
    targets: [
      {
        label: 'Genesis 2:9',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 2,
        startVerse: 9,
        endVerse: 9,
        connectionNote:
          'Eden’s original tree of life, restored to faithful overcomers and seen again in Revelation 22.',
      },
      {
        label: 'Genesis 3:22–24',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 3,
        startVerse: 22,
        endVerse: 24,
        connectionNote:
          'Access to the tree of life guarded after the Fall, now reopened by Christ.',
      },
      {
        label: 'Ezekiel 47:12',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 47,
        startVerse: 12,
        endVerse: 12,
        connectionNote:
          'Life-giving trees beside the new sanctuary river whose leaves bring healing.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 2,
    revelationRef: 'Rev 2:10–11',
    phrase: '“tribulation ten days… crown of life… not be hurt by the second death”',
    targets: [
      {
        label: 'Daniel 1:12–15',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 1,
        startVerse: 12,
        endVerse: 15,
        connectionNote:
          'Daniel’s brief, bounded "ten days" of testing that ends in divine vindication.',
      },
      {
        label: 'James 1:12',
        bookId: 'james',
        bookName: 'James',
        chapter: 1,
        startVerse: 12,
        endVerse: 12,
        connectionNote:
          'Blessedness of those enduring trial who receive the promised "crown of life."',
      },
      {
        label: 'Matthew 10:28',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 10,
        startVerse: 28,
        endVerse: 28,
        connectionNote:
          'Jesus distinguishes temporary bodily harm from ultimate eternal ruin.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 2,
    revelationRef: 'Rev 2:14–17',
    phrase: '“teaching of Balaam… hidden manna… white stone, and a new name”',
    targets: [
      {
        label: 'Numbers 25:1–3',
        bookId: 'numbers',
        bookName: 'Numbers',
        chapter: 25,
        startVerse: 1,
        endVerse: 3,
        connectionNote:
          'Israel’s compromise with idolatry and immorality at Peor instigated through Balaam’s counsel (cf. Num 31:16).',
      },
      {
        label: 'Exodus 16:32–34',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 16,
        startVerse: 32,
        endVerse: 34,
        connectionNote:
          'Wilderness manna preserved inside the sanctuary jar as a lasting covenant sign.',
      },
      {
        label: 'John 6:48–51',
        bookId: 'john',
        bookName: 'John',
        chapter: 6,
        startVerse: 48,
        endVerse: 51,
        connectionNote:
          'Jesus declares himself the living bread surpassing Moses’ wilderness manna.',
      },
      {
        label: 'Isaiah 62:2',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 62,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'Promise that the Lord will bestow a "new name" upon his vindicated people.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 2,
    revelationRef: 'Rev 2:20–23',
    phrase: '“that woman Jezebel… searches hearts and kidneys”',
    targets: [
      {
        label: '1 Kings 16:31',
        bookId: '1-kings',
        bookName: '1 Kings',
        chapter: 16,
        startVerse: 31,
        endVerse: 31,
        connectionNote:
          'Queen Jezebel introducing Baal worship and prophetic compromise into Israel.',
      },
      {
        label: '2 Kings 9:22',
        bookId: '2-kings',
        bookName: '2 Kings',
        chapter: 9,
        startVerse: 22,
        endVerse: 22,
        connectionNote:
          'Jehu’s denunciation of Jezebel’s idolatries and sorceries echoed in Thyatira’s warning.',
      },
      {
        label: 'Jeremiah 17:10',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 17,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Yahweh searches the heart and tests the mind ("kidneys") to repay according to deeds—applied here directly to Christ.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 2,
    revelationRef: 'Rev 2:26–28',
    phrase: '“authority over the nations—shepherd them with a rod of iron… morning star”',
    targets: [
      {
        label: 'Psalm 2:8–9',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 2,
        startVerse: 8,
        endVerse: 9,
        connectionNote:
          'Royal Davidic psalm promising the Messiah authority over rebellious nations with an iron scepter.',
      },
      {
        label: 'Numbers 24:17',
        bookId: 'numbers',
        bookName: 'Numbers',
        chapter: 24,
        startVerse: 17,
        endVerse: 17,
        connectionNote:
          'Balaam’s messianic oracle of a royal star rising out of Jacob.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 3,
    revelationRef: 'Rev 3:3–5',
    phrase: '“come upon you as a thief… not blot out his name from the Scroll of Life”',
    targets: [
      {
        label: '1 Thessalonians 5:2–4',
        bookId: '1-thessalonians',
        bookName: '1 Thessalonians',
        chapter: 5,
        startVerse: 2,
        endVerse: 4,
        connectionNote:
          'Paul’s teaching on the Day of the Lord arriving like a thief for the unwatchful.',
      },
      {
        label: 'Matthew 24:42–44',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 24,
        startVerse: 42,
        endVerse: 44,
        connectionNote:
          'Jesus’ parable of the watchful homeowner expecting the unexpected thief.',
      },
      {
        label: 'Exodus 32:32–33',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 32,
        startVerse: 32,
        endVerse: 33,
        connectionNote:
          'God’s covenant register ("my scroll that I have written") first mentioned at Sinai.',
      },
      {
        label: 'Psalm 69:28',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 69,
        startVerse: 28,
        endVerse: 28,
        connectionNote:
          'Contrast with the unrighteous blotted out from the book of the living.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 3,
    revelationRef: 'Rev 3:7–9',
    phrase: '“who has the key of David… come and worship before your feet”',
    targets: [
      {
        label: 'Isaiah 22:22',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 22,
        startVerse: 22,
        endVerse: 22,
        connectionNote:
          'Royal steward authority over the Davidic household—what he opens, no one shuts.',
      },
      {
        label: 'Isaiah 45:14',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 45,
        startVerse: 14,
        endVerse: 14,
        connectionNote:
          'Nations bowing down before God’s vindicated people, confessing "God is surely among you."',
      },
      {
        label: 'Isaiah 60:14',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 60,
        startVerse: 14,
        endVerse: 14,
        connectionNote:
          'Former oppressors bowing at Zion’s feet in recognition of divine favor.',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 3,
    revelationRef: 'Rev 3:12',
    phrase: '“make him a pillar in the temple of My God… New Jerusalem”',
    targets: [
      {
        label: '1 Kings 7:21',
        bookId: '1-kings',
        bookName: '1 Kings',
        chapter: 7,
        startVerse: 21,
        endVerse: 21,
        connectionNote:
          'The named pillars Jachin ("He establishes") and Boaz ("In Him is strength") in Solomon’s temple.',
      },
      {
        label: 'Galatians 2:9',
        bookId: 'galatians',
        bookName: 'Galatians',
        chapter: 2,
        startVerse: 9,
        endVerse: 9,
        connectionNote:
          'Apostolic metaphor of faithful church leaders standing as spiritual pillars.',
      },
      {
        label: 'Ezekiel 48:35',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 48,
        startVerse: 35,
        endVerse: 35,
        connectionNote:
          'The restored eschatological city receiving the new name "YHWH Is There."',
      },
    ],
  },
  {
    unitId: 'rev-1-3',
    chapter: 3,
    revelationRef: 'Rev 3:18–21',
    phrase: '“buy from Me gold… those whom I love I rebuke… knock at the door”',
    targets: [
      {
        label: 'Isaiah 55:1',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 55,
        startVerse: 1,
        endVerse: 1,
        connectionNote:
          'Gracious invitation to come and buy covenant treasure without silver or price.',
      },
      {
        label: 'Proverbs 3:11–12',
        bookId: 'proverbs',
        bookName: 'Proverbs',
        chapter: 3,
        startVerse: 11,
        endVerse: 12,
        connectionNote:
          'Fatherly discipline as proof of covenant love (also quoted in Heb 12:5–6).',
      },
      {
        label: 'Song of Solomon 5:2',
        bookId: 'song-of-solomon',
        bookName: 'Song of Solomon',
        chapter: 5,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'The Beloved knocking at the door longing for intimate fellowship.',
      },
      {
        label: 'Luke 12:36–37',
        bookId: 'luke',
        bookName: 'Luke',
        chapter: 12,
        startVerse: 36,
        endVerse: 37,
        connectionNote:
          'The returning Master who knocks and dines with ready servants.',
      },
    ],
  },

  // =========================================================================
  // UNIT 2: Revelation 4–5
  // =========================================================================
  {
    unitId: 'rev-4-5',
    chapter: 4,
    revelationRef: 'Rev 4:1–3',
    phrase: '“a door opened in Heaven… throne… jasper and sardius… rainbow like an emerald”',
    targets: [
      {
        label: 'Ezekiel 1:1',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 1,
        startVerse: 1,
        endVerse: 1,
        connectionNote:
          'Heavens opened beside the Chebar canal to reveal visions of God.',
      },
      {
        label: 'Ezekiel 1:26–28',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 1,
        startVerse: 26,
        endVerse: 28,
        connectionNote:
          'Sapphire-like throne and surrounding rainbow brightness from Ezekiel’s inaugural vision.',
      },
      {
        label: 'Genesis 9:13–16',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 9,
        startVerse: 13,
        endVerse: 16,
        connectionNote:
          'The Noahic covenant rainbow surrounding God’s throne as a perpetual sign of mercy.',
      },
      {
        label: 'Exodus 28:17–20',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 28,
        startVerse: 17,
        endVerse: 20,
        connectionNote:
          'Sardius, emerald, and jasper—the first, fourth, and final gems on Israel’s high priestly breastpiece.',
      },
    ],
  },
  {
    unitId: 'rev-4-5',
    chapter: 4,
    revelationRef: 'Rev 4:4–6',
    phrase: '“twenty-four elders… lightnings and thunderings… seven lamps… sea of glass”',
    targets: [
      {
        label: '1 Chronicles 24:4–5',
        bookId: '1-chronicles',
        bookName: '1 Chronicles',
        chapter: 24,
        startVerse: 4,
        endVerse: 5,
        connectionNote:
          'Twenty-four priestly divisions serving in David’s temple liturgy (vv. 4–19).',
      },
      {
        label: 'Exodus 19:16',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 19,
        startVerse: 16,
        endVerse: 16,
        connectionNote:
          'Sinai’s thunder, lightning, and trumpet blasts announcing God’s holy presence.',
      },
      {
        label: 'Zechariah 4:2',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 4,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'The seven-lamped golden lampstand symbolizing the Spirit’s all-seeing presence.',
      },
      {
        label: '1 Kings 7:23',
        bookId: '1-kings',
        bookName: '1 Kings',
        chapter: 7,
        startVerse: 23,
        endVerse: 23,
        connectionNote:
          'The bronze "molten sea" in Solomon’s temple court, transfigured in heaven into crystal glass.',
      },
    ],
  },
  {
    unitId: 'rev-4-5',
    chapter: 4,
    revelationRef: 'Rev 4:6–11',
    phrase: '“four living creatures… Holy, holy, holy… You are worthy… You created all things”',
    targets: [
      {
        label: 'Ezekiel 1:5–10',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 1,
        startVerse: 5,
        endVerse: 10,
        connectionNote:
          'The four cherubic living creatures bearing the faces of lion, ox, human, and eagle.',
      },
      {
        label: 'Isaiah 6:1–3',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 6,
        startVerse: 1,
        endVerse: 3,
        connectionNote:
          'Six-winged seraphim crying "Holy, holy, holy" before the Lord’s exalted throne.',
      },
      {
        label: 'Psalm 33:6–9',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 33,
        startVerse: 6,
        endVerse: 9,
        connectionNote:
          'Creation called into existence solely by the sovereign will and word of the Lord.',
      },
    ],
  },
  {
    unitId: 'rev-4-5',
    chapter: 5,
    revelationRef: 'Rev 5:1–4',
    phrase: '“a scroll written within and on the back, sealed with seven seals”',
    targets: [
      {
        label: 'Ezekiel 2:9–10',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 2,
        startVerse: 9,
        endVerse: 10,
        connectionNote:
          'Scroll written front and back containing divine decrees of lament and judgment.',
      },
      {
        label: 'Daniel 12:4',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 12,
        startVerse: 4,
        endVerse: 4,
        connectionNote:
          'Daniel’s prophetic scroll sealed until the appointed time of fulfillment.',
      },
      {
        label: 'Isaiah 29:11',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 29,
        startVerse: 11,
        endVerse: 11,
        connectionNote:
          'Prophetic vision compared to a sealed scroll that no ordinary mortal can open or read.',
      },
    ],
  },
  {
    unitId: 'rev-4-5',
    chapter: 5,
    revelationRef: 'Rev 5:5–6',
    phrase: '“Lion of the tribe of Judah… Root of David… a Lamb as having been slain… seven eyes”',
    targets: [
      {
        label: 'Genesis 49:9–10',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 49,
        startVerse: 9,
        endVerse: 10,
        connectionNote:
          'Jacob’s deathbed blessing promising royal dominion to Judah’s lion.',
      },
      {
        label: 'Isaiah 11:1',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 11,
        startVerse: 1,
        endVerse: 1,
        connectionNote:
          'The righteous shoot springing from Jesse’s fallen royal house.',
      },
      {
        label: 'Isaiah 11:10',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 11,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'The Root of Jesse standing as a banner gathering all the nations.',
      },
      {
        label: 'Isaiah 53:7',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 53,
        startVerse: 7,
        endVerse: 7,
        connectionNote:
          'The Suffering Servant led silently like a lamb to slaughter.',
      },
      {
        label: 'John 1:29',
        bookId: 'john',
        bookName: 'John',
        chapter: 1,
        startVerse: 29,
        endVerse: 29,
        connectionNote:
          'John the Baptist’s proclamation: "Behold, the Lamb of God who takes away the sin of the world."',
      },
      {
        label: 'Zechariah 4:10',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 4,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Seven eyes of the Lord ranging through the whole earth—shared here by the Lamb.',
      },
    ],
  },
  {
    unitId: 'rev-4-5',
    chapter: 5,
    revelationRef: 'Rev 5:8–14',
    phrase: '“golden bowls full of incense… new song… every tribe and tongue… to Him sitting on the throne and to the Lamb”',
    targets: [
      {
        label: 'Psalm 141:2',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 141,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'Prayers of God’s people rising like fragrant temple incense.',
      },
      {
        label: 'Psalm 98:1–4',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 98,
        startVerse: 1,
        endVerse: 4,
        connectionNote:
          'A "new song" celebrating the Lord’s salvation revealed to all nations.',
      },
      {
        label: 'Genesis 12:3',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 12,
        startVerse: 3,
        endVerse: 3,
        connectionNote:
          'Fulfillment of God’s covenant oath to bless all families of the earth through Abraham’s seed.',
      },
      {
        label: 'Daniel 7:13–14',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 13,
        endVerse: 14,
        connectionNote:
          'All peoples, nations, and languages serving the exalted Son of Man forever.',
      },
      {
        label: 'Philippians 2:9–11',
        bookId: 'philippians',
        bookName: 'Philippians',
        chapter: 2,
        startVerse: 9,
        endVerse: 11,
        connectionNote:
          'Every creature in heaven, on earth, and under the earth bowing in worship to the exalted Christ.',
      },
    ],
  },

  // =========================================================================
  // UNIT 3: Revelation 6:1–8:1
  // =========================================================================
  {
    unitId: 'rev-6-8',
    chapter: 6,
    revelationRef: 'Rev 6:2–8',
    phrase: '“white horse… red horse… black horse… pale horse… sword, famine, death”',
    targets: [
      {
        label: 'Zechariah 1:8–11',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 1,
        startVerse: 8,
        endVerse: 11,
        connectionNote:
          'Patrolling horsemen of distinct colors sent through the earth before God’s Day.',
      },
      {
        label: 'Zechariah 6:1–5',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 6,
        startVerse: 1,
        endVerse: 5,
        connectionNote:
          'Four colored chariot-horses patrolling the earth under heaven’s sovereign watch.',
      },
      {
        label: 'Ezekiel 14:21',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 14,
        startVerse: 21,
        endVerse: 21,
        connectionNote:
          'God’s four classical covenant judgments: sword, famine, wild beasts, and pestilence.',
      },
      {
        label: 'Leviticus 26:21–26',
        bookId: 'leviticus',
        bookName: 'Leviticus',
        chapter: 26,
        startVerse: 21,
        endVerse: 26,
        connectionNote:
          'Covenant warning of measured grain rationing, sword, beasts, and plague.',
      },
      {
        label: 'Mark 13:7–8',
        bookId: 'mark',
        bookName: 'Mark',
        chapter: 13,
        startVerse: 7,
        endVerse: 8,
        connectionNote:
          'Jesus’ Olivet sequence of wars, earthquakes, and famines as "birth pains."',
      },
    ],
  },
  {
    unitId: 'rev-6-8',
    chapter: 6,
    revelationRef: 'Rev 6:9–11',
    phrase: '“souls of those slain… under the altar… Until when, O Master… avenge our blood”',
    targets: [
      {
        label: 'Psalm 79:5',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 79,
        startVerse: 5,
        endVerse: 5,
        connectionNote:
          'Covenant lament asking "Until when, O YHWH?" amid affliction.',
      },
      {
        label: 'Psalm 79:10',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 79,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Plea for the avenging of the outpoured blood of God’s servants.',
      },
      {
        label: 'Zechariah 1:12',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 1,
        startVerse: 12,
        endVerse: 12,
        connectionNote:
          'The angel’s cry "How long?" immediately following the vision of the patrolling horsemen.',
      },
      {
        label: 'Genesis 4:10',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 4,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Abel’s righteous blood crying out from the ground to God for justice.',
      },
      {
        label: 'Luke 18:7–8',
        bookId: 'luke',
        bookName: 'Luke',
        chapter: 18,
        startVerse: 7,
        endVerse: 8,
        connectionNote:
          'Jesus’ parable promising that God will swiftly vindicate his chosen ones crying out day and night.',
      },
    ],
  },
  {
    unitId: 'rev-6-8',
    chapter: 6,
    revelationRef: 'Rev 6:12–17',
    phrase: '“sun became black… moon as blood… stars fell… hide us… who is able to stand?”',
    targets: [
      {
        label: 'Joel 2:30–31',
        bookId: 'joel',
        bookName: 'Joel',
        chapter: 2,
        startVerse: 30,
        endVerse: 31,
        connectionNote:
          'Classic Day-of-the-Lord signs announcing cosmic upheaval before God’s decisive intervention.',
      },
      {
        label: 'Isaiah 34:4',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 34,
        startVerse: 4,
        endVerse: 4,
        connectionNote:
          'Prophetic imagery of sky unrolling like a scroll when proud nations are judged.',
      },
      {
        label: 'Isaiah 2:19',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 2,
        startVerse: 19,
        endVerse: 19,
        connectionNote:
          'Terrified rulers fleeing into caves and rocks before the terror of the Lord.',
      },
      {
        label: 'Hosea 10:8',
        bookId: 'hosea',
        bookName: 'Hosea',
        chapter: 10,
        startVerse: 8,
        endVerse: 8,
        connectionNote:
          'Cry to the mountains "Cover us!" and to the hills "Fall on us!" (also echoed by Jesus in Luke 23:30).',
      },
      {
        label: 'Nahum 1:6',
        bookId: 'nahum',
        bookName: 'Nahum',
        chapter: 1,
        startVerse: 6,
        endVerse: 6,
        connectionNote:
          'Prophetic question "Who can stand before His indignation?" echoed in Rev 6:17.',
      },
      {
        label: 'Malachi 3:2',
        bookId: 'malachi',
        bookName: 'Malachi',
        chapter: 3,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          '"Who can endure the day of His coming, and who can stand when He appears?"',
      },
    ],
  },
  {
    unitId: 'rev-6-8',
    chapter: 7,
    revelationRef: 'Rev 7:1–4',
    phrase: '“four winds of the earth… seal on the foreheads… one hundred forty-four thousand”',
    targets: [
      {
        label: 'Ezekiel 9:4–6',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 9,
        startVerse: 4,
        endVerse: 6,
        connectionNote:
          'Mark placed on the foreheads of faithful mourners to preserve them during judgment.',
      },
      {
        label: 'Numbers 1:2–4',
        bookId: 'numbers',
        bookName: 'Numbers',
        chapter: 1,
        startVerse: 2,
        endVerse: 4,
        connectionNote:
          'Tribal military census of Israel before entering spiritual conflict.',
      },
      {
        label: 'Zechariah 6:5',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 6,
        startVerse: 5,
        endVerse: 5,
        connectionNote:
          'The four winds of heaven standing before the Lord of all the earth.',
      },
      {
        label: 'Ephesians 1:13–14',
        bookId: 'ephesians',
        bookName: 'Ephesians',
        chapter: 1,
        startVerse: 13,
        endVerse: 14,
        connectionNote:
          'Believers sealed with the promised Holy Spirit as a guarantee of inheritance.',
      },
    ],
  },
  {
    unitId: 'rev-6-8',
    chapter: 7,
    revelationRef: 'Rev 7:9–17',
    phrase: '“great multitude… palm branches… washed their robes… shelter them… wipe away every tear”',
    targets: [
      {
        label: 'Genesis 15:5',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 15,
        startVerse: 5,
        endVerse: 5,
        connectionNote:
          'Abraham’s promised descendants—uncountable as the stars of heaven.',
      },
      {
        label: 'Leviticus 23:40',
        bookId: 'leviticus',
        bookName: 'Leviticus',
        chapter: 23,
        startVerse: 40,
        endVerse: 40,
        connectionNote:
          'Palm branches waved during the Feast of Booths celebrating harvest and God’s shelter ("tabernacle").',
      },
      {
        label: 'Isaiah 49:10',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 49,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Promise to returning exiles guided beside springs of water without hunger, thirst, or scorching heat.',
      },
      {
        label: 'Psalm 23:1–3',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 23,
        startVerse: 1,
        endVerse: 3,
        connectionNote:
          'The Lord leading his flock to waters of rest—fulfilled here by the Lamb as Shepherd.',
      },
      {
        label: 'Isaiah 25:8',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 25,
        startVerse: 8,
        endVerse: 8,
        connectionNote:
          'The Sovereign Lord swallowing death forever and wiping tears from all faces.',
      },
    ],
  },
  {
    unitId: 'rev-6-8',
    chapter: 8,
    revelationRef: 'Rev 8:1',
    phrase: '“silence in Heaven about half an hour”',
    targets: [
      {
        label: 'Habakkuk 2:20',
        bookId: 'habakkuk',
        bookName: 'Habakkuk',
        chapter: 2,
        startVerse: 20,
        endVerse: 20,
        connectionNote:
          '"The Lord is in His holy temple; let all the earth keep silence before Him!"',
      },
      {
        label: 'Zephaniah 1:7',
        bookId: 'zephaniah',
        bookName: 'Zephaniah',
        chapter: 1,
        startVerse: 7,
        endVerse: 7,
        connectionNote:
          '"Be silent before the Lord God, for the Day of the Lord is near."',
      },
      {
        label: 'Zechariah 2:13',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 2,
        startVerse: 13,
        endVerse: 13,
        connectionNote:
          'All flesh silenced as God rouses himself from his holy dwelling.',
      },
    ],
  },

  // =========================================================================
  // UNIT 4: Revelation 8:2–11:19
  // =========================================================================
  {
    unitId: 'rev-8-11',
    chapter: 8,
    revelationRef: 'Rev 8:3–5',
    phrase: '“golden censer… incense with the prayers of all the saints… cast to the earth”',
    targets: [
      {
        label: 'Psalm 141:2',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 141,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'Prayer rising before God like evening temple incense.',
      },
      {
        label: 'Ezekiel 10:2',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 10,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'Coals of fire taken from the heavenly altar and scattered over the unfaithful city.',
      },
      {
        label: 'Leviticus 16:12',
        bookId: 'leviticus',
        bookName: 'Leviticus',
        chapter: 16,
        startVerse: 12,
        endVerse: 12,
        connectionNote:
          'Day of Atonement censer filled with glowing coals from the altar before the Lord.',
      },
    ],
  },
  {
    unitId: 'rev-8-11',
    chapter: 8,
    revelationRef: 'Rev 8:7–12',
    phrase: '“hail and fire mingled with blood… waters became bitter (Wormwood)… third part struck”',
    targets: [
      {
        label: 'Exodus 9:23–25',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 9,
        startVerse: 23,
        endVerse: 25,
        connectionNote:
          'Seventh Egyptian plague of hail and flashing fire striking trees and vegetation.',
      },
      {
        label: 'Exodus 7:20–21',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 7,
        startVerse: 20,
        endVerse: 21,
        connectionNote:
          'First Egyptian plague turning Nile waters to blood and killing sea life.',
      },
      {
        label: 'Jeremiah 9:15',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 9,
        startVerse: 15,
        endVerse: 15,
        connectionNote:
          'Idolaters given "wormwood" (bitterness) and poisoned water as covenant judgment.',
      },
      {
        label: 'Exodus 10:21–22',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 10,
        startVerse: 21,
        endVerse: 22,
        connectionNote:
          'Ninth Egyptian plague plunging the sky into darkness.',
      },
      {
        label: 'Isaiah 14:12',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 14,
        startVerse: 12,
        endVerse: 12,
        connectionNote:
          'Fallen bright morning star cast down from heaven to the earth.',
      },
    ],
  },
  {
    unitId: 'rev-8-11',
    chapter: 9,
    revelationRef: 'Rev 9:1–11',
    phrase: '“key of the pit of the abyss… locusts… teeth of lions… chariots… Abaddon / Apollyon”',
    targets: [
      {
        label: 'Joel 1:6',
        bookId: 'joel',
        bookName: 'Joel',
        chapter: 1,
        startVerse: 6,
        endVerse: 6,
        connectionNote:
          'Locust invasion compared to a fierce nation whose teeth are the teeth of a lion.',
      },
      {
        label: 'Joel 2:4–5',
        bookId: 'joel',
        bookName: 'Joel',
        chapter: 2,
        startVerse: 4,
        endVerse: 5,
        connectionNote:
          'Joel’s terrifying locust army looking like warhorses and sounding like chariots.',
      },
      {
        label: 'Exodus 10:12–15',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 10,
        startVerse: 12,
        endVerse: 15,
        connectionNote:
          'Eighth Egyptian plague of locusts darkening the land.',
      },
      {
        label: 'Luke 8:31',
        bookId: 'luke',
        bookName: 'Luke',
        chapter: 8,
        startVerse: 31,
        endVerse: 31,
        connectionNote:
          'Unclean spirits pleading with Jesus not to command them into the Abyss.',
      },
      {
        label: 'Job 26:6',
        bookId: 'job',
        bookName: 'Job',
        chapter: 26,
        startVerse: 6,
        endVerse: 6,
        connectionNote:
          'Hebrew "Abaddon" (Destruction/Place of Ruin) lying exposed before God.',
      },
    ],
  },
  {
    unitId: 'rev-8-11',
    chapter: 9,
    revelationRef: 'Rev 9:20–21',
    phrase: '“did not repent of the works of their hands… idols of gold and silver and bronze”',
    targets: [
      {
        label: 'Daniel 5:23',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 5,
        startVerse: 23,
        endVerse: 23,
        connectionNote:
          'Belshazzar praising gods of silver, gold, bronze, iron, wood, and stone that cannot see, hear, or understand.',
      },
      {
        label: 'Psalm 115:4–7',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 115,
        startVerse: 4,
        endVerse: 7,
        connectionNote:
          'Mocking polemic against mute, blind, deaf idols crafted by human hands.',
      },
      {
        label: 'Psalm 106:37',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 106,
        startVerse: 37,
        endVerse: 37,
        connectionNote:
          'Idol worship exposed as spiritual allegiance to demons (cf. 1 Cor 10:20).',
      },
    ],
  },
  {
    unitId: 'rev-8-11',
    chapter: 10,
    revelationRef: 'Rev 10:1–7',
    phrase: '“rainbow on his head… seven thunders… swore there should be delay no longer”',
    targets: [
      {
        label: 'Daniel 12:7',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 12,
        startVerse: 7,
        endVerse: 7,
        connectionNote:
          'Heavenly messenger lifting hand to heaven and swearing by Him who lives forever concerning the end of the appointed time.',
      },
      {
        label: 'Psalm 29:3–9',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 29,
        startVerse: 3,
        endVerse: 9,
        connectionNote:
          'Sevenfold repetition of "the voice of YHWH" thundering over the waters.',
      },
      {
        label: 'Amos 3:7',
        bookId: 'amos',
        bookName: 'Amos',
        chapter: 3,
        startVerse: 7,
        endVerse: 7,
        connectionNote:
          'Fulfillment of the mystery of God declared to his servants the prophets.',
      },
    ],
  },
  {
    unitId: 'rev-8-11',
    chapter: 10,
    revelationRef: 'Rev 10:9–11',
    phrase: '“take and eat it… bitter in your belly, but in your mouth sweet as honey”',
    targets: [
      {
        label: 'Ezekiel 3:1–3',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 3,
        startVerse: 1,
        endVerse: 3,
        connectionNote:
          'Ezekiel’s prophetic commissioning by eating a honey-sweet scroll filled with lament.',
      },
      {
        label: 'Jeremiah 15:16–17',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 15,
        startVerse: 16,
        endVerse: 17,
        connectionNote:
          'God’s words eaten as joy and delight, yet bringing bitter isolation from the world.',
      },
      {
        label: 'Psalm 119:103',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 119,
        startVerse: 103,
        endVerse: 103,
        connectionNote:
          'God’s word sweeter than honey to the mouth of the faithful.',
      },
    ],
  },
  {
    unitId: 'rev-8-11',
    chapter: 11,
    revelationRef: 'Rev 11:1–6',
    phrase: '“measure the temple… forty-two months… two olive trees… shut the sky… turn waters to blood”',
    targets: [
      {
        label: 'Ezekiel 40:3',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 40,
        startVerse: 3,
        endVerse: 3,
        connectionNote:
          'Measuring reed used to mark out God’s preserved sanctuary.',
      },
      {
        label: 'Zechariah 4:2–6',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 4,
        startVerse: 2,
        endVerse: 6,
        connectionNote:
          'Two olive trees feeding the golden lampstand by the Spirit, not by human might.',
      },
      {
        label: 'Zechariah 4:14',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 4,
        startVerse: 14,
        endVerse: 14,
        connectionNote:
          'The two olive trees identified as "two anointed ones" standing before the Lord of all the earth.',
      },
      {
        label: 'Daniel 7:25',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 25,
        endVerse: 25,
        connectionNote:
          'Time, times, and half a time (3.5 years = 42 months = 1,260 days) of saint endurance.',
      },
      {
        label: '1 Kings 17:1',
        bookId: '1-kings',
        bookName: '1 Kings',
        chapter: 17,
        startVerse: 1,
        endVerse: 1,
        connectionNote:
          'Elijah’s prophetic drought shutting up the heavens for three and a half years (cf. James 5:17).',
      },
      {
        label: 'Jeremiah 5:14',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 5,
        startVerse: 14,
        endVerse: 14,
        connectionNote:
          'God making his prophetic words fire in Jeremiah’s mouth.',
      },
    ],
  },
  {
    unitId: 'rev-8-11',
    chapter: 11,
    revelationRef: 'Rev 11:7–12',
    phrase: '“beast from the abyss… Sodom and Egypt, where also their Lord was crucified… breath of life”',
    targets: [
      {
        label: 'Daniel 7:21',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 21,
        endVerse: 21,
        connectionNote:
          'The beast making war against the holy ones and prevailing over them until judgment.',
      },
      {
        label: 'Isaiah 1:9–10',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 1,
        startVerse: 9,
        endVerse: 10,
        connectionNote:
          'Corrupt Jerusalem addressed prophetically as "rulers of Sodom" and "people of Gomorrah."',
      },
      {
        label: 'Ezekiel 37:5',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 37,
        startVerse: 5,
        endVerse: 5,
        connectionNote:
          'God’s promise to bring breath/Spirit into slain dry bones so they live.',
      },
      {
        label: 'Ezekiel 37:10',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 37,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Breath entering the slain and standing them upright on their feet.',
      },
    ],
  },
  {
    unitId: 'rev-8-11',
    chapter: 11,
    revelationRef: 'Rev 11:15–19',
    phrase: '“kingdom of the world became our Lord’s… nations were angry… ark of His covenant”',
    targets: [
      {
        label: 'Daniel 2:44',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 2,
        startVerse: 44,
        endVerse: 44,
        connectionNote:
          'The God of heaven setting up an indestructible kingdom that outlasts all earthly empires.',
      },
      {
        label: 'Psalm 2:1–2',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 2,
        startVerse: 1,
        endVerse: 2,
        connectionNote:
          'The nations raging against the Lord and his Anointed One.',
      },
      {
        label: 'Exodus 15:18',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 15,
        startVerse: 18,
        endVerse: 18,
        connectionNote:
          'Red Sea hymn declaring "The Lord will reign forever and ever!"',
      },
      {
        label: '1 Corinthians 15:52',
        bookId: '1-corinthians',
        bookName: '1 Corinthians',
        chapter: 15,
        startVerse: 52,
        endVerse: 52,
        connectionNote:
          'The "last trumpet" heralding resurrection and the full arrival of God’s kingdom.',
      },
      {
        label: '1 Thessalonians 4:16–17',
        bookId: '1-thessalonians',
        bookName: '1 Thessalonians',
        chapter: 4,
        startVerse: 16,
        endVerse: 17,
        connectionNote:
          'The trumpet of God sounding as the Lord descends and raises the dead in Christ.',
      },
    ],
  },

  // =========================================================================
  // UNIT 5: Revelation 12–14
  // =========================================================================
  {
    unitId: 'rev-12-14',
    chapter: 12,
    revelationRef: 'Rev 12:1–6',
    phrase: '“woman clothed with the sun… twelve stars… great red dragon… shepherd all nations with a rod of iron”',
    targets: [
      {
        label: 'Genesis 37:9',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 37,
        startVerse: 9,
        endVerse: 9,
        connectionNote:
          'Sun, moon, and stars representing Israel’s twelve-tribe covenant household.',
      },
      {
        label: 'Isaiah 66:7–8',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 66,
        startVerse: 7,
        endVerse: 8,
        connectionNote:
          'Zion giving birth swiftly to a promised deliverance.',
      },
      {
        label: 'Daniel 8:10',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 8,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Arrogant power throwing down part of the starry host to the earth.',
      },
      {
        label: 'Psalm 2:9',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 2,
        startVerse: 9,
        endVerse: 9,
        connectionNote:
          'Messiah’s iron-scepter rule applied directly to the newborn male child.',
      },
    ],
  },
  {
    unitId: 'rev-12-14',
    chapter: 12,
    revelationRef: 'Rev 12:7–12',
    phrase: '“Michael and his angels… that old serpent called Devil and Satan… accuser… overcame him by the blood of the Lamb”',
    targets: [
      {
        label: 'Daniel 12:1',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 12,
        startVerse: 1,
        endVerse: 1,
        connectionNote:
          'Michael, the great angelic prince, standing guard over God’s covenant people during intense tribulation.',
      },
      {
        label: 'Genesis 3:14–15',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 3,
        startVerse: 14,
        endVerse: 15,
        connectionNote:
          'Eden’s ancient serpent whose head is crushed by the woman’s promised offspring.',
      },
      {
        label: 'Zechariah 3:1–2',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 3,
        startVerse: 1,
        endVerse: 2,
        connectionNote:
          'Satan standing in heaven’s court as the Accuser (cf. Job 1:6–11).',
      },
      {
        label: 'Luke 10:18',
        bookId: 'luke',
        bookName: 'Luke',
        chapter: 10,
        startVerse: 18,
        endVerse: 18,
        connectionNote:
          'Jesus’ vision: "I watched Satan fall like lightning from heaven."',
      },
      {
        label: 'John 12:31',
        bookId: 'john',
        bookName: 'John',
        chapter: 12,
        startVerse: 31,
        endVerse: 31,
        connectionNote:
          'At the cross, "now the ruler of this world will be cast out."',
      },
      {
        label: 'Romans 8:33–34',
        bookId: 'romans',
        bookName: 'Romans',
        chapter: 8,
        startVerse: 33,
        endVerse: 34,
        connectionNote:
          'Who can bring any accusation against God’s elect when Christ died, rose, and intercedes?',
      },
    ],
  },
  {
    unitId: 'rev-12-14',
    chapter: 12,
    revelationRef: 'Rev 12:14–16',
    phrase: '“two wings of the great eagle… into the wilderness… time, and times, and half a time”',
    targets: [
      {
        label: 'Exodus 19:4',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 19,
        startVerse: 4,
        endVerse: 4,
        connectionNote:
          '"I carried you on eagles’ wings and brought you to Myself"—Sinai’s deliverance pattern repeated.',
      },
      {
        label: 'Deuteronomy 32:11–12',
        bookId: 'deuteronomy',
        bookName: 'Deuteronomy',
        chapter: 32,
        startVerse: 11,
        endVerse: 12,
        connectionNote:
          'The Lord hovering like an eagle shielding Israel in the wilderness.',
      },
      {
        label: 'Daniel 12:7',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 12,
        startVerse: 7,
        endVerse: 7,
        connectionNote:
          'Exact phrase "a time, times, and half a time" for the season of endurance.',
      },
    ],
  },
  {
    unitId: 'rev-12-14',
    chapter: 13,
    revelationRef: 'Rev 13:1–8',
    phrase: '“beast coming up out of the sea… leopard… bear… lion… forty-two months… Scroll of Life”',
    targets: [
      {
        label: 'Daniel 7:3–7',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 3,
        endVerse: 7,
        connectionNote:
          'Daniel’s four terrifying sea beasts (lion, bear, leopard, ten-horned beast) fused into one composite empire.',
      },
      {
        label: 'Daniel 7:8',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 8,
        endVerse: 8,
        connectionNote:
          'The boastful little horn with eyes like human eyes and a mouth speaking arrogant things.',
      },
      {
        label: 'Daniel 7:25',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 25,
        endVerse: 25,
        connectionNote:
          'Speaking blasphemies against the Most High and wearing down the saints for 3.5 times.',
      },
      {
        label: '2 Thessalonians 2:3–4',
        bookId: '2-thessalonians',
        bookName: '2 Thessalonians',
        chapter: 2,
        startVerse: 3,
        endVerse: 4,
        connectionNote:
          'The lawless figure exalting himself above every object of worship.',
      },
      {
        label: '1 John 2:18',
        bookId: '1-john',
        bookName: '1 John',
        chapter: 2,
        startVerse: 18,
        endVerse: 18,
        connectionNote:
          'Johannine teaching connecting eschatological opposition ("antichrist") with present deceptive spirits.',
      },
    ],
  },
  {
    unitId: 'rev-12-14',
    chapter: 13,
    revelationRef: 'Rev 13:10',
    phrase: '“If anyone leads into captivity… if anyone kills by sword… endurance and faith of the saints”',
    targets: [
      {
        label: 'Jeremiah 15:2',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 15,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          '"Those for death, to death; those for the sword, to the sword; those for captivity, to captivity!"',
      },
      {
        label: 'Matthew 26:52',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 26,
        startVerse: 52,
        endVerse: 52,
        connectionNote:
          'Jesus’ command in Gethsemane: "All who take the sword will perish by the sword."',
      },
    ],
  },
  {
    unitId: 'rev-12-14',
    chapter: 13,
    revelationRef: 'Rev 13:13–18',
    phrase: '“fire to come down from heaven… mark on their right hand or forehead… 666”',
    targets: [
      {
        label: 'Deuteronomy 13:1–3',
        bookId: 'deuteronomy',
        bookName: 'Deuteronomy',
        chapter: 13,
        startVerse: 1,
        endVerse: 3,
        connectionNote:
          'False prophets performing real signs and wonders to test covenant loyalty.',
      },
      {
        label: 'Deuteronomy 6:8',
        bookId: 'deuteronomy',
        bookName: 'Deuteronomy',
        chapter: 6,
        startVerse: 8,
        endVerse: 8,
        connectionNote:
          'God’s covenant law bound as a sign on the hand and between the eyes—directly parodied by the beast’s mark.',
      },
      {
        label: '1 Kings 10:14',
        bookId: '1-kings',
        bookName: '1 Kings',
        chapter: 10,
        startVerse: 14,
        endVerse: 14,
        connectionNote:
          '666 talents of gold amassed by Solomon just before his slide into foreign idolatry and oppression.',
      },
    ],
  },
  {
    unitId: 'rev-12-14',
    chapter: 14,
    revelationRef: 'Rev 14:1–5',
    phrase: '“Lamb standing on Mount Zion… Name on their foreheads… no guile found in their mouth”',
    targets: [
      {
        label: 'Psalm 2:6',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 2,
        startVerse: 6,
        endVerse: 6,
        connectionNote:
          '"I have set My King on Zion, My holy hill!"',
      },
      {
        label: 'Joel 2:32',
        bookId: 'joel',
        bookName: 'Joel',
        chapter: 2,
        startVerse: 32,
        endVerse: 32,
        connectionNote:
          'Promise that on Mount Zion and in Jerusalem there will be deliverance for the faithful remnant.',
      },
      {
        label: 'Zephaniah 3:13',
        bookId: 'zephaniah',
        bookName: 'Zephaniah',
        chapter: 3,
        startVerse: 13,
        endVerse: 13,
        connectionNote:
          'The remnant of Israel speaking no falsehood and having no deceitful tongue.',
      },
      {
        label: 'Isaiah 53:9',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 53,
        startVerse: 9,
        endVerse: 9,
        connectionNote:
          'The Suffering Servant in whose mouth no deceit was found—mirrored by his followers.',
      },
    ],
  },
  {
    unitId: 'rev-12-14',
    chapter: 14,
    revelationRef: 'Rev 14:7–11',
    phrase: '“fear God and give Him glory… Fallen, fallen is Babylon… smoke of their torment goes up forever”',
    targets: [
      {
        label: 'Ecclesiastes 12:13',
        bookId: 'ecclesiastes',
        bookName: 'Ecclesiastes',
        chapter: 12,
        startVerse: 13,
        endVerse: 13,
        connectionNote:
          'End-of-the-matter summons to fear God and keep his commandments.',
      },
      {
        label: 'Isaiah 21:9',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 21,
        startVerse: 9,
        endVerse: 9,
        connectionNote:
          'Isaiah’s watchman cry announcing the sudden collapse of idolatrous Babylon.',
      },
      {
        label: 'Jeremiah 51:7–8',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 51,
        startVerse: 7,
        endVerse: 8,
        connectionNote:
          'Babylon’s golden cup intoxicating the nations right before her sudden fall.',
      },
      {
        label: 'Psalm 75:8',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 75,
        startVerse: 8,
        endVerse: 8,
        connectionNote:
          'The unmixed foaming cup of divine wrath in the hand of the Lord.',
      },
      {
        label: 'Isaiah 34:9–10',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 34,
        startVerse: 9,
        endVerse: 10,
        connectionNote:
          'Brimstone and smoke ascending continually over Edom as a prophetic sign of irreversible ruin.',
      },
    ],
  },
  {
    unitId: 'rev-12-14',
    chapter: 14,
    revelationRef: 'Rev 14:14–20',
    phrase: '“like a Son of Man… sharp sickle… harvest of the earth… winepress of God’s wrath”',
    targets: [
      {
        label: 'Joel 3:13',
        bookId: 'joel',
        bookName: 'Joel',
        chapter: 3,
        startVerse: 13,
        endVerse: 13,
        connectionNote:
          '"Put in the sickle, for the harvest is ripe; come, tread, for the winepress is full."',
      },
      {
        label: 'Isaiah 63:2–3',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 63,
        startVerse: 2,
        endVerse: 3,
        connectionNote:
          'God treading the winepress of judgment alone among the rebellious nations.',
      },
      {
        label: 'Matthew 13:37–41',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 13,
        startVerse: 37,
        endVerse: 41,
        connectionNote:
          'Jesus’ parable explaining that the harvest at the end of the age is directed by the Son of Man and his angels.',
      },
    ],
  },

  // =========================================================================
  // UNIT 6: Revelation 15–19
  // =========================================================================
  {
    unitId: 'rev-15-19',
    chapter: 15,
    revelationRef: 'Rev 15:2–8',
    phrase: '“sea of glass mingled with fire… song of Moses… all nations will come and worship… temple filled with smoke”',
    targets: [
      {
        label: 'Exodus 15:1–2',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 15,
        startVerse: 1,
        endVerse: 2,
        connectionNote:
          'Israel’s Red Sea liberation song echoed by overcomers standing beside heaven’s sea.',
      },
      {
        label: 'Exodus 15:11',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 15,
        startVerse: 11,
        endVerse: 11,
        connectionNote:
          '"Who is like You among the gods, O YHWH? Who is like You, majestic in holiness?"',
      },
      {
        label: 'Deuteronomy 32:4',
        bookId: 'deuteronomy',
        bookName: 'Deuteronomy',
        chapter: 32,
        startVerse: 4,
        endVerse: 4,
        connectionNote:
          'Moses’ final song: "All His ways are justice; a God of faithfulness and without iniquity, righteous and upright is He."',
      },
      {
        label: 'Psalm 86:9–10',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 86,
        startVerse: 9,
        endVerse: 10,
        connectionNote:
          '"All nations whom You have made will come and worship before You, O Lord, and glorify Your name."',
      },
      {
        label: 'Jeremiah 10:7',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 10,
        startVerse: 7,
        endVerse: 7,
        connectionNote:
          '"Who would not fear You, O King of the nations? For it belongs to You."',
      },
      {
        label: 'Exodus 40:34–35',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 40,
        startVerse: 34,
        endVerse: 35,
        connectionNote:
          'Cloud and glory filling the sanctuary so completely that no one could enter.',
      },
      {
        label: 'Isaiah 6:4',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 6,
        startVerse: 4,
        endVerse: 4,
        connectionNote:
          'The temple filling with smoke before God’s holy presence.',
      },
    ],
  },
  {
    unitId: 'rev-15-19',
    chapter: 16,
    revelationRef: 'Rev 16:2–11',
    phrase: '“foul sores… rivers to blood… You are righteous… darkness and pain”',
    targets: [
      {
        label: 'Exodus 9:9–11',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 9,
        startVerse: 9,
        endVerse: 11,
        connectionNote:
          'Sixth Egyptian plague of painful boils falling upon Pharaoh’s household.',
      },
      {
        label: 'Psalm 78:44',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 78,
        startVerse: 44,
        endVerse: 44,
        connectionNote:
          'God turning Egypt’s rivers into blood as poetic justice for shed innocent blood.',
      },
      {
        label: 'Psalm 119:137',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 119,
        startVerse: 137,
        endVerse: 137,
        connectionNote:
          '"Righteous are You, O Lord, and upright are Your judgments."',
      },
      {
        label: 'Exodus 10:21–23',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 10,
        startVerse: 21,
        endVerse: 23,
        connectionNote:
          'Thick darkness plunging the oppressor’s kingdom into confusion.',
      },
    ],
  },
  {
    unitId: 'rev-15-19',
    chapter: 16,
    revelationRef: 'Rev 16:12–21',
    phrase: '“river Euphrates dried up… like frogs… I come as a thief… Armageddon… It is done!”',
    targets: [
      {
        label: 'Isaiah 11:15',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 11,
        startVerse: 15,
        endVerse: 15,
        connectionNote:
          'God drying up the great river barrier to open the highway of deliverance (cf. Isa 44:27–28).',
      },
      {
        label: 'Exodus 8:3–6',
        bookId: 'exodus',
        bookName: 'Exodus',
        chapter: 8,
        startVerse: 3,
        endVerse: 6,
        connectionNote:
          'Second Egyptian plague of swarming unclean frogs.',
      },
      {
        label: 'Judges 5:19',
        bookId: 'judges',
        bookName: 'Judges',
        chapter: 5,
        startVerse: 19,
        endVerse: 19,
        connectionNote:
          'Historic battlefield at the waters of Megiddo ("Har-Magedon") where earthly kings fell before God.',
      },
      {
        label: 'Zechariah 12:11',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 12,
        startVerse: 11,
        endVerse: 11,
        connectionNote:
          'The mourning of Hadad-rimmon in the plain of Megiddo.',
      },
      {
        label: '2 Peter 3:10',
        bookId: '2-peter',
        bookName: '2 Peter',
        chapter: 3,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          '"The Day of the Lord will come like a thief."',
      },
    ],
  },
  {
    unitId: 'rev-15-19',
    chapter: 17,
    revelationRef: 'Rev 17:1–6',
    phrase: '“great harlot sitting on many waters… scarlet beast… Mystery, Babylon the Great”',
    targets: [
      {
        label: 'Jeremiah 51:13',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 51,
        startVerse: 13,
        endVerse: 13,
        connectionNote:
          'Babylon addressed as "you who dwell on many waters, abundant in treasures, your end has come."',
      },
      {
        label: 'Nahum 3:4',
        bookId: 'nahum',
        bookName: 'Nahum',
        chapter: 3,
        startVerse: 4,
        endVerse: 4,
        connectionNote:
          'Imperial Nineveh condemned as a seductive harlot ensnaring nations with her sorceries.',
      },
      {
        label: 'Isaiah 23:17',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 23,
        startVerse: 17,
        endVerse: 17,
        connectionNote:
          'Commercial Tyre trading luxuriously with all kingdoms of the earth like a prostitute.',
      },
      {
        label: 'Jeremiah 51:7',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 51,
        startVerse: 7,
        endVerse: 7,
        connectionNote:
          'Babylon as a golden cup intoxicating every nation with idolatry.',
      },
    ],
  },
  {
    unitId: 'rev-15-19',
    chapter: 17,
    revelationRef: 'Rev 17:8, 14–16',
    phrase: '“was, and is not, and is about to come… Lord of lords and King of kings… devour her flesh”',
    targets: [
      {
        label: 'Deuteronomy 10:17',
        bookId: 'deuteronomy',
        bookName: 'Deuteronomy',
        chapter: 10,
        startVerse: 17,
        endVerse: 17,
        connectionNote:
          'Yahweh declared "God of gods and Lord of lords"—shared by the Lamb in Rev 17:14.',
      },
      {
        label: '1 Timothy 6:15',
        bookId: '1-timothy',
        bookName: '1 Timothy',
        chapter: 6,
        startVerse: 15,
        endVerse: 15,
        connectionNote:
          'Doxology naming the Sovereign "King of kings and Lord of lords."',
      },
      {
        label: 'Ezekiel 16:37–41',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 16,
        startVerse: 37,
        endVerse: 41,
        connectionNote:
          'Former political allies stripping the unfaithful city bare and burning her with fire.',
      },
    ],
  },
  {
    unitId: 'rev-15-19',
    chapter: 18,
    revelationRef: 'Rev 18:2–8',
    phrase: '“Fallen, fallen is Babylon… Come out of her, My people… in one day her plagues will come”',
    targets: [
      {
        label: 'Isaiah 21:9',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 21,
        startVerse: 9,
        endVerse: 9,
        connectionNote:
          'Isaiah’s prophetic proclamation of Babylon’s sudden ruin.',
      },
      {
        label: 'Isaiah 13:21–22',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 13,
        startVerse: 21,
        endVerse: 22,
        connectionNote:
          'Fallen Babylon reduced to a haunt for desert creatures and howling owls.',
      },
      {
        label: 'Jeremiah 51:6',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 51,
        startVerse: 6,
        endVerse: 6,
        connectionNote:
          '"Flee from the midst of Babylon, and let each deliver his soul!"',
      },
      {
        label: 'Jeremiah 51:45',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 51,
        startVerse: 45,
        endVerse: 45,
        connectionNote:
          '"Come out of her midst, My people, and deliver each his soul from the fierce anger of the Lord!"',
      },
      {
        label: '2 Corinthians 6:17',
        bookId: '2-corinthians',
        bookName: '2 Corinthians',
        chapter: 6,
        startVerse: 17,
        endVerse: 17,
        connectionNote:
          'Apostolic call quoting Isaiah 52:11: "Come out from their midst and be separate."',
      },
      {
        label: 'Isaiah 47:7–9',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 47,
        startVerse: 7,
        endVerse: 9,
        connectionNote:
          'Babylon boasting "I sit as a queen, I am not a widow"—struck by loss in a single day.',
      },
    ],
  },
  {
    unitId: 'rev-15-19',
    chapter: 18,
    revelationRef: 'Rev 18:11–24',
    phrase: '“merchants of the earth weep… cargo of gold… millstone thrown into the sea… blood of prophets”',
    targets: [
      {
        label: 'Ezekiel 27:27–32',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 27,
        startVerse: 27,
        endVerse: 32,
        connectionNote:
          'Ezekiel’s dirge of sailors and merchants weeping over Tyre’s sunken luxury trade.',
      },
      {
        label: 'Ezekiel 27:13',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 27,
        startVerse: 13,
        endVerse: 13,
        connectionNote:
          'Condemnation of trading "human lives" ("souls of men") alongside bronze vessels as commercial cargo.',
      },
      {
        label: 'Jeremiah 51:63–64',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 51,
        startVerse: 63,
        endVerse: 64,
        connectionNote:
          'Stone tied to Jeremiah’s scroll and cast into the Euphrates: "So will Babylon sink and never rise again."',
      },
      {
        label: 'Jeremiah 25:10',
        bookId: 'jeremiah',
        bookName: 'Jeremiah',
        chapter: 25,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Silencing of bridegroom and bride, millstone sounds, and lamp light in the judged city.',
      },
      {
        label: 'Matthew 23:35',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 23,
        startVerse: 35,
        endVerse: 35,
        connectionNote:
          'Reckoning for all righteous blood poured out on the earth from Abel onward.',
      },
    ],
  },
  {
    unitId: 'rev-15-19',
    chapter: 19,
    revelationRef: 'Rev 19:1–9',
    phrase: '“Hallelujah!… smoke goes up… marriage of the Lamb has come… Bride made herself ready”',
    targets: [
      {
        label: 'Psalm 104:35',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 104,
        startVerse: 35,
        endVerse: 35,
        connectionNote:
          'First biblical occurrence of "Hallelujah" ("Praise Yah!") paired with the end of wicked oppressors.',
      },
      {
        label: 'Psalm 115:13',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 115,
        startVerse: 13,
        endVerse: 13,
        connectionNote:
          '"He blesses those fearing the Lord, the small with the great."',
      },
      {
        label: 'Hosea 2:19–20',
        bookId: 'hosea',
        bookName: 'Hosea',
        chapter: 2,
        startVerse: 19,
        endVerse: 20,
        connectionNote:
          'God betrothing his redeemed people to himself forever in righteousness and faithfulness.',
      },
      {
        label: 'Isaiah 61:10',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 61,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Bride clothed in garments of salvation and a robe of righteousness.',
      },
      {
        label: 'Ephesians 5:25–27',
        bookId: 'ephesians',
        bookName: 'Ephesians',
        chapter: 5,
        startVerse: 25,
        endVerse: 27,
        connectionNote:
          'Christ sanctifying the church to present her to himself as a radiant bride without blemish.',
      },
      {
        label: 'Matthew 22:2–9',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 22,
        startVerse: 2,
        endVerse: 9,
        connectionNote:
          'Jesus’ parable of the royal wedding banquet prepared for invited guests.',
      },
    ],
  },
  {
    unitId: 'rev-15-19',
    chapter: 19,
    revelationRef: 'Rev 19:11–21',
    phrase: '“white horse… Faithful and True… garment dipped in blood… Word of God… sharp sword… winepress”',
    targets: [
      {
        label: 'Isaiah 11:4–5',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 11,
        startVerse: 4,
        endVerse: 5,
        connectionNote:
          'The righteous Davidic judge striking the earth with the rod of his mouth.',
      },
      {
        label: 'Isaiah 63:1–3',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 63,
        startVerse: 1,
        endVerse: 3,
        connectionNote:
          'The divine warrior striding forth in crimson-stained garments from treading the winepress.',
      },
      {
        label: 'John 1:1',
        bookId: 'john',
        bookName: 'John',
        chapter: 1,
        startVerse: 1,
        endVerse: 1,
        connectionNote:
          'Jesus uniquely titled "the Word" (Logos) in Johannine Scripture.',
      },
      {
        label: 'John 1:14',
        bookId: 'john',
        bookName: 'John',
        chapter: 1,
        startVerse: 14,
        endVerse: 14,
        connectionNote:
          'The Word tabernacling among humanity full of grace and truth.',
      },
      {
        label: 'Jude 1:14–15',
        bookId: 'jude',
        bookName: 'Jude',
        chapter: 1,
        startVerse: 14,
        endVerse: 15,
        connectionNote:
          'The Lord coming with ten thousands of his holy ones to execute judgment.',
      },
      {
        label: 'Psalm 2:9',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 2,
        startVerse: 9,
        endVerse: 9,
        connectionNote:
          'Ruling rebellious powers with a rod of iron.',
      },
      {
        label: 'Ezekiel 39:17–20',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 39,
        startVerse: 17,
        endVerse: 20,
        connectionNote:
          'Summons to birds of the air to feast on the defeated armies of Gog (the "great supper of God").',
      },
      {
        label: '2 Thessalonians 2:8',
        bookId: '2-thessalonians',
        bookName: '2 Thessalonians',
        chapter: 2,
        startVerse: 8,
        endVerse: 8,
        connectionNote:
          'The Lord Jesus slaying the lawless one purely by the breath of his mouth and brightness of his coming.',
      },
    ],
  },

  // =========================================================================
  // UNIT 7: Revelation 20–22
  // =========================================================================
  {
    unitId: 'rev-20-22',
    chapter: 20,
    revelationRef: 'Rev 20:1–6',
    phrase: '“bound him a thousand years… thrones, and they sat on them… priests of God and of Christ”',
    targets: [
      {
        label: 'Isaiah 24:21–22',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 24,
        startVerse: 21,
        endVerse: 22,
        connectionNote:
          'Host of heaven and earthly kings shut up in prison for "many days" before final punishment.',
      },
      {
        label: 'Psalm 90:4',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 90,
        startVerse: 4,
        endVerse: 4,
        connectionNote:
          '"A thousand years in Your eyes are as yesterday when it passes" (cited also in 2 Pet 3:8).',
      },
      {
        label: 'Daniel 7:22',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 22,
        endVerse: 22,
        connectionNote:
          'Judgment given in favor of the saints of the Most High when the Ancient of Days arrives.',
      },
      {
        label: 'Daniel 7:27',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 27,
        endVerse: 27,
        connectionNote:
          'The kingdom, dominion, and greatness under all heaven entrusted to the people of the saints.',
      },
      {
        label: 'Matthew 19:28',
        bookId: 'matthew',
        bookName: 'Matthew',
        chapter: 19,
        startVerse: 28,
        endVerse: 28,
        connectionNote:
          'Jesus’ promise that faithful followers will sit on thrones in the renewal of all things (cf. 1 Cor 6:2).',
      },
      {
        label: '1 Corinthians 15:23–26',
        bookId: '1-corinthians',
        bookName: '1 Corinthians',
        chapter: 15,
        startVerse: 23,
        endVerse: 26,
        connectionNote:
          'Order of resurrection and Christ’s reign until Death itself is destroyed as the final enemy.',
      },
    ],
  },
  {
    unitId: 'rev-20-22',
    chapter: 20,
    revelationRef: 'Rev 20:7–10',
    phrase: '“Gog and Magog… surrounded the camp of the saints… fire came down from Heaven”',
    targets: [
      {
        label: 'Ezekiel 38:2–4',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 38,
        startVerse: 2,
        endVerse: 4,
        connectionNote:
          'Ezekiel’s oracle against Gog of the land of Magog marshaling nations against God’s peaceful people.',
      },
      {
        label: 'Ezekiel 38:22',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 38,
        startVerse: 22,
        endVerse: 22,
        connectionNote:
          'Fire and brimstone rained from heaven by God directly upon Gog’s hordes.',
      },
      {
        label: '2 Kings 1:10–12',
        bookId: '2-kings',
        bookName: '2 Kings',
        chapter: 1,
        startVerse: 10,
        endVerse: 12,
        connectionNote:
          'Fire falling from heaven to consume hostile military bands.',
      },
    ],
  },
  {
    unitId: 'rev-20-22',
    chapter: 20,
    revelationRef: 'Rev 20:11–15',
    phrase: '“great white throne… earth and heaven fled… scrolls were opened… Scroll of Life… death and Hades cast into the lake of fire”',
    targets: [
      {
        label: 'Daniel 7:9–10',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 7,
        startVerse: 9,
        endVerse: 10,
        connectionNote:
          'Heavenly court seated with books opened before the Ancient of Days.',
      },
      {
        label: 'Daniel 12:1–2',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 12,
        startVerse: 1,
        endVerse: 2,
        connectionNote:
          'Deliverance for everyone written in the book and awakening of the dead to life or contempt.',
      },
      {
        label: 'Psalm 62:12',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 62,
        startVerse: 12,
        endVerse: 12,
        connectionNote:
          '"You render to each according to his work" (also Rom 2:6).',
      },
      {
        label: 'John 5:28–29',
        bookId: 'john',
        bookName: 'John',
        chapter: 5,
        startVerse: 28,
        endVerse: 29,
        connectionNote:
          'Jesus’ promise that all in the tombs will hear his voice and come forth to resurrection.',
      },
      {
        label: 'Acts 24:15',
        bookId: 'acts',
        bookName: 'Acts',
        chapter: 24,
        startVerse: 15,
        endVerse: 15,
        connectionNote:
          'Apostolic witness to a coming resurrection of both the righteous and the unrighteous.',
      },
    ],
  },
  {
    unitId: 'rev-20-22',
    chapter: 21,
    revelationRef: 'Rev 21:1–5',
    phrase: '“new heaven and a new earth… sea is no longer… tabernacle of God with men… wipe every tear… no more death”',
    targets: [
      {
        label: 'Isaiah 65:17–19',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 65,
        startVerse: 17,
        endVerse: 19,
        connectionNote:
          'Promise of new heavens and a new earth where weeping and distress are heard no more.',
      },
      {
        label: 'Isaiah 66:22',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 66,
        startVerse: 22,
        endVerse: 22,
        connectionNote:
          'The enduring new heavens and new earth remaining before the Lord.',
      },
      {
        label: '2 Peter 3:10–13',
        bookId: '2-peter',
        bookName: '2 Peter',
        chapter: 3,
        startVerse: 10,
        endVerse: 13,
        connectionNote:
          '"According to His promise we are looking for new heavens and a new earth, in which righteousness dwells."',
      },
      {
        label: 'Romans 8:19–21',
        bookId: 'romans',
        bookName: 'Romans',
        chapter: 8,
        startVerse: 19,
        endVerse: 21,
        connectionNote:
          'Creation itself set free from its bondage to decay into glorious liberty.',
      },
      {
        label: 'Ezekiel 37:27',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 37,
        startVerse: 27,
        endVerse: 27,
        connectionNote:
          'Covenant formula fulfilled: "My dwelling place will be with them; I will be their God, and they will be My people."',
      },
      {
        label: 'Leviticus 26:11–12',
        bookId: 'leviticus',
        bookName: 'Leviticus',
        chapter: 26,
        startVerse: 11,
        endVerse: 12,
        connectionNote:
          'Sinai promise: "I will set My tabernacle in your midst and walk among you."',
      },
      {
        label: 'Isaiah 25:8',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 25,
        startVerse: 8,
        endVerse: 8,
        connectionNote:
          'Death swallowed up forever and every tear wiped away.',
      },
    ],
  },
  {
    unitId: 'rev-20-22',
    chapter: 21,
    revelationRef: 'Rev 21:6–8',
    phrase: '“to him who is thirsting I will give from the fountain of the water of life freely… second death”',
    targets: [
      {
        label: 'Isaiah 55:1',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 55,
        startVerse: 1,
        endVerse: 1,
        connectionNote:
          '"Everyone who thirsts, come to the waters!" without money or cost.',
      },
      {
        label: 'John 4:14',
        bookId: 'john',
        bookName: 'John',
        chapter: 4,
        startVerse: 14,
        endVerse: 14,
        connectionNote:
          'Jesus promising a spring of living water welling up to eternal life.',
      },
      {
        label: '2 Samuel 7:14',
        bookId: '2-samuel',
        bookName: '2 Samuel',
        chapter: 7,
        startVerse: 14,
        endVerse: 14,
        connectionNote:
          'Davidic adoption promise ("I will be his Father, and he will be My son") extended to every overcomer.',
      },
    ],
  },
  {
    unitId: 'rev-20-22',
    chapter: 21,
    revelationRef: 'Rev 21:10–27',
    phrase: '“twelve gates… foundations with every precious stone… temple is the Lord God… nations will walk by its light”',
    targets: [
      {
        label: 'Ezekiel 40:2',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 40,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'Ezekiel carried in spirit to a very high mountain to view the blueprint of the renewed city.',
      },
      {
        label: 'Ezekiel 48:31–34',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 48,
        startVerse: 31,
        endVerse: 34,
        connectionNote:
          'Twelve city gates named after the twelve tribes of Israel.',
      },
      {
        label: '1 Kings 6:20',
        bookId: '1-kings',
        bookName: '1 Kings',
        chapter: 6,
        startVerse: 20,
        endVerse: 20,
        connectionNote:
          'Cube proportions of Solomon’s Most Holy Place—expanded in New Jerusalem to encompass the whole city.',
      },
      {
        label: 'Isaiah 54:11–12',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 54,
        startVerse: 11,
        endVerse: 12,
        connectionNote:
          'Afflicted Zion rebuilt with sapphires, rubies, and gleaming jewels.',
      },
      {
        label: 'Isaiah 60:3–11',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 60,
        startVerse: 3,
        endVerse: 11,
        connectionNote:
          'Nations walking by Jerusalem’s light with open city gates welcoming their tribute.',
      },
      {
        label: 'Isaiah 60:19–20',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 60,
        startVerse: 19,
        endVerse: 20,
        connectionNote:
          'The Lord himself serving as everlasting light so sun and moon are no longer needed.',
      },
      {
        label: 'Hebrews 11:10',
        bookId: 'hebrews',
        bookName: 'Hebrews',
        chapter: 11,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Abraham looking forward to the city with foundations whose architect and builder is God.',
      },
      {
        label: 'Hebrews 12:22–24',
        bookId: 'hebrews',
        bookName: 'Hebrews',
        chapter: 12,
        startVerse: 22,
        endVerse: 24,
        connectionNote:
          'Mount Zion, the city of the living God, the heavenly Jerusalem.',
      },
      {
        label: 'Ephesians 2:20',
        bookId: 'ephesians',
        bookName: 'Ephesians',
        chapter: 2,
        startVerse: 20,
        endVerse: 20,
        connectionNote:
          'God’s household built upon the foundation of the apostles and prophets.',
      },
    ],
  },
  {
    unitId: 'rev-20-22',
    chapter: 22,
    revelationRef: 'Rev 22:1–5',
    phrase: '“river of the water of life… tree of life… healing of the nations… no more curse… see His face”',
    targets: [
      {
        label: 'Genesis 2:9–10',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 2,
        startVerse: 9,
        endVerse: 10,
        connectionNote:
          'Eden’s primeval river and tree of life, now blossoming inside the New Jerusalem.',
      },
      {
        label: 'Genesis 3:22–24',
        bookId: 'genesis',
        bookName: 'Genesis',
        chapter: 3,
        startVerse: 22,
        endVerse: 24,
        connectionNote:
          'Eden’s barred access to the tree of life and primeval curse completely undone.',
      },
      {
        label: 'Ezekiel 47:1–12',
        bookId: 'ezekiel',
        bookName: 'Ezekiel',
        chapter: 47,
        startVerse: 1,
        endVerse: 12,
        connectionNote:
          'Healing river flowing from God’s sanctuary lined by fruit-bearing trees yielding monthly fruit and healing leaves.',
      },
      {
        label: 'Zechariah 14:8–11',
        bookId: 'zechariah',
        bookName: 'Zechariah',
        chapter: 14,
        startVerse: 8,
        endVerse: 11,
        connectionNote:
          'Living waters flowing from Jerusalem with no more ban/curse upon the city.',
      },
      {
        label: 'Psalm 17:15',
        bookId: 'psalms',
        bookName: 'Psalms',
        chapter: 17,
        startVerse: 15,
        endVerse: 15,
        connectionNote:
          '"As for me, I will behold Your face in righteousness" (cf. Matt 5:8; 1 John 3:2).',
      },
      {
        label: '1 John 3:2',
        bookId: '1-john',
        bookName: '1 John',
        chapter: 3,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'When Christ appears, believers will be like him because they will see him as he is.',
      },
    ],
  },
  {
    unitId: 'rev-20-22',
    chapter: 22,
    revelationRef: 'Rev 22:10–15',
    phrase: '“Do not seal the words… My reward is with Me… wash their robes”',
    targets: [
      {
        label: 'Daniel 12:4',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 12,
        startVerse: 4,
        endVerse: 4,
        connectionNote:
          'Daniel commanded to seal the scroll until the distant time of the end.',
      },
      {
        label: 'Daniel 12:9–10',
        bookId: 'daniel',
        bookName: 'Daniel',
        chapter: 12,
        startVerse: 9,
        endVerse: 10,
        connectionNote:
          'Words sealed in Daniel as the wise understand while the wicked continue in wickedness—deliberately echoed and unsealed in Rev 22:10–11.',
      },
      {
        label: 'Isaiah 40:10',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 40,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          '"Behold, the Lord God comes with might… behold, His reward is with Him" (cf. Isa 62:11).',
      },
      {
        label: '2 Corinthians 5:10',
        bookId: '2-corinthians',
        bookName: '2 Corinthians',
        chapter: 5,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'Every believer appearing before Christ’s judgment seat to receive recompense for deeds done.',
      },
    ],
  },
  {
    unitId: 'rev-20-22',
    chapter: 22,
    revelationRef: 'Rev 22:16–21',
    phrase: '“Root and Offspring of David… bright Morning Star… Come!… do not add or take away… Come, Lord Jesus!”',
    targets: [
      {
        label: 'Numbers 24:17',
        bookId: 'numbers',
        bookName: 'Numbers',
        chapter: 24,
        startVerse: 17,
        endVerse: 17,
        connectionNote:
          'Balaam’s ancient oracle of a royal star rising out of Jacob.',
      },
      {
        label: 'Isaiah 11:10',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 11,
        startVerse: 10,
        endVerse: 10,
        connectionNote:
          'The Root of Jesse standing as a banner of hope for all peoples.',
      },
      {
        label: 'Isaiah 55:1',
        bookId: 'isaiah',
        bookName: 'Isaiah',
        chapter: 55,
        startVerse: 1,
        endVerse: 1,
        connectionNote:
          'Final canon-closing echo of God’s gracious invitation to take the water of life freely.',
      },
      {
        label: 'Deuteronomy 4:2',
        bookId: 'deuteronomy',
        bookName: 'Deuteronomy',
        chapter: 4,
        startVerse: 2,
        endVerse: 2,
        connectionNote:
          'Moses’ covenant warning neither to add to nor subtract from God’s revealed word (cf. Deut 12:32).',
      },
      {
        label: '1 Corinthians 16:22',
        bookId: '1-corinthians',
        bookName: '1 Corinthians',
        chapter: 16,
        startVerse: 22,
        endVerse: 22,
        connectionNote:
          'Early Aramaic prayer "Maranatha!" ("Our Lord, come!") echoed in Revelation’s closing cry "Amen, come, Lord Jesus!"',
      },
    ],
  },
];
