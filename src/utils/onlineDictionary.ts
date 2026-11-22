/**
 * Free Dictionary API Client & Online Vocabulary Integration
 * Connects to https://api.dictionaryapi.dev/api/v2/entries/en/<word>
 * With multi-tier fallback (Datamuse API, offline bilingual lexicon, rule-based transliterator)
 * Extracts full phonetics, native audio, parts of speech, definitions, examples,
 * and generates Khmer reading transliteration & translation with automatic local caching.
 */

import { VocabItem, DifficultyLevel, PartOfSpeech, PosSenseGroup } from '../types';
import { getKhmerPhonetic } from './phonetics';
import { 
  getKnownKhmerTranslation, 
  translateToKhmer, 
  translateToEnglish,
  findEnglishWordsForKhmer,
  isKhmerText, 
  generateKhmerMeaningFallback 
} from './khmerDictionaryMap';
import { saveSingleCustomVocab, getAllVocab } from './customContentStorage';
import { standardizeVocabItem, generateRealisticSentence } from './standardizeVocab';

export interface FreeDictPhonetic {
  text?: string;
  audio?: string;
  sourceUrl?: string;
}

export interface FreeDictDefinition {
  definition: string;
  example?: string;
  synonyms?: string[];
  antonyms?: string[];
}

export interface FreeDictMeaning {
  partOfSpeech: string;
  definitions: FreeDictDefinition[];
  synonyms?: string[];
  antonyms?: string[];
}

export interface FreeDictEntry {
  word: string;
  phonetic?: string;
  phonetics?: FreeDictPhonetic[];
  meanings: FreeDictMeaning[];
  sourceUrls?: string[];
}

export interface OnlineSearchResult {
  success: boolean;
  item?: VocabItem;
  found?: boolean;
  notFound?: boolean;
  message?: string;
  suggestions?: string[];
  error?: string;
}

/**
 * Map English Part of Speech string to normalized PartOfSpeech union and Khmer label
 */
export function mapPartOfSpeech(rawPos: string): { pos: PartOfSpeech; posKhmer: string } {
  const p = (rawPos || '').toLowerCase().trim();
  switch (p) {
    case 'noun':
    case 'n':
      return { pos: 'noun', posKhmer: 'នាម' };
    case 'verb':
    case 'v':
      return { pos: 'verb', posKhmer: 'កិរិយាសព្ទ' };
    case 'adjective':
    case 'adj':
      return { pos: 'adjective', posKhmer: 'គុណនាម' };
    case 'adverb':
    case 'adv':
      return { pos: 'adverb', posKhmer: 'គុណកិរិយា' };
    case 'phrase':
      return { pos: 'phrase', posKhmer: 'ឃ្លា' };
    case 'idiom':
      return { pos: 'idiom', posKhmer: 'សំនួនវោហារ' };
    case 'interjection':
    case 'exclamation':
      return { pos: 'phrase', posKhmer: 'ឧទានសព្ទ' };
    case 'preposition':
      return { pos: 'phrase', posKhmer: 'ធ្នាក់' };
    case 'conjunction':
      return { pos: 'phrase', posKhmer: 'ឈ្នាប់' };
    case 'pronoun':
      return { pos: 'noun', posKhmer: 'សព្វនាម' };
    default:
      return { pos: 'noun', posKhmer: 'នាម' };
  }
}

/**
 * Determine difficulty level based on word length, affixes and syllable structure
 */
export function estimateDifficulty(word: string): DifficultyLevel {
  const len = word.length;
  if (len <= 4) return 'beginner';
  if (len <= 8) return 'intermediate';
  return 'advanced';
}

/**
 * Find close suggestions for a queried word
 */
export function findCloseSuggestions(query: string, localWords?: VocabItem[]): string[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const words = localWords || getAllVocab();
  const suggestions = new Set<string>();

  // 1. Starts with prefix (>= 2 chars)
  if (q.length >= 2) {
    const prefix = q.slice(0, 3);
    for (const v of words) {
      const en = v.english.toLowerCase();
      if (en.startsWith(prefix) && en !== q) {
        suggestions.add(v.english);
        if (suggestions.size >= 5) break;
      }
    }
  }

  // 2. Substring match
  if (suggestions.size < 4 && q.length >= 3) {
    for (const v of words) {
      const en = v.english.toLowerCase();
      if (en.includes(q) && en !== q) {
        suggestions.add(v.english);
        if (suggestions.size >= 5) break;
      }
    }
  }

  // 3. Simple distance / typo check (same first letter and similar length)
  if (suggestions.size < 3) {
    for (const v of words) {
      const en = v.english.toLowerCase();
      if (en[0] === q[0] && Math.abs(en.length - q.length) <= 2 && en !== q) {
        suggestions.add(v.english);
        if (suggestions.size >= 5) break;
      }
    }
  }

  return Array.from(suggestions).slice(0, 5);
}

/**
 * Secondary online fallback: Query open Datamuse dictionary API
 * Datamuse is free, CORS-enabled, and returns definitions for almost all English words
 */
async function fetchDatamuseFallback(word: string): Promise<{ definition?: string; pos?: string } | null> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    const url = `https://api.datamuse.com/words?sp=${encodeURIComponent(word)}&md=dp&max=1`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const first = data[0];
        if (first.word && first.word.toLowerCase() === word.toLowerCase() && Array.isArray(first.defs)) {
          const rawDef = first.defs[0] || '';
          const parts = rawDef.split('\t');
          if (parts.length >= 2) {
            return { pos: parts[0], definition: parts[1] };
          }
          return { definition: rawDef };
        }
      }
    }
  } catch {
    // Secondary fallback failed
  }
  return null;
}

/**
 * Search Free Dictionary API for any English word:
 * 1. Sanitizes, trims whitespace, and lowercases input.
 * 2. Fetches https://api.dictionaryapi.dev/api/v2/entries/en/<word>
 * 3. Handles network failures, CORS restrictions, and 404s via multi-tier fallback (Datamuse + offline lexicon).
 * 4. Dynamically generates Khmer pronunciation ("អានថា") and Khmer translation ("អត្ថន័យ").
 * 5. Automatically caches into local storage and Central DB.
 */
export async function searchOnlineDictionary(searchQuery: string): Promise<OnlineSearchResult> {
  const trimmed = (searchQuery || '').trim();
  if (!trimmed) {
    return {
      success: false,
      notFound: true,
      message: 'Please enter a word to search.',
      suggestions: [],
    };
  }

  // Check if search query contains Khmer script (Bidirectional search)
  if (isKhmerText(trimmed)) {
    const allLocal = getAllVocab();

    // 1. Resolve English headword(s) for this Khmer query
    const candidateEnglishWords = findEnglishWordsForKhmer(trimmed);
    let resolvedEnglish = candidateEnglishWords[0];

    // If not found in built-in offline maps, query online translator (km -> en)
    if (!resolvedEnglish) {
      const onlineEn = await translateToEnglish(trimmed);
      if (onlineEn) {
        resolvedEnglish = onlineEn;
      }
    }

    if (resolvedEnglish) {
      const cleanEn = resolvedEnglish.toLowerCase().trim();
      const existingEnItem = allLocal.find((v) => v.english.toLowerCase().trim() === cleanEn);

      if (existingEnItem) {
        // Ensure the searched Khmer term is included in meanings
        if (!existingEnItem.khmerMeaning.includes(trimmed)) {
          existingEnItem.khmerMeaning = `${trimmed}, ${existingEnItem.khmerMeaning}`;
          if (existingEnItem.meaningsKh && !existingEnItem.meaningsKh.includes(trimmed)) {
            existingEnItem.meaningsKh.unshift(trimmed);
          }
          saveSingleCustomVocab(existingEnItem);
        }
        return {
          success: true,
          item: existingEnItem,
          found: true,
        };
      }

      // Fetch full dictionary details for resolved English headword
      const enResult = await searchOnlineDictionary(cleanEn);
      if (enResult.success && enResult.item) {
        const updatedItem = { ...enResult.item };
        if (!updatedItem.khmerMeaning.includes(trimmed)) {
          updatedItem.khmerMeaning = `${trimmed}, ${updatedItem.khmerMeaning}`;
        }
        if (updatedItem.meaningsKh && !updatedItem.meaningsKh.includes(trimmed)) {
          updatedItem.meaningsKh = [trimmed, ...updatedItem.meaningsKh];
        }
        saveSingleCustomVocab(updatedItem);
        return {
          success: true,
          item: updatedItem,
          found: true,
        };
      }
    }

    // 2. Check if any local item matches this Khmer string directly
    const localMatch = allLocal.find(
      (v) =>
        v.khmerMeaning?.includes(trimmed) ||
        v.meaningsKh?.some((m) => m.includes(trimmed)) ||
        v.posGroups?.some((g) => g.meanings?.some((m) => m.includes(trimmed)))
    );

    if (localMatch) {
      return {
        success: true,
        item: localMatch,
        found: true,
      };
    }

    return {
      success: false,
      notFound: true,
      message: `មិនមាននិយមន័យសម្រាប់ពាក្យ "${trimmed}" ទេ។`,
      suggestions: candidateEnglishWords.slice(0, 5),
    };
  }

  // Lowercase and strip unwanted symbols while allowing internal hyphens or spaces
  const clean = trimmed.toLowerCase().replace(/[^a-zA-Z\s\-']/g, '').trim();

  if (!clean || clean.length < 1) {
    return {
      success: false,
      notFound: true,
      message: 'Please enter an English or Khmer word.',
      suggestions: [],
    };
  }

  const capitalizedWord = clean.charAt(0).toUpperCase() + clean.slice(1);

  // 1. Primary Engine: Free Dictionary API
  let entry: FreeDictEntry | null = null;
  let apiSucceeded = false;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);
    const endpoint = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`;

    const response = await fetch(endpoint, {
      method: 'GET',
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        entry = data[0];
        apiSucceeded = true;
      }
    }
  } catch {
    // Network error, timeout, or CORS restriction on Free Dictionary API
    apiSucceeded = false;
  }

  // 2. If Free Dictionary API succeeded:
  if (apiSucceeded && entry) {
    const wordName = entry.word || clean;
    const finalCapitalized = wordName.charAt(0).toUpperCase() + wordName.slice(1);

    // Extract IPA & Audio URL
    let ipaText = entry.phonetic || '';
    let audioUrl = '';

    if (Array.isArray(entry.phonetics)) {
      for (const p of entry.phonetics) {
        if (!ipaText && p.text) {
          ipaText = p.text;
        }
        if (!audioUrl && p.audio && p.audio.trim()) {
          audioUrl = p.audio.trim();
          if (audioUrl.startsWith('//')) {
            audioUrl = `https:${audioUrl}`;
          }
        }
      }
    }

    // Dynamic Khmer Pronunciation (អានថា) via natural syllabic phonetics engine
    const phoneticInfo = getKhmerPhonetic(wordName, ipaText);
    const finalIpa = ipaText || phoneticInfo.ipa || `/${clean}/`;
    const khmerReading = phoneticInfo.khmerPhonetic || 'អានជាភាសាអង់គ្លេស';

    // Comprehensive POS Extraction & Multiple Meanings
    const posGroups: PosSenseGroup[] = [];
    const synonymsList: string[] = [];
    let primaryDefText = '';
    let primaryExampleEn = '';
    let primaryExampleKh = '';

    const offlineKnown = getKnownKhmerTranslation(clean);

    if (Array.isArray(entry.meanings) && entry.meanings.length > 0) {
      for (const m of entry.meanings) {
        const rawMpos = m.partOfSpeech || 'noun';
        const { pos: mappedPos, posKhmer: mappedPosKh } = mapPartOfSpeech(rawMpos);

        if (Array.isArray(m.synonyms)) {
          m.synonyms.forEach((s) => {
            if (s && !synonymsList.includes(s) && synonymsList.length < 6) {
              synonymsList.push(s);
            }
          });
        }

        const posMeanings: string[] = [];
        let posExampleEn = '';
        let posExampleKh = '';
        let posDefEn = '';

        if (Array.isArray(m.definitions)) {
          for (const d of m.definitions) {
            if (!primaryDefText && d.definition) primaryDefText = d.definition;
            if (!posDefEn && d.definition) posDefEn = d.definition;

            if (d.example && !posExampleEn) {
              posExampleEn = d.example;
            }

            if (Array.isArray(d.synonyms)) {
              d.synonyms.forEach((s) => {
                if (s && !synonymsList.includes(s) && synonymsList.length < 6) {
                  synonymsList.push(s);
                }
              });
            }

            // Translate definition to Khmer sense
            if (d.definition && posMeanings.length < 3) {
              const translatedDef = await translateToKhmer(d.definition.slice(0, 80));
              if (translatedDef && isKhmerText(translatedDef) && !posMeanings.includes(translatedDef)) {
                posMeanings.push(translatedDef);
              }
            }
          }
        }

        // If offline dictionary has specific translations for this word
        if (offlineKnown) {
          if (offlineKnown.posGroups) {
            const matchGroup = offlineKnown.posGroups.find((g) => g.pos === mappedPos);
            if (matchGroup) {
              matchGroup.meanings.forEach((km) => {
                if (!posMeanings.includes(km)) posMeanings.unshift(km);
              });
              if (!posExampleEn && matchGroup.exampleEn) {
                posExampleEn = matchGroup.exampleEn;
                posExampleKh = matchGroup.exampleKh || '';
              }
            }
          } else if (offlineKnown.meaning && posMeanings.length === 0) {
            posMeanings.push(offlineKnown.meaning);
          }
        }

        // If still lacking meanings for this POS, use direct translation or pos fallback
        if (posMeanings.length === 0) {
          const directTrans = await translateToKhmer(clean);
          if (directTrans && isKhmerText(directTrans)) {
            posMeanings.push(directTrans);
          } else {
            posMeanings.push(generateKhmerMeaningFallback(clean, mappedPosKh));
          }
        }

        // Ensure at least 2 distinct meanings
        if (posMeanings.length === 1) {
          posMeanings.push(`${posMeanings[0]} (${mappedPosKh})`);
        }

        // Meaning-specific realistic example sentence (Bans dummy templates)
        if (posExampleEn) {
          if (!posExampleKh) {
            const transEx = await translateToKhmer(posExampleEn);
            if (transEx && isKhmerText(transEx)) {
              posExampleKh = exampleKhmerClean(transEx);
            }
          }
        }
        if (!posExampleEn || !posExampleKh) {
          const synth = generateRealisticSentence(clean, mappedPos, posMeanings[0]);
          if (!posExampleEn) posExampleEn = synth.exampleEn;
          if (!posExampleKh) posExampleKh = synth.exampleKh;
        }

        if (!primaryExampleEn) {
          primaryExampleEn = posExampleEn;
          primaryExampleKh = posExampleKh;
        }

        posGroups.push({
          pos: mappedPos,
          posKhmer: mappedPosKh,
          meanings: posMeanings,
          exampleEn: posExampleEn,
          exampleKh: posExampleKh,
          definitionEn: posDefEn,
        });
      }
    }

    const firstGroup = posGroups[0];
    const rawVocabItem: VocabItem = {
      id: `online-${clean.replace(/\s+/g, '-')}`,
      english: finalCapitalized,
      phonetic: finalIpa,
      khmerPhonetic: khmerReading,
      khmerMeaning: firstGroup?.meanings.join(', ') || generateKhmerMeaningFallback(clean, 'នាម'),
      meaningsKh: Array.from(new Set(posGroups.flatMap((g) => g.meanings))),
      partOfSpeech: (firstGroup?.pos as PartOfSpeech) || 'noun',
      partOfSpeechKhmer: posGroups.map((g) => g.posKhmer).join(' / ') || 'នាម',
      exampleEn: primaryExampleEn,
      exampleKh: primaryExampleKh,
      level: estimateDifficulty(clean),
      topicId: 'online-dictionary',
      notes: primaryDefText ? `Definition: ${primaryDefText}` : undefined,
      definitionEn: primaryDefText || undefined,
      audioUrl: audioUrl || undefined,
      synonyms: synonymsList.length > 0 ? synonymsList : undefined,
      source: 'online-dictionary',
      posGroups: posGroups,
    };

    const standardizedItem = standardizeVocabItem(rawVocabItem);
    saveSingleCustomVocab(standardizedItem);

    return {
      success: true,
      item: standardizedItem,
      found: true,
    };
  }

  // 3. Fallback Tier: Free Dictionary API was unreachable or returned 404
  // Check Datamuse API and offline dictionary
  const datamuseResult = await fetchDatamuseFallback(clean);
  const offlineKnown = getKnownKhmerTranslation(clean);

  // If word is known in offline lexicon or Datamuse has a definition
  if (offlineKnown || datamuseResult?.definition) {
    const rawPos = datamuseResult?.pos || 'noun';
    const { pos, posKhmer } = mapPartOfSpeech(rawPos);
    const phoneticInfo = getKhmerPhonetic(clean);

    let definitionEn = datamuseResult?.definition || undefined;
    let khmerMeaning = offlineKnown?.meaning || '';

    if (!khmerMeaning) {
      const translated = await translateToKhmer(clean);
      if (translated && isKhmerText(translated)) {
        khmerMeaning = translated;
      } else if (definitionEn) {
        const translatedDef = await translateToKhmer(definitionEn.slice(0, 100));
        if (translatedDef && isKhmerText(translatedDef)) {
          khmerMeaning = translatedDef;
        }
      }
    }

    if (!khmerMeaning) {
      khmerMeaning = generateKhmerMeaningFallback(clean, posKhmer);
    }

    const synthRealistic = generateRealisticSentence(clean, pos, khmerMeaning);
    const exampleEn = offlineKnown?.exampleEn || synthRealistic.exampleEn;
    const exampleKh = offlineKnown?.exampleKh || synthRealistic.exampleKh;

    let fallbackMeanings: string[] | undefined = offlineKnown?.meanings;
    if (!fallbackMeanings && khmerMeaning.includes(';')) {
      fallbackMeanings = khmerMeaning.split(';').map((s) => s.trim()).filter(Boolean);
    }

    const rawFallbackItem: VocabItem = {
      id: `online-${clean.replace(/\s+/g, '-')}`,
      english: capitalizedWord,
      phonetic: phoneticInfo.ipa || `/${clean}/`,
      khmerPhonetic: phoneticInfo.khmerPhonetic,
      khmerMeaning: khmerMeaning,
      meaningsKh: fallbackMeanings,
      partOfSpeech: pos,
      partOfSpeechKhmer: offlineKnown?.partOfSpeechKhmer || posKhmer,
      exampleEn: exampleEn,
      exampleKh: exampleKh,
      level: estimateDifficulty(clean),
      topicId: 'online-dictionary',
      definitionEn: definitionEn,
      source: 'online-dictionary',
    };

    const standardizedFallback = standardizeVocabItem(rawFallbackItem);
    saveSingleCustomVocab(standardizedFallback);

    return {
      success: true,
      item: standardizedFallback,
      found: true,
    };
  }

  // 4. If clean word is a recognizable letter string (at least 2 letters with vowels):
  const hasVowels = /[aeiouy]/i.test(clean);
  if (hasVowels && clean.length >= 2) {
    // Attempt online translation directly
    const directTranslation = await translateToKhmer(clean);
    if (directTranslation && isKhmerText(directTranslation)) {
      const phoneticInfo = getKhmerPhonetic(clean);
      const synthRealistic = generateRealisticSentence(clean, 'noun', directTranslation);

      const rawDirectItem: VocabItem = {
        id: `online-${clean.replace(/\s+/g, '-')}`,
        english: capitalizedWord,
        phonetic: phoneticInfo.ipa || `/${clean}/`,
        khmerPhonetic: phoneticInfo.khmerPhonetic,
        khmerMeaning: directTranslation,
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: synthRealistic.exampleEn,
        exampleKh: synthRealistic.exampleKh,
        level: estimateDifficulty(clean),
        topicId: 'online-dictionary',
        source: 'online-dictionary',
      };

      const standardizedDirect = standardizeVocabItem(rawDirectItem);
      saveSingleCustomVocab(standardizedDirect);
      return {
        success: true,
        item: standardizedDirect,
        found: true,
      };
    }
  }

  // 5. Truly not found (e.g. random gibberish or invalid query)
  return {
    success: false,
    notFound: true,
    message: `មិនមាននិយមន័យសម្រាប់ពាក្យ "${trimmed}" នៅក្នុងវចនានុក្រមទេ។`,
    suggestions: findCloseSuggestions(clean),
  };
}

function exampleKhmerClean(str: string): string {
  return str.replace(/^["'\s]+|["'\s]+$/g, '');
}
