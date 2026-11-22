/**
 * Robust IndexedDB Storage Engine for English Khmer Academy
 * Provides persistent database backing for user accounts, profile data,
 * member directory, and student learning progress to ensure data is never lost.
 */
import { UserAccount, AppMember, UserProgress, Lesson, QuizQuestion, VocabItem } from '../types';

const DB_NAME = 'EnglishKhmerAcademy_DB';
const DB_VERSION = 3;

const STORE_ACCOUNTS = 'accounts';
const STORE_MEMBERS = 'members';
const STORE_PROGRESS = 'progress';
const STORE_LESSONS = 'lessons';
const STORE_QUIZZES = 'quizzes';
const STORE_VOCAB = 'vocabulary';
const STORE_IMAGES = 'uploaded_images';

let dbInstance: IDBDatabase | null = null;

function getIndexedDB(): IDBFactory | null {
  if (typeof window === 'undefined') return null;
  return window.indexedDB || (window as unknown as { mozIndexedDB?: IDBFactory }).mozIndexedDB || (window as unknown as { webkitIndexedDB?: IDBFactory }).webkitIndexedDB;
}

export function openDatabase(): Promise<IDBDatabase | null> {
  const idb = getIndexedDB();
  if (!idb) return Promise.resolve(null);
  if (dbInstance) return Promise.resolve(dbInstance);

  return new Promise((resolve) => {
    try {
      const request = idb.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_ACCOUNTS)) {
          const accountStore = db.createObjectStore(STORE_ACCOUNTS, { keyPath: 'id' });
          accountStore.createIndex('userIdentifier', 'userIdentifier', { unique: false });
          accountStore.createIndex('email', 'email', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORE_MEMBERS)) {
          const memberStore = db.createObjectStore(STORE_MEMBERS, { keyPath: 'id' });
          memberStore.createIndex('email', 'email', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORE_PROGRESS)) {
          db.createObjectStore(STORE_PROGRESS, { keyPath: 'identifier' });
        }
        if (!db.objectStoreNames.contains(STORE_LESSONS)) {
          db.createObjectStore(STORE_LESSONS, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_QUIZZES)) {
          db.createObjectStore(STORE_QUIZZES, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_VOCAB)) {
          db.createObjectStore(STORE_VOCAB, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_IMAGES)) {
          db.createObjectStore(STORE_IMAGES, { keyPath: 'id' });
        }
      };

      request.onsuccess = (event: Event) => {
        dbInstance = (event.target as IDBOpenDBRequest).result;
        resolve(dbInstance);
      };

      request.onerror = () => {
        resolve(null);
      };
    } catch {
      resolve(null);
    }
  });
}

/**
 * Mirror account to IndexedDB
 */
export async function idbSaveAccount(account: UserAccount): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_ACCOUNTS, 'readwrite');
    const store = tx.objectStore(STORE_ACCOUNTS);
    store.put(account);
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Mirror all accounts to IndexedDB
 */
export async function idbSaveAllAccounts(accounts: UserAccount[]): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_ACCOUNTS, 'readwrite');
    const store = tx.objectStore(STORE_ACCOUNTS);
    accounts.forEach((acc) => store.put(acc));
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Get all accounts from IndexedDB
 */
export async function idbGetAllAccounts(): Promise<UserAccount[]> {
  try {
    const db = await openDatabase();
    if (!db) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_ACCOUNTS, 'readonly');
      const store = tx.objectStore(STORE_ACCOUNTS);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as UserAccount[]) || []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

/**
 * Mirror member to IndexedDB
 */
export async function idbSaveMember(member: AppMember): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_MEMBERS, 'readwrite');
    const store = tx.objectStore(STORE_MEMBERS);
    store.put(member);
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Mirror all members to IndexedDB
 */
export async function idbSaveAllMembers(members: AppMember[]): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_MEMBERS, 'readwrite');
    const store = tx.objectStore(STORE_MEMBERS);
    members.forEach((m) => store.put(m));
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Get all members from IndexedDB
 */
export async function idbGetAllMembers(): Promise<AppMember[]> {
  try {
    const db = await openDatabase();
    if (!db) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_MEMBERS, 'readonly');
      const store = tx.objectStore(STORE_MEMBERS);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as AppMember[]) || []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

/**
 * Mirror user progress to IndexedDB
 */
export async function idbSaveProgress(identifier: string, progress: UserProgress): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_PROGRESS, 'readwrite');
    const store = tx.objectStore(STORE_PROGRESS);
    store.put({ identifier: identifier.trim().toLowerCase(), progress, updatedAt: new Date().toISOString() });
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Get progress from IndexedDB
 */
export async function idbGetProgress(identifier: string): Promise<UserProgress | null> {
  try {
    const db = await openDatabase();
    if (!db) return null;
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_PROGRESS, 'readonly');
      const store = tx.objectStore(STORE_PROGRESS);
      const req = store.get(identifier.trim().toLowerCase());
      req.onsuccess = () => {
        const res = req.result;
        resolve(res?.progress || null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

/**
 * Save all custom lessons to IndexedDB
 */
export async function idbSaveAllLessons(lessons: Lesson[]): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_LESSONS, 'readwrite');
    const store = tx.objectStore(STORE_LESSONS);
    lessons.forEach((lesson) => store.put(lesson));
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Get all custom lessons from IndexedDB
 */
export async function idbGetAllLessons(): Promise<Lesson[]> {
  try {
    const db = await openDatabase();
    if (!db) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_LESSONS, 'readonly');
      const store = tx.objectStore(STORE_LESSONS);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as Lesson[]) || []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

/**
 * Save all custom quiz questions to IndexedDB
 */
export async function idbSaveAllQuizzes(quizzes: QuizQuestion[]): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_QUIZZES, 'readwrite');
    const store = tx.objectStore(STORE_QUIZZES);
    quizzes.forEach((q) => store.put(q));
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Get all custom quiz questions from IndexedDB
 */
export async function idbGetAllQuizzes(): Promise<QuizQuestion[]> {
  try {
    const db = await openDatabase();
    if (!db) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_QUIZZES, 'readonly');
      const store = tx.objectStore(STORE_QUIZZES);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as QuizQuestion[]) || []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

/**
 * Save all custom vocabulary/flashcards to IndexedDB
 */
export async function idbSaveAllVocab(vocab: VocabItem[]): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_VOCAB, 'readwrite');
    const store = tx.objectStore(STORE_VOCAB);
    vocab.forEach((v) => store.put(v));
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Get all custom vocabulary/flashcards from IndexedDB
 */
export async function idbGetAllVocab(): Promise<VocabItem[]> {
  try {
    const db = await openDatabase();
    if (!db) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_VOCAB, 'readonly');
      const store = tx.objectStore(STORE_VOCAB);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as VocabItem[]) || []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

/**
 * Delete a specific vocabulary item from IndexedDB
 */
export async function idbDeleteVocab(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_VOCAB, 'readwrite');
    const store = tx.objectStore(STORE_VOCAB);
    store.delete(id);
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Clear all vocabulary items from IndexedDB
 */
export async function idbClearAllVocab(): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_VOCAB, 'readwrite');
    const store = tx.objectStore(STORE_VOCAB);
    store.clear();
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Mirror uploaded image (Base64) to IndexedDB
 */
export async function idbSaveUploadedImage(img: { id: string; url: string; titleEn: string; titleKh: string; uploadedAt?: number; targetLevel?: string }): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_IMAGES, 'readwrite');
    const store = tx.objectStore(STORE_IMAGES);
    store.put(img);
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Mirror all uploaded images to IndexedDB
 */
export async function idbSaveAllUploadedImages(imgs: any[]): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_IMAGES, 'readwrite');
    const store = tx.objectStore(STORE_IMAGES);
    imgs.forEach((img) => store.put(img));
  } catch {
    // Non-blocking fallback
  }
}

/**
 * Get all uploaded images from IndexedDB
 */
export async function idbGetAllUploadedImages(): Promise<any[]> {
  try {
    const db = await openDatabase();
    if (!db) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_IMAGES, 'readonly');
      const store = tx.objectStore(STORE_IMAGES);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

/**
 * Delete an uploaded image from IndexedDB
 */
export async function idbDeleteUploadedImage(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    if (!db) return;
    const tx = db.transaction(STORE_IMAGES, 'readwrite');
    const store = tx.objectStore(STORE_IMAGES);
    store.delete(id);
  } catch {
    // Non-blocking fallback
  }
}

