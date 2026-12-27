/**
 * LocalStorage Manager for Decks, Cards, Study Progress & Settings
 */

import { STARTER_DECKS } from './starter-decks.js';

const STORAGE_KEYS = {
  DECKS: 'hanzi_menu_decks_v1',
  ACTIVE_DECK: 'hanzi_menu_active_deck_v1',
  SETTINGS: 'hanzi_menu_settings_v1',
  MIGRATION_V3: 'hanzi_menu_migration_v3_remove_old_lessons'
};

const LEGACY_LESSON_IDS = new Set([
  'deck-level9-lesson1',
  'deck-level9-week2',
  'deck-level9-week3',
  'deck-level9-week4',
  'deck-level9-week5'
]);

const CURATED_DECK_IDS = ['deck-curated-phrases', 'deck-curated-vocab'];

const DEFAULT_SETTINGS = {
  studyMode: 'hanzi-first', // 'hanzi-first' | 'recall-first'
  menuFont: 'sans',         // 'sans' | 'serif'
  autoPlayAudio: true,      // Auto-speak on card flip (never on front in hanzi-first mode!)
  speechRate: 0.88,
  theme: 'dark',
  studyFilter: 'all',       // 'all' | 'unmastered' | 'learning'
  showBreakdown: true       // Show character-by-character building blocks on card back
};

function cloneDeep(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export const storage = {
  isDeckEnabled(deck) {
    return deck?.enabled !== false;
  },

  getDecks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DECKS);
      if (!raw) {
        const initial = cloneDeep(STARTER_DECKS);
        this.saveDecks(initial);
        localStorage.setItem(STORAGE_KEYS.MIGRATION_V3, '1');
        return initial;
      }
      let parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        const initial = cloneDeep(STARTER_DECKS);
        this.saveDecks(initial);
        localStorage.setItem(STORAGE_KEYS.MIGRATION_V3, '1');
        return initial;
      }

      // Upgrade check: ensure all starter decks & categories are present
      let modified = false;
      const missingCurated = [];
      for (const starter of STARTER_DECKS) {
        const existing = parsed.find(d => d.id === starter.id);
        if (!existing) {
          if (CURATED_DECK_IDS.includes(starter.id)) {
            missingCurated.push(cloneDeep(starter));
          } else {
            parsed.push(cloneDeep(starter));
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
          // Merge any newly added cards into curated decks while preserving user mastery status
          if (CURATED_DECK_IDS.includes(starter.id) && Array.isArray(existing.cards)) {
            const existingIds = new Set(existing.cards.map(c => c.id));
            const existingHanzi = new Set(existing.cards.map(c => c.hanzi));
            for (const card of starter.cards) {
              if (!existingIds.has(card.id) && !existingHanzi.has(card.hanzi)) {
                existing.cards.push(cloneDeep(card));
                modified = true;
              }
            }
          }
        }
      }
      if (missingCurated.length > 0) {
        parsed = [...missingCurated, ...parsed];
      }

      // One-time migration: remove the 5 deleted legacy Level 9 lesson decks
      if (!localStorage.getItem(STORAGE_KEYS.MIGRATION_V3)) {
        const prevLen = parsed.length;
        parsed = parsed.filter(d => !LEGACY_LESSON_IDS.has(d.id));
        if (parsed.length !== prevLen) {
          modified = true;
        }
        const savedActive = localStorage.getItem(STORAGE_KEYS.ACTIVE_DECK);
        if (!savedActive || LEGACY_LESSON_IDS.has(savedActive)) {
          localStorage.setItem(STORAGE_KEYS.ACTIVE_DECK, 'group:lessons');
        }
        localStorage.setItem(STORAGE_KEYS.MIGRATION_V3, '1');
      }

      if (modified) {
        this.saveDecks(parsed);
      }
      return parsed;
    } catch (_) {
      return cloneDeep(STARTER_DECKS);
    }
  },

  setDeckEnabled(deckId, enabled) {
    const decks = this.getDecks();
    const deck = decks.find(d => d.id === deckId);
    if (!deck) return null;
    deck.enabled = Boolean(enabled);
    this.saveDecks(decks);

    // If the user just turned off their currently active single deck, switch to an enabled deck
    if (!deck.enabled && this.getActiveDeckId() === deckId) {
      const nextEnabled = decks.find(d => this.isDeckEnabled(d));
      this.setActiveDeckId(nextEnabled ? nextEnabled.id : 'group:lessons');
    }
    return deck;
  },

  saveDecks(decks) {
    try {
      localStorage.setItem(STORAGE_KEYS.DECKS, JSON.stringify(decks));
    } catch (err) {
      console.error('Failed to save decks to localStorage:', err);
    }
  },

  getActiveDeckId() {
    const decks = this.getDecks();
    const savedId = localStorage.getItem(STORAGE_KEYS.ACTIVE_DECK);
    if (savedId) {
      if (savedId.startsWith('group:') || decks.some(d => d.id === savedId)) {
        return savedId;
      }
    }
    const defaultId = 'group:lessons';
    localStorage.setItem(STORAGE_KEYS.ACTIVE_DECK, defaultId);
    return defaultId;
  },

  setActiveDeckId(deckId) {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_DECK, deckId);
  },

  getActiveDeck() {
    const decks = this.getDecks();
    const activeId = this.getActiveDeckId();

    // Group: Lessons Only (enabled lesson decks)
    if (activeId === 'group:lessons') {
      const lessonDecks = decks.filter(
        d => this.isDeckEnabled(d) && (d.category === 'lesson' || /lesson|课|第/i.test(d.name))
      );
      const combinedCards = [];
      for (const d of lessonDecks) {
        for (const c of d.cards) {
          combinedCards.push({
            ...c,
            _deckId: d.id,
            _deckName: d.name,
            _deckIcon: d.icon || '📖'
          });
        }
      }
      return {
        id: 'group:lessons',
        name: '📖 Active Lessons & Lists',
        icon: '📖',
        category: 'group',
        description: `All enabled lesson/vocab decks combined (${lessonDecks.length} deck${lessonDecks.length === 1 ? '' : 's'}, ${combinedCards.length} words)`,
        cards: combinedCards
      };
    }

    // Group: Menu & Food Only (enabled menu decks)
    if (activeId === 'group:menu') {
      const menuDecks = decks.filter(d => this.isDeckEnabled(d) && d.category === 'menu');
      const combinedCards = [];
      for (const d of menuDecks) {
        for (const c of d.cards) {
          combinedCards.push({
            ...c,
            _deckId: d.id,
            _deckName: d.name,
            _deckIcon: d.icon || '🍜'
          });
        }
      }
      return {
        id: 'group:menu',
        name: '🍜 All Menu Decks',
        icon: '🍜',
        category: 'group',
        description: `All enabled Chinese menu & food decks combined (${combinedCards.length} words)`,
        cards: combinedCards
      };
    }

    // Group: All Enabled Decks Combined
    if (activeId === 'group:all') {
      const enabledDecks = decks.filter(d => this.isDeckEnabled(d));
      const combinedCards = [];
      for (const d of enabledDecks) {
        for (const c of d.cards) {
          combinedCards.push({
            ...c,
            _deckId: d.id,
            _deckName: d.name,
            _deckIcon: d.icon || '🗂️'
          });
        }
      }
      return {
        id: 'group:all',
        name: '🌟 All Active Decks',
        icon: '🌟',
        category: 'group',
        description: `All vocabulary cards across ${enabledDecks.length} enabled decks (${combinedCards.length} words)`,
        cards: combinedCards
      };
    }

    // Group: Custom Multi-Selection
    if (activeId.startsWith('group:custom:')) {
      const selectedIds = new Set(activeId.replace('group:custom:', '').split(',').filter(Boolean));
      const targetDecks = decks.filter(d => selectedIds.has(d.id));
      const combinedCards = [];
      for (const d of targetDecks) {
        for (const c of d.cards) {
          combinedCards.push({
            ...c,
            _deckId: d.id,
            _deckName: d.name,
            _deckIcon: d.icon || '🎛️'
          });
        }
      }
      return {
        id: activeId,
        name: `🎛️ Custom Selection (${targetDecks.length} Decks)`,
        icon: '🎛️',
        category: 'group',
        description: targetDecks.map(d => d.name).join(' · '),
        cards: combinedCards
      };
    }

    return decks.find(d => d.id === activeId) || decks[0];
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
    this.saveDecks(decks);
    this.setActiveDeckId(newDeck.id);
    return newDeck;
  },

  deleteDeck(deckId) {
    if (deckId.startsWith('group:')) return this.getDecks();
    let decks = this.getDecks();
    if (decks.length <= 1) {
      throw new Error('Cannot delete the last remaining deck.');
    }
    decks = decks.filter(d => d.id !== deckId);
    this.saveDecks(decks);
    if (this.getActiveDeckId() === deckId) {
      this.setActiveDeckId(decks[0].id);
    }
    return decks;
  },

  addCardsToDeck(deckId, newCards) {
    const decks = this.getDecks();
    // If deckId is a group, add to first actual deck or fallback
    let deck = decks.find(d => d.id === deckId);
    if (!deck && deckId.startsWith('group:')) {
      if (deckId === 'group:lessons') {
        deck = decks.find(d => d.category === 'lesson') || decks[0];
      } else {
        deck = decks[0];
      }
    }
    if (!deck) return { added: 0, updated: 0 };

    let added = 0;
    let updated = 0;

    for (const item of newCards) {
      const hanzi = (item.hanzi || '').trim();
      if (!hanzi) continue;

      const existing = deck.cards.find(c => c.hanzi === hanzi);
      if (existing) {
        if (item.pinyin) existing.pinyin = item.pinyin.trim();
        if (item.meaning) existing.meaning = item.meaning.trim();
        if (item.notes) existing.notes = item.notes.trim();
        updated++;
      } else {
        deck.cards.push({
          id: 'card-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '-' + added,
          hanzi,
          pinyin: (item.pinyin || '').trim(),
          meaning: (item.meaning || '').trim(),
          notes: (item.notes || '').trim(),
          status: 'new'
        });
        added++;
      }
    }

    this.saveDecks(decks);
    return { added, updated };
  },

  updateCard(deckId, cardId, updates) {
    const decks = this.getDecks();
    let targetCard = null;

    // Search in specified deck first if not a group
    if (!deckId.startsWith('group:')) {
      const deck = decks.find(d => d.id === deckId);
      if (deck) {
        targetCard = deck.cards.find(c => c.id === cardId);
      }
    }

    // If not found (or deckId was a group), search across all decks
    if (!targetCard) {
      for (const d of decks) {
        targetCard = d.cards.find(c => c.id === cardId);
        if (targetCard) break;
      }
    }

    if (!targetCard) return null;
    Object.assign(targetCard, updates);
    this.saveDecks(decks);
    return targetCard;
  },

  deleteCard(deckId, cardId) {
    const decks = this.getDecks();
    let deleted = false;
    for (const d of decks) {
      const prevLen = d.cards.length;
      d.cards = d.cards.filter(c => c.id !== cardId);
      if (d.cards.length !== prevLen) {
        deleted = true;
        break;
      }
    }
    if (deleted) this.saveDecks(decks);
    return deleted;
  },

  resetDeckProgress(deckId) {
    const decks = this.getDecks();
    const deck = decks.find(d => d.id === deckId);
    if (!deck) return;
    deck.cards.forEach(c => {
      c.status = 'new';
    });
    this.saveDecks(decks);
  },

  restoreStarterDecks() {
    const currentDecks = this.getDecks();
    const starterIds = new Set(STARTER_DECKS.map(d => d.id));
    // Keep custom user decks and restore fresh copies of starter decks
    const customDecks = currentDecks.filter(d => !starterIds.has(d.id));
    const merged = [...customDecks, ...cloneDeep(STARTER_DECKS)];
    this.saveDecks(merged);
    return merged;
  },

  getSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!raw) return { ...DEFAULT_SETTINGS };
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch (_) {
      return { ...DEFAULT_SETTINGS };
    }
  },

  saveSettings(updates) {
    const current = this.getSettings();
    const next = { ...current, ...updates };
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(next));
    } catch (_) {
      // Ignore
    }
    return next;
  },

  exportAllJSON() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      decks: this.getDecks(),
      settings: this.getSettings()
    };
    return JSON.stringify(payload, null, 2);
  },

  exportDeckAsText(deckId) {
    const decks = this.getDecks();
    const deck = decks.find(d => d.id === deckId) || this.getActiveDeck();
    if (!deck) return '';
    return deck.cards
      .map(c => `${c.hanzi}\t${c.pinyin}\t${c.meaning}${c.notes ? '\t' + c.notes : ''}`)
      .join('\n');
  },

  importFromJSON(jsonString) {
    const data = JSON.parse(jsonString);
    if (data && Array.isArray(data.decks)) {
      this.saveDecks(data.decks);
      if (data.decks[0]) this.setActiveDeckId(data.decks[0].id);
      return data.decks.length;
    }
    throw new Error('Invalid backup file format.');
  }
};
