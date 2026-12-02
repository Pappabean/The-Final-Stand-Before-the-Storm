import { useEffect, useState } from 'react';
import { ENTIRE_BIBLE_90_DAYS, ENTIRE_BIBLE_90_SCHEDULE } from '../data/bibleCanon';
import { SAMPLE_DAILY_READINGS } from '../data/sampleReadings';
import { ContinuousDayEntry, DailyReadingEntry, VerseSegment } from '../types/reader';
import { ImportedBibleBooks } from '../utils/localBibleStore';

export type BundledBibleJson = ImportedBibleBooks;

interface DailySliceSpec {
  id: string;
  title: string;
  bookId: string;
  ranges: { chapter: number; startVerse: number; endVerse: number }[];
  reference: string;
  genre: string;
  covenantEra: string;
  fallbackIndex: number;
}

const DAILY_SPECS: DailySliceSpec[] = [
  {
    id: 'daily-1',
    title: 'Creation and the Sacred Rhythm of Rest',
    bookId: 'genesis',
    ranges: [
      { chapter: 1, startVerse: 1, endVerse: 31 },
      { chapter: 2, startVerse: 1, endVerse: 3 },
    ],
    reference: 'Genesis 1:1–2:3',
    genre: 'Cosmological Narrative & Liturgical Prose',
    covenantEra: 'Edenic Covenant',
    fallbackIndex: 0,
  },
  {
    id: 'daily-2',
    title: 'The Shepherd’s Quiet Presence in the Valley',
    bookId: 'psalms',
    ranges: [{ chapter: 23, startVerse: 1, endVerse: 6 }],
    reference: 'Psalm 23:1–6',
    genre: 'Hebrew Lyric Poetry (Psalm of Trust)',
    covenantEra: 'Davidic Covenant',
    fallbackIndex: 1,
  },
  {
    id: 'daily-3',
    title: 'Comfort for an Exiled People',
    bookId: 'isaiah',
    ranges: [{ chapter: 40, startVerse: 1, endVerse: 11 }],
    reference: 'Isaiah 40:1–11',
    genre: 'Prophetic Oracle of Consolation',
    covenantEra: 'Exilic Prophecy & Restoration Hope',
    fallbackIndex: 2,
  },
  {
    id: 'daily-4',
    title: 'Blessings on the Upside-Down Kingdom',
    bookId: 'luke',
    ranges: [{ chapter: 6, startVerse: 20, endVerse: 31 }],
    reference: 'Luke 6:20–31',
    genre: 'Gospel Discourse & Wisdom Beatitude',
    covenantEra: 'New Covenant Inauguration',
    fallbackIndex: 3,
  },
  {
    id: 'daily-5',
    title: 'No Condemnation and the Spirit of Adoption',
    bookId: 'romans',
    ranges: [{ chapter: 8, startVerse: 1, endVerse: 17 }],
    reference: 'Romans 8:1–17',
    genre: 'Apostolic Epistle (Theological Argument)',
    covenantEra: 'New Covenant / Early Church',
    fallbackIndex: 4,
  },
  {
    id: 'daily-6',
    title: 'Trust Beyond Human Calculation',
    bookId: 'proverbs',
    ranges: [{ chapter: 3, startVerse: 1, endVerse: 12 }],
    reference: 'Proverbs 3:1–12',
    genre: 'Wisdom Instruction',
    covenantEra: 'Monarchy & Wisdom Tradition',
    fallbackIndex: 5,
  },
  {
    id: 'daily-7',
    title: 'All Things Made New in the City of God',
    bookId: 'revelation',
    ranges: [{ chapter: 21, startVerse: 1, endVerse: 8 }],
    reference: 'Revelation 21:1–8',
    genre: 'Apocalyptic Vision & Epistolary Prophecy',
    covenantEra: 'New Creation & Consummation',
    fallbackIndex: 6,
  },
  {
    id: 'daily-8',
    title: 'The Song of Deliverance at the Sea',
    bookId: 'exodus',
    ranges: [{ chapter: 15, startVerse: 1, endVerse: 21 }],
    reference: 'Exodus 15:1–21',
    genre: 'Victory Hymn & Covenant Poetry',
    covenantEra: 'Mosaic Exodus',
    fallbackIndex: 0,
  },
  {
    id: 'daily-9',
    title: 'The Word Made Flesh Among Us',
    bookId: 'john',
    ranges: [{ chapter: 1, startVerse: 1, endVerse: 18 }],
    reference: 'John 1:1–18',
    genre: 'Theological Gospel Prologue',
    covenantEra: 'New Covenant Incarnation',
    fallbackIndex: 3,
  },
  {
    id: 'daily-10',
    title: 'The Mind of the Servant Messiah',
    bookId: 'philippians',
    ranges: [{ chapter: 2, startVerse: 1, endVerse: 13 }],
    reference: 'Philippians 2:1–13',
    genre: 'Epistolary Exhortation & Christ-Hymn',
    covenantEra: 'New Covenant / Early Church',
    fallbackIndex: 4,
  },
  {
    id: 'daily-11',
    title: 'The New Covenant Written on the Heart',
    bookId: 'jeremiah',
    ranges: [{ chapter: 31, startVerse: 31, endVerse: 37 }],
    reference: 'Jeremiah 31:31–37',
    genre: 'Prophetic Promise',
    covenantEra: 'Promised New Covenant',
    fallbackIndex: 2,
  },
  {
    id: 'daily-12',
    title: 'Justice, Mercy, and Walking Humbly',
    bookId: 'micah',
    ranges: [{ chapter: 6, startVerse: 1, endVerse: 8 }],
    reference: 'Micah 6:1–8',
    genre: 'Covenant Lawsuit Prophecy',
    covenantEra: 'Prophetic Reform',
    fallbackIndex: 2,
  },
  {
    id: 'daily-13',
    title: 'The Way of Patient Love',
    bookId: '1-corinthians',
    ranges: [{ chapter: 13, startVerse: 1, endVerse: 13 }],
    reference: '1 Corinthians 13:1–13',
    genre: 'Epistolary Encomium on Love',
    covenantEra: 'New Covenant / Early Church',
    fallbackIndex: 4,
  },
  {
    id: 'daily-14',
    title: 'Faith and the Great Cloud of Witnesses',
    bookId: 'hebrews',
    ranges: [
      { chapter: 11, startVerse: 1, endVerse: 16 },
      { chapter: 12, startVerse: 1, endVerse: 3 },
    ],
    reference: 'Hebrews 11:1–16; 12:1–3',
    genre: 'Homiletic Epistle',
    covenantEra: 'New Covenant Endurance',
    fallbackIndex: 4,
  },
];

let cachedBiblePromise: Promise<BundledBibleJson> | null = null;
let cachedBibleData: BundledBibleJson | null = null;

function fetchBundledBible(): Promise<BundledBibleJson> {
  if (cachedBibleData) return Promise.resolve(cachedBibleData);
  if (!cachedBiblePromise) {
    cachedBiblePromise = fetch('/bible.json').then(async (res) => {
      if (!res.ok) {
        throw new Error(`Unable to load LSV Bible text (${res.status})`);
      }
      const data = (await res.json()) as BundledBibleJson;
      cachedBibleData = data;
      return data;
    });
  }
  return cachedBiblePromise;
}

export function buildContinuousDayFromBible(
  dayNumber: number,
  bible: ImportedBibleBooks
): ContinuousDayEntry {
  const plan = ENTIRE_BIBLE_90_SCHEDULE[dayNumber - 1] ?? ENTIRE_BIBLE_90_SCHEDULE[0];
  const baseMeta = ENTIRE_BIBLE_90_DAYS[plan.day - 1];

  const proseParagraphs: string[] = [];
  const VERSES_PER_PARAGRAPH = 6;

  for (const slice of plan.slices) {
    const bookChapters = bible.books[slice.book.id];
    if (!bookChapters) continue;

    for (let ch = slice.startChapter; ch <= slice.endChapter; ch++) {
      const verses = bookChapters[ch - 1];
      if (!verses || verses.length === 0) continue;

      for (let i = 0; i < verses.length; i += VERSES_PER_PARAGRAPH) {
        const chunk = verses
          .slice(i, i + VERSES_PER_PARAGRAPH)
          .map((v) => v.trim())
          .filter(Boolean)
          .join(' ');
        if (chunk) {
          proseParagraphs.push(chunk);
        }
      }
    }
  }

  return {
    ...baseMeta,
    reference: `${plan.reference} (${plan.totalChapters} chapters)`,
    proseParagraphs: proseParagraphs.length > 0 ? proseParagraphs : baseMeta.proseParagraphs,
    notes: {
      ...baseMeta.notes,
      textualAndTranslation: `Word-for-word full text from ${bible.translation} covering ${plan.reference} (${plan.totalChapters} chapters). Verse and chapter numbers are omitted in 90-Day Continuous mode per Principle 7.`,
    },
    isSample: false,
    sourceLabel: bible.translation,
  };
}

export function buildDailyReadingsFromBible(bible: ImportedBibleBooks): DailyReadingEntry[] {
  return DAILY_SPECS.map((spec, idx) => {
    const fallback = SAMPLE_DAILY_READINGS[spec.fallbackIndex] ?? SAMPLE_DAILY_READINGS[0];
    const bookChapters = bible.books[spec.bookId];

    const paragraphs: VerseSegment[][] = [];
    if (bookChapters) {
      for (const range of spec.ranges) {
        const chVerses = bookChapters[range.chapter - 1];
        if (!chVerses) continue;
        const selected = chVerses.slice(range.startVerse - 1, range.endVerse);
        for (let i = 0; i < selected.length; i += 4) {
          const segs: VerseSegment[] = selected.slice(i, i + 4).map((text, offset) => ({
            verse: range.startVerse + i + offset,
            text,
          }));
          if (segs.length > 0) paragraphs.push(segs);
        }
      }
    }

    return {
      id: spec.id,
      dayNumber: idx + 1,
      title: spec.title,
      reference: spec.reference,
      genre: spec.genre,
      covenantEra: spec.covenantEra,
      paragraphs: paragraphs.length > 0 ? paragraphs : fallback.paragraphs,
      notes: {
        ...fallback.notes,
        textualAndTranslation: `Word-for-word passage from ${bible.translation}. Brackets like [the] indicate supplied English words for clarity in literal translation.`,
      },
      isSample: false,
      sourceLabel: bible.translation,
    };
  });
}

export function useFullBible() {
  const [bible, setBible] = useState<BundledBibleJson | null>(cachedBibleData);
  const [isLoading, setIsLoading] = useState<boolean>(!cachedBibleData);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cachedBibleData) {
      setBible(cachedBibleData);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    fetchBundledBible()
      .then((data) => {
        if (!cancelled) {
          setBible(data);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load bundled LSV Bible text.');
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { bible, isLoading, error };
}
