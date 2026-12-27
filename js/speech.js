/**
 * Mandarin Chinese Speech Synthesis Controller (Web Speech API)
 * Works 100% client-side on iOS Safari, Android Chrome, and Desktop browsers.
 */

const RE_ZH_LANG = /zh|cmn|chinese/i;
const RE_ZH_NAME = /Chinese|中文|普通话|Ting/;
const RE_PAREN_ASCII = /\([a-zA-Z0-9\s,]+\)/g;
const IS_IOS = typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);

function voiceScore(v) {
  const l = (v.lang || '').toLowerCase();
  if (l === 'zh-cn' || l === 'cmn-hans-cn' || l === 'zh_cn') return 3;
  if (l.includes('cn') || l.includes('hans')) return 2;
  if (l.includes('tw')) return 1;
  return 0;
}

class SpeechController {
  constructor() {
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.voices = [];
    this.selectedVoiceURI = null;
    this.rate = 0.88;
    this.unlocked = false;
    this._pendingTimer = null;

    if (this.supported) {
      this.loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  loadVoices(allVoices) {
    if (!this.supported) return [];
    const list = allVoices || window.speechSynthesis.getVoices() || [];
    this.voices = list
      .filter(v => RE_ZH_LANG.test(v.lang || '') || RE_ZH_NAME.test(v.name || ''))
      .sort((a, b) => voiceScore(b) - voiceScore(a));
    return this.voices;
  }

  unlockAudio() {
    if (!this.supported || this.unlocked) return;
    this.unlocked = true;
    // Empty-utterance unlock is only needed on iOS Safari
    if (!IS_IOS) return;
    try {
      const silent = new SpeechSynthesisUtterance('');
      silent.volume = 0;
      window.speechSynthesis.speak(silent);
    } catch (_) {
      // Ignore
    }
  }

  getBestVoice() {
    if (!this.voices.length) this.loadVoices();
    if (this.selectedVoiceURI) {
      const match = this.voices.find(v => v.voiceURI === this.selectedVoiceURI);
      if (match) return match;
    }
    return this.voices[0] || null;
  }

  /**
   * Speaks Mandarin Chinese text
   * @param {string} text - Chinese text to pronounce
   * @param {object} options - { rate, onStart, onEnd, onError }
   */
  speak(text, options = {}) {
    if (!this.supported || !text) {
      options.onError?.('Speech synthesis not supported in this browser.');
      return false;
    }

    const synth = window.speechSynthesis;
    const allVoices = synth.getVoices() || [];
    if (allVoices.length === 0) {
      options.onError?.('no-voices');
      return false;
    }
    if (!this.voices.length) this.loadVoices(allVoices);

    const cleanText = text.replace(RE_PAREN_ASCII, '').trim() || text;

    try {
      if (this._pendingTimer) {
        clearTimeout(this._pendingTimer);
        this._pendingTimer = null;
      }

      const wasBusy = synth.speaking || synth.pending;
      if (wasBusy) synth.cancel();
      if (synth.paused) synth.resume();

      const startSpeak = () => {
        this._pendingTimer = null;
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = 'zh-CN';
        utterance.rate = options.rate || this.rate;

        const voice = this.getBestVoice();
        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang || 'zh-CN';
        }

        if (options.onStart) utterance.onstart = options.onStart;
        if (options.onEnd) utterance.onend = options.onEnd;
        if (options.onError) utterance.onerror = options.onError;

        synth.speak(utterance);
      };

      // Avoid Chromium bug where cancel() synchronously drops the next speak()
      if (wasBusy) {
        this._pendingTimer = setTimeout(startSpeak, 50);
      } else {
        startSpeak();
      }
      return true;
    } catch (err) {
      options.onError?.(err);
      return false;
    }
  }
}

export const speech = new SpeechController();
