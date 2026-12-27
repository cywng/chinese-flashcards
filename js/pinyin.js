/**
 * Pinyin Conversion, Tone Mark Formatter, Character Breakdown & Smart Vocab Parser
 * Zero duplicate starter-deck dataset; lazy pinyin-pro CDN loader only for rare chars.
 */

import { PHRASE_PINYIN, CHAR_PINYIN, CHAR_GLOSSARY } from './pinyin-dict.js';
import { storage } from './storage.js';

const TONE_VOWELS = {
  a: ['ā', 'á', 'ǎ', 'à'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ']
};

const MAX_PHRASE_LEN = 5;
const PINYIN_PRO_CDN = 'https://cdn.jsdelivr.net/npm/pinyin-pro@3.27.0/dist/index.js';

// Hoisted regexes (avoids recompilation inside parsing loops)
const RE_NUMBERED_SYLLABLE = /^([a-zA-ZüÜvV:]+)([1-5])$/;
const RE_GLUED_SYLLABLES = /([a-zA-ZüÜvV:]+[1-5])(?=[a-zA-ZüÜvV:])/g;
const RE_WHITESPACE_SPLIT = /(\s+)/;
const RE_WHITESPACE_ONLY = /^\s+$/;
const RE_HANZI = /[\u4e00-\u9fff]/;
const RE_HANZI_ONLY = /^[\u4e00-\u9fff]+$/;
const RE_NON_HANZI = /[^\u4e00-\u9fff]/g;
const RE_HANZI_EXT = /[\u2e80-\u2eff\u4e00-\u9fff]/;
const RE_TONE_MARKS = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;
const RE_NUMBERED_PINYIN = /^[a-zA-ZüÜvV:\s]+[1-5](\s+[a-zA-ZüÜvV:]+[1-5])*$/;
const RE_ASCII_WORDS = /^[a-zA-Z\s]+$/;
const RE_BRACKET = /^([\u4e00-\u9fff\s/·]+)\s*[([【（]([^)\]】）]+)[)\]】）]\s*[-:：—|,\t]?\s*(.*)$/;
const RE_DELIMITER = /\t|\s*\|\s*|\s+[-—–]\s+|\s*[:：;；]\s*|\s*,\s*/;
const RE_HANZI_ENG = /^([\u4e00-\u9fff]+)\s+([a-zA-Z0-9].*)$/;
const RE_CHINESE_SPLIT = /[\s，、。！？]+/;

let _pinyinProRequested = false;

function getPinyinPro() {
  return typeof globalThis !== 'undefined' && typeof globalThis.pinyinPro?.pinyin === 'function'
    ? globalThis.pinyinPro.pinyin
    : null;
}

function loadPinyinProIfNeeded() {
  if (_pinyinProRequested || getPinyinPro() || typeof document === 'undefined') return;
  _pinyinProRequested = true;
  const script = document.createElement('script');
  script.src = PINYIN_PRO_CDN;
  script.async = true;
  document.head.appendChild(script);
}

function lookupKnownCard(hanzi) {
  const decks = storage.getDecks();
  for (let i = 0; i < decks.length; i++) {
    const cards = decks[i].cards;
    for (let j = 0; j < cards.length; j++) {
      if (cards[j].hanzi === hanzi) return cards[j];
    }
  }
  return null;
}

/** O(L) bounded substring check against PHRASE_PINYIN */
function hasPolyphonicPhrase(text) {
  const n = text.length;
  for (let i = 0; i < n; i++) {
    const maxLen = Math.min(MAX_PHRASE_LEN, n - i);
    for (let len = 2; len <= maxLen; len++) {
      if (PHRASE_PINYIN[text.slice(i, i + len)]) return true;
    }
  }
  return false;
}

function syllableNumberToTone(syllable) {
  const match = syllable.match(RE_NUMBERED_SYLLABLE);
  if (!match) return syllable;

  const base = match[1].toLowerCase().replace(/u:|v/g, 'ü');
  const toneIndex = parseInt(match[2], 10) - 1;
  if (toneIndex === 4) return base; // neutral tone 5

  // 1. 'a' or 'e' always takes the tone mark
  // 2. In 'ou', 'o' takes the tone mark
  // 3. Otherwise, the last vowel takes the tone mark
  let targetVowel = null;
  if (base.includes('a')) {
    targetVowel = 'a';
  } else if (base.includes('e')) {
    targetVowel = 'e';
  } else if (base.includes('ou')) {
    targetVowel = 'o';
  } else {
    for (let i = base.length - 1; i >= 0; i--) {
      if ('iouü'.includes(base[i])) {
        targetVowel = base[i];
        break;
      }
    }
  }

  return targetVowel ? base.replace(targetVowel, TONE_VOWELS[targetVowel][toneIndex]) : base;
}

function convertNumberedPinyin(str) {
  if (!str) return '';
  return str
    .replace(RE_GLUED_SYLLABLES, '$1 ')
    .split(RE_WHITESPACE_SPLIT)
    .map(token => (RE_WHITESPACE_ONLY.test(token) ? token : syllableNumberToTone(token)))
    .join('');
}

/**
 * Generates tone-marked Pinyin for any Chinese string.
 * Uses polyphonic menu dictionary first, then pinyin-pro (if loaded), then offline dictionary fallback.
 */
export function generatePinyin(text) {
  if (!text) return '';
  const clean = text.trim();

  if (PHRASE_PINYIN[clean]) return PHRASE_PINYIN[clean];
  const known = lookupKnownCard(clean);
  if (known?.pinyin) return known.pinyin;

  const pinyinProFn = getPinyinPro();
  if (pinyinProFn && !hasPolyphonicPhrase(clean)) {
    try {
      return pinyinProFn(clean, { toneType: 'symbol', type: 'array' }).join(' ');
    } catch (_) {
      // Fall through to offline engine
    }
  }

  // Offline greedy longest-match phrase & character lookup
  const result = [];
  let i = 0;
  let hitUnknown = false;
  while (i < clean.length) {
    let matchedPhrase = false;
    // Try 5, 4, 3, 2 char phrases in PHRASE_PINYIN
    for (let len = Math.min(MAX_PHRASE_LEN, clean.length - i); len >= 2; len--) {
      const sub = clean.slice(i, i + len);
      if (PHRASE_PINYIN[sub]) {
        result.push(PHRASE_PINYIN[sub]);
        i += len;
        matchedPhrase = true;
        break;
      }
    }
    if (matchedPhrase) continue;

    const ch = clean[i];
    if (CHAR_PINYIN[ch]) {
      result.push(CHAR_PINYIN[ch]);
    } else if (pinyinProFn) {
      result.push(pinyinProFn(ch, { toneType: 'symbol' }));
    } else if (RE_HANZI.test(ch)) {
      result.push('?');
      hitUnknown = true;
    } else if (!RE_WHITESPACE_ONLY.test(ch)) {
      result.push(ch);
    }
    i++;
  }

  if (hitUnknown) loadPinyinProIfNeeded();
  return result.join(' ').replace(/\s+/g, ' ').trim();
}

export function getCharacterBreakdown(hanzi, precomputedPinyin = null) {
  if (!hanzi) return [];
  const chars = Array.from(hanzi).filter(ch => RE_HANZI_EXT.test(ch));
  const rawPinyin = (precomputedPinyin || generatePinyin(hanzi)).trim();

  if (chars.length === 1) {
    return [{
      char: chars[0],
      pinyin: rawPinyin.replace(/["“”()]/g, '').trim() || CHAR_PINYIN[chars[0]] || '',
      gloss: CHAR_GLOSSARY[chars[0]] || null
    }];
  }

  const phrasePinyinParts = rawPinyin
    .split(/\s+/)
    .map(token => token.replace(/["“”(),，]/g, '').trim())
    .filter(token => token && !/^(?:\/|\||-|—|vs)$/i.test(token));

  return chars.map((ch, idx) => ({
    char: ch,
    pinyin: phrasePinyinParts[idx] || CHAR_PINYIN[ch] || '',
    gloss: CHAR_GLOSSARY[ch] || null
  }));
}

export function inferMeaningAndNotes(hanzi, precomputedPinyin = null) {
  const clean = hanzi.trim();
  const known = lookupKnownCard(clean);
  if (known) {
    return { meaning: known.meaning || '', notes: known.notes || '' };
  }

  const breakdown = getCharacterBreakdown(clean, precomputedPinyin);
  const glossedChars = breakdown.filter(b => b.gloss);

  if (glossedChars.length > 0) {
    const literalParts = breakdown.map(b => (b.gloss ? b.gloss.split('/')[0].trim() : b.char));
    const notesParts = glossedChars.map(b => `${b.char} (${b.pinyin}) = ${b.gloss}`);
    return {
      meaning: `Literal: ${literalParts.join(' + ')}`,
      notes: notesParts.join(' · ')
    };
  }

  return { meaning: '', notes: '' };
}

function looksLikePinyin(str) {
  if (!str) return false;
  const s = str.trim();
  if (!s || RE_HANZI.test(s)) return false;
  return RE_TONE_MARKS.test(s) || RE_NUMBERED_PINYIN.test(s);
}

/**
 * Smart multi-format vocabulary parser.
 */
export function parseVocabInput(rawText) {
  if (!rawText || !rawText.trim()) return [];

  const lines = rawText.split(/\r?\n/);
  const parsedItems = [];
  const pushItem = (hanzi, explicitPinyin = '', explicitMeaning = '') => {
    const pinyin = explicitPinyin || generatePinyin(hanzi);
    const inferred = inferMeaningAndNotes(hanzi, pinyin);
    parsedItems.push({
      hanzi,
      pinyin,
      meaning: explicitMeaning || inferred.meaning,
      notes: inferred.notes
    });
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Case 1: Bracketed format e.g. "红烧肉 (hóng shāo ròu) - Braised pork belly"
    const bracketMatch = line.match(RE_BRACKET);
    if (bracketMatch) {
      const hanzi = bracketMatch[1].trim();
      const middle = bracketMatch[2].trim();
      const rest = bracketMatch[3].trim();
      if (looksLikePinyin(middle)) {
        pushItem(hanzi, convertNumberedPinyin(middle), rest);
      } else {
        pushItem(hanzi, '', rest ? `${middle} — ${rest}` : middle);
      }
      continue;
    }

    // Case 2: Delimited format (tab, pipe, dash, colon, semicolon, comma)
    if (RE_DELIMITER.test(line)) {
      const parts = line.split(RE_DELIMITER).map(p => p.trim()).filter(Boolean);

      if (parts.every(p => RE_HANZI_ONLY.test(p))) {
        for (const word of parts) pushItem(word);
        continue;
      }

      if (parts.length >= 3) {
        const [hanzi, second, ...rest] = parts;
        const third = rest.join(' · ');
        if (looksLikePinyin(second) || RE_ASCII_WORDS.test(second)) {
          pushItem(hanzi, convertNumberedPinyin(second), third);
        } else {
          pushItem(hanzi, '', `${second} (${third})`);
        }
        continue;
      }

      if (parts.length === 2) {
        const [hanzi, second] = parts;
        if (looksLikePinyin(second)) {
          pushItem(hanzi, convertNumberedPinyin(second));
        } else {
          pushItem(hanzi, '', second);
        }
        continue;
      }
    }

    // Case 3: Single line "红烧牛肉面 Braised beef noodle soup"
    const hanziEnglishMatch = line.match(RE_HANZI_ENG);
    if (hanziEnglishMatch) {
      const hanzi = hanziEnglishMatch[1].trim();
      const rest = hanziEnglishMatch[2].trim();
      if (looksLikePinyin(rest)) {
        pushItem(hanzi, convertNumberedPinyin(rest));
      } else {
        pushItem(hanzi, '', rest);
      }
      continue;
    }

    // Case 4: Pure Chinese words separated by spaces / Chinese punctuation
    const tokens = line.split(RE_CHINESE_SPLIT);
    for (let j = 0; j < tokens.length; j++) {
      const cleanHanzi = tokens[j].trim().replace(RE_NON_HANZI, '');
      if (cleanHanzi && RE_HANZI.test(cleanHanzi)) pushItem(cleanHanzi);
    }
  }

  return parsedItems;
}
