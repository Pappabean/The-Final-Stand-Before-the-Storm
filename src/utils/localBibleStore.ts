import { ContinuousDayEntry, DailyReadingEntry } from '../types/reader';

export interface ImportedBibleBooks {
  translation: string;
  books: Record<string, string[][]>;
}

const DB_NAME = 'nrsvue_reader_local_db';
const DB_VERSION = 1;
const STORE_NAME = 'imported_texts';
const RECORD_KEY = 'active_imports';

export interface StoredImportedTexts {
  daily: DailyReadingEntry[] | null;
  continuous: Record<number, ContinuousDayEntry> | null;
  fullBible: ImportedBibleBooks | null;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveImportedBibleData(data: StoredImportedTexts): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(data, RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Fallback silently if storage is blocked
  }
}

export async function loadImportedBibleData(): Promise<StoredImportedTexts | null> {
  try {
    const db = await openDb();
    const result = await new Promise<StoredImportedTexts | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(RECORD_KEY);
      req.onsuccess = () => resolve((req.result as StoredImportedTexts | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return result;
  } catch {
    return null;
  }
}

export async function clearImportedBibleData(): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Ignore
  }
}
