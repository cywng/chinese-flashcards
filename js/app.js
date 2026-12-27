/**
 * Main Application Controller for 点菜通 · Chinese Menu & Vocab Flashcards
 * Optimized for instant mobile boot, low memory, zero-copy study queue, and 60/120fps animations.
 */

import { storage } from './storage.js';
import { StudySession } from './cards.js';
import { speech } from './speech.js';

const GROUP_TOAST_MESSAGES = {
  'group:lessons': '📖 Studying Lessons Only',
  'group:menu': '🍜 Studying All Menu Decks',
  'group:all': '🌟 Studying All Decks Combined'
};

const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const RE_HTML_ESCAPE = /[&<>"']/g;
const RE_DECK_PREFIX = /^[^\s]+\s+/;
const WORD_LIST_PAGE_SIZE = 40;

const session = new StudySession();
const selectedDeckIdsForMulti = new Set();
const _searchCache = new WeakMap();

let settings = storage.getSettings();
let currentPreviewItems = [];
let isMultiSelectMode = false;
let _multiSelectedWordCount = 0;
let activeDeckCategory = 'all';
let _deckMasteredCount = 0;
let _renderedBreakdownKey = '';
let _pinyinModPromise = null;
let _swipeTimer = null;
let _toastTimer = null;
let _toastEl = null;
let _searchDebounceTimer = null;
let _lastVoiceSig = '';
let _wordListRows = [];
let _wordListRenderedCount = 0;
let _wordListObserver = null;

// Static DOM references populated once at boot
const dom = {};

const DOM_IDS = [
  'toastContainer', 'themeIcon', 'themeToggleBtn', 'fontToggleBtn', 'fontToggleLabel',
  'headerDeckBtn', 'headerDeckIcon', 'headerDeckName', 'studyDeckSwitchBtn', 'studyDeckBtnLabel',
  'studyFilterSelect', 'shuffleDeckBtn', 'studyProgressBar', 'studyCounterText', 'deckMasteryBadge',
  'flashcardStage', 'flashcard', 'cardStatusBadge', 'frontDeckOriginBadge', 'backDeckOriginBadge',
  'frontHanziContainer', 'frontHanziText', 'frontPeekBox', 'frontRecallContainer',
  'frontMeaningText', 'frontRecallHint', 'frontAudioHintBtn', 'frontCharPeekBtn',
  'backSpeakBtn', 'backSlowSpeakBtn', 'editCurrentCardBtn', 'backHanziText', 'backPinyinText',
  'backMeaningText', 'backBreakdownSection', 'backBreakdownChips', 'backNotesBox', 'backNotesText',
  'sessionCompleteBox', 'completeSummaryText', 'statGotItCount', 'statNeedReviewCount',
  'reviewMissedBtn', 'missedCountSpan', 'restartSessionBtn', 'emptyStudyBox',
  'showAllCardsFilterBtn', 'goToPasteFromEmptyBtn', 'studyActionRow', 'prevCardBtn', 'nextCardBtn',
  'rateAgainBtn', 'rateHardBtn', 'rateGoodBtn',
  'pasteTargetDeckSelect', 'quickNewDeckFromPasteBtn', 'vocabPasteTextarea',
  'loadSamplePasteBtn', 'clearPasteBtn', 'parsePreviewBtn', 'pastePreviewSection',
  'previewCountSpan', 'commitImportBtn', 'previewListContainer',
  'wordSearchInput', 'listDeckScopeSelect', 'listStatusFilterSelect', 'addSingleWordBtn',
  'wordListCountBar', 'wordListContainer',
  'createNewDeckBtn', 'launcherLessonsCount', 'launcherMenuCount', 'launcherAllCount',
  'catCountAll', 'catCountLesson', 'catCountMenu', 'decksGridContainer',
  'autoPlayToggle', 'showBreakdownToggle', 'speechRateSelect', 'voiceSelect', 'testVoiceBtn',
  'exportJsonBtn', 'copyDeckTextBtn', 'importJsonFileInput', 'restoreStartersBtn',
  'newDeckModal', 'closeNewDeckModalBtn', 'cancelNewDeckBtn', 'newDeckForm',
  'newDeckNameInput', 'newDeckIconInput', 'newDeckDescInput',
  'editCardModal', 'editCardModalTitle', 'closeEditCardModalBtn', 'cancelEditCardBtn',
  'editCardForm', 'editCardIdInput', 'editCardDeckIdInput', 'editCardHanziInput',
  'autoFillCardPinyinBtn', 'editCardPinyinInput', 'editCardMeaningInput', 'editCardNotesInput',
  'deckSwitcherModal', 'closeDeckSwitcherModalBtn', 'groupLessonsCount', 'groupMenuCount',
  'groupAllCount', 'toggleMultiSelectModeBtn', 'deckSwitcherList', 'multiSelectFooter',
  'selectAllDecksBtn', 'clearSelectedDecksBtn', 'applyMultiDeckBtn', 'multiDeckSelectedCount'
];

// ==================== INITIALIZATION ====================
async function init() {
  for (let i = 0; i < DOM_IDS.length; i++) {
    dom[DOM_IDS[i]] = document.getElementById(DOM_IDS[i]);
  }

  applyTheme(settings.theme);
  applyHanziFont(settings.menuFont);
  speech.rate = Number(settings.speechRate) || 0.88;

  // Unlock iOS Web Speech API on first user touch/click
  const unlockHandler = () => {
    speech.unlockAudio();
    populateVoiceSelect();
    window.removeEventListener('touchstart', unlockHandler);
    window.removeEventListener('click', unlockHandler);
  };
  window.addEventListener('touchstart', unlockHandler, { passive: true });
  window.addEventListener('click', unlockHandler, { passive: true });

  await storage.init();

  // Bind navigation tabs inline
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.target));
  });

  initHeaderControls();
  initStudyControls();
  initTouchGestures();
  initKeyboardShortcuts();
  initPasteView();
  initWordListView();
  initDecksAndSettingsView();
  initModals();

  if (
    'serviceWorker' in navigator &&
    (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
  ) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  loadActiveDeckIntoStudy(false, true);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ==================== SHARED HELPERS ====================
function getPinyinMod() {
  if (!_pinyinModPromise) _pinyinModPromise = import('./pinyin.js');
  return _pinyinModPromise;
}

function escapeHtml(str) {
  return String(str ?? '').replace(RE_HTML_ESCAPE, ch => HTML_ESCAPES[ch]);
}

function shortDeckName(name) {
  return (name || '').replace(RE_DECK_PREFIX, '').split('(')[0].trim() || name || '';
}

function formatStatusLabel(status) {
  return status === 'mastered' ? 'Mastered' : status === 'learning' ? 'Tricky' : 'New';
}

function sortDecksByEnabled(decks) {
  return decks.toSorted((a, b) => Number(storage.isDeckEnabled(b)) - Number(storage.isDeckEnabled(a)));
}

function countMastered(cards) {
  let n = 0;
  for (let i = 0; i < cards.length; i++) {
    if (cards[i].status === 'mastered') n++;
  }
  return n;
}

function hideModal(modalEl) {
  modalEl?.classList.add('hidden');
}

function speakWithFallbackFeedback(text, options = {}) {
  speech.speak(text, {
    ...options,
    onError: err => {
      options.onError?.(err);
      if (err === 'no-voices') {
        showToast('🔇 No browser TTS voices available on this device');
      } else if (speech.voices.length === 0) {
        showToast('🔇 No Mandarin (zh-CN) TTS voice found on this browser/OS');
      }
    }
  });
}

/** Reuses a single toast DOM element to avoid node churn on rapid interactions */
function showToast(message) {
  if (!dom.toastContainer) return;
  if (!_toastEl) {
    _toastEl = document.createElement('div');
    _toastEl.className = 'toast';
    dom.toastContainer.appendChild(_toastEl);
  }
  _toastEl.textContent = message;
  _toastEl.classList.remove('hidden');
  if (_toastTimer) clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => {
    _toastEl.classList.add('hidden');
    _toastTimer = null;
  }, 1800);
}

// ==================== THEME & FONT CONTROLS ====================
function applyTheme(theme) {
  const resolved = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', resolved);
  if (dom.themeIcon) dom.themeIcon.textContent = resolved === 'dark' ? '☀️' : '🌙';
}

function applyHanziFont(fontMode) {
  const resolved = fontMode === 'serif' ? 'serif' : 'sans';
  document.documentElement.setAttribute('data-hanzi-font', resolved);
  if (dom.fontToggleLabel) {
    dom.fontToggleLabel.textContent = resolved === 'serif' ? '書 Menu Serif' : '字 Sans';
  }
  dom.fontToggleBtn?.classList.toggle('serif-active', resolved === 'serif');
}

function initHeaderControls() {
  dom.themeToggleBtn?.addEventListener('click', () => {
    const next = settings.theme === 'dark' ? 'light' : 'dark';
    settings = storage.saveSettings({ theme: next });
    applyTheme(next);
  });

  dom.fontToggleBtn?.addEventListener('click', () => {
    const next = settings.menuFont === 'serif' ? 'sans' : 'serif';
    settings = storage.saveSettings({ menuFont: next });
    applyHanziFont(next);
    showToast(
      next === 'serif' ? '書 Switched to Restaurant Menu Serif font' : '字 Switched to Modern Sans-Serif font'
    );
  });

  dom.headerDeckBtn?.addEventListener('click', openDeckSwitcherModal);
}

// ==================== TAB NAVIGATION ====================
function renderView(viewId) {
  if (viewId === 'view-study') {
    renderStudyView();
  } else if (viewId === 'view-paste') {
    getPinyinMod(); // warm up while user gets ready to paste
    populatePasteDeckSelect();
  } else if (viewId === 'view-list') {
    renderWordList();
  } else if (viewId === 'view-decks') {
    renderDecksGrid();
    populateVoiceSelect();
  }
}

function releaseWordListDom() {
  if (_wordListObserver) {
    _wordListObserver.disconnect();
    _wordListObserver = null;
  }
  _wordListRows = [];
  _wordListRenderedCount = 0;
  dom.wordListContainer?.replaceChildren();
}

function switchTab(targetId) {
  const prevActive = document.querySelector('.view-section.active')?.id;
  if (prevActive === 'view-list' && targetId !== 'view-list') {
    releaseWordListDom();
  }
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === targetId);
  });
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === targetId);
  });
  renderView(targetId);
}

function refreshActiveView() {
  updateHeaderDeckPill();
  const activeViewId = document.querySelector('.view-section.active')?.id;
  if (activeViewId) renderView(activeViewId);
}

function activateDeck(deckId, toastMsg = '', switchToStudy = false) {
  storage.setActiveDeckId(deckId);
  loadActiveDeckIntoStudy(false, false);
  if (switchToStudy) {
    switchTab('view-study');
  } else {
    refreshActiveView();
  }
  if (toastMsg) showToast(toastMsg);
}

/** Single-pass deck group statistics (replaces 7 filter/reduce passes) */
function getDeckGroupStats(decks) {
  const lessonDecks = [];
  const menuDecks = [];
  let enabledLessonCount = 0;
  let enabledMenuCount = 0;
  let enabledDeckCount = 0;
  let lessonWords = 0;
  let menuWords = 0;
  let totalWords = 0;

  for (let i = 0; i < decks.length; i++) {
    const d = decks[i];
    const enabled = storage.isDeckEnabled(d);
    const len = d.cards.length;
    if (enabled) {
      enabledDeckCount++;
      totalWords += len;
    }
    if (storage.isLessonDeck(d)) {
      lessonDecks.push(d);
      if (enabled) {
        enabledLessonCount++;
        lessonWords += len;
      }
    }
    if (d.category === 'menu') {
      menuDecks.push(d);
      if (enabled) {
        enabledMenuCount++;
        menuWords += len;
      }
    }
  }

  return {
    lessonDecks,
    menuDecks,
    enabledLessonCount,
    enabledMenuCount,
    enabledDeckCount,
    lessonWords,
    menuWords,
    totalWords
  };
}

function updateHeaderDeckPill() {
  const deck = storage.getActiveDeck();
  if (!deck) return;
  if (dom.headerDeckIcon) dom.headerDeckIcon.textContent = deck.icon || '🍜';
  if (dom.headerDeckName) dom.headerDeckName.textContent = deck.name;
  if (dom.studyDeckBtnLabel) {
    const raw = shortDeckName(deck.name);
    dom.studyDeckBtnLabel.textContent = raw.length > 8 ? raw.slice(0, 8) + '…' : raw;
  }
}

// ==================== STUDY VIEW & FLASHCARD ENGINE ====================
function loadActiveDeckIntoStudy(shuffle = false, render = true) {
  const deck = storage.getActiveDeck();
  const filter = dom.studyFilterSelect ? dom.studyFilterSelect.value : settings.studyFilter || 'all';
  session.loadDeck(deck, filter, shuffle);
  _deckMasteredCount = deck ? countMastered(deck.cards) : 0;
  _renderedBreakdownKey = '';
  updateHeaderDeckPill();
  if (render) renderStudyView();
}

function setProgressBar(ratio) {
  if (dom.studyProgressBar) {
    dom.studyProgressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
  }
}

function initStudyControls() {
  const modeBtns = document.querySelectorAll('.seg-btn[data-mode]');
  const updateModeUI = mode => {
    modeBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.mode === mode));
  };
  updateModeUI(settings.studyMode);

  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      settings = storage.saveSettings({ studyMode: mode });
      updateModeUI(mode);
      session.isFlipped = false;
      renderStudyView();
    });
  });

  dom.studyDeckSwitchBtn?.addEventListener('click', openDeckSwitcherModal);

  if (dom.studyFilterSelect) {
    dom.studyFilterSelect.value = settings.studyFilter || 'all';
    dom.studyFilterSelect.addEventListener('change', () => {
      settings = storage.saveSettings({ studyFilter: dom.studyFilterSelect.value });
      loadActiveDeckIntoStudy(false, true);
    });
  }

  dom.shuffleDeckBtn?.addEventListener('click', () => {
    loadActiveDeckIntoStudy(true, true);
    showToast('🔀 Shuffled study deck');
  });

  dom.flashcard?.addEventListener('click', e => {
    if (e.target.closest('button')) return;
    handleCardFlip();
  });

  dom.frontAudioHintBtn?.addEventListener('click', e => {
    e.stopPropagation();
    const card = session.getCurrentCard();
    if (!card) return;
    dom.frontAudioHintBtn.classList.add('speaking');
    const done = () => dom.frontAudioHintBtn.classList.remove('speaking');
    speakWithFallbackFeedback(card.speak || card.hanzi, { onEnd: done, onError: done });
  });

  dom.frontCharPeekBtn?.addEventListener('click', async e => {
    e.stopPropagation();
    const hanziEl = dom.frontHanziText;
    const card = session.getCurrentCard();
    if (!hanziEl || !card) return;

    if (hanziEl.classList.contains('show-pinyin')) {
      resetFrontPinyinToggle(card);
      return;
    }

    const { generatePinyin, getCharacterBreakdown } = await getPinyinMod();
    // Guard against card changing while lazy import resolves
    if (session.getCurrentCard() !== card) return;
    const resolvedPinyin = card.pinyin || generatePinyin(card.hanzi);
    const breakdown = getCharacterBreakdown(card.hanzi, resolvedPinyin);
    hanziEl.innerHTML = buildRubyHanziHtml(card.hanzi, resolvedPinyin, breakdown);
    hanziEl.classList.add('show-pinyin');
    dom.frontCharPeekBtn.classList.add('active');
    dom.frontCharPeekBtn.textContent = '🔤 Hide Pinyin';
    dom.frontCharPeekBtn.setAttribute('aria-pressed', 'true');
  });

  dom.backBreakdownChips?.addEventListener('click', e => {
    const chip = e.target.closest('.char-chip');
    if (!chip) return;
    e.stopPropagation();
    if (chip.dataset.char) speech.speak(chip.dataset.char);
  });

  dom.backSpeakBtn?.addEventListener('click', e => {
    e.stopPropagation();
    const card = session.getCurrentCard();
    if (card) speakWithFallbackFeedback(card.speak || card.hanzi);
  });

  dom.backSlowSpeakBtn?.addEventListener('click', e => {
    e.stopPropagation();
    const card = session.getCurrentCard();
    if (card) speakWithFallbackFeedback(card.speak || card.hanzi, { rate: 0.62 });
  });

  dom.editCurrentCardBtn?.addEventListener('click', e => {
    e.stopPropagation();
    const card = session.getCurrentCard();
    if (!card) return;
    const owner = storage.getCardDeck(card.id);
    openEditCardModal(owner?.id || session.deckId, card);
  });

  dom.rateAgainBtn?.addEventListener('click', () => handleRateCard('again'));
  dom.rateHardBtn?.addEventListener('click', () => handleRateCard('hard'));
  dom.rateGoodBtn?.addEventListener('click', () => handleRateCard('good'));

  dom.prevCardBtn?.addEventListener('click', () => {
    if (session.step(-1)) renderStudyView();
  });

  dom.nextCardBtn?.addEventListener('click', () => {
    if (session.step(1)) renderStudyView();
  });

  dom.reviewMissedBtn?.addEventListener('click', () => {
    session.startMissedOnlySession(storage.getActiveDeck());
    renderStudyView();
  });

  dom.restartSessionBtn?.addEventListener('click', () => loadActiveDeckIntoStudy(true, true));

  dom.showAllCardsFilterBtn?.addEventListener('click', () => {
    if (dom.studyFilterSelect) dom.studyFilterSelect.value = 'all';
    settings = storage.saveSettings({ studyFilter: 'all' });
    loadActiveDeckIntoStudy(false, true);
  });

  dom.goToPasteFromEmptyBtn?.addEventListener('click', () => switchTab('view-paste'));
}

const RE_HANZI_EXT = /[\u2e80-\u2eff\u4e00-\u9fff]/;

function buildRubyHanziHtml(hanzi, pinyin, breakdown) {
  if (!breakdown || breakdown.length === 0) {
    return pinyin
      ? `<ruby class="hanzi-ruby">${escapeHtml(hanzi)}<rt class="ruby-py">${escapeHtml(pinyin)}</rt></ruby>`
      : escapeHtml(hanzi);
  }
  const chars = Array.from(hanzi);
  let hanziIdx = 0;
  let html = '';
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (RE_HANZI_EXT.test(ch)) {
      const py = breakdown[hanziIdx]?.pinyin || '';
      hanziIdx++;
      html += py
        ? `<ruby class="hanzi-ruby">${escapeHtml(ch)}<rt class="ruby-py">${escapeHtml(py)}</rt></ruby>`
        : escapeHtml(ch);
    } else {
      html += escapeHtml(ch);
    }
  }
  return html;
}

function resetFrontPinyinToggle(card = null) {
  dom.frontPeekBox?.classList.add('hidden');
  if (dom.frontHanziText) {
    dom.frontHanziText.classList.remove('show-pinyin');
    if (card) dom.frontHanziText.textContent = card.hanzi;
  }
  if (dom.frontCharPeekBtn) {
    dom.frontCharPeekBtn.classList.remove('active');
    dom.frontCharPeekBtn.textContent = '🔤 Show Pinyin';
    dom.frontCharPeekBtn.setAttribute('aria-pressed', 'false');
  }
}

function handleCardFlip() {
  const card = session.getCurrentCard();
  if (!card) return;
  const nowFlipped = session.flip();
  dom.flashcard?.classList.toggle('is-flipped', nowFlipped);

  if (nowFlipped) {
    renderCardBreakdown(card);
    if (settings.autoPlayAudio !== false) {
      speech.speak(card.speak || card.hanzi);
    }
  }
}

function handleRateCard(rating) {
  if (dom.flashcard) {
    if (_swipeTimer) clearTimeout(_swipeTimer);
    dom.flashcard.classList.remove('swipe-left', 'swipe-right');
    dom.flashcard.classList.add(rating === 'good' ? 'swipe-right' : 'swipe-left');
    _swipeTimer = setTimeout(() => {
      dom.flashcard.classList.remove('swipe-left', 'swipe-right');
      _swipeTimer = null;
    }, 100);
  }

  const res = session.rateCard(rating);
  if (res) {
    if (res.prevStatus !== 'mastered' && res.newStatus === 'mastered') _deckMasteredCount++;
    else if (res.prevStatus === 'mastered' && res.newStatus !== 'mastered') _deckMasteredCount--;
  }
  renderStudyView();
}

async function renderCardBreakdown(card) {
  if (settings.showBreakdown === false || !dom.backBreakdownSection || !dom.backBreakdownChips) {
    dom.backBreakdownSection?.classList.add('hidden');
    return;
  }

  const key = `${card.id}|${card.hanzi}|${card.pinyin || ''}`;
  if (key === _renderedBreakdownKey) return;

  const { generatePinyin, getCharacterBreakdown } = await getPinyinMod();
  // Abort if user moved to another card while lazy module resolved
  if (session.getCurrentCard() !== card || !session.isFlipped) return;

  const resolvedPinyin = card.pinyin || generatePinyin(card.hanzi);
  if (!card.pinyin && dom.backPinyinText) dom.backPinyinText.textContent = resolvedPinyin;

  const breakdown = getCharacterBreakdown(card.hanzi, resolvedPinyin);
  if (breakdown.length === 0) {
    dom.backBreakdownSection.classList.add('hidden');
    _renderedBreakdownKey = key;
    return;
  }

  let html = '';
  for (let i = 0; i < breakdown.length; i++) {
    const item = breakdown[i];
    const ch = escapeHtml(item.char);
    html += `<button type="button" class="char-chip" data-char="${ch}" title="Tap to hear &quot;${ch}&quot;">` +
      `<span class="char-chip-hanzi">${ch}</span>` +
      `<span class="char-chip-py">${escapeHtml(item.pinyin)}</span>` +
      (item.gloss ? `<span class="char-chip-gloss">· ${escapeHtml(item.gloss)}</span>` : '') +
      `</button>`;
  }
  dom.backBreakdownChips.innerHTML = html;
  dom.backBreakdownSection.classList.remove('hidden');
  _renderedBreakdownKey = key;
}

function renderStudyView() {
  const deck = storage.getActiveDeck();
  if (!deck) return;

  const totalDeckCards = deck.cards.length;
  const masteryPct = totalDeckCards > 0 ? Math.round((_deckMasteredCount / totalDeckCards) * 100) : 0;
  if (dom.deckMasteryBadge) {
    dom.deckMasteryBadge.textContent = `${masteryPct}% Mastered (${_deckMasteredCount}/${totalDeckCards})`;
  }

  if (session.queue.length === 0) {
    dom.flashcardStage?.classList.add('hidden');
    dom.studyActionRow?.classList.add('hidden');
    dom.sessionCompleteBox?.classList.add('hidden');
    dom.emptyStudyBox?.classList.remove('hidden');
    if (dom.studyCounterText) dom.studyCounterText.textContent = '0 / 0';
    setProgressBar(0);
    return;
  }

  if (session.isComplete()) {
    dom.flashcardStage?.classList.add('hidden');
    dom.studyActionRow?.classList.add('hidden');
    dom.emptyStudyBox?.classList.add('hidden');
    dom.sessionCompleteBox?.classList.remove('hidden');

    setProgressBar(1);
    if (dom.studyCounterText) dom.studyCounterText.textContent = `${session.queue.length} / ${session.queue.length}`;
    if (dom.completeSummaryText) {
      dom.completeSummaryText.textContent = `You completed ${session.stats.reviewed} reviews in "${deck.name}".`;
    }
    if (dom.statGotItCount) dom.statGotItCount.textContent = String(session.stats.gotIt);
    if (dom.statNeedReviewCount) dom.statNeedReviewCount.textContent = String(session.stats.needReview);

    const missedCount = session.stats.missedCardIds.size;
    if (dom.missedCountSpan) dom.missedCountSpan.textContent = String(missedCount);
    dom.reviewMissedBtn?.classList.toggle('hidden', missedCount === 0);
    return;
  }

  dom.flashcardStage?.classList.remove('hidden');
  dom.studyActionRow?.classList.remove('hidden');
  dom.sessionCompleteBox?.classList.add('hidden');
  dom.emptyStudyBox?.classList.add('hidden');

  const card = session.getCurrentCard();
  setProgressBar((session.currentIndex + 1) / session.queue.length);
  if (dom.studyCounterText) {
    dom.studyCounterText.textContent = `Card ${session.currentIndex + 1} of ${session.queue.length}`;
  }

  dom.flashcard?.classList.toggle('is-flipped', session.isFlipped);

  if (dom.cardStatusBadge) {
    const status = card.status || 'new';
    dom.cardStatusBadge.className = `status-badge status-${status}`;
    dom.cardStatusBadge.textContent = formatStatusLabel(status);
  }

  // Origin badge via O(1) card->deck lookup in combined modes
  const isCombinedGroup = storage.getActiveDeckId().startsWith('group:');
  let originText = '';
  if (isCombinedGroup) {
    const owner = storage.getCardDeck(card.id);
    if (owner) originText = `${owner.icon || ''} ${shortDeckName(owner.name)}`.trim();
  }
  const showOrigin = Boolean(originText);
  if (dom.frontDeckOriginBadge) {
    if (showOrigin) dom.frontDeckOriginBadge.textContent = originText;
    dom.frontDeckOriginBadge.classList.toggle('hidden', !showOrigin);
  }
  if (dom.backDeckOriginBadge) {
    if (showOrigin) dom.backDeckOriginBadge.textContent = originText;
    dom.backDeckOriginBadge.classList.toggle('hidden', !showOrigin);
  }

  resetFrontPinyinToggle();

  const charLen = Array.from(card.hanzi).length;
  const lenAttr = charLen <= 2 ? '2' : charLen === 3 ? '3' : charLen === 4 ? '4' : 'long';

  if (settings.studyMode === 'recall-first') {
    dom.frontHanziContainer?.classList.add('hidden');
    dom.frontRecallContainer?.classList.remove('hidden');
    dom.frontCharPeekBtn?.classList.add('hidden');
    if (dom.frontMeaningText) {
      dom.frontMeaningText.textContent = card.meaning || 'Recall the Chinese word for this item';
    }
    if (dom.frontRecallHint) {
      dom.frontRecallHint.textContent = `${charLen} character${charLen > 1 ? 's' : ''}`;
    }
  } else {
    dom.frontHanziContainer?.classList.remove('hidden');
    dom.frontRecallContainer?.classList.add('hidden');
    dom.frontCharPeekBtn?.classList.remove('hidden');
    if (dom.frontHanziText) {
      dom.frontHanziText.textContent = card.hanzi;
      dom.frontHanziText.setAttribute('data-len', lenAttr);
    }
  }

  if (dom.backHanziText) dom.backHanziText.textContent = card.hanzi;
  if (dom.backPinyinText) dom.backPinyinText.textContent = card.pinyin || '';
  if (dom.backMeaningText) dom.backMeaningText.textContent = card.meaning || 'No English definition added';

  // Lazy breakdown: only render when card is actually flipped
  if (session.isFlipped) {
    renderCardBreakdown(card);
  } else if (settings.showBreakdown === false) {
    dom.backBreakdownSection?.classList.add('hidden');
  }

  if (card.notes && dom.backNotesBox && dom.backNotesText) {
    dom.backNotesBox.classList.remove('hidden');
    dom.backNotesText.textContent = card.notes;
  } else {
    dom.backNotesBox?.classList.add('hidden');
  }
}

// ==================== MOBILE TOUCH SWIPE GESTURES ====================
function initTouchGestures() {
  if (!dom.flashcard) return;
  let startX = 0;
  let startY = 0;

  dom.flashcard.addEventListener(
    'touchstart',
    e => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true }
  );

  dom.flashcard.addEventListener(
    'touchend',
    e => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      // Snappy 48px thumb swipe threshold
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        handleRateCard(dx > 0 ? 'good' : 'again');
      }
    },
    { passive: true }
  );
}

// ==================== KEYBOARD SHORTCUTS ====================
function initKeyboardShortcuts() {
  window.addEventListener('keydown', e => {
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (!document.getElementById('view-study')?.classList.contains('active')) return;

    if (e.code === 'Space') {
      e.preventDefault();
      handleCardFlip();
    } else if (e.key === '1') {
      handleRateCard('again');
    } else if (e.key === '2') {
      handleRateCard('hard');
    } else if (e.key === '3') {
      handleRateCard('good');
    } else if (e.key === 'a' || e.key === 'A') {
      const card = session.getCurrentCard();
      if (card) speakWithFallbackFeedback(card.speak || card.hanzi);
    } else if (e.key === 'ArrowLeft') {
      if (session.step(-1)) renderStudyView();
    } else if (e.key === 'ArrowRight') {
      if (session.step(1)) renderStudyView();
    }
  });
}

// ==================== VIEW 2: PASTE & SMART IMPORT ====================
function populatePasteDeckSelect() {
  if (!dom.pasteTargetDeckSelect) return;
  const decks = storage.getDecks();
  const activeId = storage.getActiveDeckId();
  let html = '';
  for (let i = 0; i < decks.length; i++) {
    const d = decks[i];
    const sel = d.id === activeId ? ' selected' : '';
    html += `<option value="${escapeHtml(d.id)}"${sel}>${escapeHtml(d.icon || '🍜')} ${escapeHtml(d.name)} (${d.cards.length} words)</option>`;
  }
  dom.pasteTargetDeckSelect.innerHTML = html;
}

function initPasteView() {
  dom.loadSamplePasteBtn?.addEventListener('click', () => {
    if (!dom.vocabPasteTextarea) return;
    dom.vocabPasteTextarea.value = [
      '口水鸡 - Sichuan poached chicken in spicy chili sesame sauce',
      '夫妻肺片 - Thinly sliced beef & offal in aromatic chili oil',
      '蒜泥白肉 - Boiled pork belly slices with mashed garlic soy glaze',
      '松鼠桂鱼 - Sweet & sour crispy mandarin fish',
      '樟茶鸭 - Smoked camphor and tea duck',
      '桂花糖藕',
      '铁板鱿鱼',
      '芝士芒芒'
    ].join('\n');
    generatePastePreview();
  });

  dom.clearPasteBtn?.addEventListener('click', () => {
    if (dom.vocabPasteTextarea) dom.vocabPasteTextarea.value = '';
    currentPreviewItems = [];
    dom.previewListContainer?.replaceChildren();
    dom.pastePreviewSection?.classList.add('hidden');
  });

  dom.parsePreviewBtn?.addEventListener('click', generatePastePreview);
  dom.quickNewDeckFromPasteBtn?.addEventListener('click', openNewDeckModal);
  dom.commitImportBtn?.addEventListener('click', commitPasteImport);

  dom.previewListContainer?.addEventListener('input', async e => {
    const inp = e.target.closest('input[data-idx]');
    if (!inp) return;
    const i = Number(inp.dataset.idx);
    const field = inp.dataset.field;
    if (!currentPreviewItems[i] || !field) return;

    currentPreviewItems[i][field] = inp.value;
    if (field === 'hanzi') {
      const { generatePinyin } = await getPinyinMod();
      const newPy = generatePinyin(inp.value);
      if (!currentPreviewItems[i]) return;
      currentPreviewItems[i].pinyin = newPy;
      const pyInput = dom.previewListContainer.querySelector(`input[data-idx="${i}"][data-field="pinyin"]`);
      if (pyInput) pyInput.value = newPy;
    }
  });

  dom.previewListContainer?.addEventListener('click', e => {
    const speakBtn = e.target.closest('.preview-speak-btn');
    if (speakBtn) {
      const item = currentPreviewItems[Number(speakBtn.dataset.idx)];
      if (item?.hanzi) speech.speak(item.hanzi);
      return;
    }
    const delBtn = e.target.closest('.preview-del-btn');
    if (delBtn) {
      currentPreviewItems.splice(Number(delBtn.dataset.idx), 1);
      renderPreviewList();
    }
  });
}

async function generatePastePreview() {
  if (!dom.vocabPasteTextarea) return;
  const raw = dom.vocabPasteTextarea.value;
  if (!raw.trim()) {
    showToast('Please paste some Chinese characters first');
    return;
  }

  const { parseVocabInput } = await getPinyinMod();
  currentPreviewItems = parseVocabInput(raw);
  if (currentPreviewItems.length === 0) {
    showToast('No Chinese characters found in input');
    return;
  }
  renderPreviewList();
}

function renderPreviewList() {
  if (!dom.previewListContainer || !dom.pastePreviewSection) return;
  if (currentPreviewItems.length === 0) {
    dom.previewListContainer.replaceChildren();
    dom.pastePreviewSection.classList.add('hidden');
    return;
  }

  if (dom.previewCountSpan) dom.previewCountSpan.textContent = String(currentPreviewItems.length);
  dom.pastePreviewSection.classList.remove('hidden');

  let html = '';
  for (let idx = 0; idx < currentPreviewItems.length; idx++) {
    const item = currentPreviewItems[idx];
    html += `<div class="preview-item">` +
      `<div class="preview-item-top">` +
      `<input type="text" class="form-input preview-hanzi-input" data-idx="${idx}" data-field="hanzi" value="${escapeHtml(item.hanzi)}" placeholder="Hanzi" />` +
      `<input type="text" class="form-input preview-pinyin-input" data-idx="${idx}" data-field="pinyin" value="${escapeHtml(item.pinyin)}" placeholder="Pinyin" />` +
      `<button type="button" class="icon-mini-btn preview-speak-btn" data-idx="${idx}" title="Test audio">🔊</button>` +
      `<button type="button" class="icon-mini-btn preview-del-btn" data-idx="${idx}" title="Remove row">✕</button>` +
      `</div>` +
      `<input type="text" class="form-input" data-idx="${idx}" data-field="meaning" value="${escapeHtml(item.meaning)}" placeholder="English meaning / menu description (editable)" />` +
      `</div>`;
  }
  dom.previewListContainer.innerHTML = html;
}

function commitPasteImport() {
  const targetDeckId = dom.pasteTargetDeckSelect?.value || storage.getActiveDeckId();
  if (!currentPreviewItems.length) return;

  const { added, updated } = storage.addCardsToDeck(targetDeckId, currentPreviewItems);
  if (dom.vocabPasteTextarea) dom.vocabPasteTextarea.value = '';
  dom.previewListContainer?.replaceChildren();
  dom.pastePreviewSection?.classList.add('hidden');
  currentPreviewItems = [];

  activateDeck(targetDeckId, `✅ Added ${added} new words${updated ? ` (${updated} updated)` : ''}!`, true);
}

// ==================== VIEW 3: WINDOWED WORD LIST & SEARCH ====================
function getSearchHaystack(card) {
  let hay = _searchCache.get(card);
  if (hay === undefined) {
    hay = `${card.hanzi} ${card.pinyin} ${card.meaning} ${card.notes || ''}`.toLowerCase();
    _searchCache.set(card, hay);
  }
  return hay;
}

function buildWordRowHtml(card) {
  const status = card.status || 'new';
  return `<div class="word-row" data-card-id="${escapeHtml(card.id)}">` +
    `<div class="word-row-main">` +
    `<div class="word-row-head">` +
    `<span class="word-row-hanzi">${escapeHtml(card.hanzi)}</span>` +
    `<span class="word-row-pinyin">${escapeHtml(card.pinyin)}</span>` +
    `<span class="status-badge status-${status}">${formatStatusLabel(status)}</span>` +
    `</div>` +
    `<div class="word-row-meaning">${escapeHtml(card.meaning || '')}</div>` +
    (card.notes ? `<div class="word-row-notes">💡 ${escapeHtml(card.notes)}</div>` : '') +
    `</div>` +
    `<div class="word-row-actions">` +
    `<button type="button" class="icon-mini-btn row-speak-btn" title="Listen">🔊</button>` +
    `<button type="button" class="icon-mini-btn row-edit-btn" title="Edit">✏️</button>` +
    `<button type="button" class="icon-mini-btn row-del-btn" title="Delete">🗑️</button>` +
    `</div></div>`;
}

function appendNextWordListPage() {
  if (!dom.wordListContainer || _wordListRenderedCount >= _wordListRows.length) return;
  const end = Math.min(_wordListRows.length, _wordListRenderedCount + WORD_LIST_PAGE_SIZE);
  let html = '';
  for (let i = _wordListRenderedCount; i < end; i++) {
    html += buildWordRowHtml(_wordListRows[i]);
  }
  _wordListRenderedCount = end;

  const oldSentinel = dom.wordListContainer.querySelector('.word-list-sentinel');
  if (oldSentinel) oldSentinel.remove();

  dom.wordListContainer.insertAdjacentHTML('beforeend', html);

  if (_wordListRenderedCount < _wordListRows.length) {
    const sentinel = document.createElement('div');
    sentinel.className = 'word-list-sentinel';
    dom.wordListContainer.appendChild(sentinel);
    if (!_wordListObserver && 'IntersectionObserver' in window) {
      _wordListObserver = new IntersectionObserver(
        entries => {
          if (entries.some(en => en.isIntersecting)) appendNextWordListPage();
        },
        { rootMargin: '200px' }
      );
    }
    _wordListObserver?.observe(sentinel);
  }
}

function initWordListView() {
  dom.wordSearchInput?.addEventListener('input', () => {
    if (_searchDebounceTimer) clearTimeout(_searchDebounceTimer);
    _searchDebounceTimer = setTimeout(() => {
      _searchDebounceTimer = null;
      renderWordList();
    }, 100);
  });
  dom.listDeckScopeSelect?.addEventListener('change', renderWordList);
  dom.listStatusFilterSelect?.addEventListener('change', renderWordList);
  dom.addSingleWordBtn?.addEventListener('click', () => {
    openEditCardModal(storage.getActiveDeckId(), null);
  });

  dom.wordListContainer?.addEventListener('click', e => {
    const btn = e.target.closest('button');
    const row = e.target.closest('.word-row');
    if (!btn || !row) return;

    const cardId = row.dataset.cardId;
    const entry = storage.getCardEntry(cardId);
    if (!entry) return;
    const { deck, card } = entry;

    if (btn.classList.contains('row-speak-btn')) {
      speech.speak(card.speak || card.hanzi);
    } else if (btn.classList.contains('row-edit-btn')) {
      openEditCardModal(deck.id, card);
    } else if (btn.classList.contains('row-del-btn')) {
      storage.deleteCard(deck.id, cardId);
      loadActiveDeckIntoStudy(false, false);
      renderWordList();
      showToast(`Deleted "${card.hanzi}"`);
    }
  });
}

function renderWordList() {
  if (!dom.wordListContainer) return;

  if (_wordListObserver) {
    _wordListObserver.disconnect();
    _wordListObserver = null;
  }

  const query = (dom.wordSearchInput?.value || '').trim().toLowerCase();
  const scope = dom.listDeckScopeSelect?.value || 'current';
  const statusFilter = dom.listStatusFilterSelect?.value || 'all';

  const decks = storage.getDecks();
  const activeDeck = storage.getActiveDeck();
  const rows = [];

  if (scope === 'all') {
    for (let i = 0; i < decks.length; i++) {
      const deck = decks[i];
      if (!storage.isDeckEnabled(deck)) continue;
      for (let j = 0; j < deck.cards.length; j++) {
        const card = deck.cards[j];
        if (statusFilter !== 'all' && card.status !== statusFilter) continue;
        if (query && !getSearchHaystack(card).includes(query)) continue;
        rows.push(card);
      }
    }
  } else if (activeDeck) {
    const cards = activeDeck.cards;
    for (let j = 0; j < cards.length; j++) {
      const card = cards[j];
      if (statusFilter !== 'all' && card.status !== statusFilter) continue;
      if (query && !getSearchHaystack(card).includes(query)) continue;
      rows.push(card);
    }
  }

  if (dom.wordListCountBar) {
    dom.wordListCountBar.textContent = `Showing ${rows.length} word${rows.length === 1 ? '' : 's'}`;
  }

  _wordListRows = rows;
  _wordListRenderedCount = 0;

  if (rows.length === 0) {
    dom.wordListContainer.innerHTML = `<p class="panel-desc">No matching words found.</p>`;
    return;
  }

  dom.wordListContainer.replaceChildren();
  appendNextWordListPage();
}

// ==================== VIEW 4: DECKS & SETTINGS ====================
function initDecksAndSettingsView() {
  dom.createNewDeckBtn?.addEventListener('click', openNewDeckModal);

  if (dom.autoPlayToggle) {
    dom.autoPlayToggle.checked = settings.autoPlayAudio !== false;
    dom.autoPlayToggle.addEventListener('change', () => {
      settings = storage.saveSettings({ autoPlayAudio: dom.autoPlayToggle.checked });
    });
  }

  if (dom.showBreakdownToggle) {
    dom.showBreakdownToggle.checked = settings.showBreakdown !== false;
    dom.showBreakdownToggle.addEventListener('change', () => {
      settings = storage.saveSettings({ showBreakdown: dom.showBreakdownToggle.checked });
      _renderedBreakdownKey = '';
    });
  }

  if (dom.speechRateSelect) {
    dom.speechRateSelect.value = String(settings.speechRate || 0.88);
    dom.speechRateSelect.addEventListener('change', () => {
      const rate = Number(dom.speechRateSelect.value);
      speech.rate = rate;
      settings = storage.saveSettings({ speechRate: rate });
    });
  }

  dom.voiceSelect?.addEventListener('change', () => {
    speech.selectedVoiceURI = dom.voiceSelect.value || null;
  });

  dom.testVoiceBtn?.addEventListener('click', () => {
    speakWithFallbackFeedback('老板，来一份红烧牛肉面，再来一杯去冰珍珠奶茶！');
  });

  const launcherBindings = [
    ['launchLessonsOnlyBtn', 'group:lessons'],
    ['launchMenuOnlyBtn', 'group:menu'],
    ['launchAllDecksBtn', 'group:all']
  ];
  for (const [btnId, groupId] of launcherBindings) {
    document.getElementById(btnId)?.addEventListener('click', () => {
      activateDeck(groupId, GROUP_TOAST_MESSAGES[groupId], true);
    });
  }

  document.querySelectorAll('.cat-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeDeckCategory = tab.dataset.cat || 'all';
      renderDecksGrid();
    });
  });

  dom.decksGridContainer?.addEventListener('click', e => {
    const cardEl = e.target.closest('.deck-card');
    if (!cardEl) return;
    const deckId = cardEl.dataset.deckId;
    const deck = storage.getDeckById(deckId);
    if (!deck) return;

    if (e.target.closest('.deck-toggle-switch')) {
      const nextEnabled = !storage.isDeckEnabled(deck);
      storage.setDeckEnabled(deckId, nextEnabled);
      loadActiveDeckIntoStudy(false, false);
      refreshActiveView();
      showToast(`${nextEnabled ? '✅ Enabled' : '⏸️ Turned off'} "${deck.name}"`);
      return;
    }

    if (e.target.closest('.deck-reset-btn')) {
      storage.resetDeckProgress(deckId);
      if (deckId === storage.getActiveDeckId() || storage.getActiveDeckId().startsWith('group:')) {
        loadActiveDeckIntoStudy(false, false);
      }
      renderDecksGrid();
      showToast(`Reset progress for "${deck.name}"`);
      return;
    }

    if (e.target.closest('.deck-delete-btn')) {
      try {
        storage.deleteDeck(deckId);
        loadActiveDeckIntoStudy(false, false);
        refreshActiveView();
        showToast(`Deleted deck "${deck.name}"`);
      } catch (err) {
        showToast(err.message);
      }
      return;
    }

    if (!e.target.closest('button')) {
      activateDeck(deckId, '', true);
    }
  });

  dom.exportJsonBtn?.addEventListener('click', () => {
    const blob = new Blob([storage.exportAllJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hanzi-menu-flashcards-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('📤 Downloaded JSON backup');
  });

  dom.copyDeckTextBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(storage.exportDeckAsText(storage.getActiveDeckId()));
      showToast('📋 Copied active deck to clipboard!');
    } catch (_) {
      showToast('Could not access clipboard');
    }
  });

  dom.importJsonFileInput?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const count = storage.importFromJSON(String(reader.result));
        loadActiveDeckIntoStudy(false, false);
        refreshActiveView();
        showToast(`✅ Imported ${count} decks!`);
      } catch (_) {
        showToast('❌ Invalid JSON backup file');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  });

  dom.restoreStartersBtn?.addEventListener('click', async () => {
    await storage.restoreStarterDecks();
    loadActiveDeckIntoStudy(false, false);
    refreshActiveView();
    showToast('🔄 Restored all starter menu & lesson decks');
  });
}

function populateVoiceSelect() {
  if (!dom.voiceSelect) return;
  const voices = speech.loadVoices();
  const sig = voices.map(v => v.voiceURI).join('|') + '|' + (speech.selectedVoiceURI || '');
  if (sig === _lastVoiceSig) return;
  _lastVoiceSig = sig;

  let html = '<option value="">Auto (Best Mandarin Voice)</option>';
  for (let i = 0; i < voices.length; i++) {
    const v = voices[i];
    const sel = speech.selectedVoiceURI === v.voiceURI ? ' selected' : '';
    html += `<option value="${escapeHtml(v.voiceURI)}"${sel}>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`;
  }
  dom.voiceSelect.innerHTML = html;
}

function renderDecksGrid() {
  if (!dom.decksGridContainer) return;
  const decks = storage.getDecks();
  const activeId = storage.getActiveDeckId();
  const { lessonDecks, lessonWords, menuDecks, menuWords, totalWords } = getDeckGroupStats(decks);

  if (dom.launcherLessonsCount) dom.launcherLessonsCount.textContent = String(lessonWords);
  if (dom.launcherMenuCount) dom.launcherMenuCount.textContent = String(menuWords);
  if (dom.launcherAllCount) dom.launcherAllCount.textContent = String(totalWords);
  if (dom.catCountAll) dom.catCountAll.textContent = String(decks.length);
  if (dom.catCountLesson) dom.catCountLesson.textContent = String(lessonDecks.length);
  if (dom.catCountMenu) dom.catCountMenu.textContent = String(menuDecks.length);

  const displayDecks = sortDecksByEnabled(
    activeDeckCategory === 'lesson' ? lessonDecks : activeDeckCategory === 'menu' ? menuDecks : decks
  );

  const canDelete = decks.length > 1;
  let html = '';
  for (let i = 0; i < displayDecks.length; i++) {
    const deck = displayDecks[i];
    const isEnabled = storage.isDeckEnabled(deck);
    const total = deck.cards.length;
    const mastered = countMastered(deck.cards);
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;

    html += `<div class="deck-card${deck.id === activeId ? ' active-deck' : ''}${!isEnabled ? ' deck-disabled' : ''}" data-deck-id="${escapeHtml(deck.id)}">` +
      `<div class="deck-card-top"><div>` +
      `<div class="deck-card-title"><span>${escapeHtml(deck.icon || '🍜')}</span><span>${escapeHtml(deck.name)}</span>` +
      (!isEnabled ? '<span class="deck-off-badge">Off</span>' : '') +
      `</div><div class="deck-card-desc">${escapeHtml(deck.description || '')}</div></div>` +
      `<div class="deck-card-btns">` +
      `<button type="button" class="deck-toggle-switch ${isEnabled ? 'is-on' : 'is-off'}" title="${isEnabled ? 'Turn deck off (exclude from groups)' : 'Turn deck on (include in groups)'}" aria-pressed="${isEnabled}">${isEnabled ? 'ON' : 'OFF'}</button>` +
      `<button type="button" class="icon-mini-btn deck-reset-btn" title="Reset mastery progress">🔄</button>` +
      (canDelete ? '<button type="button" class="icon-mini-btn deck-delete-btn" title="Delete deck">🗑️</button>' : '') +
      `</div></div>` +
      `<div class="progress-bar-track"><div class="progress-bar-fill" style="transform: scaleX(${pct / 100})"></div></div>` +
      `<div class="deck-card-footer"><span>${total} words</span><span>${mastered} mastered (${pct}%)</span></div></div>`;
  }
  dom.decksGridContainer.innerHTML = html;
}

// ==================== MODALS ====================
function closeDeckSwitcherModal() {
  hideModal(dom.deckSwitcherModal);
  dom.deckSwitcherList?.replaceChildren();
}

function initModals() {
  dom.closeNewDeckModalBtn?.addEventListener('click', () => hideModal(dom.newDeckModal));
  dom.cancelNewDeckBtn?.addEventListener('click', () => hideModal(dom.newDeckModal));

  dom.newDeckForm?.addEventListener('submit', e => {
    e.preventDefault();
    const name = dom.newDeckNameInput?.value || '';
    if (!name.trim()) return;
    const created = storage.createDeck(
      name,
      dom.newDeckDescInput?.value || '',
      dom.newDeckIconInput?.value || '🥢'
    );
    hideModal(dom.newDeckModal);
    loadActiveDeckIntoStudy(false, false);
    refreshActiveView();
    showToast(`Created deck "${created.name}"`);
  });

  dom.closeEditCardModalBtn?.addEventListener('click', () => hideModal(dom.editCardModal));
  dom.cancelEditCardBtn?.addEventListener('click', () => hideModal(dom.editCardModal));

  dom.autoFillCardPinyinBtn?.addEventListener('click', async () => {
    const hanzi = dom.editCardHanziInput?.value || '';
    if (!hanzi.trim()) return;
    const { generatePinyin, inferMeaningAndNotes } = await getPinyinMod();
    const pinyin = generatePinyin(hanzi);
    if (dom.editCardPinyinInput) dom.editCardPinyinInput.value = pinyin;
    const inferred = inferMeaningAndNotes(hanzi, pinyin);
    if (dom.editCardMeaningInput && !dom.editCardMeaningInput.value.trim() && inferred.meaning) {
      dom.editCardMeaningInput.value = inferred.meaning;
    }
    if (dom.editCardNotesInput && !dom.editCardNotesInput.value.trim() && inferred.notes) {
      dom.editCardNotesInput.value = inferred.notes;
    }
  });

  dom.editCardForm?.addEventListener('submit', async e => {
    e.preventDefault();
    const cardId = dom.editCardIdInput?.value;
    const deckId = dom.editCardDeckIdInput?.value || storage.getActiveDeckId();
    const hanzi = (dom.editCardHanziInput?.value || '').trim();
    if (!hanzi) return;

    let pinyin = (dom.editCardPinyinInput?.value || '').trim();
    if (!pinyin) {
      const { generatePinyin } = await getPinyinMod();
      pinyin = generatePinyin(hanzi);
    }
    const meaning = (dom.editCardMeaningInput?.value || '').trim();
    const notes = (dom.editCardNotesInput?.value || '').trim();

    if (cardId) {
      const updated = storage.updateCard(deckId, cardId, { hanzi, pinyin, meaning, notes });
      if (updated) _searchCache.delete(updated);
      _renderedBreakdownKey = '';
      showToast(`Updated "${hanzi}"`);
    } else {
      storage.addCardsToDeck(deckId, [{ hanzi, pinyin, meaning, notes }]);
      loadActiveDeckIntoStudy(false, false);
      showToast(`Added "${hanzi}"`);
    }

    hideModal(dom.editCardModal);
    refreshActiveView();
  });

  dom.closeDeckSwitcherModalBtn?.addEventListener('click', closeDeckSwitcherModal);

  document.querySelectorAll('.group-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetGroup = btn.dataset.deckId;
      closeDeckSwitcherModal();
      activateDeck(targetGroup, GROUP_TOAST_MESSAGES[targetGroup] || GROUP_TOAST_MESSAGES['group:all']);
    });
  });

  dom.toggleMultiSelectModeBtn?.addEventListener('click', () => {
    isMultiSelectMode = !isMultiSelectMode;
    renderDeckSwitcherModalContent();
  });

  dom.selectAllDecksBtn?.addEventListener('click', () => {
    const decks = storage.getDecks();
    selectedDeckIdsForMulti.clear();
    _multiSelectedWordCount = 0;
    for (let i = 0; i < decks.length; i++) {
      if (storage.isDeckEnabled(decks[i])) {
        selectedDeckIdsForMulti.add(decks[i].id);
        _multiSelectedWordCount += decks[i].cards.length;
      }
    }
    renderDeckSwitcherModalContent();
  });

  dom.clearSelectedDecksBtn?.addEventListener('click', () => {
    selectedDeckIdsForMulti.clear();
    _multiSelectedWordCount = 0;
    renderDeckSwitcherModalContent();
  });

  dom.applyMultiDeckBtn?.addEventListener('click', () => {
    if (selectedDeckIdsForMulti.size === 0) {
      showToast('Please select at least one deck');
      return;
    }
    const customId = `group:custom:${Array.from(selectedDeckIdsForMulti).join(',')}`;
    const count = selectedDeckIdsForMulti.size;
    closeDeckSwitcherModal();
    activateDeck(customId, `🎛️ Studying ${count} selected decks`);
  });

  // O(1) in-place update during multi-select mode (no full modal DOM rebuild)
  dom.deckSwitcherList?.addEventListener('click', e => {
    const item = e.target.closest('.switcher-deck-item');
    if (!item) return;
    const deckId = item.dataset.deckId;
    const deck = storage.getDeckById(deckId);

    if (isMultiSelectMode) {
      let checked;
      if (selectedDeckIdsForMulti.has(deckId)) {
        selectedDeckIdsForMulti.delete(deckId);
        _multiSelectedWordCount -= deck ? deck.cards.length : 0;
        checked = false;
      } else {
        selectedDeckIdsForMulti.add(deckId);
        _multiSelectedWordCount += deck ? deck.cards.length : 0;
        checked = true;
      }
      const cb = item.querySelector('.switcher-deck-checkbox');
      if (cb) cb.checked = checked;
      const actionEl = item.querySelector('.switcher-deck-action');
      if (actionEl) actionEl.textContent = checked ? '☑ Selected' : '☐ Tap to pick';
      if (dom.multiDeckSelectedCount) dom.multiDeckSelectedCount.textContent = String(_multiSelectedWordCount);
    } else {
      closeDeckSwitcherModal();
      activateDeck(deckId, deck ? `Selected "${deck.name}"` : '');
    }
  });
}

function openDeckSwitcherModal() {
  if (!dom.deckSwitcherModal) return;
  isMultiSelectMode = false;
  selectedDeckIdsForMulti.clear();
  _multiSelectedWordCount = 0;
  renderDeckSwitcherModalContent();
  dom.deckSwitcherModal.classList.remove('hidden');
}

function renderDeckSwitcherModalContent() {
  const activeId = storage.getActiveDeckId();
  const decks = storage.getDecks();
  const {
    enabledLessonCount, lessonWords, enabledMenuCount, menuWords, enabledDeckCount, totalWords
  } = getDeckGroupStats(decks);

  if (dom.groupLessonsCount) dom.groupLessonsCount.textContent = `${enabledLessonCount} Active (${lessonWords} words)`;
  if (dom.groupMenuCount) dom.groupMenuCount.textContent = `${enabledMenuCount} Decks (${menuWords} words)`;
  if (dom.groupAllCount) dom.groupAllCount.textContent = `${enabledDeckCount} Active (${totalWords} words)`;

  document.querySelectorAll('.group-preset-btn').forEach(btn => {
    btn.classList.toggle('active-preset', btn.dataset.deckId === activeId);
  });

  if (dom.toggleMultiSelectModeBtn) {
    dom.toggleMultiSelectModeBtn.textContent = isMultiSelectMode ? '✕ Single Mode' : '🎛️ Multi-Select';
  }
  dom.multiSelectFooter?.classList.toggle('hidden', !isMultiSelectMode);

  if (!dom.deckSwitcherList) return;

  const sortedDecks = sortDecksByEnabled(decks);
  let html = '';
  for (let i = 0; i < sortedDecks.length; i++) {
    const deck = sortedDecks[i];
    const isEnabled = storage.isDeckEnabled(deck);
    const isChecked = selectedDeckIdsForMulti.has(deck.id);
    const isCurrentActive = deck.id === activeId;
    const escapedId = escapeHtml(deck.id);

    html += `<div class="switcher-deck-item${isCurrentActive ? ' active-item' : ''}${!isEnabled ? ' switcher-deck-disabled' : ''}" data-deck-id="${escapedId}">` +
      `<div class="switcher-deck-info">` +
      (isMultiSelectMode
        ? `<input type="checkbox" class="switcher-deck-checkbox" data-deck-id="${escapedId}"${isChecked ? ' checked' : ''} />`
        : `<span class="switcher-deck-icon">${escapeHtml(deck.icon || '🍜')}</span>`) +
      `<div class="switcher-deck-titles">` +
      `<div class="switcher-deck-name">${escapeHtml(deck.name)}</div>` +
      `<div class="switcher-deck-meta">${deck.cards.length} words · ${deck.category === 'lesson' ? '📖 Lesson' : '🍜 Menu'}${!isEnabled ? ' · Off' : ''}</div>` +
      `</div></div>` +
      `<div class="switcher-deck-action">` +
      (isMultiSelectMode ? (isChecked ? '☑ Selected' : '☐ Tap to pick') : isCurrentActive ? '✓ Active' : !isEnabled ? 'Off' : 'Select') +
      `</div></div>`;
  }
  dom.deckSwitcherList.innerHTML = html;

  if (dom.multiDeckSelectedCount) {
    dom.multiDeckSelectedCount.textContent = String(_multiSelectedWordCount);
  }
}

function openNewDeckModal() {
  if (dom.newDeckNameInput) dom.newDeckNameInput.value = '';
  if (dom.newDeckDescInput) dom.newDeckDescInput.value = '';
  dom.newDeckModal?.classList.remove('hidden');
  dom.newDeckNameInput?.focus();
}

function openEditCardModal(deckId, card) {
  if (dom.editCardModalTitle) dom.editCardModalTitle.textContent = card ? 'Edit Flashcard' : 'Add New Word';
  if (dom.editCardIdInput) dom.editCardIdInput.value = card?.id || '';
  if (dom.editCardDeckIdInput) dom.editCardDeckIdInput.value = deckId || storage.getActiveDeckId();
  if (dom.editCardHanziInput) dom.editCardHanziInput.value = card?.hanzi || '';
  if (dom.editCardPinyinInput) dom.editCardPinyinInput.value = card?.pinyin || '';
  if (dom.editCardMeaningInput) dom.editCardMeaningInput.value = card?.meaning || '';
  if (dom.editCardNotesInput) dom.editCardNotesInput.value = card?.notes || '';
  dom.editCardModal?.classList.remove('hidden');
}
