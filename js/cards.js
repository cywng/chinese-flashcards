/**
 * Flashcard Study Session Engine
 * Zero-copy card queue, external requeue tracking, and session stats.
 */

import { storage } from './storage.js';

export class StudySession {
  constructor() {
    this.deckId = null;
    this.queue = [];
    this.currentIndex = 0;
    this.isFlipped = false;
    this.filter = 'all'; // 'all' | 'unmastered' | 'learning'
    this._resetStats();
  }

  _resetStats() {
    this.stats = {
      reviewed: 0,
      gotIt: 0,
      needReview: 0,
      missedCardIds: new Set()
    };
    this._requeuedCounts = new Map();
  }

  loadDeck(deck, filter = 'all', shuffle = false) {
    if (!deck) {
      this.queue = [];
      return;
    }
    this.deckId = deck.id;
    this.filter = filter;

    const pool = [];
    const cards = deck.cards;
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      if (filter === 'all' || (filter === 'unmastered' ? c.status !== 'mastered' : c.status === 'learning')) {
        pool.push(c);
      }
    }

    if (shuffle && pool.length > 1) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
    }

    this.queue = pool;
    this.currentIndex = 0;
    this.isFlipped = false;
    this._resetStats();
  }

  getCurrentCard() {
    return this.queue[this.currentIndex] || null;
  }

  isComplete() {
    return this.queue.length > 0 && this.currentIndex >= this.queue.length;
  }

  flip() {
    if (!this.getCurrentCard()) return false;
    this.isFlipped = !this.isFlipped;
    return this.isFlipped;
  }

  /**
   * Rate current card and advance. Returns previous status for O(1) mastery count updates.
   * @param {'again'|'hard'|'good'} rating
   */
  rateCard(rating) {
    const card = this.getCurrentCard();
    if (!card) return null;

    const prevStatus = card.status;
    this.stats.reviewed++;

    let newStatus = prevStatus;
    if (rating === 'again') {
      newStatus = 'learning';
      this.stats.needReview++;
      this.stats.missedCardIds.add(card.id);

      const count = (this._requeuedCounts.get(card.id) || 0) + 1;
      this._requeuedCounts.set(card.id, count);
      if (count <= 2) {
        const insertAt = Math.min(this.queue.length, this.currentIndex + 4);
        this.queue.splice(insertAt, 0, card);
      }
    } else if (rating === 'hard') {
      newStatus = 'learning';
      this.stats.needReview++;
      this.stats.missedCardIds.add(card.id);
    } else if (rating === 'good') {
      newStatus = 'mastered';
      this.stats.gotIt++;
    }

    card.status = newStatus;
    storage.updateCard(this.deckId, card.id, { status: newStatus });

    this.currentIndex++;
    this.isFlipped = false;
    return { prevStatus, newStatus };
  }

  step(delta) {
    const next = this.currentIndex + delta;
    if (next < 0 || next >= this.queue.length) return false;
    this.currentIndex = next;
    this.isFlipped = false;
    return true;
  }

  startMissedOnlySession(deck) {
    if (!deck) return;
    const missedIds = this.stats.missedCardIds;
    const pool = [];
    for (let i = 0; i < deck.cards.length; i++) {
      const c = deck.cards[i];
      if (missedIds.has(c.id) || c.status === 'learning') pool.push(c);
    }
    this.queue = pool;
    this.currentIndex = 0;
    this.isFlipped = false;
    this._resetStats();
  }
}
