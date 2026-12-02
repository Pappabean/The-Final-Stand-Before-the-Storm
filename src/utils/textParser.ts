import { BIBLE_BOOKS, ENTIRE_BIBLE_90_DAYS, ENTIRE_BIBLE_90_SCHEDULE } from '../data/bibleCanon';
import { ContinuousDayEntry, DailyReadingEntry, VerseSegment } from '../types/reader';
import { ImportedBibleBooks } from './localBibleStore';

/**
 * Strips leading chapter/verse numbers (e.g. "1:1 ", "12 ", "[4] ", "Chapter 3")
 * and collapses isolated line-by-line verses into continuous book prose paragraphs
 * in accordance with Principle #7 (The continuous flow of the text).
 */
export function toContinuousProseParagraphs(rawText: string): string[] {
  const blocks = rawText
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n+/)
    .map((block) => block.trim())
    .filter(Boolean);

  const cleanedParagraphs: string[] = [];

  for (const block of blocks) {
    const lines = block
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !/^(chapter|ch\.?)\s+\d+\b[:.\s]*$/i.test(line));

    const cleanedLines = lines
      .map((line) =>
        line
          .replace(/^\d{1,3}:\d{1,3}\s+/, '')
          .replace(/^[\[(]\d{1,3}[\])]\s*/, '')
          .replace(/^\d{1,3}\s+(?=[A-Z“"‘'—(])/, '')
          .replace(/\s+\[\d{1,3}\]\s+/g, ' ')
          .replace(/\s+\d{1,3}:\d{1,3}\s+/g, ' ')
          .trim()
      )
      .filter(Boolean);

    const joined = cleanedLines.join(' ').replace(/\s{2,}/g, ' ').trim();
    if (joined) {
      cleanedParagraphs.push(joined);
    }
  }

  return cleanedParagraphs;
}

/**
 * Parses plain text into verse-segmented paragraphs for Daily Reading
 * so verse numbers can be toggled cleanly on or off.
 */
export function parseVerseParagraphs(rawText: string): VerseSegment[][] {
  const blocks = rawText
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n+/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block) => {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && !/^(chapter|ch\.?)\s+\d+\b[:.\s]*$/i.test(l));

    const segments: VerseSegment[] = [];

    for (const line of lines) {
      const match = line.match(/^(?:\d{1,3}:)?(\d{1,3})\s+(.+)$/);
      if (match) {
        segments.push({
          verse: Number(match[1]),
          text: match[2].trim(),
        });
      } else {
        segments.push({
          text: line,
        });
      }
    }

    return segments;
  });
}

export interface ParsedImportResult {
  daily?: DailyReadingEntry[];
  continuous?: Record<number, ContinuousDayEntry>;
  fullBible?: ImportedBibleBooks;
  summary: string;
}

function normalizeBookKey(name: string): string {
  return name
    .trim()
    .replace(/^III\s+/i, '3 ')
    .replace(/^II\s+/i, '2 ')
    .replace(/^I\s+/i, '1 ')
    .toLowerCase()
    .replace(/^song of songs$/i, 'song of solomon')
    .replace(/^canticles$/i, 'song of solomon')
    .replace(/^revelation of john$/i, 'revelation')
    .replace(/^psalm$/i, 'psalms')
    .replace(/^revelations$/i, 'revelation')
    .replace(/[^a-z0-9]/g, '');
}

function extractChapterVerses(chapterValue: unknown): string[] {
  if (typeof chapterValue === 'string') {
    const joined = toContinuousProseParagraphs(chapterValue).join(' ');
    return joined ? [joined] : [];
  }
  if (Array.isArray(chapterValue)) {
    return chapterValue
      .map((v) => {
        if (typeof v === 'string') return v.trim();
        if (v && typeof v === 'object' && 'text' in v) {
          return String((v as Record<string, unknown>).text ?? '').trim();
        }
        return '';
      })
      .filter(Boolean);
  }
  if (chapterValue && typeof chapterValue === 'object') {
    if ('verses' in (chapterValue as Record<string, unknown>)) {
      return extractChapterVerses((chapterValue as Record<string, unknown>).verses);
    }
    const entries = Object.entries(chapterValue as Record<string, unknown>).sort(
      ([a], [b]) => Number(a) - Number(b)
    );
    return entries.map(([, val]) => String(val ?? '').trim()).filter(Boolean);
  }
  return [];
}

function tryParseFullBibleBooks(
  parsed: unknown
): Record<string, string[][]> | null {
  if (!parsed || typeof parsed !== 'object') return null;

  const canonicalByNorm = new Map(
    BIBLE_BOOKS.map((b) => [normalizeBookKey(b.name), b.id])
  );
  const resultBooks: Record<string, string[][]> = {};

  const recordBook = (rawName: string, chaptersObj: unknown) => {
    const bookId = canonicalByNorm.get(normalizeBookKey(rawName));
    if (!bookId) return;

    const chaptersList: string[][] = [];
    if (Array.isArray(chaptersObj)) {
      chaptersObj.forEach((chVal) => {
        const verses = extractChapterVerses(chVal);
        if (verses.length > 0) chaptersList.push(verses);
      });
    } else if (chaptersObj && typeof chaptersObj === 'object') {
      const sorted = Object.entries(chaptersObj as Record<string, unknown>).sort(
        ([a], [b]) => Number(a) - Number(b)
      );
      for (const [, chVal] of sorted) {
        const verses = extractChapterVerses(chVal);
        if (verses.length > 0) chaptersList.push(verses);
      }
    }

    if (chaptersList.length > 0) {
      resultBooks[bookId] = chaptersList;
    }
  };

  if (Array.isArray(parsed)) {
    for (const item of parsed) {
      if (item && typeof item === 'object') {
        const obj = item as Record<string, unknown>;
        const name = String(obj.name ?? obj.book ?? obj.title ?? '');
        const chapters = obj.chapters;
        if (name && chapters) recordBook(name, chapters);
      }
    }
    return Object.keys(resultBooks).length > 0 ? resultBooks : null;
  }

  const obj = parsed as Record<string, unknown>;
  if (Array.isArray(obj.books)) {
    return tryParseFullBibleBooks(obj.books);
  }
  if (obj.books && typeof obj.books === 'object') {
    return tryParseFullBibleBooks(obj.books);
  }

  let matchedBooks = 0;
  for (const [k, v] of Object.entries(obj)) {
    if (canonicalByNorm.has(normalizeBookKey(k))) {
      recordBook(k, v);
      matchedBooks++;
    }
  }

  return matchedBooks > 0 ? resultBooks : null;
}

export function validateAndParseImportJson(jsonString: string): ParsedImportResult {
  const parsed = JSON.parse(jsonString);

  const result: ParsedImportResult = {
    summary: '',
  };

  let dailyCount = 0;
  let continuousCount = 0;

  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
    const obj = parsed as Record<string, unknown>;

    if (Array.isArray(obj.dailyReadings)) {
      const mappedDaily: DailyReadingEntry[] = obj.dailyReadings.map(
        (item: Record<string, unknown>, idx: number) => {
          const rawParagraphs = Array.isArray(item.paragraphs) ? item.paragraphs : [];
          const normalizedParagraphs: VerseSegment[][] = rawParagraphs.map((p: unknown) => {
            if (typeof p === 'string') {
              return parseVerseParagraphs(p)[0] ?? [{ text: p }];
            }
            if (Array.isArray(p)) {
              return p.map((seg: Record<string, unknown>) => ({
                verse: typeof seg.verse === 'number' ? seg.verse : undefined,
                text: String(seg.text ?? ''),
              }));
            }
            return [{ text: '' }];
          });

          const rawTextFallback =
            typeof item.text === 'string' ? parseVerseParagraphs(item.text) : [];

          return {
            id: String(item.id ?? `imported-daily-${idx + 1}`),
            dayNumber: typeof item.dayNumber === 'number' ? item.dayNumber : idx + 1,
            title: String(item.title ?? `Daily Passage ${idx + 1}`),
            reference: String(item.reference ?? 'Imported NRSVue Reference'),
            genre: String(item.genre ?? 'Scripture'),
            covenantEra: String(item.covenantEra ?? 'Canonical Reading'),
            paragraphs: normalizedParagraphs.length > 0 ? normalizedParagraphs : rawTextFallback,
            notes: {
              ancientWorldAndSetting: String(
                (item.notes as Record<string, unknown> | undefined)?.ancientWorldAndSetting ??
                  'Locally imported NRSVue text. Consider the ancient cultural, political, and geographical world behind this passage.'
              ),
              genreAndIntent: String(
                (item.notes as Record<string, unknown> | undefined)?.genreAndIntent ??
                  'Observe the literary genre and the author’s purpose for the original audience.'
              ),
              languagesAndDevices: String(
                (item.notes as Record<string, unknown> | undefined)?.languagesAndDevices ??
                  'Watch for repeated key terms, structural contrasts, and ancient literary devices.'
              ),
              canonicalAndCovenant: String(
                (item.notes as Record<string, unknown> | undefined)?.canonicalAndCovenant ??
                  'Trace how this passage fits within God’s unfolding covenant story and wider canon.'
              ),
              textualAndTranslation: String(
                (item.notes as Record<string, unknown> | undefined)?.textualAndTranslation ??
                  'Locally loaded NRSVue text.'
              ),
              principleIds: Array.isArray(
                (item.notes as Record<string, unknown> | undefined)?.principleIds
              )
                ? ((item.notes as Record<string, unknown>).principleIds as number[])
                : [1, 3, 7, 8, 19],
            },
            isSample: false,
            sourceLabel: 'NRSVue (Locally Loaded)',
          };
        }
      );

      if (mappedDaily.length > 0) {
        result.daily = mappedDaily;
        dailyCount = mappedDaily.length;
      }
    }

    if (Array.isArray(obj.continuousDays)) {
      const mappedContinuous: Record<number, ContinuousDayEntry> = {};
      for (const item of obj.continuousDays as Record<string, unknown>[]) {
        const dayNum = Number(item.day);
        if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > 90) continue;

        let proseParagraphs: string[] = [];
        if (Array.isArray(item.proseParagraphs)) {
          proseParagraphs = toContinuousProseParagraphs(item.proseParagraphs.join('\n\n'));
        } else if (typeof item.text === 'string') {
          proseParagraphs = toContinuousProseParagraphs(item.text);
        }

        if (proseParagraphs.length === 0) continue;

        const baseMeta = ENTIRE_BIBLE_90_DAYS[dayNum - 1];
        mappedContinuous[dayNum] = {
          day: dayNum,
          title: String(item.title ?? baseMeta?.title ?? `Day ${dayNum} Reading`),
          reference: String(item.reference ?? baseMeta?.reference ?? `Day ${dayNum}`),
          era: String(item.era ?? baseMeta?.era ?? 'Imported Plan'),
          genre: String(item.genre ?? baseMeta?.genre ?? 'Continuous Prose'),
          covenantContext: String(
            item.covenantContext ?? baseMeta?.covenantContext ?? 'Canonical Narrative'
          ),
          proseParagraphs,
          notes: {
            ancientWorldAndSetting: String(
              (item.notes as Record<string, unknown> | undefined)?.ancientWorldAndSetting ??
                baseMeta?.notes.ancientWorldAndSetting ??
                'Locally loaded NRSVue reading. Read in light of the historical setting and original audience.'
            ),
            genreAndIntent: String(
              (item.notes as Record<string, unknown> | undefined)?.genreAndIntent ??
                baseMeta?.notes.genreAndIntent ??
                'Read continuously without verse interruptions to preserve the author’s full argument or narrative arc.'
            ),
            languagesAndDevices: String(
              (item.notes as Record<string, unknown> | undefined)?.languagesAndDevices ??
                baseMeta?.notes.languagesAndDevices ??
                'Notice structural bookends, parallelism, and repeated phrases across paragraphs.'
            ),
            canonicalAndCovenant: String(
              (item.notes as Record<string, unknown> | undefined)?.canonicalAndCovenant ??
                baseMeta?.notes.canonicalAndCovenant ??
                'Follow the covenantal trajectory and intertextual echoes linking to earlier Scripture.'
            ),
            textualAndTranslation: String(
              (item.notes as Record<string, unknown> | undefined)?.textualAndTranslation ??
                'Locally loaded NRSVue text.'
            ),
            principleIds: baseMeta?.notes.principleIds ?? [3, 7, 8, 9, 19],
          },
          isSample: false,
          sourceLabel: 'NRSVue (Locally Loaded)',
        };
        continuousCount++;
      }

      if (continuousCount > 0) {
        result.continuous = mappedContinuous;
      }
    }
  }

  // Full 66-book NRSVue JSON import
  if (continuousCount === 0) {
    const fullBooks = tryParseFullBibleBooks(parsed);
    if (fullBooks) {
      const mappedContinuous: Record<number, ContinuousDayEntry> = {};
      const translationLabel =
        parsed &&
        typeof parsed === 'object' &&
        !Array.isArray(parsed) &&
        typeof (parsed as Record<string, unknown>).translation === 'string'
          ? String((parsed as Record<string, unknown>).translation)
          : 'NRSVue (Locally Loaded)';

      result.fullBible = {
        translation: translationLabel,
        books: fullBooks,
      };

      const VERSES_PER_PARAGRAPH = 6;
      for (const plan of ENTIRE_BIBLE_90_SCHEDULE) {
        const dayParagraphs: string[] = [];
        for (const slice of plan.slices) {
          const bookChapters = fullBooks[slice.book.id];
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
              if (chunk) dayParagraphs.push(chunk);
            }
          }
        }

        if (dayParagraphs.length > 0) {
          const baseMeta = ENTIRE_BIBLE_90_DAYS[plan.day - 1];
          mappedContinuous[plan.day] = {
            ...baseMeta,
            reference: `${plan.reference} (${plan.totalChapters} chapters)`,
            proseParagraphs: dayParagraphs,
            notes: {
              ...baseMeta.notes,
              textualAndTranslation: `Loaded from your local ${translationLabel} import (${plan.reference}). All chapter and verse markers removed for uninterrupted continuous reading.`,
            },
            isSample: false,
            sourceLabel: translationLabel,
          };
          continuousCount++;
        }
      }

      if (continuousCount > 0) {
        result.continuous = mappedContinuous;
      }
    }
  }

  if (dailyCount === 0 && continuousCount === 0) {
    throw new Error(
      'No valid dailyReadings, continuousDays, or recognized 66-book NRSVue Bible JSON structure found.'
    );
  }

  const parts: string[] = [];
  if (dailyCount > 0) parts.push(`${dailyCount} daily reading(s)`);
  if (continuousCount > 0) parts.push(`${continuousCount} continuous day(s)`);
  if (result.fullBible) parts.push('full verse cross-reference lookup');
  result.summary = `Loaded ${parts.join(', ')} into local browser storage.`;
  return result;
}
