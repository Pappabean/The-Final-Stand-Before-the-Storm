import { ContinuousDayEntry, InterpretiveNotes } from '../types/reader';

export interface BibleBookSpec {
  id: string;
  name: string;
  testament: 'Old Testament' | 'New Testament';
  chapters: number;
  era: string;
  genre: string;
  covenantContext: string;
  principleIds: number[];
  notes: Omit<InterpretiveNotes, 'principleIds'>;
  /**
   * Chapter-ordered continuous prose sections covering the entire book from chapter 1 to N.
   * Each entry specifies the end chapter it covers so any multi-chapter slice picks up the exact prose.
   */
  sections: { upToChapter: number; prose: string }[];
}

export const BIBLE_BOOKS: BibleBookSpec[] = [
  {
    id: 'genesis',
    name: 'Genesis',
    testament: 'Old Testament',
    chapters: 50,
    era: 'Creation, Fall & Patriarchs',
    genre: 'Primeval & Ancestral Narrative',
    covenantContext: 'Edenic, Noahic & Abrahamic Covenants',
    principleIds: [1, 3, 7, 8, 9, 13, 18],
    notes: {
      ancientWorldAndSetting:
        'Set across Mesopotamia, Canaan, and Egypt, Genesis contrasts Israel’s one Creator God with ancient Near Eastern creation myths and patriarchal household customs (Principles 1, 18).',
      genreAndIntent:
        'Theological primeval history moving into ancestral family narrative, tracing how blessing persists despite human fracture (Principles 3, 6).',
      languagesAndDevices:
        'Structured around recurring "generations" (toledot) formulas, chiasm in the flood narrative, and wordplay around names like Adam, Isaac, and Israel (Principles 2, 10, 13).',
      canonicalAndCovenant:
        'Establishes the Edenic vocation, Noahic preservation, and Abrahamic promise to bless every family of the earth—the backbone of the entire Bible (Principles 8, 9, 14).',
      textualAndTranslation:
        'Sample continuous prose summarizing Genesis. Load licensed NRSVue text locally via Import Text to read the full translation.',
    },
    sections: [
      {
        upToChapter: 11,
        prose:
          'Before time was measured by kings or empires, God spoke an ordered cosmos out of dark watery chaos, crowning creation with humanity formed in the divine image to steward earth in Sabbath peace. When mistrust fractured Eden and Cain’s violence spilled onto the soil, corruption widened until floodwaters swept the earth; yet God preserved Noah’s household inside the ark and sealed an everlasting covenant beneath the bow in the clouds. Even when scattered nations tried building a tower at Babel to seize their own renown, God’s quiet purpose moved forward toward a single promised family.',
      },
      {
        upToChapter: 25,
        prose:
          'Summoning Abram out of Ur and Haran into Canaan, the Lord pledged descendants as numerous as stars and blessing for every nation on earth. Through barrenness, famine in Egypt, Lot’s rescue, and a solemn nighttime oath passed between divided sacrifices, Abraham learned to trust God’s promise beyond human calculation. At last laughter arrived in the birth of Isaac, whose faith was tested on Mount Moriah where the Lord himself provided the ram, before Abraham’s servant secured Rebekah at the well to carry the covenant line forward.',
      },
      {
        upToChapter: 36,
        prose:
          'Twin brothers Esau and Jacob wrestled even in the womb, and through deception Jacob seized the birthright and blessing before fleeing northward as a solitary exile. Sleeping on stone at Bethel, he saw heaven’s stairway opened above him, labored twenty years under Laban while twelve sons were born to his house, and finally limped across the Jabbok after wrestling God through the night until his name became Israel and he reconciled with Esau in peace.',
      },
      {
        upToChapter: 50,
        prose:
          'Favoritism toward Joseph ignited jealousy among his brothers, who sold him to Midianite traders bound for Egypt. Rising from false accusation and forgotten prison cells to become steward of Pharaoh’s granaries during seven years of famine, Joseph tested his brothers’ repentance before revealing himself through tears—recognizing that what they meant for harm, God wove into survival for many lives. On his deathbed Jacob blessed all twelve tribes, entrusting royal hope to Judah before Joseph’s bones awaited the promised return home.',
      },
    ],
  },
  {
    id: 'exodus',
    name: 'Exodus',
    testament: 'Old Testament',
    chapters: 40,
    era: 'Exodus, Sinai & Wilderness',
    genre: 'Redemptive Narrative & Covenant Law',
    covenantContext: 'Mosaic Covenant',
    principleIds: [1, 4, 7, 9, 12, 14],
    notes: {
      ancientWorldAndSetting:
        'Rooted in Egyptian royal brickmaking quotas, Nile ecology, and ancient Near Eastern suzerainty treaties at Mount Sinai (Principles 1, 4).',
      genreAndIntent:
        'Moves seamlessly from liberation narrative to liturgical poetry, covenant stipulations, and sanctuary architecture (Principles 3, 6).',
      languagesAndDevices:
        'Play on the divine name YHWH ("I AM WHO I AM") and repeated contrast between Pharaoh’s hardened heart and God’s outstretched arm (Principles 2, 10).',
      canonicalAndCovenant:
        'Defines redemption for all later Scripture: Passover lamb, Red Sea crossing, Sinai law, and God dwelling among Israel in the tabernacle (Principles 8, 9, 12, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Exodus 1–40. Load full NRSVue text locally to read every verse as uninterrupted book prose.',
    },
    sections: [
      {
        upToChapter: 15,
        prose:
          'Centuries after Joseph, a new Pharaoh feared Israel’s growing numbers and crushed them under forced labor and infanticide, yet Hebrew midwives resisted and a baby rescued from Nile reeds grew into Moses. From a burning bush in Midian, God revealed the covenant name YHWH and sent Moses back to confront Egypt’s throne. Ten escalating signs unmasked Egypt’s deities until the Passover lamb shielded Israel’s doorways on the night of liberation, leading a freed people through parted sea waters into Miriam and Moses’ triumphant song of deliverance.',
      },
      {
        upToChapter: 24,
        prose:
          'Out in the desert, daily bread rained like frost as manna and water gushed from struck rock, teaching former slaves to trust a faithful provider rather than Pharaoh’s storehouses. Arriving at trembling Mount Sinai amidst thunder and cloud, Israel heard themselves named a treasured possession and kingdom of priests, receiving the Ten Words and compassionate ordinances protecting neighbors, strangers, and the poor, sealed with blood upon the covenant altar.',
      },
      {
        upToChapter: 40,
        prose:
          'While Moses received detailed blueprints for an earthly tent of meeting where God’s presence could dwell, impatience at the mountain’s base fashioned a golden calf. Only Moses’ courageous intercession and the revelation of God’s merciful, patient character renewed the broken tablets. Then artisans filled with wisdom wove curtains, hammered gold lampstands, and assembled the tabernacle until the cloud of glory settled so thickly that Moses himself could scarcely step inside.',
      },
    ],
  },
  {
    id: 'leviticus',
    name: 'Leviticus',
    testament: 'Old Testament',
    chapters: 27,
    era: 'Exodus, Sinai & Wilderness',
    genre: 'Liturgical & Holiness Law',
    covenantContext: 'Mosaic Covenant',
    principleIds: [1, 3, 9, 11, 17],
    notes: {
      ancientWorldAndSetting:
        'Ancient sanctuary ritual and purity codes addressed how a mortal people safely approached a holy God in the midst of the camp (Principles 1, 18).',
      genreAndIntent:
        'Priestly manual and holiness instruction structured around the Day of Atonement at its literary center (Principles 3, 13).',
      languagesAndDevices:
        'Repeated refrain "Be holy, for I the Lord your God am holy" binds worship ritual directly to loving one’s neighbor (Principles 10, 17).',
      canonicalAndCovenant:
        'Supplies the entire sacrificial vocabulary ("atonement," "lamb without blemish," "love your neighbor as yourself") foundational to Hebrews and the Gospels (Principles 8, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Leviticus 1–27.',
    },
    sections: [
      {
        upToChapter: 16,
        prose:
          'Calling from inside the newly erected tent of meeting, the Lord taught Israel how burnt, grain, peace, and purification offerings restored communion after failure. Aaron and his sons were consecrated to bear Israel’s names before the sanctuary, learning through Nadab and Abihu’s tragedy that holy presence must never be treated lightly. Laws of clean and unclean living prepared the camp for the solemn Day of Atonement, when one goat bore Israel’s sins into the wilderness and blood cleansed the mercy seat.',
      },
      {
        upToChapter: 27,
        prose:
          'Holiness extended outward from altar to harvest field, marketplace, and family table: leaving gleanings for the stranger, paying laborers promptly, refusing slander, and loving neighbor and resident alien alike as oneself. Sacred feasts of Passover, Weeks, and Booths marked the rhythm of the year, culminating in the Year of Jubilee when debts dissolved, captives returned home, and ancestral land reverted to its families under God’s enduring ownership.',
      },
    ],
  },
  {
    id: 'numbers',
    name: 'Numbers',
    testament: 'Old Testament',
    chapters: 36,
    era: 'Exodus, Sinai & Wilderness',
    genre: 'Wilderness Narrative & Legal Census',
    covenantContext: 'Mosaic Covenant',
    principleIds: [4, 5, 7, 16, 18],
    notes: {
      ancientWorldAndSetting:
        'Follows Israel’s tribal encampment from Sinai through Kadesh-barnea to the plains of Moab overlooking Jericho (Principles 1, 4).',
      genreAndIntent:
        'Combines census lists, wilderness rebellions, and Balaam’s oracles to warn later generations against unbelief (Principles 3, 6, 16).',
      languagesAndDevices:
        'Aaron’s priestly blessing (6:24–26) uses ascending Hebrew word counts, while contrasting murmuring complaints with God’s steady fidelity (Principles 2, 13).',
      canonicalAndCovenant:
        'Recalled in Psalm 95, 1 Corinthians 10, and Hebrews 3–4 as a mirror of faithfulness and testing on the pilgrim road (Principles 8, 12).',
      textualAndTranslation:
        'Sample continuous prose covering Numbers 1–36.',
    },
    sections: [
      {
        upToChapter: 19,
        prose:
          'Arranged tribe by tribe around the central tabernacle beneath the guiding cloud, Israel received Aaron’s blessing of light and peace before marching into the wilderness of Paran. Yet craving, jealousy, and the fearful report of ten spies at Canaan’s border turned an eleven-day journey into forty years of wandering, as an unbelieving generation fell in the desert while God faithfully sustained even grumbling pilgrims with cloud, manna, and priesthood.',
      },
      {
        upToChapter: 36,
        prose:
          'As decades closed, fiery serpents met bronze healing lifted upon a pole, victory dawned east of the Jordan, and Moab’s terrified king hired Balaam to curse Israel—only for God to turn every oracle into blessing and prophesy a rising star out of Jacob. A second generation was numbered on Moab’s plains, daughters of Zelophehad secured fair inheritance rights, and cities of refuge were designated ahead of crossing the river.',
      },
    ],
  },
  {
    id: 'deuteronomy',
    name: 'Deuteronomy',
    testament: 'Old Testament',
    chapters: 34,
    era: 'Land, Judges & United Monarchy',
    genre: 'Covenant Renewal Addresses',
    covenantContext: 'Mosaic Covenant Renewed',
    principleIds: [1, 5, 6, 9, 10, 17],
    notes: {
      ancientWorldAndSetting:
        'Patterned directly on ancient Near Eastern covenant treaties (preamble, historical prologue, stipulations, witnesses, blessings and curses) (Principles 1, 4).',
      genreAndIntent:
        'Moses’ farewell pastoral sermons urging the new generation to choose love and obedience in the land (Principles 5, 6).',
      languagesAndDevices:
        'Anchored by the Shema ("Hear, O Israel: the Lord is our God, the Lord alone") and repeated calls to remember and love (Principles 2, 10).',
      canonicalAndCovenant:
        'Shapes the entire historical books from Joshua to Kings and supplies Jesus’ three Scripture replies during wilderness temptation (Principles 8, 9, 12).',
      textualAndTranslation:
        'Sample continuous prose covering Deuteronomy 1–34.',
    },
    sections: [
      {
        upToChapter: 16,
        prose:
          'Standing east of the Jordan within sight of Jericho, aged Moses gathered the new generation to recount forty years of stubbornness and divine patience. Calling Israel to hear that the Lord alone is God and to love him with heart, soul, and strength, he urged parents to weave these words into daily walks and doorways, warning that prosperity in Canaan must never breed forgetfulness of the poor, the Levite, or the stranger.',
      },
      {
        upToChapter: 34,
        prose:
          'Outlining just courts, compassionate debt release, honest weights, and a future prophet like himself, Moses set life and death, blessing and curse squarely before the nation. After teaching Israel a memorable song to witness across future centuries and pronouncing farewell blessings upon each tribe, Moses climbed Mount Nebo, gazed across the promised horizon, and died in the Lord’s care with Joshua commissioned to lead on.',
      },
    ],
  },
  {
    id: 'joshua',
    name: 'Joshua',
    testament: 'Old Testament',
    chapters: 24,
    era: 'Land, Judges & United Monarchy',
    genre: 'Historical Narrative',
    covenantContext: 'Abrahamic Land Promise Fulfilled',
    principleIds: [1, 4, 9, 14, 16],
    notes: {
      ancientWorldAndSetting:
        'Late Bronze / Early Iron Age highland Canaanite city-states and tribal allotment geography (Principles 1, 4).',
      genreAndIntent:
        'Theological history emphasizing covenant fidelity and God’s promise-keeping rather than military triumphalism (Principles 3, 6, 16).',
      languagesAndDevices:
        'Paired crossings (Jordan mirroring Red Sea) and repeated exhortations to "be strong and courageous" in Torah meditation (Principles 10, 12).',
      canonicalAndCovenant:
        'Fulfills the land promise sworn to Abraham while pointing ahead to a deeper Sabbath rest explored in Hebrews 4 (Principles 8, 9, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Joshua 1–24.',
    },
    sections: [
      {
        upToChapter: 12,
        prose:
          'Commanded to meditate on Torah day and night, Joshua sent spies to Jericho where Rahab’s courageous faith sheltered them and wove a Canaanite outsider into Israel’s story. As priests carried the ark into the flooded Jordan, waters stood still so the nation crossed on dry ground, erected memorial stones, and saw Jericho’s walls collapse after seven days of patient circling—learning swiftly through Achan’s sin at Ai that hidden greed defeats covenant community.',
      },
      {
        upToChapter: 24,
        prose:
          'After decisive campaigns in the central, southern, and northern hill country, the land rested from war and tribal boundaries were carefully allotted along with Levitical towns and cities of refuge. In his closing assembly at Shechem, aged Joshua reminded Israel that not one good promise of the Lord had failed, challenging every household to cast aside ancestral idols and declare whom they would serve.',
      },
    ],
  },
  {
    id: 'judges',
    name: 'Judges',
    testament: 'Old Testament',
    chapters: 21,
    era: 'Land, Judges & United Monarchy',
    genre: 'Tragic Historical Narrative',
    covenantContext: 'Covenant Drift & Deliverance',
    principleIds: [3, 6, 13, 16],
    notes: {
      ancientWorldAndSetting:
        'Decentralized Iron Age I tribal confederacy facing Philistine, Moabite, and Midianite pressures before monarchy existed (Principles 1, 4).',
      genreAndIntent:
        'Deeply cautionary narrative: Judges describes Israel’s downward moral spiral rather than endorsing its flawed heroes’ actions (Principles 6, 16).',
      languagesAndDevices:
        'Repeated cycle (rebellion, oppression, outcry, deliverer, rest) deteriorates steadily until ending with the refrain "everyone did what was right in their own eyes" (Principles 10, 13).',
      canonicalAndCovenant:
        'Exposes the inadequacy of human tribal self-rule and builds longing for a faithful king after God’s heart (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Judges 1–21.',
    },
    sections: [
      {
        upToChapter: 12,
        prose:
          'Once Joshua’s generation passed, Israel settled comfortably among Canaanite altars and repeatedly forgot the Lord who delivered them. Whenever foreign oppressors crushed the tribes and Israel cried out in distress, God raised up unexpected deliverers—left-handed Ehud, prophet Deborah and fearless Jael singing victory, reluctant Gideon whittled down to three hundred men with jars and torches—yet each cycle sank deeper into pride and bloodshed.',
      },
      {
        upToChapter: 21,
        prose:
          'By the final chapters, Jephthah’s rash vow and Samson’s squandered strength among Philistines gave way to sheer domestic horror: private shrines, a murdered traveler at Gibeah, and near-extermination of the tribe of Benjamin. The closing epilogue lingers over a fractured people lacking a faithful king, where every person did whatever seemed right in their own eyes.',
      },
    ],
  },
  {
    id: 'ruth',
    name: 'Ruth',
    testament: 'Old Testament',
    chapters: 4,
    era: 'Land, Judges & United Monarchy',
    genre: 'Short Pastoral Novella',
    covenantContext: 'Kinsman-Redeemer & Davidic Lineage',
    principleIds: [1, 2, 9, 13],
    notes: {
      ancientWorldAndSetting:
        'Agrarian Bethlehem barley harvest, levirate marriage customs, and legal negotiations at the town gate (Principle 1).',
      genreAndIntent:
        'Luminous counterpoint to Judges, highlighting quiet covenant loyalty (chesed) in ordinary village life (Principles 3, 6).',
      languagesAndDevices:
        'Key Hebrew wordplay on "full/empty" and "redeemer" (goel), framed by Naomi’s movement from bitterness to fullness (Principles 2, 13).',
      canonicalAndCovenant:
        'Includes a Moabite widow in the royal genealogy leading directly to King David and ultimately to Jesus (Principles 8, 9, 12).',
      textualAndTranslation:
        'Sample continuous prose covering Ruth 1–4.',
    },
    sections: [
      {
        upToChapter: 4,
        prose:
          'During the dark days of the judges, famine drove Naomi’s family from Bethlehem to Moab, leaving her widowed and bereaved of both sons. Yet her Moabite daughter-in-law Ruth refused to abandon her, clinging with covenant devotion: wherever Naomi went, Ruth would go, adopting her people and her God. Gleaning barley in the fields of Boaz—a generous kinsman-redeemer—Ruth’s quiet fidelity turned Naomi’s bitter emptiness into joy as Boaz redeemed land and lineage at the town gate, cradling Obed, grandfather of King David.',
      },
    ],
  },
  {
    id: '1-samuel',
    name: '1 Samuel',
    testament: 'Old Testament',
    chapters: 31,
    era: 'Land, Judges & United Monarchy',
    genre: 'Royal Biographical Narrative',
    covenantContext: 'Transition to Monarchy',
    principleIds: [1, 4, 6, 14, 16],
    notes: {
      ancientWorldAndSetting:
        'Philistine iron monopoly and coastal pressure force Israelite tribes to seek centralized kingship (Principles 1, 4).',
      genreAndIntent:
        'Masterpiece of character contrast among Samuel, tragic Saul, and waiting David (Principles 3, 6).',
      languagesAndDevices:
        'Hannah’s opening song (2:1–10) sets the theological thesis of the whole book—God lifts the humble and brings down the proud (Principles 10, 13).',
      canonicalAndCovenant:
        'Hannah’s Magnificat-like prayer directly echoes through Mary’s song in Luke 1, introducing the concept of God’s Anointed (Messiah) (Principles 8, 12, 14).',
      textualAndTranslation:
        'Sample continuous prose covering 1 Samuel 1–31.',
    },
    sections: [
      {
        upToChapter: 15,
        prose:
          'At Shiloh’s sanctuary, barren Hannah poured out silent grief and sang in prophetic praise when Samuel was born, dedicating the boy who soon heard the Lord’s voice in the night. When Israel demanded a king like surrounding nations to fight their battles, Samuel reluctantly anointed tall Saul of Benjamin. Early promise quickly darkened as Saul’s impatience and selective obedience cost him the dynasty, revealing that the Lord delights in trust more than burnt offerings.',
      },
      {
        upToChapter: 31,
        prose:
          'Sent secretly to Bethlehem, Samuel bypassed seven older brothers to anoint young shepherd David, upon whom the Spirit rested. Facing towering Goliath with sling and confidence in the living God, David won Israel’s heart and Jonathan’s lifelong covenant friendship—yet stirred Saul’s consuming jealousy. Across years as a cave-dwelling fugitive, David twice spared the sleeping king’s life before Saul and Jonathan fell tragically upon Mount Gilboa.',
      },
    ],
  },
  {
    id: '2-samuel',
    name: '2 Samuel',
    testament: 'Old Testament',
    chapters: 24,
    era: 'Land, Judges & United Monarchy',
    genre: 'Court History & Theological Narrative',
    covenantContext: 'Davidic Covenant',
    principleIds: [4, 6, 9, 14, 16],
    notes: {
      ancientWorldAndSetting:
        'Consolidation of Jerusalem as political-cultic capital and succession struggles within a Near Eastern royal court (Principles 1, 4).',
      genreAndIntent:
        'Unflinchingly honest royal biography—refusing to sanitize David’s abuse of power with Bathsheba and Uriah (Principles 6, 16).',
      languagesAndDevices:
        'Nathan’s clever parable of the poor man’s ewe lamb turns David’s own royal verdict back onto his conscience ("You are the man!") (Principles 10, 13).',
      canonicalAndCovenant:
        '2 Samuel 7 establishes the eternal Davidic Covenant—an everlasting throne and kingdom fulfilled in the Messiah (Principles 8, 9, 14, 15).',
      textualAndTranslation:
        'Sample continuous prose covering 2 Samuel 1–24.',
    },
    sections: [
      {
        upToChapter: 12,
        prose:
          'Mourning Saul and Jonathan with tender lament, David ruled first in Hebron before uniting all twelve tribes in captured Jerusalem and dancing exuberantly as the ark entered the city. When David offered to build God a cedar house, the prophet Nathan inverted the plan: the Lord himself would build David an enduring royal house whose throne would stand forever. Yet at the height of power, David stayed back from battle, exploited Bathsheba, and engineered Uriah’s death—until Nathan’s parable pierced his heart in broken repentance.',
      },
      {
        upToChapter: 24,
        prose:
          'Consequences rippled relentlessly through David’s household as Ammon violated Tamar, Absalom murdered his brother and staged a coup, and the weeping king fled barefoot across the Kidron Valley. Though Absalom’s death saved the crown, it shattered David’s fatherly grief. Closing songs of thanksgiving and a costly altar purchased on Araunah’s threshing floor marked the future site of Jerusalem’s temple.',
      },
    ],
  },
  {
    id: '1-kings',
    name: '1 Kings',
    testament: 'Old Testament',
    chapters: 22,
    era: 'Land, Judges & United Monarchy',
    genre: 'Deuteronomistic Royal History',
    covenantContext: 'Davidic Throne & Divided Kingdom',
    principleIds: [1, 4, 8, 9, 14],
    notes: {
      ancientWorldAndSetting:
        'Covers Israel’s golden age of international trade under Solomon followed by north-south split and Phoenician Baal rivalry (Principles 1, 4).',
      genreAndIntent:
        'Evaluates kings not by wealth or military reach, but by covenant loyalty to Jerusalem’s one altar and Torah justice (Principles 6, 8).',
      languagesAndDevices:
        'Dramatic hinge at Mount Carmel where fire, silence, and a gentle whisper redefine prophetic strength (Principles 10, 13).',
      canonicalAndCovenant:
        'Solomon’s temple prayer welcomes foreigners to pray toward Zion, foreshadowing universal covenant inclusion (Principles 9, 14).',
      textualAndTranslation:
        'Sample continuous prose covering 1 Kings 1–22.',
    },
    sections: [
      {
        upToChapter: 11,
        prose:
          'Inheriting David’s throne, young Solomon asked not for long life or riches but for a listening heart to govern with justice. Under his peaceful reign, Jerusalem’s stone-and-cedar temple rose in quiet reverence until the cloud of glory filled the sanctuary, drawing the Queen of Sheba to marvel at wisdom beyond report. Yet multiplied chariots, forced labor, and foreign shrines turned Solomon’s heart away in old age, sowing division across the kingdom.',
      },
      {
        upToChapter: 22,
        prose:
          'Rehoboam’s harsh refusal to lighten taxes split Israel in two: ten northern tribes rallied behind Jeroboam and golden calves at Bethel and Dan, while David’s line clung to Judah in the south. As Ahab and Jezebel promoted Baal across Samaria, Elijah stepped forth from Gilead to proclaim drought, raise a widow’s son, triumph by fire on Mount Carmel, and hear God’s steadying whisper on Horeb confirming seven thousand faithful knees.',
      },
    ],
  },
  {
    id: '2-kings',
    name: '2 Kings',
    testament: 'Old Testament',
    chapters: 25,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Prophetic & Royal History',
    covenantContext: 'Covenant Warnings & Exile',
    principleIds: [4, 5, 8, 9, 14],
    notes: {
      ancientWorldAndSetting:
        'Assyrian expansion (722 BCE fall of Samaria) and Babylonian conquest (586 BCE fall of Jerusalem) dominate the geopolitical horizon (Principles 1, 4).',
      genreAndIntent:
        'Written during or near exile to explain honestly why covenant unfaithfulness led to loss of land and temple (Principles 5, 6).',
      languagesAndDevices:
        'Notice how the quiet final note—Jehoiachin eating at Babylon’s table—leaves a subtle candle of Davidic hope burning in exile (Principle 13).',
      canonicalAndCovenant:
        'Provides the essential historical backdrop for Amos, Hosea, Isaiah, Jeremiah, and Lamentations (Principles 8, 9).',
      textualAndTranslation:
        'Sample continuous prose covering 2 Kings 1–25.',
    },
    sections: [
      {
        upToChapter: 17,
        prose:
          'Caught up in a whirlwind, Elijah passed his mantle to Elisha, whose compassionate miracles fed hungry crowds, healed Syrian commander Naaman in Jordan waters, and exposed greed in Israel’s courts. Yet northern kings persisted in Jeroboam’s idols despite prophetic warnings until Assyria besieged Samaria and carried the ten northern tribes into exile.',
      },
      {
        upToChapter: 25,
        prose:
          'In southern Judah, faithful moments flickered brightly under Hezekiah—who spread Assyria’s boastful threats before the Lord in the temple—and young Josiah, whose rediscovery of the Book of the Law sparked sweeping reform. Still, deep-rooted injustice and Manasseh’s idolatry proved irreversible: Babylon’s armies breached Jerusalem’s walls, burned the temple, and marched Judah’s remnant into exile, leaving only a quiet glimmer as exiled King Jehoiachin received daily bread at Babylon’s table.',
      },
    ],
  },
  {
    id: '1-chronicles',
    name: '1 Chronicles',
    testament: 'Old Testament',
    chapters: 29,
    era: 'Return, Restoration & Waiting',
    genre: 'Post-Exilic Sacred History',
    covenantContext: 'Davidic Worship & Covenant Continuity',
    principleIds: [4, 5, 6, 8, 9],
    notes: {
      ancientWorldAndSetting:
        'Composed for returned Judean exiles living in Persian Yehud without a king, needing to reconnect with their roots (Principles 4, 5).',
      genreAndIntent:
        'Selective theological retelling focusing on genealogical identity, Levitical praise, and temple preparation rather than court scandals (Principles 3, 6).',
      languagesAndDevices:
        'Nine chapters of genealogy trace humanity from Adam right down to post-exilic Jerusalem families (Principle 13).',
      canonicalAndCovenant:
        'Shows that even without political sovereignty, Israel’s worship and Davidic promise endure (Principles 8, 9, 14).',
      textualAndTranslation:
        'Sample continuous prose covering 1 Chronicles 1–29.',
    },
    sections: [
      {
        upToChapter: 15,
        prose:
          'Beginning with Adam and sweeping across patriarchs, tribes, and returned Jerusalem households, the Chronicler reminded a small post-exilic community that their story belonged to God’s vast family across time. Turning swiftly from Saul’s tragic fall to David’s coronation, the narrative lingers on David gathering Levitical choirs, trumpeters, and gatekeepers to escort the ark with joyful song.',
      },
      {
        upToChapter: 29,
        prose:
          'Receiving God’s covenant promise of an eternal house, David devoted his closing years to organizing temple musicians, stockpiling bronze and cedar, and praying before the whole assembly that every generous gift came from God’s own hand—passing the blueprint of worship peacefully into Solomon’s care.',
      },
    ],
  },
  {
    id: '2-chronicles',
    name: '2 Chronicles',
    testament: 'Old Testament',
    chapters: 36,
    era: 'Return, Restoration & Waiting',
    genre: 'Post-Exilic Sacred History',
    covenantContext: 'Temple Prayer & Restoration Decree',
    principleIds: [4, 5, 6, 8, 9],
    notes: {
      ancientWorldAndSetting:
        'Follows Judah’s monarchy from Solomon’s temple dedication right up to Cyrus of Persia’s 538 BCE edict of return (Principle 4).',
      genreAndIntent:
        'Highlights how humble prayer, repentance, and seeking the Lord bring immediate mercy in every generation (Principle 6).',
      languagesAndDevices:
        'Repeats the key verb "seek" (darash) and centers on 2 Chronicles 7:14’s promise of healing when a humbled people prays (Principle 10).',
      canonicalAndCovenant:
        'In the Hebrew Bible order, 2 Chronicles closes the entire Old Testament with Cyrus’s call: "Let them go up!" (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering 2 Chronicles 1–36.',
    },
    sections: [
      {
        upToChapter: 20,
        prose:
          'Solomon’s temple dedication echoed with choirs proclaiming that God’s steadfast love endures forever, receiving the reassuring promise that whenever people humble themselves and pray, heaven hears and heals their land. Across Judah’s turbulent centuries, reforms under Asa and Jehoshaphat demonstrated that singing trust disarms overwhelming armies before a single sword is drawn.',
      },
      {
        upToChapter: 36,
        prose:
          'Later renewals under Hezekiah’s Passover—inviting even northern survivors to Jerusalem—and Josiah’s covenant reading briefly stayed judgment, yet stubbornness mocked God’s messengers until Babylon burned the sanctuary and gave the land its missed Sabbath rests. At the very close, Persian King Cyrus echoed heaven’s invitation to rebuild the Lord’s house in Jerusalem.',
      },
    ],
  },
  {
    id: 'ezra',
    name: 'Ezra',
    testament: 'Old Testament',
    chapters: 10,
    era: 'Return, Restoration & Waiting',
    genre: 'Post-Exilic Memoir & Decree Collection',
    covenantContext: 'Post-Exilic Renewal',
    principleIds: [1, 4, 5, 17],
    notes: {
      ancientWorldAndSetting:
        'Persian imperial policy permitting local temples, Aramaic official correspondence, and tensions with provincial neighbors (Principles 1, 4).',
      genreAndIntent:
        'Documents the physical rebuilding of altar and temple followed by Ezra’s Torah-centered communal reform (Principles 3, 6).',
      languagesAndDevices:
        'Written partly in Imperial Aramaic (chapters 4–7) for authentic Persian court correspondence (Principle 2).',
      canonicalAndCovenant:
        'Shows Israel preserving distinct covenant identity without a Davidic king while awaiting promised restoration (Principles 8, 9).',
      textualAndTranslation:
        'Sample continuous prose covering Ezra 1–10.',
    },
    sections: [
      {
        upToChapter: 10,
        prose:
          'Moved by Cyrus’s decree, families returned from Babylon carrying temple vessels to rebuild Jerusalem’s altar first amid surrounding fear. When foundations were laid, elders who remembered Solomon’s splendor wept aloud while younger voices shouted for joy so neither sound could be separated. Through opposition, prophetic encouragement, and Persian archives confirming the decree, the second temple stood finished, before scribe Ezra arrived armed with Torah and agonizing repentance to reshape a compromised community.',
      },
    ],
  },
  {
    id: 'nehemiah',
    name: 'Nehemiah',
    testament: 'Old Testament',
    chapters: 13,
    era: 'Return, Restoration & Waiting',
    genre: 'First-Person Memoir & Covenant Ceremony',
    covenantContext: 'Post-Exilic Renewal',
    principleIds: [1, 4, 5, 10],
    notes: {
      ancientWorldAndSetting:
        'Persian cupbearer governance in Susa, Jerusalem’s ruined walls, and internal debt crises burdening poor Judean farmers (Principles 1, 4).',
      genreAndIntent:
        'Combines administrative memoir, spiritual prayerfulness, and public Torah liturgy (Principles 3, 6).',
      languagesAndDevices:
        'Nehemiah’s short "arrow prayers" punctuate intense civic leadership alongside Ezra’s great penitential prayer in chapter 9 (Principles 10, 13).',
      canonicalAndCovenant:
        'Centers public life on reading and translating Scripture clearly so ordinary people understand and rejoice ("the joy of the Lord is your strength") (Principles 8, 9).',
      textualAndTranslation:
        'Sample continuous prose covering Nehemiah 1–13.',
    },
    sections: [
      {
        upToChapter: 13,
        prose:
          'Serving as cupbearer in distant Susa, Nehemiah wept over reports of Jerusalem’s broken walls and prayed months before Artaxerxes sent him home with royal timber and escort. Surveying ruins by night, rallying families block by block while holding trowel in one hand and spear in the other, and confronting wealthy nobles charging crushing interest to fellow Judeans, he finished the wall in fifty-two days. Upon a wooden platform, Ezra read Torah clearly from dawn to noon while Levites translated its meaning, turning collective grief into joyful feasting and renewed covenant faithfulness.',
      },
    ],
  },
  {
    id: 'esther',
    name: 'Esther',
    testament: 'Old Testament',
    chapters: 10,
    era: 'Return, Restoration & Waiting',
    genre: 'Diaspora Court Narrative',
    covenantContext: 'Providential Preservation of Israel',
    principleIds: [1, 4, 13, 18],
    notes: {
      ancientWorldAndSetting:
        'Royal banquet culture and irrevocable edicts in Xerxes’ (Ahasuerus’s) Persian winter capital of Susa (Principles 1, 4).',
      genreAndIntent:
        'Satirical court drama explaining the origins of Purim and God’s hidden providence when Israel lives scattered under foreign empires (Principles 3, 6, 18).',
      languagesAndDevices:
        'Masterpiece of dramatic reversals (chiasm): Haman’s gallows, royal robes, and decree dates invert completely on the pivotal sleepless night (Principle 13).',
      canonicalAndCovenant:
        'Though God’s name never appears explicitly, fasting and "relief from another quarter" testify to unseen covenant preservation (Principles 8, 18).',
      textualAndTranslation:
        'Sample continuous prose covering Esther 1–10.',
    },
    sections: [
      {
        upToChapter: 10,
        prose:
          'Within Persia’s glittering court at Susa, orphaned Jewish queen Esther concealed her heritage at cousin Mordecai’s counsel until ambitious Haman plotted the annihilation of every Jew across a hundred twenty-seven provinces. Urged to consider whether she had reached royal position for such a moment as this, Esther risked unannounced entry before the king, fasting three days with her people. Through a king’s sudden sleeplessness, two unhurried banquets, and astonishing irony, Haman fell into his own trap while deliverance sparked Purim’s enduring celebration.',
      },
    ],
  },
  {
    id: 'job',
    name: 'Job',
    testament: 'Old Testament',
    chapters: 42,
    era: 'Wisdom & Worship of Israel',
    genre: 'Wisdom Dialogue & Poetic Theodicy',
    covenantContext: 'Creation Theology & Suffering',
    principleIds: [2, 3, 6, 10, 18],
    notes: {
      ancientWorldAndSetting:
        'Set outside Israel in the land of Uz among patriarchal wealth, ancient courtroom metaphors, and wisdom debate conventions (Principles 1, 18).',
      genreAndIntent:
        'Prose prologue/epilogue framing intense poetic cycles that dismantle simplistic "retribution" theology (suffering always equals secret sin) (Principles 3, 6).',
      languagesAndDevices:
        'Dense, archaic Hebrew poetry rich in nature imagery, legal complaints, and ironic reversals of psalms (e.g., Psalm 8 inverted in Job 7) (Principles 2, 12, 13).',
      canonicalAndCovenant:
        'Affirms honest lament before God and anticipates an advocate/redeemer (19:25) while placing human suffering inside cosmic wisdom (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Job 1–42.',
    },
    sections: [
      {
        upToChapter: 21,
        prose:
          'Blameless and upright in the land of Uz, Job suddenly lost livestock, servants, all ten children, and his health after a heavenly testing scene hidden from earthly view. Sitting quietly in ashes for seven days, three friends soon abandoned sympathy to insist that secret sin must explain his ruin. Refusing hollow piety, Job cried out directly to God in raw lament, longing for a mediator who could bridge heaven and dust.',
      },
      {
        upToChapter: 42,
        prose:
          'As friends grew harsher and young Elihu urged humility, Job swore final oaths of integrity until the Lord answered directly out of a whirlwind. Rather than delivering a courtroom verdict or revealing heaven’s council, God swept Job across star constellations, mountain goats, and untamable Leviathan—unveiling a wild, generous cosmos larger than human retribution formulas. Humbled yet vindicated over his cautious friends, Job prayed for them and received restored kinship and wonder.',
      },
    ],
  },
  {
    id: 'psalms',
    name: 'Psalms',
    testament: 'Old Testament',
    chapters: 150,
    era: 'Wisdom & Worship of Israel',
    genre: 'Liturgical Hebrew Poetry (Five Books)',
    covenantContext: 'Davidic Praise, Lament & Kingship',
    principleIds: [2, 3, 8, 10, 13],
    notes: {
      ancientWorldAndSetting:
        'Temple choirs, pilgrimage ascents to Zion, royal coronations, and communal survival during exile (Principles 1, 4).',
      genreAndIntent:
        'Israel’s prayerbook spanning orientation (creation/Torah hymns), disorientation (honest laments), and new orientation (thanksgiving) (Principles 3, 6).',
      languagesAndDevices:
        'Hebrew synonymous, antithetical, and synthetic parallelism, acrostics (such as Psalm 119), and intentional five-book editorial structure echoing the five books of Torah (Principles 2, 13).',
      canonicalAndCovenant:
        'Most frequently quoted Old Testament book in the New Testament—shaping Christian prayer, Christology (Psalms 2, 22, 110), and resurrection hope (Principles 8, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Psalms 1–150.',
    },
    sections: [
      {
        upToChapter: 41,
        prose:
          'Book One opens at a quiet fork in the road: those who delight in Torah flourish like trees planted beside flowing streams, while earthly rulers rage vainly against the Lord’s anointed king. Across forty-one prayers largely bearing David’s name, desperate cries ("How long, O Lord?" and "My God, why have you forsaken me?") sit side by side with serene trust beside still waters and wonder at starry skies.',
      },
      {
        upToChapter: 89,
        prose:
          'Moving outward into Books Two and Three, thirsting deer pant for living water, penitent hearts plead for clean spirits after grave failure, and Asaph’s community wrestles honestly with why the arrogant seem to prosper while Jerusalem’s sanctuary lies charred in ruins—ending Book Three in agonizing tension over whether David’s promised covenant has failed.',
      },
      {
        upToChapter: 119,
        prose:
          'Book Four answers exile with Moses’ ancient prayer ("Lord, you have been our dwelling place in all generations") and thunders forth enthronement hymns declaring that Yahweh reigns as king above every empire. Book Five gathers returning exiles in songs of gratitude, acrostic meditations loving God’s word as a lamp to one’s feet, and pilgrim Songs of Ascents climbing together up Zion’s hills.',
      },
      {
        upToChapter: 150,
        prose:
          'The closing chapters swell beyond individual sorrow into universal symphony: praising the Creator who numbers stars and heals broken hearts, calling sun, moon, sea creatures, kings, and children to join, until trumpet, lute, tambourine, and every breathing creature crescendo into a final, unquenchable Hallelujah.',
      },
    ],
  },
  {
    id: 'proverbs',
    name: 'Proverbs',
    testament: 'Old Testament',
    chapters: 31,
    era: 'Wisdom & Worship of Israel',
    genre: 'Wisdom Aphorisms & Instruction',
    covenantContext: 'Creation Order & Daily Ethics',
    principleIds: [2, 3, 6, 13, 16],
    notes: {
      ancientWorldAndSetting:
        'Royal court training and family instruction rooted in Israelite reverence for Yahweh as Creator (Principles 1, 5).',
      genreAndIntent:
        'Proverbs are memorable principles of wise living, not rigid mechanical promises—paired intentionally with Job and Ecclesiastes in the canon (Principles 3, 8, 16).',
      languagesAndDevices:
        'Terse two-line Hebrew parallelisms contrasting wise and foolish paths, personifying Wisdom as a gracious woman calling at city gates (Principles 2, 13).',
      canonicalAndCovenant:
        'Founds ethical wisdom upon "the fear of the Lord," echoed in James’s wisdom from above and Christ as the wisdom of God (Principles 8, 12, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Proverbs 1–31.',
    },
    sections: [
      {
        upToChapter: 15,
        prose:
          'Anchored in the motto that reverence for the Lord is the beginning of real knowledge, an opening set of parent-to-child discourses urges youth to prize wisdom above silver, guard their hearts, and resist predatory shortcuts. Personified Wisdom cries aloud at crowded crossroads, inviting guests to her feast while warning against folly’s hidden trap, before Solomon’s pithy couplets contrast gentle answers, honest scales, and steadfast kindness against arrogant haste.',
      },
      {
        upToChapter: 31,
        prose:
          'Additional royal collections weigh speech that heals like medicine against gossip that divides friends, counsel patience before kings, and commend caring for enemies with bread and water. Closing instructions from King Lemuel’s mother urge rulers to defend the voiceless poor before crowning the book with an acrostic portrait of a capable, generous woman whose reverence for the Lord shines through work and mercy.',
      },
    ],
  },
  {
    id: 'ecclesiastes',
    name: 'Ecclesiastes',
    testament: 'Old Testament',
    chapters: 12,
    era: 'Wisdom & Worship of Israel',
    genre: 'Reflective Wisdom Essay',
    covenantContext: 'Creation Limits & Reverence',
    principleIds: [2, 3, 6, 10],
    notes: {
      ancientWorldAndSetting:
        'Hellenistic-era or late Persian Judean reflection questioning illusions of self-made permanence "under the sun" (Principles 1, 4).',
      genreAndIntent:
        'Sobering philosophical reflection designed to shatter idolatry of wealth, status, and control so joy becomes a humble gift (Principles 3, 6).',
      languagesAndDevices:
        'Key term hevel ("vapor / mist / fleeting breath") frames the essay as an inclusio (1:2 and 12:8) (Principles 2, 10, 13).',
      canonicalAndCovenant:
        'Balances Proverbs’ optimism and anticipates Paul’s reflection in Romans 8 on creation subjected to futility awaiting renewal (Principles 8, 12).',
      textualAndTranslation:
        'Sample continuous prose covering Ecclesiastes 1–12.',
    },
    sections: [
      {
        upToChapter: 12,
        prose:
          'Looking candidly at toil, pleasure, wisdom, and royal monuments "under the sun," Qoheleth calls every human grasp for control a chasing after fleeting mist. Seasons turn—a time to plant and uproot, weep and laugh—reminding mortals that God has placed eternity in human hearts while keeping the whole tapestry beyond grasp. Better, then, than anxious hoarding is receiving bread, companionship, and ordinary work with grateful hands before aging fades, remembering one’s Creator and keeping his commands.',
      },
    ],
  },
  {
    id: 'song-of-solomon',
    name: 'Song of Solomon',
    testament: 'Old Testament',
    chapters: 8,
    era: 'Wisdom & Worship of Israel',
    genre: 'Lyric Love Poetry',
    covenantContext: 'Edenic Delight & Covenant Fidelity',
    principleIds: [1, 2, 3, 11],
    notes: {
      ancientWorldAndSetting:
        'Celebrates countryside springtimes, Jerusalem courtyards, spices, and sensory Hebrew wedding poetry (Principle 1).',
      genreAndIntent:
        'Collection of passionate love lyrics affirming the goodness of embodied human devotion—which Scripture also mirrors onto divine-human covenant love (Principles 3, 8, 11).',
      languagesAndDevices:
        'Lush metaphor, female and male alternating voices, and repeated adjuration not to awaken love until it pleases (Principles 2, 13).',
      canonicalAndCovenant:
        'Restores the unashamed mutual delight of Eden’s garden ("I am my beloved’s and my beloved is mine") (Principles 8, 9, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Song of Solomon 1–8.',
    },
    sections: [
      {
        upToChapter: 8,
        prose:
          'Winter has passed and rain is gone as blossoms appear across vineyards and doves sing through hillside clefts. Through alternating voices of delight, longing, nighttime searching across city streets, and mutual admiration, two lovers celebrate tenderness without shame—declaring at the climax that true love burns like a mighty flame of the Lord that floodwaters can never quench.',
      },
    ],
  },
  {
    id: 'isaiah',
    name: 'Isaiah',
    testament: 'Old Testament',
    chapters: 66,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Prophetic Oracles & Apocalyptic Vision',
    covenantContext: 'Judgment, Remnant & New Creation',
    principleIds: [3, 4, 5, 8, 12, 14, 15],
    notes: {
      ancientWorldAndSetting:
        'Spans eighth-century Assyrian crises under Ahaz and Hezekiah through Babylonian exile and Persian-era homecoming promises (Principles 1, 4).',
      genreAndIntent:
        'Combines covenant lawsuit, woe oracles, royal sign prophecies, consolation poetry, and apocalyptic hope (Principles 3, 6).',
      languagesAndDevices:
        'Majestic Hebrew parallelism, Servant Songs (chapters 42, 49, 50, 52–53), and repeated title "the Holy One of Israel" (Principles 2, 10, 13).',
      canonicalAndCovenant:
        'Forms the prophetic spine of the New Testament—from Immanuel and Bethlehem’s child to the Suffering Servant, Spirit-anointed jubilee, and new heavens and earth (Principles 8, 12, 14, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Isaiah 1–66.',
    },
    sections: [
      {
        upToChapter: 23,
        prose:
          'Opening with heaven and earth summoned to witness Judah’s ingratitude, Isaiah exposed empty temple festivals divorced from caring for orphans and widows, yet promised a day when nations stream up Mount Zion to beat swords into plowshares. Inside a smoke-filled temple vision of the thrice-holy Lord, cleansed lips sent the prophet forth to speak of a child named Immanuel and a shoot from Jesse’s fallen stump bearing the Spirit of wisdom and peace, while proud empires from Assyria to Babylon faced humbling.',
      },
      {
        upToChapter: 39,
        prose:
          'Through cosmic visions of God swallowing death forever and wiping away tears, Isaiah warned Judah against trusting Egyptian cavalry instead of quiet repentance and trust in the Holy One. Historical chapters then watched Hezekiah pray down Sennacherib’s siege outside Jerusalem’s gates—only for royal pride before Babylonian envoys to foreshadow coming exile.',
      },
      {
        upToChapter: 55,
        prose:
          'Shifting across the threshold of exile, tender comfort rang out to weary captives: prepare a desert highway for God’s return, for mortal splendor fades like grass while God’s word stands forever. Mocking lifeless idols, the Lord introduced a gentle Servant who would not break a bruised reed—pierced for others’ transgressions, silent as a lamb, bearing the guilt of many to bring light to the nations and invite thirsty wanderers to feast without price.',
      },
      {
        upToChapter: 66,
        prose:
          'Back in a struggled restoration, true fasting meant loosening chains of injustice and sharing bread with the hungry, welcoming foreigners and outcasts into a house of prayer for all peoples. When human righteousness felt tattered, the Spirit-anointed herald proclaimed good news to the poor and the Lord promised new heavens and a new earth where weeping ceases and peace flows like a river.',
      },
    ],
  },
  {
    id: 'jeremiah',
    name: 'Jeremiah',
    testament: 'Old Testament',
    chapters: 52,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Prophetic Oracles & Narrative Memoir',
    covenantContext: 'Broken Sinai & Promised New Covenant',
    principleIds: [4, 5, 6, 9, 15],
    notes: {
      ancientWorldAndSetting:
        'Final chaotic decades of Judah (626–586 BCE) caught between collapsing Assyria, Egypt, and rising Babylon under Nebuchadnezzar (Principles 1, 4).',
      genreAndIntent:
        'Weaves sermonic prose, intimate prophetic laments ("Confessions"), symbolic street theater, and Baruch’s historical narrative (Principles 3, 6).',
      languagesAndDevices:
        'Recurring wordplay ("almond branch / watching"), broken jars, yokes, and Jeremiah 31’s landmark promise of a "New Covenant" (Principles 2, 9, 10).',
      canonicalAndCovenant:
        'Jeremiah 31:31–34 defines the New Covenant sealed in Jesus’ blood at the Last Supper and expounded throughout Hebrews 8–10 (Principles 8, 9, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Jeremiah 1–52.',
    },
    sections: [
      {
        upToChapter: 25,
        prose:
          'Called before birth to pluck up and plant, young Jeremiah wept over a nation trading living springs for cracked cisterns and chanting "the temple of the Lord" as a superstition while exploiting neighbors. Rejected by his hometown, beaten in stocks, and wrestling God in agonizing private prayers, he warned Judah that seventy years of Babylonian exile stood at the door.',
      },
      {
        upToChapter: 39,
        prose:
          'Urging exiles in Babylon to build houses, plant gardens, and pray for their captors’ peace, Jeremiah bought a doomed family field near Anathoth as an act of stubborn hope while Jerusalem burned. At the heart of his Book of Consolation, God promised a New Covenant unlike the broken stones of Sinai—writing Torah directly upon human hearts so all would know him and sins would be remembered no more.',
      },
      {
        upToChapter: 52,
        prose:
          'Even after King Jehoiakim sliced Jeremiah’s scroll and burned it strip by strip, Baruch wrote it anew; and when cistern mud nearly swallowed the prophet during Jerusalem’s final siege, an Ethiopian official pulled him free. Surviving the city’s ashes and forced flight to Egypt, Jeremiah closed by announcing that mighty Babylon itself would eventually answer to the God of Israel.',
      },
    ],
  },
  {
    id: 'lamentations',
    name: 'Lamentations',
    testament: 'Old Testament',
    chapters: 5,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Acrostic Funeral Dirges',
    covenantContext: 'Exilic Grief & Persistent Mercy',
    principleIds: [2, 3, 4, 13],
    notes: {
      ancientWorldAndSetting:
        'Written amid the smoking rubble and famine of Jerusalem immediately after Babylon’s 586 BCE destruction (Principle 4).',
      genreAndIntent:
        'Communal grief liturgy giving traumatized survivors permission to weep honestly without rushing past loss (Principles 3, 6).',
      languagesAndDevices:
        'Chapters 1–4 follow Hebrew alphabetical acrostics (A-to-Z completeness of grief), placing the turn toward steadfast mercy right at the center of chapter 3 (Principles 2, 13).',
      canonicalAndCovenant:
        'Teaches the church that lament and hope coexist—anchored by "great is your faithfulness; mercies are new every morning" (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Lamentations 1–5.',
    },
    sections: [
      {
        upToChapter: 5,
        prose:
          'Sitting solitary like a widow where festival crowds once sang, devastated Jerusalem mourned broken gates, starving children, and vanished priests. Yet at the very midpoint of ashes and bitterness, memory pierced the gloom: the steadfast love of the Lord never ceases, his mercies stand fresh every morning. Still refused quick tidy endings, the fifth poem closes in aching honesty—asking God to restore a humbled people.',
      },
    ],
  },
  {
    id: 'ezekiel',
    name: 'Ezekiel',
    testament: 'Old Testament',
    chapters: 48,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Apocalyptic Prophecy & Symbolic Drama',
    covenantContext: 'Glory Departed & Spirit-Renewed Covenant',
    principleIds: [1, 3, 4, 11, 14, 18],
    notes: {
      ancientWorldAndSetting:
        'Spoken to Judean deportees camped beside Babylon’s Kebar canal between 593 and 571 BCE (Principles 1, 4, 5).',
      genreAndIntent:
        'Bizarre visions, silent street performances, and priestly temple geometry proving God was not defeated in Jerusalem (Principles 3, 6, 11, 18).',
      languagesAndDevices:
        'Repeated refrain "Then they shall know that I am the Lord" occurs over sixty times as the unifying structural anchor (Principles 10, 13).',
      canonicalAndCovenant:
        'Supplies the "heart of flesh and new Spirit" promise (ch. 36), Good Shepherd imagery (ch. 34), living temple river (ch. 47), and throne vision shaping Revelation (Principles 8, 11, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Ezekiel 1–48.',
    },
    sections: [
      {
        upToChapter: 24,
        prose:
          'Beside Babylon’s irrigation canals, exiled priest Ezekiel beheld a stormy whirlwind carrying four living creatures and spinning, eye-rimmed wheels beneath a sapphire throne—proving Israel’s God traveled freely outside Canaan. Enacting Jerusalem’s coming siege with bricks, iron pans, and measured rations, he watched in grief as God’s glory rose reluctantly from the polluted temple threshold, warning that each generation bore responsibility for its own turning.',
      },
      {
        upToChapter: 36,
        prose:
          'Oracles against surrounding powers from Tyre to Egypt shattered illusions of imperial permanence before turning fiercely toward Israel’s careless shepherds who fed themselves while scattering the flock—promising that God himself would seek the lost sheep and set David’s shepherd over them. Promising clean water, a heart of flesh replacing cold stone, and his own Spirit within them, God prepared exiles for renewal.',
      },
      {
        upToChapter: 48,
        prose:
          'Carried out over a vast valley parched with dry bones, Ezekiel prophesied until sinew, flesh, and living wind raised a slain nation back to life. After Gog’s final assault collapsed, an expansive closing vision measured a restored sanctuary from whose threshold a gentle trickle deepened into a healing river sweetening the Dead Sea, naming the city forever: The Lord Is There.',
      },
    ],
  },
  {
    id: 'daniel',
    name: 'Daniel',
    testament: 'Old Testament',
    chapters: 12,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Court Stories & Apocalyptic Visions',
    covenantContext: 'Kingdom of God Over World Empires',
    principleIds: [2, 3, 4, 11, 14, 18],
    notes: {
      ancientWorldAndSetting:
        'Babylonian and Persian court pressures alongside later Hellenistic persecution testing Jewish faithfulness (Principles 1, 4).',
      genreAndIntent:
        'Part court-loyalty tales (ch. 1–6), part symbolic apocalyptic visions (ch. 7–12) encouraging endurance under hostile empires (Principles 3, 6, 11).',
      languagesAndDevices:
        'Written bilingually—Hebrew opening and closing framing an Aramaic middle section (2:4–7:28) matching its international empire focus (Principles 2, 13).',
      canonicalAndCovenant:
        'Daniel 7’s "one like a son of man" receiving an everlasting kingdom becomes Jesus’ favorite self-designation and anchors Revelation (Principles 8, 11, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Daniel 1–12.',
    },
    sections: [
      {
        upToChapter: 6,
        prose:
          'Dragged from Jerusalem as gifted youths into Nebuchadnezzar’s palace academy, Daniel and his three companions refused royal delicacies to honor Israel’s covenant, receiving wisdom to interpret dreams of a towering statue shattered by an uncarved stone. Whether emerging unsinged beside a fourth figure inside a blazing furnace, watching arrogant kings humbled into madness, or praying beside open windows toward Jerusalem inside a lion’s den, faithful endurance outlasted every empire.',
      },
      {
        upToChapter: 12,
        prose:
          'Shifting from palace halls to night visions, Daniel beheld ferocious beasts rising from the chaotic sea until the Ancient of Days took his throne and handed an everlasting kingdom to one like a son of man riding the clouds. Across visions of rams, goats, seventy weeks, and fierce persecution, heavenly messengers assured Daniel that wise witnesses would shine like stars at the resurrection.',
      },
    ],
  },
  {
    id: 'hosea',
    name: 'Hosea',
    testament: 'Old Testament',
    chapters: 14,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Prophetic Covenant Poetry',
    covenantContext: 'Steadfast Love vs. Idolatry',
    principleIds: [2, 3, 4, 9, 10],
    notes: {
      ancientWorldAndSetting:
        'Northern Israel’s final prosperous-yet-corrupt decades before 722 BCE Assyrian collapse, marked by Baal fertility cults (Principles 1, 4).',
      genreAndIntent:
        'Hosea’s own broken marriage embodies God’s wounded yet relentlessly pursuing covenant love (Principles 3, 6).',
      languagesAndDevices:
        'Rich Hebrew wordplay on children’s names ("Not My People" reversed to "My People") and key term chesed ("steadfast love," 6:6) (Principles 2, 10).',
      canonicalAndCovenant:
        'Quoted by Jesus ("I desire mercy, not sacrifice") and Paul regarding Gentile and Jewish inclusion (Principles 8, 12).',
      textualAndTranslation:
        'Sample continuous prose covering Hosea 1–14.',
    },
    sections: [
      {
        upToChapter: 14,
        prose:
          'Commanded to marry unfaithful Gomer and later redeem her back with silver and barley, northern prophet Hosea lived out God’s own heartbreak over an Israel chasing Baal and foreign alliances. Yet even as judgment loomed like a lion, divine tenderness recoiled—"How can I give you up, Ephraim?"—promising to heal their waywardness like dew upon blossoms and transform a valley of trouble into a door of hope.',
      },
    ],
  },
  {
    id: 'joel',
    name: 'Joel',
    testament: 'Old Testament',
    chapters: 3,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Prophetic Liturgy & Eschatology',
    covenantContext: 'Day of the Lord & Outpoured Spirit',
    principleIds: [3, 11, 12, 15],
    notes: {
      ancientWorldAndSetting:
        'A devastating locust swarm stripping Judah’s grain and vineyards becomes a call to national repentance (Principle 1).',
      genreAndIntent:
        'Liturgical lament turning into eschatological promise of restoration and Spirit-empowerment (Principles 3, 6).',
      languagesAndDevices:
        'Memorable call to "rend your hearts and not your clothing" alongside vivid Day of the Lord imagery (Principle 10).',
      canonicalAndCovenant:
        'Peter quotes Joel 2:28–32 directly at Pentecost to explain the outpouring of the Spirit on sons, daughters, and all flesh (Principles 8, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Joel 1–3.',
    },
    sections: [
      {
        upToChapter: 3,
        prose:
          'As waves of locusts stripped vine and fig tree bare, cutting off daily grain offerings, Joel summoned priests and elders to rend their hearts rather than their garments and blow the trumpet for solemn fasting. Answering their cry, the Lord promised to restore the years the locusts had eaten and pour out his Spirit on all flesh—sons and daughters prophesying, old dreaming dreams, and everyone calling on his name saved.',
      },
    ],
  },
  {
    id: 'amos',
    name: 'Amos',
    testament: 'Old Testament',
    chapters: 9,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Covenant Lawsuit Prophecy',
    covenantContext: 'Social Justice & Covenant Accountability',
    principleIds: [1, 4, 5, 10, 17],
    notes: {
      ancientWorldAndSetting:
        'Judean shepherd sent north to Jeroboam II’s wealthy capital Bethel where ivory beds masked crushing exploitation of peasants (Principles 1, 4, 5).',
      genreAndIntent:
        'Piercing prophetic indictment smashing the illusion that lavish temple ritual excuses economic oppression (Principles 6, 17).',
      languagesAndDevices:
        'Rhetorical trap ("For three transgressions... and for four") targeting neighbors first before springing straight onto Israel (Principle 13).',
      canonicalAndCovenant:
        'James quotes Amos 9:11–12 at the Jerusalem Council to validate Gentile inclusion under David’s restored tent (Principles 8, 12).',
      textualAndTranslation:
        'Sample continuous prose covering Amos 1–9.',
    },
    sections: [
      {
        upToChapter: 9,
        prose:
          'Called away from tending sycamore trees and flocks in Tekoa, Amos walked north to prosperous Bethel—first indicting surrounding nations for war crimes before turning the plumb line directly onto Israel’s own oppression of the poor for a pair of sandals. Rejecting solemn songs and fat offerings while courts stayed crooked, God demanded that justice roll down like waters, yet ended with a promise to rebuild David’s fallen booth.',
      },
    ],
  },
  {
    id: 'obadiah',
    name: 'Obadiah',
    testament: 'Old Testament',
    chapters: 1,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Prophetic Oracle Against Nations',
    covenantContext: 'Brotherly Accountability & Kingdom',
    principleIds: [4, 6, 14],
    notes: {
      ancientWorldAndSetting:
        'Rebukes Edom (Esau’s descendants) in rocky Petra-like cliffs for gloating and looting when Babylon sacked Jerusalem (Principle 4).',
      genreAndIntent:
        'Shortest Old Testament book declaring that national arrogance and betrayal of suffering kin face divine reversal (Principle 6).',
      languagesAndDevices:
        'Lex talionis poetic justice: "As you have done, it shall be done to you" (Principle 10).',
      canonicalAndCovenant:
        'Closes with the hallmark declaration: "And the kingdom shall be the Lord’s" (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Obadiah 1.',
    },
    sections: [
      {
        upToChapter: 1,
        prose:
          'Perched securely among high red-rock clefts, Edom had gloated and blocked escape routes on the dark day strangers plundered their cousin Judah. Obadiah announced that no fortress sits beyond heaven’s reach: as Edom had treated fleeing brothers, nations would soon measure back to them, until Mount Zion stood restored and the kingdom belonged wholly to the Lord.',
      },
    ],
  },
  {
    id: 'jonah',
    name: 'Jonah',
    testament: 'Old Testament',
    chapters: 4,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Prophetic Satire & Parable Narrative',
    covenantContext: 'God’s Mercy to All Nations',
    principleIds: [3, 5, 6, 13, 18],
    notes: {
      ancientWorldAndSetting:
        'Assyrian imperial capital Nineveh was Israel’s brutal nemesis, explaining Jonah’s furious reluctance to see them spared (Principles 1, 4).',
      genreAndIntent:
        'A narrative about a prophet rather than a collection of his sermons—exposing narrow nationalism against God’s vast compassion (Principles 3, 6).',
      languagesAndDevices:
        'Symmetrical structure: fleeing toward Tarshish, pagan sailors praying more devoutly than the prophet, and an abrupt open-ended closing question (Principle 13).',
      canonicalAndCovenant:
        'Jesus points to the "sign of Jonah" and Nineveh’s repentance to challenge hard-hearted religious insiders (Principles 8, 12).',
      textualAndTranslation:
        'Sample continuous prose covering Jonah 1–4.',
    },
    sections: [
      {
        upToChapter: 4,
        prose:
          'Sent east to warn brutal Nineveh, Jonah promptly boarded a ship west toward Tarshish—only for a violent storm, terrified Phoenician sailors, and a great fish’s belly to turn him back toward God’s merciful call. After one reluctant five-word Hebrew sermon sparked sackcloth repentance from king down to cattle, Jonah fumed beneath a withered vine, forcing God’s closing question upon every reader: should the Creator not care about a great city of helpless souls?',
      },
    ],
  },
  {
    id: 'micah',
    name: 'Micah',
    testament: 'Old Testament',
    chapters: 7,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Covenant Lawsuit & Messianic Hope',
    covenantContext: 'Davidic Ruler from Bethlehem',
    principleIds: [4, 5, 10, 12, 14],
    notes: {
      ancientWorldAndSetting:
        'Rural Judean villager from Moresheth defending small farmers displaced by Jerusalem’s land-grabbing elites during Assyrian invasion (Principles 1, 4).',
      genreAndIntent:
        'Alternates cycles of sharp social judgment with soaring promises of peace and pardon (Principles 3, 6).',
      languagesAndDevices:
        'Famous courtroom triad in 6:8 ("do justice, love kindness, walk humbly with your God") and wordplay on God’s name in 7:18 ("Who is a God like you?") (Principles 2, 10).',
      canonicalAndCovenant:
        'Pinpoints tiny Bethlehem Ephrathah as the birthplace of Israel’s shepherd-ruler (5:2), cited directly in Matthew 2 (Principles 8, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Micah 1–7.',
    },
    sections: [
      {
        upToChapter: 7,
        prose:
          'Writing from Judean hill villages, Micah rebuked rulers who skinned the poor alive and bribed priests for reassuring sermons, warning that Zion itself would be plowed like a field. Yet out of humble Bethlehem would arise a shepherd-king standing in the Lord’s strength to bring peace to earth’s ends. Answering what offerings truly please heaven, Micah summed up all covenant life—act justly, love mercy, walk humbly with God—confident that he hurls every sin into ocean depths.',
      },
    ],
  },
  {
    id: 'nahum',
    name: 'Nahum',
    testament: 'Old Testament',
    chapters: 3,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Prophetic Lyric on Empire’s Fall',
    covenantContext: 'God’s Justice Against Oppression',
    principleIds: [3, 4, 6, 18],
    notes: {
      ancientWorldAndSetting:
        'Celebrates the impending 612 BCE collapse of ruthless Nineveh, capital of the Assyrian war machine (Principle 4).',
      genreAndIntent:
        'Intense poetic vision comforting oppressed nations with the truth that no violent empire outlasts God’s patience (Principles 3, 6).',
      languagesAndDevices:
        'Opens with a partial acrostic hymn of God’s slow-to-anger majesty before vivid chariot-battle poetry (Principles 2, 13).',
      canonicalAndCovenant:
        'Read alongside Jonah, Nahum proves God’s patience with Nineveh does not mean indifference to renewed cruelty (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Nahum 1–3.',
    },
    sections: [
      {
        upToChapter: 3,
        prose:
          'Though slow to anger and a safe refuge in times of distress, the Lord never clears unrepentant cruelty forever. Nahum watches crimson shields and flashing chariots surge through Nineveh’s flooded river gates until the bloody city that terrorized nations falls silent—announcing good news of peace upon Judah’s mountains.',
      },
    ],
  },
  {
    id: 'habakkuk',
    name: 'Habakkuk',
    testament: 'Old Testament',
    chapters: 3,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Prophetic Dialogue & Prayer Song',
    covenantContext: 'Faithfulness Amid Crisis',
    principleIds: [3, 4, 6, 12],
    notes: {
      ancientWorldAndSetting:
        'Watchman on Judah’s ramparts watching violent Babylon rise to swallow weaker nations just before exile (Principle 4).',
      genreAndIntent:
        'Dialogue between a perplexed believer and God, rather than sermons to Israel—moving from protest to trembling worship (Principles 3, 6).',
      languagesAndDevices:
        '2:4 ("the righteous live by their faithfulness") becomes a foundational thesis of the New Testament (Principles 2, 10).',
      canonicalAndCovenant:
        'Quoted in Romans 1:17, Galatians 3:11, and Hebrews 10:38 to define enduring faith (Principles 8, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Habakkuk 1–3.',
    },
    sections: [
      {
        upToChapter: 3,
        prose:
          'Crying out against unpunished violence in Judah, Habakkuk was stunned when God answered that ruthless Babylon would serve as his rod of discipline. Climbing his watchtower for a second reply, the prophet heard that imperial pride bloats to ruin while the righteous live by steady faithfulness. His book closes in triumphant trust: though fig trees bear no blossoms and stalls stand empty, he will still rejoice in the God of his salvation.',
      },
    ],
  },
  {
    id: 'zephaniah',
    name: 'Zephaniah',
    testament: 'Old Testament',
    chapters: 3,
    era: 'Divided Kingdom, Prophets & Exile',
    genre: 'Prophetic Day-of-the-Lord Oracle',
    covenantContext: 'Purification & Singing Joy',
    principleIds: [4, 8, 11, 14],
    notes: {
      ancientWorldAndSetting:
        'Early years of Josiah’s reign confronting syncretistic astral worship and complacency in Jerusalem (Principle 4).',
      genreAndIntent:
        'Sweeping cosmic judgment that narrows toward a humble remnant redeemed in joy (Principles 3, 6).',
      languagesAndDevices:
        'Reverses Genesis’s creation order in judgment (1:2–3) before ending in pure speech and divine singing over Zion (3:17) (Principles 12, 13).',
      canonicalAndCovenant:
        'Links the Day of the Lord’s cleansing fire to the promise of purified lips calling upon the Lord together across nations (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Zephaniah 1–3.',
    },
    sections: [
      {
        upToChapter: 3,
        prose:
          'Warning complacency that assumed the Lord neither does good nor harm, Zephaniah announced a searching Day of the Lord sweeping across idol altars and surrounding powers. Yet judgment aims at purification: God leaves a humble, truthful people sheltered in Zion, silencing fear because the Mighty Warrior himself rejoices over them with loud singing.',
      },
    ],
  },
  {
    id: 'haggai',
    name: 'Haggai',
    testament: 'Old Testament',
    chapters: 2,
    era: 'Return, Restoration & Waiting',
    genre: 'Dated Post-Exilic Oracles',
    covenantContext: 'Second Temple Encouragement',
    principleIds: [4, 5, 9, 14],
    notes: {
      ancientWorldAndSetting:
        'Precisely dated to 520 BCE under Persian King Darius, as discouraged returnees prioritized paneled houses over the ruined temple (Principle 4).',
      genreAndIntent:
        'Four dated prophetic nudges stirring weary builders with the presence of God’s Spirit (Principles 5, 6).',
      languagesAndDevices:
        'Repeated command "Consider your ways" paired with "Take courage... for I am with you" (Principle 10).',
      canonicalAndCovenant:
        'Quotes Haggai 2:6 in Hebrews 12 ("Once more I will shake heaven and earth") regarding an unshakable kingdom (Principles 8, 12).',
      textualAndTranslation:
        'Sample continuous prose covering Haggai 1–2.',
    },
    sections: [
      {
        upToChapter: 2,
        prose:
          'Sixteen years after returning from Babylon, drought and poor harvests plagued families building fine homes while God’s house still lay in rubble. Haggai urged Governor Zerubbabel and High Priest Joshua to take courage and climb the hills for timber, reminding elders weeping over modest stones that God’s Spirit stood among them and the latter glory of his house would overflow with peace.',
      },
    ],
  },
  {
    id: 'zechariah',
    name: 'Zechariah',
    testament: 'Old Testament',
    chapters: 14,
    era: 'Return, Restoration & Waiting',
    genre: 'Night Visions & Messianic Prophecy',
    covenantContext: 'Restoration, Shepherd-King & Cleansing Fountain',
    principleIds: [3, 4, 11, 12, 14, 15],
    notes: {
      ancientWorldAndSetting:
        'Contemporary with Haggai (520 BCE) in Persian Yehud, followed by later visions of Greek-era turbulence (Principle 4).',
      genreAndIntent:
        'Eight apocalyptic night visions followed by royal-messianic poetry encouraging small beginnings (Principles 3, 6, 11).',
      languagesAndDevices:
        'Symbolic lampstands, flying scrolls, and measuring lines give way to the famous dictum: "Not by might, nor by power, but by my Spirit" (Principles 10, 11).',
      canonicalAndCovenant:
        'Richly cited in Passion Week and Revelation: donkey-riding king (9:9), thirty pieces of silver (11:12), pierced one (12:10), and struck shepherd (13:7) (Principles 8, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Zechariah 1–14.',
    },
    sections: [
      {
        upToChapter: 8,
        prose:
          'Through eight vivid night visions—angelic horsemen patrolling a quiet earth, a surveyor told Jerusalem needs no walls because God himself is a ring of fire around her, and filthy High Priest Joshua clothed in clean robes—Zechariah urged builders never to despise small beginnings. Rebuilding would succeed not by imperial might or human muscle, but by God’s Spirit, until aged elders and playing children filled peaceful streets.',
      },
      {
        upToChapter: 14,
        prose:
          'Looking further across coming centuries of upheaval, Zechariah pictured a righteous, humble king riding into Jerusalem upon a donkey’s colt to speak peace to the nations. Through images of a struck shepherd, thirty silver coins cast aside, and a mourning household looking upon the one they pierced, a fountain opened to cleanse sin until living waters flowed east and west and every pot in Jerusalem bore holiness to the Lord.',
      },
    ],
  },
  {
    id: 'malachi',
    name: 'Malachi',
    testament: 'Old Testament',
    chapters: 4,
    era: 'Return, Restoration & Waiting',
    genre: 'Prophetic Disputation Dialogues',
    covenantContext: 'Awaiting the Messenger of the Covenant',
    principleIds: [1, 5, 6, 12, 14],
    notes: {
      ancientWorldAndSetting:
        'Post-exilic disillusionment in fifth-century BCE Jerusalem when promised grandeur seemed delayed and worship grew cynical (Principles 1, 4, 5).',
      genreAndIntent:
        'Six sharp question-and-answer disputations confronting bored priests and faithless marriages (Principles 3, 6).',
      languagesAndDevices:
        'Structured around audience objections ("How have you loved us?" / "How have we despised your name?") (Principle 13).',
      canonicalAndCovenant:
        'Closes the Protestant Old Testament with the promise of Elijah preparing the Lord’s way—directly fulfilled in John the Baptist (Principles 8, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Malachi 1–4.',
    },
    sections: [
      {
        upToChapter: 4,
        prose:
          'When weary worshipers brought blind animals to the altar, divorced faithful spouses, and muttered that serving God brought no profit, Malachi challenged their cynicism with God’s unfailing love. Though a refining messenger of the covenant would arrive suddenly like fuller’s soap, a scroll of remembrance recorded every faithful conversation, promising that for those revering his name the sun of righteousness would rise with healing in its wings after Elijah’s return.',
      },
    ],
  },
  {
    id: 'matthew',
    name: 'Matthew',
    testament: 'New Testament',
    chapters: 28,
    era: 'Gospels & the Kingdom of God',
    genre: 'Gospel Narrative & Five Discourses',
    covenantContext: 'Jesus as Promised King & New Moses',
    principleIds: [1, 3, 5, 8, 12, 13, 15],
    notes: {
      ancientWorldAndSetting:
        'First-century Jewish-Christian community grappling with Pharisaic leadership, Torah fulfillment, and mission to all nations (Principles 1, 4, 5).',
      genreAndIntent:
        'Structured deliberately around five major teaching discourses (mirroring the five books of Moses) framed by birth and resurrection (Principles 3, 6, 13).',
      languagesAndDevices:
        'Inclusio of "God with us" (Immanuel in 1:23 and "I am with you always" in 28:20) and repeated "fulfillment" citations (Principles 10, 12, 13).',
      canonicalAndCovenant:
        'Demonstrates how Jesus fulfills Abraham’s blessing, David’s throne, and Sinai’s deeper righteousness (Principles 8, 9, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Matthew 1–28.',
    },
    sections: [
      {
        upToChapter: 10,
        prose:
          'Opening with a royal genealogy stretching from Abraham and David through exile to Mary’s child, Matthew presents Jesus as Immanuel—God with us—visited by eastern magi, shielded in Egypt, baptized in the Jordan, and victorious over wilderness temptation. Ascending a Galilean hillside, he unveiled the Beatitudes and deeper righteousness of the kingdom before healing lepers, calming storms, and sending twelve apostles out as sheep among wolves.',
      },
      {
        upToChapter: 20,
        prose:
          'Teaching beside the sea in parables of sower, mustard seed, yeast, and buried treasure, Jesus revealed a quiet kingdom growing until harvest. As opposition sharpened, Peter confessed him the Messiah on Caesarea’s road—only to hear that this Christ must suffer, be raised, and teach followers that greatness means becoming a servant, welcoming children, and forgiving seventy-seven times.',
      },
      {
        upToChapter: 28,
        prose:
          'Entering Jerusalem upon a donkey amid children’s hosannas, Jesus cleansed temple courts, exposed hypocritical legalism, and wept over the city while foretelling stone falling from stone. Sharing Passover bread as his covenant body, he endured Gethsemane’s solitude, Pilate’s sentence, and Golgotha’s darkness until the temple curtain tore. Meeting women in morning joy outside an empty tomb, the risen Lord claimed all authority in heaven and earth to disciple every nation.',
      },
    ],
  },
  {
    id: 'mark',
    name: 'Mark',
    testament: 'New Testament',
    chapters: 16,
    era: 'Gospels & the Kingdom of God',
    genre: 'Fast-Paced Gospel Narrative',
    covenantContext: 'Crucified Messiah & Servant Ransom',
    principleIds: [3, 5, 6, 13, 20],
    notes: {
      ancientWorldAndSetting:
        'Likely written for pressured Roman believers facing Neronian hostility, highlighting courage under suffering (Principles 4, 5).',
      genreAndIntent:
        'Urgent eyewitness biography pivoting sharply at chapter 8 from Galilean power toward Jerusalem’s cross (Principles 3, 6).',
      languagesAndDevices:
        'Characteristic "immediately" pacing, "Markan sandwiches" (interleaved stories), and dramatic irony where demons and a Roman centurion recognize Jesus before disciples grasp him (Principles 2, 13).',
      canonicalAndCovenant:
        'Frames Isaiah 40’s New Exodus at its opening line and defines kingship as giving life as a ransom for many (10:45) (Principles 8, 12, 14).',
      textualAndTranslation:
        'Note NRSVue textual brackets around Mark 16:9–20 based on the earliest Greek manuscripts ending at 16:8 (Principle 20).',
    },
    sections: [
      {
        upToChapter: 8,
        prose:
          'Beginning abruptly with Isaiah’s wilderness voice, Mark sweeps readers breathlessly into Galilee as Jesus announces God’s near kingdom, calls fishermen away from nets, silences unclean spirits, heals a paralyzed man lowered through roof tiles, and feeds five thousand on green grass. Even as storms obey him, hard-hearted authorities plot against him until blind sight restored in stages prepares disciples for Caesarea Philippi.',
      },
      {
        upToChapter: 16,
        prose:
          'From Peter’s confession onward, Jesus spoke plainly three times of betrayal, death, and third-day rising while clueless disciples argued over high seats—prompting the Son of Man’s declaration that he came not to be served but to serve and give his life as a ransom for many. Entering Jerusalem to curse barren fig leaves and keep silent before mockers, Jesus breathed his last beneath noon darkness, drawing a Roman centurion’s awed confession before women found the stone rolled away.',
      },
    ],
  },
  {
    id: 'luke',
    name: 'Luke',
    testament: 'New Testament',
    chapters: 24,
    era: 'Gospels & the Kingdom of God',
    genre: 'Ordered Historical Gospel',
    covenantContext: 'Jubilee Liberation & Gentile Inclusion',
    principleIds: [1, 3, 5, 6, 12, 14],
    notes: {
      ancientWorldAndSetting:
        'Dedicated to Greco-Roman patron Theophilus with careful Mediterranean political synchronisms (Augustus, Quirinius, Tiberius, Pilate) (Principles 1, 4, 5).',
      genreAndIntent:
        'Part one of Luke-Acts, emphasizing table fellowship, prayer, the Spirit, women disciples, and good news to outsiders (Principles 3, 6, 7).',
      languagesAndDevices:
        'Polished Greek prologue followed by Septuagint-flavored infancy hymns and the long Travel Narrative (9:51–19:27) (Principles 2, 13).',
      canonicalAndCovenant:
        'Programmatic Nazareth reading of Isaiah 61 (4:18–19) frames Jesus’ ministry as Jubilee release reaching from Israel to the ends of the earth (Principles 8, 9, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Luke 1–24.',
    },
    sections: [
      {
        upToChapter: 9,
        prose:
          'Investigating eyewitness testimony from the start, Luke opens in temple courts and humble Nazarene homes where Mary sang of God lifting the lowly and angels proclaimed peace to night-watch shepherds. Anointed by the Spirit, Jesus unrolled Isaiah’s scroll in Nazareth to announce good news for the poor and release for captives—healing Roman soldiers’ servants, raising a widow’s only son at Nain, and pronouncing blessings upon the hungry and weeping.',
      },
      {
        upToChapter: 19,
        prose:
          'Setting his face resolutely toward Jerusalem, Jesus reshaped table hospitality and neighborliness through unforgettable parables found nowhere else: a Samaritan binding a beaten stranger’s wounds, a shepherd hunting one lost sheep, a father sprinting down the road to embrace a ragged prodigal, and a despised tax collector beating his chest in mercy before Zacchaeus climbed down a sycamore tree to repay fourfold.',
      },
      {
        upToChapter: 24,
        prose:
          'Praying forgiveness even over the soldiers hammering nails at Calvary and welcoming a dying criminal into paradise that very day, Jesus breathed his spirit into his Father’s hands. On resurrection afternoon, the risen Lord walked unrecognized beside two heartbroken travelers toward Emmaus, opening Moses and all the prophets until their burning hearts knew him in the breaking of bread.',
      },
    ],
  },
  {
    id: 'john',
    name: 'John',
    testament: 'New Testament',
    chapters: 21,
    era: 'Gospels & the Kingdom of God',
    genre: 'Theological Gospel & Sign Narrative',
    covenantContext: 'Word Made Flesh & Eternal Life',
    principleIds: [2, 3, 6, 11, 12, 14],
    notes: {
      ancientWorldAndSetting:
        'Deeply rooted in Judean temple festivals (Passover, Tabernacles, Dedication) and post-70 CE synagogue debates (Principles 1, 4, 5).',
      genreAndIntent:
        'Seven selected "signs" paired with long discourses written explicitly "so that you may come to believe" and have life (20:31) (Principles 3, 6).',
      languagesAndDevices:
        'Layered double-meanings ("born from above/again," "lifted up"), light-darkness symbolism, and seven "I AM" declarations echoing Exodus 3:14 (Principles 2, 11, 12).',
      canonicalAndCovenant:
        'Revisits Genesis 1:1 ("In the beginning was the Word") and Exodus’s tabernacle ("pitched his tent among us," 1:14) (Principles 8, 9, 14).',
      textualAndTranslation:
        'Sample continuous prose covering John 1–21.',
    },
    sections: [
      {
        upToChapter: 12,
        prose:
          'Echoing creation’s dawn, John announces that the eternal Word became fragile flesh and pitched his tent among us full of grace and truth. Turning stone jars into wedding wine at Cana, speaking of new birth by night to Nicodemus, offering living water to a Samaritan woman at noon, multiplying bread, giving sight to a man born blind, and weeping beside Bethany’s tomb before calling dead Lazarus forth, Jesus revealed himself as Bread, Light, Good Shepherd, and Resurrection.',
      },
      {
        upToChapter: 21,
        prose:
          'Knowing his hour had arrived, Jesus knelt with basin and towel to wash dusty disciples’ feet, commanding mutual love and promising the Advocate Spirit as the true vine’s branches abode in him. On the cross he cried "It is finished" before Mary Magdalene heard her name in a morning garden, doubting Thomas touched scarred hands, and Peter received threefold restoration beside charcoal embers on Galilee’s shore.',
      },
    ],
  },
  {
    id: 'acts',
    name: 'Acts',
    testament: 'New Testament',
    chapters: 28,
    era: 'Acts & Apostolic Epistles',
    genre: 'Early Church Narrative History',
    covenantContext: 'Spirit-Led Witness to the Ends of the Earth',
    principleIds: [1, 4, 6, 7, 12],
    notes: {
      ancientWorldAndSetting:
        'Traces the movement across Judea, Samaria, Syrian Antioch, Aegean civic courts, and Roman sea lanes between 30 and 62 CE (Principles 1, 4).',
      genreAndIntent:
        'Volume two of Luke’s history proving the gospel advances unstoppably from Jerusalem to Rome without sedition (Principles 3, 6, 7).',
      languagesAndDevices:
        'Structured programmatically by Acts 1:8’s geographic ripples and recurring "summary progress notes" ("the word of God continued to spread") (Principles 10, 13).',
      canonicalAndCovenant:
        'Shows the Mosaic boundary markers opening at the Jerusalem Council (ch. 15) as Gentiles enter Israel’s Messiah without circumcision (Principles 8, 9, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Acts 1–28.',
    },
    sections: [
      {
        upToChapter: 14,
        prose:
          'Promising Spirit power before ascending, the risen Jesus left apostles praying in Jerusalem until Pentecost’s rushing wind and tongues of fire launched bold witness across the city. Through Peter and John’s courage, Stephen’s martyrdom, Philip’s desert baptism of an Ethiopian treasurer, Saul’s blinding encounter on Damascus’s road, and Peter’s rooftop vision welcoming Roman centurion Cornelius, boundaries dissolved until Antioch first called believers Christians and sent Barnabas and Paul outward.',
      },
      {
        upToChapter: 28,
        prose:
          'After Jerusalem’s council affirmed grace for Gentile believers alike, Paul carried the message across Philippi’s prison songs, Athens’s Areopagus altars, and Corinthian workshops—defending his hope before governors, kings, and a howling Adriatic shipwreck until arriving at Rome, where even chained under house arrest he welcomed visitors daily and proclaimed God’s kingdom unhindered.',
      },
    ],
  },
  {
    id: 'romans',
    name: 'Romans',
    testament: 'New Testament',
    chapters: 16,
    era: 'Acts & Apostolic Epistles',
    genre: 'Theological Epistle',
    covenantContext: 'Justification, Spirit & Jew-Gentile Unity',
    principleIds: [2, 3, 5, 7, 9, 12, 15],
    notes: {
      ancientWorldAndSetting:
        'Written from Corinth (~57 CE) to divided Jewish and Gentile house churches in Rome after Claudius’s expulsion edict lifted (Principles 1, 4, 5).',
      genreAndIntent:
        'Sustained diatribe and covenant theology rallying Rome to mutual welcome and partnership for Paul’s planned mission to Spain (Principles 3, 6, 7).',
      languagesAndDevices:
        'Tight logical chain ("Therefore," "For," "By no means!") linking chapters 1–11 directly to chapters 12–16’s practical ethics (Principles 2, 7, 10).',
      canonicalAndCovenant:
        'Draws heavily on Genesis 15 (Abraham’s faith), Habakkuk 2:4, Psalms, and Isaiah to explain how God keeps faith with Israel while grafting in the nations (Principles 8, 9, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Romans 1–16.',
    },
    sections: [
      {
        upToChapter: 8,
        prose:
          'Unashamed of a gospel revealing God’s righteousness through faith, Paul demonstrated that Gentile idolatry and Jewish Torah-pride alike stand short of God’s glory—yet justification comes freely through Christ’s faithful sacrifice, just as Abraham trusted God’s promise beforehand. Reconciled into peace, dying with Christ in baptism, and freed from condemnation, believers cry "Abba, Father" by the Spirit while groaning creation awaits liberation where nothing can separate them from God’s love.',
      },
      {
        upToChapter: 16,
        prose:
          'Agonizing over his own kin’s stumbling, Paul traced God’s mysterious mercy grafting wild Gentile branches into Israel’s olive tree until all Israel meets compassion. Urging readers therefore to offer everyday bodies as living sacrifices, forgive enemies, honor conscientious differences over food and holy days, and greet men and women coworkers like Phoebe and Priscilla by name, Paul sealed Rome in united praise.',
      },
    ],
  },
  {
    id: '1-corinthians',
    name: '1 Corinthians',
    testament: 'New Testament',
    chapters: 16,
    era: 'Acts & Apostolic Epistles',
    genre: 'Pastoral Corrective Epistle',
    covenantContext: 'Cross-Shaped Church & Resurrection Body',
    principleIds: [1, 5, 6, 10, 17],
    notes: {
      ancientWorldAndSetting:
        'Bustling Greco-Roman port city obsessed with rhetorical celebrity, temple meat guilds, lawsuits, and social status at banquets (Principles 1, 4, 5).',
      genreAndIntent:
        'Responds chapter by chapter to Chloe’s reports and a letter of church questions, applying Christ’s cross to every ethical fracture (Principles 3, 6, 17).',
      languagesAndDevices:
        'Poetic centerpiece of chapter 13 defines agape love not as sentiment, but as the indispensable pulse of all spiritual gifts (Principles 10, 13).',
      canonicalAndCovenant:
        '1 Corinthians 15 preserves the earliest eyewitness creed of Christ’s resurrection and anchors future bodily renewal in creation’s Creator (Principles 8, 12, 15).',
      textualAndTranslation:
        'Sample continuous prose covering 1 Corinthians 1–16.',
    },
    sections: [
      {
        upToChapter: 16,
        prose:
          'Writing to a gifted yet status-obsessed congregation splintered behind rival teachers, Paul anchored unity in the foolishness of a crucified Messiah. Addressing lawsuits, sexual ethics, conscience over temple meat, and wealthy members shaming poor neighbors at the Lord’s Supper, he pictured the church as one interdependent body whose gifts mean nothing without patient, self-giving love—crowning his letter with the ringing certainty of Christ’s bodily resurrection swallowing death in victory.',
      },
    ],
  },
  {
    id: '2-corinthians',
    name: '2 Corinthians',
    testament: 'New Testament',
    chapters: 13,
    era: 'Acts & Apostolic Epistles',
    genre: 'Personal & Reconciliatory Epistle',
    covenantContext: 'New Covenant Ministry & Weakness',
    principleIds: [4, 5, 6, 9, 10],
    notes: {
      ancientWorldAndSetting:
        'Strained relationship with Corinth after "super-apostles" mocked Paul’s unimpressive speaking presence and physical scars (Principles 4, 5).',
      genreAndIntent:
        'Most emotionally candid of Paul’s letters, defending cruciform weakness against triumphalist charisma (Principles 3, 6).',
      languagesAndDevices:
        'Contrasts fading Sinai stone glory with Spirit-written New Covenant transformation (ch. 3) and treasure carried in fragile clay jars (ch. 4) (Principles 9, 10).',
      canonicalAndCovenant:
        'Articulates the ministry of reconciliation ("in Christ God was reconciling the world to himself," 5:19) (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering 2 Corinthians 1–13.',
    },
    sections: [
      {
        upToChapter: 13,
        prose:
          'Praising the God of all comfort who sustained him through mortal despair in Asia, Paul opened wide his heart to mend strained trust with Corinth. Comparing New Covenant Spirit-ministry to fragile clay pots holding blazing light, he urged generous giving for Jerusalem’s famine-stricken poor—for Christ became poor to enrich many—before boasting solely in shipwrecks, beatings, and a thorn where divine grace proved completely sufficient in weakness.',
      },
    ],
  },
  {
    id: 'galatians',
    name: 'Galatians',
    testament: 'New Testament',
    chapters: 6,
    era: 'Acts & Apostolic Epistles',
    genre: 'Polemical Pastoral Epistle',
    covenantContext: 'Freedom from Torah Boundary Works',
    principleIds: [3, 5, 6, 9, 15],
    notes: {
      ancientWorldAndSetting:
        'Central Anatolian Gentile churches pressured by agitators insisting Gentile converts undergo circumcision to become Abraham’s true children (Principles 1, 4, 5).',
      genreAndIntent:
        'Urgent, fiery defense of justification by faith in Christ alone without skipping straight to license (Principles 3, 6).',
      languagesAndDevices:
        'Stark contrasts between flesh and Spirit, slavery and adoption, culminating in "neither Jew nor Greek... all one in Christ Jesus" (Principles 2, 10).',
      canonicalAndCovenant:
        'Traces Abraham’s promise ahead of Sinai’s temporary guardian law so Gentiles inherit full adoption and bear the Spirit’s fruit (Principles 8, 9, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Galatians 1–6.',
    },
    sections: [
      {
        upToChapter: 6,
        prose:
          'Astonished that Galatian believers were deserting grace for a counterfeit gospel requiring Gentile circumcision, Paul defended his apostolic call and recalled confronting even Peter when table fellowship fractured. Proving from Genesis that Abraham received righteousness by trusting God centuries before Sinai’s law acted as temporary guardian, Paul proclaimed full freedom in Christ—not for selfish indulgence, but to bear the Spirit’s gentle fruit of love, joy, and peace.',
      },
    ],
  },
  {
    id: 'ephesians',
    name: 'Ephesians',
    testament: 'New Testament',
    chapters: 6,
    era: 'Acts & Apostolic Epistles',
    genre: 'Circular Prison Epistle',
    covenantContext: 'One New Humanity in Christ',
    principleIds: [7, 8, 10, 14, 18],
    notes: {
      ancientWorldAndSetting:
        'Written from imprisonment to churches in Roman Asia surrounded by civic fear of cosmic spirits and Artemis devotion (Principles 1, 4, 18).',
      genreAndIntent:
        'Symmetrical structure: three chapters of cosmic praise and unity followed by three chapters of grounded household walk (Principles 3, 6, 7).',
      languagesAndDevices:
        'Long sweeping opening eulogy (1:3–14, one single sentence in Greek!) celebrating unity summed up in Christ (Principles 2, 7).',
      canonicalAndCovenant:
        'Draws Isaiah’s armor imagery (ch. 6) and temple imagery (ch. 2) to portray reconciled Jews and Gentiles as God’s single dwelling (Principles 8, 12, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Ephesians 1–6.',
    },
    sections: [
      {
        upToChapter: 6,
        prose:
          'Bursting into an unbroken hymn of blessing from prison, Paul celebrates God’s cosmic plan to gather all things in heaven and earth under Christ. Dead in sin yet raised solely by grace, former outsiders are brought near by Christ’s blood—shattering the dividing wall of hostility between Jew and Gentile into one living temple. Urging readers therefore to walk in humility, truthful speech, mutual household care, and Isaiah’s armor of peace, he anchors courage against unseen powers.',
      },
    ],
  },
  {
    id: 'philippians',
    name: 'Philippians',
    testament: 'New Testament',
    chapters: 4,
    era: 'Acts & Apostolic Epistles',
    genre: 'Friendship & Encouragement Epistle',
    covenantContext: 'Mind of the Crucified & Exalted Lord',
    principleIds: [1, 4, 5, 13],
    notes: {
      ancientWorldAndSetting:
        'Roman veteran colony of Philippi proud of civic citizenship, contrasted subtly with "our citizenship is in heaven" (3:20) (Principles 1, 4).',
      genreAndIntent:
        'Warm thank-you letter from prison overflowing with joy while urging Euodia, Syntyche, and the whole church toward humble harmony (Principles 3, 6).',
      languagesAndDevices:
        'Ancient Christ-hymn in 2:6–11 traces a U-shaped descent from divine equality to slave’s cross before supreme exaltation (Principles 2, 13).',
      canonicalAndCovenant:
        'Echoes Isaiah 45:23 ("every knee shall bow") around Jesus’ cosmic Lordship as the pattern for Christian humility (Principles 8, 12).',
      textualAndTranslation:
        'Sample continuous prose covering Philippians 1–4.',
    },
    sections: [
      {
        upToChapter: 4,
        prose:
          'Remembering the Philippians’ partnership from day one, imprisoned Paul rejoiced that chains only spread the gospel further—whether he lived to serve or departed to be with Christ. Calling them to imitate the self-emptying mind of Christ, who traded privilege for a servant’s cross before receiving the name above every name, Paul counted past credentials rubbish beside knowing Christ and urged peace, prayerful calm, and contentment in every season.',
      },
    ],
  },
  {
    id: 'colossians',
    name: 'Colossians',
    testament: 'New Testament',
    chapters: 4,
    era: 'Acts & Apostolic Epistles',
    genre: 'Prison Epistle',
    covenantContext: 'Supremacy of Christ Over All Creation',
    principleIds: [1, 5, 13, 18],
    notes: {
      ancientWorldAndSetting:
        'Lycus Valley town confronting local syncretism of ascetic rules, calendar taboos, and fear of elemental spirits (Principles 1, 5, 18).',
      genreAndIntent:
        'Reassures young believers that Christ himself holds complete fullness, needing no mystical add-ons (Principles 3, 6).',
      languagesAndDevices:
        'Balanced cosmic hymn (1:15–20) pairing "image of the invisible God" with "firstborn from the dead" (Principle 13).',
      canonicalAndCovenant:
        'Connects Genesis creation directly to New Creation reconciliation through the blood of Christ’s cross (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Colossians 1–4.',
    },
    sections: [
      {
        upToChapter: 4,
        prose:
          'To believers tempted by mystical rules and fear of cosmic powers, Paul lifted eyes directly to Christ—the visible image of the invisible God, in whom all things hold together and through whose cross heaven and earth find peace. Rather than shrinking back into shadow regulations, Colossians are urged to clothe themselves in compassion, let Christ’s word dwell richly in psalms and hymns, and season every conversation with grace.',
      },
    ],
  },
  {
    id: '1-thessalonians',
    name: '1 Thessalonians',
    testament: 'New Testament',
    chapters: 5,
    era: 'Acts & Apostolic Epistles',
    genre: 'Pastoral Letter to New Converts',
    covenantContext: 'Faith, Love & Hope of Christ’s Return',
    principleIds: [1, 4, 5, 6],
    notes: {
      ancientWorldAndSetting:
        'Newly converted Macedonian artisans enduring neighborly hostility after abandoning civic idol cults (Principles 1, 4, 5).',
      genreAndIntent:
        'Likely Paul’s earliest surviving letter, nurturing bereaved converts uncertain whether deceased friends missed Christ’s return (Principles 3, 6).',
      languagesAndDevices:
        'Affectionate family imagery ("gentle as a nursing mother," "encouraging as a father") alongside imperial "peace and security" contrast (Principles 2, 10).',
      canonicalAndCovenant:
        'Anchors Christian hope in Jesus’ resurrection so grief is real yet never hopeless (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering 1 Thessalonians 1–5.',
    },
    sections: [
      {
        upToChapter: 5,
        prose:
          'Recalling how joyfully young Thessalonian converts turned from idols to serve the living God amidst local affliction, Paul sent Timothy to steady them and rejoiced over their enduring love. Clarifying that believers who have fallen asleep stand at zero disadvantage when the Lord returns—all will meet him together forever—Paul counseled quiet daily diligence, sexual integrity, constant prayer, and testing everything wisely.',
      },
    ],
  },
  {
    id: '2-thessalonians',
    name: '2 Thessalonians',
    testament: 'New Testament',
    chapters: 3,
    era: 'Acts & Apostolic Epistles',
    genre: 'Eschatological Corrective Epistle',
    covenantContext: 'Steady Endurance Before the Day of the Lord',
    principleIds: [4, 5, 6, 17],
    notes: {
      ancientWorldAndSetting:
        'Addresses panic caused by rumors claiming the Day of the Lord had already arrived, tempting some to quit working (Principles 4, 5).',
      genreAndIntent:
        'Tempers eschatological fever with sober discernment and ordinary daily faithfulness (Principles 3, 6).',
      languagesAndDevices:
        'Grounded prayers for peace ("the Lord of peace himself give you peace at all times") frame apocalyptic warnings (Principle 10).',
      canonicalAndCovenant:
        'Echoes Daniel and Isaiah in portraying lawless rebellion swept away by the breath of Christ’s coming (Principles 8, 12).',
      textualAndTranslation:
        'Sample continuous prose covering 2 Thessalonians 1–3.',
    },
    sections: [
      {
        upToChapter: 3,
        prose:
          'Thanking God that perseverance grew amid ongoing pressure, Paul calmed rumors claiming the Day of the Lord had already dawned—explaining that lawlessness must first unmask itself before Christ’s coming destroys deceit. Refusing idle busybody speculation, he urged the church to stand firm in apostolic teaching, earn their own bread quietly, and never grow weary of doing good.',
      },
    ],
  },
  {
    id: '1-timothy',
    name: '1 Timothy',
    testament: 'New Testament',
    chapters: 6,
    era: 'Acts & Apostolic Epistles',
    genre: 'Pastoral Leadership Epistle',
    covenantContext: 'Sound Teaching & Household Integrity',
    principleIds: [1, 5, 6, 17],
    notes: {
      ancientWorldAndSetting:
        'Ephesian house churches troubled by speculative myths, status competition, and financial greed (Principles 1, 4, 5).',
      genreAndIntent:
        'Equips younger coworker Timothy to guard trustworthy teaching, compassionate widow care, and credible elder character (Principles 3, 6, 17).',
      languagesAndDevices:
        'Repeated "trustworthy saying" formulas summarize core gospel confessions in crisp liturgical lines (Principle 10).',
      canonicalAndCovenant:
        'Calls the gathered church "pillar and bulwark of the truth," confessing Christ manifested in flesh and vindicated by the Spirit (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering 1 Timothy 1–6.',
    },
    sections: [
      {
        upToChapter: 6,
        prose:
          'Left in Ephesus to counter speculative myths with love flowing from a pure heart, Timothy received practical guidance for worship, prayer for all rulers, tested overseer and deacon integrity, and honored care for true widows. Calling godliness with contentment great gain—since love of money pierces many with sorrow—the letter urged young Timothy to model speech, faith, and generosity.',
      },
    ],
  },
  {
    id: '2-timothy',
    name: '2 Timothy',
    testament: 'New Testament',
    chapters: 4,
    era: 'Acts & Apostolic Epistles',
    genre: 'Testament & Farewell Epistle',
    covenantContext: 'Guarding the Gospel Through Suffering',
    principleIds: [4, 5, 6, 8],
    notes: {
      ancientWorldAndSetting:
        'Written from cold Roman dungeon facing imminent execution after companions deserted or scattered (Principle 4).',
      genreAndIntent:
        'Moving farewell baton-pass calling Timothy to fan his gift into flame and endure hardship without shame (Principles 5, 6).',
      languagesAndDevices:
        'Vivid trio of metaphors (soldier, athlete, hardworking farmer) and famous assertion that all Scripture is God-breathed (3:16) (Principles 2, 8, 10).',
      canonicalAndCovenant:
        'Affirms Scripture’s unity in making wise for salvation through faith in Christ Jesus while running the race to its finish (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering 2 Timothy 1–4.',
    },
    sections: [
      {
        upToChapter: 4,
        prose:
          'From lonely Roman chains, Paul urged timid Timothy not to shrink back from suffering for the gospel, reminding him of sincere faith passed down from grandmother Lois and mother Eunice. Grounded in God-breathed Scripture able to equip every good work, Timothy was charged to proclaim the word in season and out—even as Paul himself stood ready to be poured out like a drink offering, confident of the crown of righteousness.',
      },
    ],
  },
  {
    id: 'titus',
    name: 'Titus',
    testament: 'New Testament',
    chapters: 3,
    era: 'Acts & Apostolic Epistles',
    genre: 'Pastoral Epistle',
    covenantContext: 'Grace Training Godly Citizens',
    principleIds: [1, 5, 6, 17],
    notes: {
      ancientWorldAndSetting:
        'Newly planted churches on the island of Crete confronting factious talkers and harsh local reputations (Principles 1, 4, 5).',
      genreAndIntent:
        'Links sound doctrine inseparably to visible good works and gentle public citizenship (Principles 3, 6, 17).',
      languagesAndDevices:
        'Centers on two majestic grace summaries (2:11–14 and 3:4–7) grounding ethical renewal in Christ’s appearing and Spirit rebirth (Principle 10).',
      canonicalAndCovenant:
        'Shows how New Covenant washing of rebirth and Spirit renewal transforms everyday island life (Principles 8, 9).',
      textualAndTranslation:
        'Sample continuous prose covering Titus 1–3.',
    },
    sections: [
      {
        upToChapter: 3,
        prose:
          'Remaining on Crete to appoint wise, self-controlled elders across town churches, Titus taught older and younger households alike to make the gospel attractive through integrity and kindness. Rooted in grace that appeared bringing salvation to all and washing believers clean by the Spirit’s renewal, Cretan churches were called to reject divisive quarrels and devote themselves to good deeds.',
      },
    ],
  },
  {
    id: 'philemon',
    name: 'Philemon',
    testament: 'New Testament',
    chapters: 1,
    era: 'Acts & Apostolic Epistles',
    genre: 'Personal Intercessory Letter',
    covenantContext: 'Reconciliation Transforming Social Hierarchy',
    principleIds: [1, 2, 5, 6, 17],
    notes: {
      ancientWorldAndSetting:
        'Roman household slavery dynamics where enslaved Onesimus sought refuge with imprisoned Paul and became a believer (Principles 1, 5).',
      genreAndIntent:
        'Tactful personal appeal transforming legal property relationships from within through gospel brotherhood (Principles 6, 17).',
      languagesAndDevices:
        'Clever Greek pun on Onesimus’s name ("Useful"), once useless, now doubly useful to both Philemon and Paul (Principle 2).',
      canonicalAndCovenant:
        'Embodies Galatians 3:28 in concrete household life—no longer merely enslaved, but a beloved brother in the Lord (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering Philemon 1.',
    },
    sections: [
      {
        upToChapter: 1,
        prose:
          'Writing as Christ’s prisoner to coworker Philemon and the church meeting in his home, Paul appealed not with apostolic command, but through love on behalf of Onesimus—an enslaved fugitive newly born into faith during Paul’s chains. Offering personally to repay any debt owed, Paul sent Onesimus back no longer merely as a servant, but far more: a beloved brother in the Lord.',
      },
    ],
  },
  {
    id: 'hebrews',
    name: 'Hebrews',
    testament: 'New Testament',
    chapters: 13,
    era: 'Acts & Apostolic Epistles',
    genre: 'Homiletic Epistle ("Word of Exhortation")',
    covenantContext: 'Jesus as Great High Priest of the New Covenant',
    principleIds: [3, 8, 9, 12, 14, 15],
    notes: {
      ancientWorldAndSetting:
        'Addressed to weary Jewish-background Christians tempted under social reproach to drift back from confessing Jesus (Principles 4, 5).',
      genreAndIntent:
        'Written sermon alternating soaring Old Testament exposition with urgent pastoral warnings and encouragement (Principles 3, 6).',
      languagesAndDevices:
        'Masterpiece of synkrisis (comparison: "better than angels, Moses, Aaron’s sacrifices") anchored by Jeremiah 31 and Psalm 110 (Principles 10, 12, 13).',
      canonicalAndCovenant:
        'The clearest canonical bridge explaining how Leviticus’s tabernacle, Day of Atonement, and Sinai point forward to Christ’s once-for-all sacrifice (Principles 8, 9, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Hebrews 1–13.',
    },
    sections: [
      {
        upToChapter: 8,
        prose:
          'Declaring that God who spoke through prophets now speaks decisively in his Son—radiance of his glory—this sermonic letter demonstrates Jesus’ supremacy over angels, Moses, and Israel’s desert rest. Tested in every respect yet without sin, our Great High Priest in the order of Melchizedek entered not a tent pitched by human hands, but heaven itself, mediating Jeremiah’s promised New Covenant.',
      },
      {
        upToChapter: 13,
        prose:
          'Opening bold access through his own torn flesh, Jesus calls weary believers to draw near in full assurance rather than shrinking back. Remembering a vast cloud of faithful witnesses from Abel and Abraham through Rahab and suffering martyrs, readers fix eyes on Jesus—pioneer and perfecter of faith—walking outside the camp in hospitality, contentment, and an unshakable kingdom.',
      },
    ],
  },
  {
    id: 'james',
    name: 'James',
    testament: 'New Testament',
    chapters: 5,
    era: 'General Epistles & New Creation',
    genre: 'Pastoral Wisdom Epistle',
    covenantContext: 'Torah of Liberty & Active Faith',
    principleIds: [3, 5, 6, 12, 17],
    notes: {
      ancientWorldAndSetting:
        'Written to Jewish-Christian assemblies ("twelve tribes in the dispersion") pressured by wealthy landowners withholding field wages (Principles 1, 4, 5).',
      genreAndIntent:
        'Christian Proverbs echoing the Sermon on the Mount—insisting authentic faith proves alive in speech, humility, and mercy (Principles 3, 6).',
      languagesAndDevices:
        'Sharp illustrations (mirror, ship’s rudder, spark in a forest, Abraham and Rahab) test whether faith works through love (Principles 10, 12).',
      canonicalAndCovenant:
        'Complements Paul rather than contradicting him: Paul opposes earning grace via Torah boundaries; James exposes sterile intellectual assent lacking love (Principles 8, 17).',
      textualAndTranslation:
        'Sample continuous prose covering James 1–5.',
    },
    sections: [
      {
        upToChapter: 5,
        prose:
          'Greeting scattered assemblies amidst trials, James urged believers to ask generously for wisdom and become active doers of the word rather than forgetful mirror-gazers. Exposing partiality toward gold-ringed visitors while shaming the poor, he insisted that faith stripped of compassionate action lies dead—urging bridled tongues, heavenly peace instead of quarrels, and patient endurance like farmers awaiting early and late rain.',
      },
    ],
  },
  {
    id: '1-peter',
    name: '1 Peter',
    testament: 'New Testament',
    chapters: 5,
    era: 'General Epistles & New Creation',
    genre: 'Diaspora Encouragement Epistle',
    covenantContext: 'Royal Priesthood of Resident Aliens',
    principleIds: [1, 4, 5, 9, 12],
    notes: {
      ancientWorldAndSetting:
        'Addressed to scattered Gentile-majority churches across Asia Minor facing neighborhood slander as "resident aliens" (Principles 1, 4, 5).',
      genreAndIntent:
        'Steadies marginalized believers to answer hostility with gentle respect and hope rooted in Christ’s resurrection (Principles 3, 6).',
      languagesAndDevices:
        'Applies Exodus 19’s titles ("chosen race, royal priesthood, holy nation") directly to a multi-ethnic church alongside Isaiah 53’s suffering example (Principles 9, 12).',
      canonicalAndCovenant:
        'Frames Christian exile in Babylon/Rome as living stones built upon the living cornerstone rejected by builders yet chosen by God (Principles 8, 14).',
      textualAndTranslation:
        'Sample continuous prose covering 1 Peter 1–5.',
    },
    sections: [
      {
        upToChapter: 5,
        prose:
          'Writing to scattered exiles across Asia Minor, Peter praised their living hope born through Christ’s resurrection—an inheritance guarded beyond fire’s test. Naming the church Exodus’s royal priesthood built as living stones upon a rejected cornerstone, he urged honorable living before watching neighbors, gentle readiness to explain hope, humble shepherding without greed, and casting every anxiety onto God’s caring hand.',
      },
    ],
  },
  {
    id: '2-peter',
    name: '2 Peter',
    testament: 'New Testament',
    chapters: 3,
    era: 'General Epistles & New Creation',
    genre: 'Farewell Warning Epistle',
    covenantContext: 'Patient Promise & Renewed Cosmos',
    principleIds: [3, 6, 8, 15],
    notes: {
      ancientWorldAndSetting:
        'Confronts scoffers doubting Christ’s delayed return and distorting apostolic teaching to excuse immoral license (Principles 4, 5).',
      genreAndIntent:
        'Testament letter anchoring endurance in eyewitness transfiguration memory and God’s patience desiring repentance (Principles 3, 6).',
      languagesAndDevices:
        'Links Genesis flood judgment with purifying cosmic renewal leading to a home of righteousness (Principles 10, 12).',
      canonicalAndCovenant:
        'Explicitly recognizes Paul’s collected letters alongside "the other scriptures," witnessing to the emerging canon (Principle 8).',
      textualAndTranslation:
        'Sample continuous prose covering 2 Peter 1–3.',
    },
    sections: [
      {
        upToChapter: 3,
        prose:
          'Knowing his departure stood near, Peter reminded believers to add goodness, self-control, and brotherly affection onto precious faith—resting not on clever myths, but eyewitness majesty on the holy mountain. Refuting scoffers who mocked Christ’s delay, he explained that a thousand years stand like one day to the patient Lord who desires none to perish, urging holy expectation for new heavens and earth.',
      },
    ],
  },
  {
    id: '1-john',
    name: '1 John',
    testament: 'New Testament',
    chapters: 5,
    era: 'General Epistles & New Creation',
    genre: 'Pastoral Circular Homily',
    covenantContext: 'Light, Truth & Love of God',
    principleIds: [2, 5, 6, 10, 13],
    notes: {
      ancientWorldAndSetting:
        'Reassures Ephesian-area house churches shaken after a schismatic group denied Jesus truly came in human flesh (Principles 4, 5).',
      genreAndIntent:
        'Spiral meditation circling repeatedly around three tests of fellowship: truthful confession of Jesus, obedience, and love for brothers and sisters (Principles 3, 6, 13).',
      languagesAndDevices:
        'Clear, unadorned Greek contrasts (light/darkness, truth/lie, love/hate) anchoring assurance: "God is love" (Principles 2, 10).',
      canonicalAndCovenant:
        'Echoes John’s Gospel prologue ("what we have heard, seen, and touched") to ground eternal life in embodied love (Principles 8, 12).',
      textualAndTranslation:
        'Note NRSVue omits the late Comma Johanneum gloss in 5:7–8 based on unanimous early Greek manuscript evidence (Principle 20).',
    },
    sections: [
      {
        upToChapter: 5,
        prose:
          'Testifying to the Word of life heard, seen, and touched with their own hands, John reassured shaken believers that fellowship rests in walking in light and confessing sins cleanly. Refuting teachers who denied Christ came in real flesh and neglected needy neighbors, he anchored assurance in the truth that God is love—sending his Son as atoning sacrifice so those born of God overcome fear by loving one another.',
      },
    ],
  },
  {
    id: '2-john',
    name: '2 John',
    testament: 'New Testament',
    chapters: 1,
    era: 'General Epistles & New Creation',
    genre: 'Brief Pastoral Letter',
    covenantContext: 'Truth & Hospitality Boundaries',
    principleIds: [1, 5, 6],
    notes: {
      ancientWorldAndSetting:
        'Traveling preachers depended on local house-church hospitality, creating real risk when deceptive teachers sought a platform (Principles 1, 5).',
      genreAndIntent:
        'Urges "the elect lady" (a sister congregation) to unite love with discernment regarding Christ’s incarnation (Principle 6).',
      languagesAndDevices:
        'Matches papyrus letter length (fitting one single sheet) with key paired terms "truth and love" (Principles 2, 10).',
      canonicalAndCovenant:
        'Shows truth without love grows harsh, while love divorced from Christ’s truth loses discernment (Principle 8).',
      textualAndTranslation:
        'Sample continuous prose covering 2 John 1.',
    },
    sections: [
      {
        upToChapter: 1,
        prose:
          'Rejoicing to find members of a sister house church walking steadily in truth, the elder reminded them of the ancient command to love one another—walking faithfully in Christ’s teaching without extending household platforms to traveling deceivers who deny Jesus came in the flesh, longing soon to speak joy face to face.',
      },
    ],
  },
  {
    id: '3-john',
    name: '3 John',
    testament: 'New Testament',
    chapters: 1,
    era: 'General Epistles & New Creation',
    genre: 'Brief Personal Letter',
    covenantContext: 'Hospitality to Faithful Coworkers',
    principleIds: [1, 5, 6],
    notes: {
      ancientWorldAndSetting:
        'Contrasts generous host Gaius against domineering local leader Diotrephes shutting doors on traveling gospel workers (Principles 1, 5).',
      genreAndIntent:
        'Personal note praising coworkers for becoming "coworkers with the truth" through warm hospitality (Principle 6).',
      languagesAndDevices:
        'Crisp character contrast between Gaius, Diotrephes, and well-attested Demetrius (Principle 13).',
      canonicalAndCovenant:
        'Models servant leadership over ego-driven control in local church life (Principle 8).',
      textualAndTranslation:
        'Sample continuous prose covering 3 John 1.',
    },
    sections: [
      {
        upToChapter: 1,
        prose:
          'Praying that dear friend Gaius’s health matched his thriving soul, the elder praised his generous welcome of traveling messengers who accepted nothing from outsiders—urging the church to support them as coworkers with the truth rather than imitating arrogant Diotrephes, who loved putting himself first and barred faithful brothers from the door.',
      },
    ],
  },
  {
    id: 'jude',
    name: 'Jude',
    testament: 'New Testament',
    chapters: 1,
    era: 'General Epistles & New Creation',
    genre: 'Polemical Pastoral Letter',
    covenantContext: 'Contending for the Faith & Merciful Rescue',
    principleIds: [1, 3, 6, 12],
    notes: {
      ancientWorldAndSetting:
        'Addresses infiltrators twisting grace into moral license inside early Jewish-Christian circles (Principles 1, 5).',
      genreAndIntent:
        'Urgent warning balanced by tender mercy toward confused doubters and one of Scripture’s greatest doxologies (Principle 6).',
      languagesAndDevices:
        'Grouped triads of biblical examples (unbelieving wilderness generation, fallen angels, Sodom; Cain, Balaam, Korah) (Principle 13).',
      canonicalAndCovenant:
        'Quotes Old Testament typology and Second Temple imagery to guard apostolic teaching until the doxology keeps believers from stumbling (Principles 8, 12).',
      textualAndTranslation:
        'Sample continuous prose covering Jude 1.',
    },
    sections: [
      {
        upToChapter: 1,
        prose:
          'Intending to write a calm celebration of shared salvation, Jude instead urged believers to contend earnestly for the faith once entrusted to the saints against teachers turning grace into license. Recalling wilderness rebellion, Cain, and Korah, he urged believers to build themselves up in holy faith, rescue wavering doubters with gentle mercy, and trust the One wholly able to keep them from falling.',
      },
    ],
  },
  {
    id: 'revelation',
    name: 'Revelation',
    testament: 'New Testament',
    chapters: 22,
    era: 'General Epistles & New Creation',
    genre: 'Apocalyptic Prophecy & Circular Letters',
    covenantContext: 'Consummation of the New Covenant & New Creation',
    principleIds: [3, 4, 8, 11, 12, 14, 15, 18],
    notes: {
      ancientWorldAndSetting:
        'Written from Patmos exile to seven churches in Roman Asia Minor tempted by imperial guild banquets, Rome’s economic allure, and fear of persecution (Principles 1, 4, 5, 18).',
      genreAndIntent:
        'Blends letter, prophecy, and apocalyptic vision—pulling back the curtain on spiritual reality so pressured churches conquer by faithful witness rather than compromise (Principles 3, 6, 11).',
      languagesAndDevices:
        'Over 500 Old Testament allusions without a single formal quotation, structured around sevenfold seals, trumpets, and bowls plus cosmic hymns (Principles 2, 11, 12, 13).',
      canonicalAndCovenant:
        'Completes the entire Bible’s story: Eden’s tree of life returns inside a healed garden-city where God dwells face-to-face with redeemed nations forever (Principles 8, 9, 14, 15).',
      textualAndTranslation:
        'Sample continuous prose covering Revelation 1–22.',
    },
    sections: [
      {
        upToChapter: 11,
        prose:
          'Exiled on Patmos on the Lord’s Day, John turned at a trumpet voice to behold the risen Christ walking among seven golden lampstands, dictating searching letters of comfort and warning to seven Asian churches. Caught up through an open heavenly door, he watched elders and myriad angels worship the Creator and a slain-yet-standing Lamb alone worthy to break seven seals—sounding warning trumpets through turmoil while a countless multi-ethnic crowd washed their robes white.',
      },
      {
        upToChapter: 22,
        prose:
          'Unmasking the ancient dragon behind beastly imperial power and seductive Babylon’s trade in human souls, heaven rejoiced as the Word of God rode forth in righteousness and Babylon fell in an hour. With death and Hades cast into judgment and former chaos passing away, New Jerusalem descended adorned like a bride—heaven and earth united forever with God dwelling among peoples, wiping every tear away beside the crystal river and tree of life whose leaves heal the nations.',
      },
    ],
  },
];

export interface DayBookSlice {
  book: BibleBookSpec;
  startChapter: number;
  endChapter: number;
}

export interface DayPlanMeta {
  day: number;
  slices: DayBookSlice[];
  totalChapters: number;
  reference: string;
}

/**
 * Partitions all 1,189 chapters across all 66 books sequentially into Days 1–90
 * with balanced daily portions (13 or 14 chapters per day, zero skipped chapters).
 */
export function build90DayBibleSchedule(): DayPlanMeta[] {
  const flatChapters: { book: BibleBookSpec; chapter: number }[] = [];
  for (const book of BIBLE_BOOKS) {
    for (let ch = 1; ch <= book.chapters; ch++) {
      flatChapters.push({ book, chapter: ch });
    }
  }

  const totalChapters = flatChapters.length; // 1189
  const totalDays = 90;
  const baseCount = Math.floor(totalChapters / totalDays); // 13
  const remainder = totalChapters % totalDays; // 19 days get 14 chapters

  const schedule: DayPlanMeta[] = [];
  let cursor = 0;

  for (let day = 1; day <= totalDays; day++) {
    const countForDay = baseCount + (day <= remainder ? 1 : 0);
    const dayItems = flatChapters.slice(cursor, cursor + countForDay);
    cursor += countForDay;

    const slices: DayBookSlice[] = [];
    for (const item of dayItems) {
      const last = slices[slices.length - 1];
      if (last && last.book.id === item.book.id) {
        last.endChapter = item.chapter;
      } else {
        slices.push({
          book: item.book,
          startChapter: item.chapter,
          endChapter: item.chapter,
        });
      }
    }

    const reference = slices
      .map((s) => {
        if (s.startChapter === 1 && s.endChapter === s.book.chapters) {
          return s.book.chapters === 1 ? s.book.name : `${s.book.name} 1–${s.book.chapters}`;
        }
        return s.startChapter === s.endChapter
          ? `${s.book.name} ${s.startChapter}`
          : `${s.book.name} ${s.startChapter}–${s.endChapter}`;
      })
      .join(' · ');

    schedule.push({
      day,
      slices,
      totalChapters: dayItems.length,
      reference,
    });
  }

  return schedule;
}

function getProseForSlice(slice: DayBookSlice): string[] {
  const { book, startChapter, endChapter } = slice;
  const paragraphs: string[] = [];

  let prevUpTo = 0;
  for (const sec of book.sections) {
    const secStart = prevUpTo + 1;
    const secEnd = sec.upToChapter;
    prevUpTo = secEnd;

    // Include section prose if it overlaps [startChapter, endChapter]
    if (secEnd >= startChapter && secStart <= endChapter) {
      paragraphs.push(sec.prose);
    }
  }

  if (paragraphs.length === 0 && book.sections.length > 0) {
    paragraphs.push(book.sections[0].prose);
  }

  return paragraphs;
}

export const ENTIRE_BIBLE_90_SCHEDULE: DayPlanMeta[] = build90DayBibleSchedule();

export const ENTIRE_BIBLE_90_DAYS: ContinuousDayEntry[] = ENTIRE_BIBLE_90_SCHEDULE.map(
  (plan) => {
    const primaryBook = plan.slices[0].book;
    const uniqueBooks = plan.slices.map((s) => s.book.name);
    const title =
      uniqueBooks.length === 1
        ? uniqueBooks[0]
        : uniqueBooks.length === 2
          ? `${uniqueBooks[0]} & ${uniqueBooks[1]}`
          : `${uniqueBooks[0]} to ${uniqueBooks[uniqueBooks.length - 1]}`;

    const proseParagraphs: string[] = [];
    for (const slice of plan.slices) {
      const sliceParagraphs = getProseForSlice(slice);
      for (const p of sliceParagraphs) {
        if (!proseParagraphs.includes(p)) {
          proseParagraphs.push(p);
        }
      }
    }

    const principleSet = new Set<number>([7]);
    for (const slice of plan.slices) {
      for (const pid of slice.book.principleIds) {
        principleSet.add(pid);
      }
    }

    const uniqueEras = Array.from(new Set(plan.slices.map((s) => s.book.era))).join(' / ');
    const uniqueGenres = Array.from(new Set(plan.slices.map((s) => s.book.genre))).join(' · ');
    const uniqueCovenants = Array.from(
      new Set(plan.slices.map((s) => s.book.covenantContext))
    ).join(' · ');

    return {
      day: plan.day,
      title,
      reference: `${plan.reference} (${plan.totalChapters} chapters · Sample Placeholder)`,
      era: uniqueEras,
      genre: uniqueGenres,
      covenantContext: uniqueCovenants,
      proseParagraphs,
      notes: {
        ancientWorldAndSetting: primaryBook.notes.ancientWorldAndSetting,
        genreAndIntent: primaryBook.notes.genreAndIntent,
        languagesAndDevices: primaryBook.notes.languagesAndDevices,
        canonicalAndCovenant: primaryBook.notes.canonicalAndCovenant,
        textualAndTranslation: `Covers ${plan.reference} (${plan.totalChapters} chapters of the complete 1,189-chapter canon). Currently showing sample continuous prose; import a full licensed NRSVue Bible file in Import Text to populate every verse across all 90 days.`,
        principleIds: Array.from(principleSet).sort((a, b) => a - b),
      },
      isSample: true,
    };
  }
);
