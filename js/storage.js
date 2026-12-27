/**
 * LocalStorage Manager for Decks, Cards, Study Progress & Settings
 * Uses dynamic starter-decks import, zero-copy virtual group decks,
 * O(1) Map indices, and coalesced persistence for snappy mobile performance.
 */

const STORAGE_KEYS = {
  DECKS: 'hanzi_menu_decks_v1',
  ACTIVE_DECK: 'hanzi_menu_active_deck_v1',
  SETTINGS: 'hanzi_menu_settings_v1',
  MIGRATION_V3: 'hanzi_menu_migration_v3_remove_old_lessons',
  STARTER_VERSION: 'hanzi_menu_starter_ver_v1'
};

const STARTER_SCHEMA_VERSION = 'v5';

const STARTER_CARD_PATCHES_V5 = {
  'nr-18': {
    pinyin: { old: 'hóng yǒu chāo shǒu', next: 'hóng yóu chāo shǒu' }
  },
  'nr-21': {
    notes: {
      old: 'Literally "meat挟(sandwiched in) flatbread"—the Chinese burger!',
      next: 'Literally "meat 夹 (jiā, sandwiched in) flatbread"—the Chinese burger!'
    }
  },
  'cd-2': {
    notes: {
      old: '魚香 (garlic-pickled chili-vinegar flavor, no fish) + 肉丝 (shredded pork).',
      next: '鱼香 (garlic-pickled chili-vinegar flavor, no fish) + 肉丝 (shredded pork).'
    }
  },
  'cd-4': {
    meaning: {
      old: 'Twice-cooked pork belly (simmered then wok-seared with chili bean paste & garlic苗)',
      next: 'Twice-cooked pork belly (simmered then wok-seared with chili bean paste & garlic sprouts (蒜苗))'
    }
  },
  'cf-6': {
    meaning: {
      old: 'Simmered in spiced master soy broth',
      next: 'Spiced master soy brine (for simmering meats, eggs & tofu)'
    }
  },
  'cf-1': {
    meaning: {
      old: 'Braised in dark soy sauce ("red-cooked")',
      next: 'Braised in soy sauce & sugar ("red-cooked")'
    }
  },
  'bt-16': {
    meaning: {
      old: 'Rich condensed/cold-filtered milk caffe latte',
      next: 'Rich ultra-filtered thick-milk latte'
    }
  },
  'ms-2': {
    notes: {
      old: '里脊 = inner spine tenderloin. Super soft, boneless, fat-free cut (e.g. 糖醋里脊).',
      next: '里脊 = inner spine tenderloin. Super soft, boneless, very lean cut (e.g. 糖醋里脊).'
    }
  }
};

const LEGACY_LESSON_IDS = new Set([
  'deck-level9-lesson1',
  'deck-level9-week2',
  'deck-level9-week3',
  'deck-level9-week4',
  'deck-level9-week5'
]);

const CURATED_DECK_IDS = new Set(['deck-curated-phrases', 'deck-curated-vocab']);

const DEFAULT_SETTINGS = {
  studyMode: 'hanzi-first', // 'hanzi-first' | 'recall-first'
  menuFont: 'sans',         // 'sans' | 'serif'
  autoPlayAudio: true,      // Auto-speak on card flip (never on front in hanzi-first mode!)
  speechRate: 0.88,
  theme: 'dark',
  studyFilter: 'all',       // 'all' | 'unmastered' | 'learning'
  showBreakdown: true       // Show character-by-character building blocks on card back
};

const RE_LESSON_NAME = /lesson|课|第/i;

let _decksCache = null;
let _deckById = new Map();
let _cardIndex = new Map();
let _activeDeckIdCache = null;
let _activeDeckCache = null;
let _settingsCache = null;
let _saveTimer = null;
let _dirtyDecks = false;

function rebuildIndices(decks) {
  _deckById = new Map();
  _cardIndex = new Map();
  for (let i = 0; i < decks.length; i++) {
    const deck = decks[i];
    _deckById.set(deck.id, deck);
    const cards = deck.cards;
    for (let j = 0; j < cards.length; j++) {
      _cardIndex.set(cards[j].id, { deck, card: cards[j] });
    }
  }
}

function collectCards(decks) {
  const out = [];
  for (let i = 0; i < decks.length; i++) {
    const cards = decks[i].cards;
    for (let j = 0; j < cards.length; j++) {
      out.push(cards[j]);
    }
  }
  return out;
}

function writeDecksNow() {
  if (!_dirtyDecks || !_decksCache) return;
  _dirtyDecks = false;
  try {
    localStorage.setItem(STORAGE_KEYS.DECKS, JSON.stringify(_decksCache));
  } catch (err) {
    console.error('Failed to save decks to localStorage:', err);
  }
}

// Flush pending card ratings immediately on tab switch / app close
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => storage.flush());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') storage.flush();
  });
}

export const storage = {
  isDeckEnabled(deck) {
    return deck?.enabled !== false;
  },

  isLessonDeck(deck) {
    return deck?.category === 'lesson' || RE_LESSON_NAME.test(deck?.name || '');
  },

  /**
   * Async bootstrap: skips loading/parsing starter-decks.js (~2,170 lines)
   * on returning visits whose localStorage schema is already up to date.
   */
  async init() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DECKS);
      const parsed = raw ? JSON.parse(raw) : null;
      const migrated = localStorage.getItem(STORAGE_KEYS.MIGRATION_V3) === '1';
      const versionOk = localStorage.getItem(STORAGE_KEYS.STARTER_VERSION) === STARTER_SCHEMA_VERSION;

      // Fast path: 99% of returning mobile loads skip starter-decks.js completely
      if (Array.isArray(parsed) && parsed.length > 0 && migrated && versionOk) {
        _decksCache = parsed;
        _activeDeckCache = null;
        rebuildIndices(parsed);
        return parsed;
      }

      // Slow path: first run, schema upgrade, or pending MIGRATION_V3
      const { STARTER_DECKS } = await import('./starter-decks.js');
      if (!Array.isArray(parsed) || parsed.length === 0) {
        const initial = structuredClone(STARTER_DECKS);
        rebuildIndices(initial);
        this.saveDecks(initial, true);
        localStorage.setItem(STORAGE_KEYS.MIGRATION_V3, '1');
        localStorage.setItem(STORAGE_KEYS.STARTER_VERSION, STARTER_SCHEMA_VERSION);
        return initial;
      }

      let decks = parsed;
      let modified = false;
      const existingById = new Map(decks.map(d => [d.id, d]));
      const missingCurated = [];

      for (const starter of STARTER_DECKS) {
        const existing = existingById.get(starter.id);
        if (!existing) {
          if (CURATED_DECK_IDS.has(starter.id)) {
            missingCurated.push(structuredClone(starter));
          } else {
            decks.push(structuredClone(starter));
          }
          modified = true;
        } else {
          if (!existing.category && starter.category) {
            existing.category = starter.category;
            modified = true;
          }
          if (existing.enabled === undefined && starter.enabled !== undefined) {
            existing.enabled = starter.enabled;
            modified = true;
          }
          if (CURATED_DECK_IDS.has(starter.id) && Array.isArray(existing.cards)) {
            const existingIds = new Set();
            const existingHanzi = new Set();
            for (const c of existing.cards) {
              existingIds.add(c.id);
              existingHanzi.add(c.hanzi);
            }
            for (const card of starter.cards) {
              if (!existingIds.has(card.id) && !existingHanzi.has(card.hanzi)) {
                existing.cards.push(structuredClone(card));
                modified = true;
              }
            }
          }
        }
      }

      if (missingCurated.length > 0) {
        decks = [...missingCurated, ...decks];
      }

      // Non-destructive v5 patch: update buggy starter card text only if unedited by user
      if (!versionOk) {
        for (const deck of decks) {
          if (!Array.isArray(deck.cards)) continue;
          for (const card of deck.cards) {
            const patch = STARTER_CARD_PATCHES_V5[card.id];
            if (!patch) continue;
            for (const [field, { old, next }] of Object.entries(patch)) {
              if (card[field] === old) {
                card[field] = next;
                modified = true;
              }
            }
          }
        }
      }

      // One-time migration: remove the 5 deleted legacy Level 9 lesson decks
      if (!migrated) {
        const prevLen = decks.length;
        decks = decks.filter(d => !LEGACY_LESSON_IDS.has(d.id));
        if (decks.length !== prevLen) modified = true;
        const savedActive = localStorage.getItem(STORAGE_KEYS.ACTIVE_DECK);
        if (!savedActive || LEGACY_LESSON_IDS.has(savedActive)) {
          this.setActiveDeckId('group:lessons');
        }
        localStorage.setItem(STORAGE_KEYS.MIGRATION_V3, '1');
      }

      rebuildIndices(decks);
      if (modified) {
        this.saveDecks(decks, true);
      } else {
        _decksCache = decks;
        _activeDeckCache = null;
      }
      localStorage.setItem(STORAGE_KEYS.STARTER_VERSION, STARTER_SCHEMA_VERSION);
      return decks;
    } catch (_) {
      const { STARTER_DECKS } = await import('./starter-decks.js');
      const fallback = structuredClone(STARTER_DECKS);
      _decksCache = fallback;
      _activeDeckCache = null;
      rebuildIndices(fallback);
      return fallback;
    }
  },

  getDecks() {
    if (_decksCache) return _decksCache;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DECKS);
      const parsed = raw ? JSON.parse(raw) : [];
      _decksCache = Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      _decksCache = [];
    }
    rebuildIndices(_decksCache);
    return _decksCache;
  },

  getDeckById(deckId) {
    if (!_decksCache) this.getDecks();
    return _deckById.get(deckId) || null;
  },

  getCardDeck(cardId) {
    if (!_decksCache) this.getDecks();
    return _cardIndex.get(cardId)?.deck || null;
  },

  getCardEntry(cardId) {
    if (!_decksCache) this.getDecks();
    return _cardIndex.get(cardId) || null;
  },

  flush() {
    if (_saveTimer) {
      clearTimeout(_saveTimer);
      _saveTimer = null;
    }
    writeDecksNow();
  },

  saveDecks(decks, immediate = false) {
    if (decks !== _decksCache) {
      _decksCache = decks;
      rebuildIndices(decks);
    }
    _activeDeckCache = null;
    _dirtyDecks = true;

    if (immediate) {
      this.flush();
      return;
    }
    if (_saveTimer) clearTimeout(_saveTimer);
    _saveTimer = setTimeout(() => {
      _saveTimer = null;
      writeDecksNow();
    }, 300);
  },

  setDeckEnabled(deckId, enabled) {
    const deck = this.getDeckById(deckId);
    if (!deck) return null;
    deck.enabled = Boolean(enabled);
    this.saveDecks(_decksCache, true);

    if (!deck.enabled && this.getActiveDeckId() === deckId) {
      const nextEnabled = _decksCache.find(d => this.isDeckEnabled(d));
      this.setActiveDeckId(nextEnabled ? nextEnabled.id : 'group:lessons');
    }
    return deck;
  },

  getActiveDeckId() {
    if (_activeDeckIdCache) return _activeDeckIdCache;
    const decks = this.getDecks();
    const savedId = localStorage.getItem(STORAGE_KEYS.ACTIVE_DECK);
    if (savedId && (savedId.startsWith('group:') || _deckById.has(savedId))) {
      _activeDeckIdCache = savedId;
      return savedId;
    }
    const defaultId = decks.length > 0 ? 'group:lessons' : '';
    if (defaultId) this.setActiveDeckId(defaultId);
    return defaultId;
  },

  setActiveDeckId(deckId) {
    _activeDeckIdCache = deckId;
    _activeDeckCache = null;
    localStorage.setItem(STORAGE_KEYS.ACTIVE_DECK, deckId);
  },

  getActiveDeck() {
    if (_activeDeckCache) return _activeDeckCache;
    const decks = this.getDecks();
    const activeId = this.getActiveDeckId();
    let result;

    if (activeId === 'group:lessons') {
      const lessonDecks = decks.filter(d => this.isDeckEnabled(d) && this.isLessonDeck(d));
      const cards = collectCards(lessonDecks);
      result = {
        id: 'group:lessons',
        name: '📖 Active Lessons & Lists',
        icon: '📖',
        category: 'group',
        description: `All enabled lesson/vocab decks combined (${lessonDecks.length} deck${lessonDecks.length === 1 ? '' : 's'}, ${cards.length} words)`,
        cards
      };
    } else if (activeId === 'group:menu') {
      const menuDecks = decks.filter(d => this.isDeckEnabled(d) && d.category === 'menu');
      const cards = collectCards(menuDecks);
      result = {
        id: 'group:menu',
        name: '🍜 All Menu Decks',
        icon: '🍜',
        category: 'group',
        description: `All enabled Chinese menu & food decks combined (${cards.length} words)`,
        cards
      };
    } else if (activeId === 'group:all') {
      const enabledDecks = decks.filter(d => this.isDeckEnabled(d));
      const cards = collectCards(enabledDecks);
      result = {
        id: 'group:all',
        name: '🌟 All Active Decks',
        icon: '🌟',
        category: 'group',
        description: `All vocabulary cards across ${enabledDecks.length} enabled decks (${cards.length} words)`,
        cards
      };
    } else if (activeId.startsWith('group:custom:')) {
      const selectedIds = new Set(activeId.slice(13).split(',').filter(Boolean));
      const targetDecks = decks.filter(d => selectedIds.has(d.id));
      const cards = collectCards(targetDecks);
      result = {
        id: activeId,
        name: `🎛️ Custom Selection (${targetDecks.length} Decks)`,
        icon: '🎛️',
        category: 'group',
        description: targetDecks.map(d => d.name).join(' · '),
        cards
      };
    } else {
      result = _deckById.get(activeId) || decks[0] || null;
    }

    _activeDeckCache = result;
    return result;
  },

  createDeck(name, description = 'Custom vocabulary list', icon = '📝', category = 'custom') {
    const decks = this.getDecks();
    const newDeck = {
      id: 'deck-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: name.trim() || 'Custom Vocab List',
      description: description.trim(),
      icon,
      category,
      enabled: true,
      cards: []
    };
    decks.unshift(newDeck);
    _deckById.set(newDeck.id, newDeck);
    this.saveDecks(decks, true);
    this.setActiveDeckId(newDeck.id);
    return newDeck;
  },

  deleteDeck(deckId) {
    if (deckId.startsWith('group:')) return this.getDecks();
    const decks = this.getDecks();
    if (decks.length <= 1) {
      throw new Error('Cannot delete the last remaining deck.');
    }
    const next = decks.filter(d => d.id !== deckId);
    this.saveDecks(next, true);
    if (this.getActiveDeckId() === deckId) {
      this.setActiveDeckId(next[0].id);
    }
    return next;
  },

  addCardsToDeck(deckId, newCards) {
    const decks = this.getDecks();
    let deck = _deckById.get(deckId);
    if (!deck && deckId.startsWith('group:')) {
      deck = deckId === 'group:lessons'
        ? decks.find(d => d.category === 'lesson') || decks[0]
        : decks[0];
    }
    if (!deck) return { added: 0, updated: 0 };

    const byHanzi = new Map();
    for (let i = 0; i < deck.cards.length; i++) {
      byHanzi.set(deck.cards[i].hanzi, deck.cards[i]);
    }

    let added = 0;
    let updated = 0;
    const now = Date.now();

    for (let i = 0; i < newCards.length; i++) {
      const item = newCards[i];
      const hanzi = (item.hanzi || '').trim();
      if (!hanzi) continue;

      const existing = byHanzi.get(hanzi);
      if (existing) {
        if (item.pinyin) existing.pinyin = item.pinyin.trim();
        if (item.meaning) existing.meaning = item.meaning.trim();
        if (item.notes) existing.notes = item.notes.trim();
        updated++;
      } else {
        const card = {
          id: `card-${now}-${Math.random().toString(36).slice(2, 7)}-${added}`,
          hanzi,
          pinyin: (item.pinyin || '').trim(),
          meaning: (item.meaning || '').trim(),
          notes: (item.notes || '').trim(),
          status: 'new'
        };
        deck.cards.push(card);
        byHanzi.set(hanzi, card);
        _cardIndex.set(card.id, { deck, card });
        added++;
      }
    }

    this.saveDecks(decks, true);
    return { added, updated };
  },

  updateCard(deckId, cardId, updates) {
    const entry = this.getCardEntry(cardId);
    if (!entry) return null;
    Object.assign(entry.card, updates);
    // Debounced flush for rating updates; immediate for edits with text changes
    const isStatusOnly = Object.keys(updates).length === 1 && 'status' in updates;
    this.saveDecks(_decksCache, !isStatusOnly);
    return entry.card;
  },

  deleteCard(deckId, cardId) {
    const entry = this.getCardEntry(cardId);
    if (!entry) return false;
    const cards = entry.deck.cards;
    const idx = cards.indexOf(entry.card);
    if (idx === -1) return false;
    cards.splice(idx, 1);
    _cardIndex.delete(cardId);
    this.saveDecks(_decksCache, true);
    return true;
  },

  resetDeckProgress(deckId) {
    const deck = this.getDeckById(deckId);
    if (!deck) return;
    for (let i = 0; i < deck.cards.length; i++) {
      deck.cards[i].status = 'new';
    }
    this.saveDecks(_decksCache, true);
  },

  async restoreStarterDecks() {
    const { STARTER_DECKS } = await import('./starter-decks.js');
    const currentDecks = this.getDecks();
    const starterIds = new Set(STARTER_DECKS.map(d => d.id));
    const customDecks = currentDecks.filter(d => !starterIds.has(d.id));
    const merged = [...customDecks, ...structuredClone(STARTER_DECKS)];
    this.saveDecks(merged, true);
    localStorage.setItem(STORAGE_KEYS.STARTER_VERSION, STARTER_SCHEMA_VERSION);
    return merged;
  },

  getSettings() {
    if (_settingsCache) return { ..._settingsCache };
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      _settingsCache = raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : { ...DEFAULT_SETTINGS };
    } catch (_) {
      _settingsCache = { ...DEFAULT_SETTINGS };
    }
    return { ..._settingsCache };
  },

  saveSettings(updates) {
    const next = { ...this.getSettings(), ...updates };
    _settingsCache = next;
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(next));
    } catch (_) {
      // Ignore
    }
    return { ...next };
  },

  exportAllJSON() {
    this.flush();
    return JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        decks: this.getDecks(),
        settings: this.getSettings()
      },
      null,
      2
    );
  },

  exportDeckAsText(deckId) {
    const deck = this.getDeckById(deckId) || this.getActiveDeck();
    if (!deck) return '';
    return deck.cards
      .map(c => `${c.hanzi}\t${c.pinyin}\t${c.meaning}${c.notes ? '\t' + c.notes : ''}`)
      .join('\n');
  },

  importFromJSON(jsonString) {
    const data = JSON.parse(jsonString);
    if (data && Array.isArray(data.decks)) {
      this.saveDecks(data.decks, true);
      if (data.decks[0]) this.setActiveDeckId(data.decks[0].id);
      return data.decks.length;
    }
    throw new Error('Invalid backup file format.');
  }
};
