import { UserProfile, Flashcard, CompetencyScores } from '../types';
import { INITIAL_FLASHCARDS } from '../data/courseData';

const STORAGE_KEY_PROFILE = 'lingo_world_user_profile_v1';
const STORAGE_KEY_FLASHCARDS = 'lingo_world_flashcards_v1';

export const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'user_default_1',
  name: 'Thiago Explorador',
  email: 'thiagothomazolli@gmail.com',
  age: 26,
  isMinor: false,
  avatar: '🚀',
  currentLanguage: 'en',
  cefrLevel: 'A1',
  plan: 'free',
  xp: 140,
  gems: 75,
  dailyStreak: 3,
  streakDays: 3,
  lastStudiedDate: new Date().toISOString().split('T')[0],
  streakBonusClaimedDate: '',
  dailyGoalMinutes: 15,
  todayMinutesSpent: 8,
  completedPhaseIds: ['w1-p1'],
  starsByPhase: { 'w1-p1': 3 },
  equippedMascotCostume: 'classic-astro',
  inventory: ['classic-astro', 'freeze-potion'],
  competencies: {
    listening: 65,
    speaking: 55,
    reading: 70,
    writing: 60,
    grammar: 58,
    vocabulary: 68,
    pronunciation: 54,
  },
  weakTopics: ['Verbo To Be (Idade)', 'Preposições (In/On/At)', 'Verbos Irregulares'],
  soundEnabled: true,
  hapticEnabled: true,
  autoSpeak: true,
  speechSpeed: 1.0,
};

export function loadUserProfile(): UserProfile {
  try {
    const data = localStorage.getItem(STORAGE_KEY_PROFILE);
    if (!data) return DEFAULT_USER_PROFILE;
    const parsed = JSON.parse(data);
    const streak = parsed.dailyStreak ?? parsed.streakDays ?? 1;
    return {
      ...DEFAULT_USER_PROFILE,
      ...parsed,
      dailyStreak: streak,
      streakDays: streak,
    };
  } catch (e) {
    console.error('Failed to load profile from localStorage', e);
    return DEFAULT_USER_PROFILE;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile to localStorage', e);
  }
}

export function loadFlashcards(): Flashcard[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_FLASHCARDS);
    if (!data) return INITIAL_FLASHCARDS;
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_FLASHCARDS;
  }
}

export function saveFlashcards(cards: Flashcard[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_FLASHCARDS, JSON.stringify(cards));
  } catch (e) {
    console.error('Failed to save flashcards', e);
  }
}

// Clean spoken text for phonetic questions, letters and English words
export function cleanSpokenText(text: string): string {
  if (!text) return '';
  const trimmed = text.trim();

  // Only map explicit phonetic alphabet option strings (which contain IPA slashes like /eɪ/ or explicit Portuguese descriptions)
  if (trimmed.includes('/eɪ/')) return 'A';
  if (trimmed.includes('/biː/')) return 'B';
  if (trimmed.includes('/siː/')) return 'C';
  if (trimmed.includes('/diː/')) return 'D';
  if (trimmed.includes('/iː/') || /^som de "i"/i.test(trimmed)) return 'E';
  if (trimmed.includes('/ɛf/')) return 'F';
  if (trimmed.includes('/dʒiː/')) return 'G';
  if (trimmed.includes('/eɪtʃ/')) return 'H';
  if (trimmed.includes('/aɪ/')) return 'I';
  if (trimmed.includes('/oʊ/')) return 'O';
  if (trimmed.includes('/juː/')) return 'U';

  // Strip phonetic brackets, e.g. "Cat (/kæt/)" -> "Cat", and if multiple synonyms are separated by " / ", speak the primary word
  let clean = trimmed
    .replace(/\*\*+/g, '')
    .replace(/\([^)]*\)/g, '')
    .split(/\s*\/\s*/)[0]
    .trim();
  return clean || trimmed;
}

// Deterministic varied voice gender ('male' | 'female') per exercise
export function getExerciseVoiceGender(exerciseId: string, exerciseIndex: number): 'male' | 'female' {
  let hash = exerciseIndex * 7;
  for (let i = 0; i < exerciseId.length; i++) {
    hash = (hash * 31 + exerciseId.charCodeAt(i)) >>> 0;
  }
  const pattern: Array<'male' | 'female'> = ['female', 'male', 'male', 'female', 'male', 'female', 'female', 'male'];
  return pattern[(hash + exerciseIndex) % pattern.length];
}

let cachedVoices: SpeechSynthesisVoice[] = [];
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    cachedVoices = window.speechSynthesis.getVoices() || [];
    window.speechSynthesis.onvoiceschanged = () => {
      try {
        cachedVoices = window.speechSynthesis.getVoices() || [];
      } catch {
        // ignore
      }
    };
  } catch {
    // ignore
  }
}

let activeAudioElement: HTMLAudioElement | null = null;
const activeAudioPool = new Set<HTMLAudioElement>();
let speakingSafetyTimeout: ReturnType<typeof setTimeout> | null = null;
let currentSpeechSessionId = 0;
const preloadedAudioCache = new Map<string, string>();

function notifyAudioExecuted(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('lingo-tts-played'));
}

function setSpeakingState(speaking: boolean, maxDurationMs = 8000): void {
  if (typeof window === 'undefined') return;
  if (speakingSafetyTimeout) {
    clearTimeout(speakingSafetyTimeout);
    speakingSafetyTimeout = null;
  }
  if (speaking) {
    notifyAudioExecuted();
  }
  window.dispatchEvent(new CustomEvent('lingo-tts-state', { detail: { speaking } }));
  if (speaking) {
    speakingSafetyTimeout = setTimeout(() => {
      window.dispatchEvent(new CustomEvent('lingo-tts-state', { detail: { speaking: false } }));
    }, maxDurationMs);
  }
}

function destroyAudioElement(el: HTMLAudioElement | null): void {
  if (!el) return;
  try {
    el.onplaying = null;
    el.onended = null;
    el.onerror = null;
    el.pause();
    el.currentTime = 0;
    el.removeAttribute('src');
    el.load();
  } catch {
    // ignore
  }
  activeAudioPool.delete(el);
}

export function stopSpeaking(): void {
  currentSpeechSessionId++;
  if (activeAudioElement) {
    destroyAudioElement(activeAudioElement);
    activeAudioElement = null;
  }
  if (activeAudioPool.size > 0) {
    Array.from(activeAudioPool).forEach((el) => destroyAudioElement(el));
    activeAudioPool.clear();
  }
  const androidTTS = (window as any).AndroidTTS;
  if (androidTTS && typeof androidTTS.stop === 'function') {
    try {
      androidTTS.stop();
    } catch {
      // ignore
    }
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  setSpeakingState(false);
}

// Automatically stop all audio immediately when minimizing the app, switching tabs, or leaving the screen
if (typeof window !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopSpeaking();
    }
  });
  window.addEventListener('pagehide', () => stopSpeaking());
  window.addEventListener('blur', () => stopSpeaking());
  window.addEventListener('lingo-stop-audio', () => stopSpeaking());
}

function getHumanUsAudioUrls(textToSpeak: string, gender: 'male' | 'female'): string[] {
  const encoded = encodeURIComponent(textToSpeak);
  // type=2 on dictvoice is strictly American English (en-US) studio pronunciation (never blocked by Referer)
  const youdaoUsUrl = `https://dict.youdao.com/dictvoice?audio=${encoded}&type=2`;
  // tl=en-US on Google TTS is strictly American English (en-US) Neural voice
  const googleUsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en-US&q=${encoded}`;

  return gender === 'male' ? [youdaoUsUrl, googleUsUrl] : [youdaoUsUrl, googleUsUrl];
}

// Preload American English human audio for the main phrase only (avoiding concurrent request bursts)
export function preloadExerciseAudio(phrases: string[], gender: 'male' | 'female' = 'female'): void {
  if (typeof window === 'undefined') return;
  const primary = phrases[0];
  if (!primary) return;
  const clean = cleanSpokenText(primary);
  if (!clean) return;
  const key = `${clean.toLowerCase()}__${gender}`;
  if (preloadedAudioCache.has(key)) return;
  const urls = getHumanUsAudioUrls(clean, gender);
  preloadedAudioCache.set(key, urls[0]);
  try {
    const audio = new Audio();
    (audio as any).referrerPolicy = 'no-referrer';
    audio.preload = 'auto';
    audio.src = urls[0];
    audio.load();
  } catch {
    // ignore preload errors
  }
}

function speakOfflineFallback(textToSpeak: string, rate: number, gender: 'male' | 'female'): void {
  const safeRate = rate < 0.75 ? 0.72 : 0.96;
  notifyAudioExecuted();

  // 1. Native Android TTS (configured strictly for Locale.US and pitch 1.0f)
  const androidTTS = (window as any).AndroidTTS;
  if (androidTTS && typeof androidTTS.speak === 'function') {
    try {
      const ok = androidTTS.speak(textToSpeak, 'en-US', safeRate, gender);
      if (ok) return;
    } catch {
      // ignore
    }
  }

  // 2. Browser Web Speech API (strictly en-US voices only, pitch = 1.0)
  if ('speechSynthesis' in window) {
    try {
      const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices() || [];
      // Filter strictly for American English (en-US / en_US)
      const usVoices = voices.filter((v) => /^en[-_]us/i.test(v.lang.trim()));
      const isMale = gender === 'male';

      const naturalUsVoices = usVoices.filter((v) => {
        const n = v.name.toLowerCase();
        return n.includes('natural') || n.includes('neural') || n.includes('online') || n.includes('google') || n.includes('samantha') || n.includes('alex');
      });
      const pool = naturalUsVoices.length > 0 ? naturalUsVoices : usVoices;

      const maleKeywords = ['guy', 'christopher', 'eric', 'roger', 'steffan', 'andrew', 'brian', 'david', 'mark', 'alex', 'male'];
      const femaleKeywords = ['aria', 'jenny', 'michelle', 'ana', 'emma', 'ava', 'samantha', 'zira', 'victoria', 'female'];

      let selectedVoice = pool.find((v) => {
        const n = v.name.toLowerCase();
        return isMale
          ? maleKeywords.some((k) => n.includes(k)) && !n.includes('female')
          : femaleKeywords.some((k) => n.includes(k));
      });

      if (!selectedVoice && pool.length > 0) {
        selectedVoice = pool[0];
      }

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'en-US';
      utterance.rate = safeRate;
      utterance.pitch = 1.0; // Natural human pitch — never warp pitch!
      utterance.volume = 1.0;
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      utterance.onstart = () => setSpeakingState(true);
      utterance.onend = () => setSpeakingState(false);
      utterance.onerror = () => setSpeakingState(false);

      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
      setSpeakingState(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeakingState(false);
    }
  } else {
    setSpeakingState(false);
  }
}

// Primary Speech Function: Prioritizes Natural Human American English (en-US) Audio (Single-instance, non-overlapping)
export function speakText(
  text: string,
  lang = 'en-US',
  rate = 0.95,
  gender?: 'male' | 'female'
): void {
  if (typeof window === 'undefined') return;

  try {
    const textToSpeak = cleanSpokenText(text);
    if (!textToSpeak) return;

    // Cleanly stop any ongoing speech without triggering error handlers
    stopSpeaking();
    const sessionId = ++currentSpeechSessionId;

    const voiceGender: 'male' | 'female' =
      gender || (textToSpeak.length % 2 === 0 ? 'female' : 'male');

    const urls = getHumanUsAudioUrls(textToSpeak, voiceGender);
    const playbackRate = rate < 0.75 ? 0.68 : 1.0;

    const tryPlayUrl = (urlIndex: number) => {
      if (sessionId !== currentSpeechSessionId) return;

      if (urlIndex >= urls.length) {
        speakOfflineFallback(textToSpeak, rate, voiceGender);
        return;
      }

      let fallbackTriggered = false;
      let startTimeout: ReturnType<typeof setTimeout> | null = null;

      const clearStartTimer = () => {
        if (startTimeout) {
          clearTimeout(startTimeout);
          startTimeout = null;
        }
      };

      const triggerNext = () => {
        clearStartTimer();
        if (fallbackTriggered || sessionId !== currentSpeechSessionId) return;
        fallbackTriggered = true;
        tryPlayUrl(urlIndex + 1);
      };

      try {
        if (document.hidden || sessionId !== currentSpeechSessionId) return;
        const audio = new Audio();
        (audio as any).referrerPolicy = 'no-referrer';
        audio.src = urls[urlIndex];
        audio.volume = 1.0;
        audio.playbackRate = playbackRate;
        if ('preservesPitch' in audio) {
          (audio as any).preservesPitch = true;
        }
        activeAudioElement = audio;
        activeAudioPool.add(audio);

        // If stream does not start within 1400ms, immediately fall back to next source / AndroidTTS
        startTimeout = setTimeout(() => {
          destroyAudioElement(audio);
          if (activeAudioElement === audio) activeAudioElement = null;
          triggerNext();
        }, 1400);

        audio.onplaying = () => {
          clearStartTimer();
          if (document.hidden || sessionId !== currentSpeechSessionId) {
            destroyAudioElement(audio);
            return;
          }
          setSpeakingState(true, 10000);
        };
        audio.onended = () => {
          clearStartTimer();
          activeAudioPool.delete(audio);
          if (activeAudioElement === audio) activeAudioElement = null;
          if (sessionId === currentSpeechSessionId) {
            notifyAudioExecuted();
            setSpeakingState(false);
          }
        };
        audio.onerror = () => {
          activeAudioPool.delete(audio);
          if (activeAudioElement === audio) activeAudioElement = null;
          triggerNext();
        };

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            triggerNext();
          });
        }
      } catch {
        triggerNext();
      }
    };

    tryPlayUrl(0);
  } catch (err) {
    notifyAudioExecuted();
    setSpeakingState(false);
    console.warn('Speech synthesis error:', err);
  }
}

// Real Human Voice (Gemini Aoede pre-recorded WAVs in /audio/teacher/) for the sweet, calm, motherly Teacher explanations
export function speakTeacherExplanationPt(audioUrlOrText: string): void {
  if (typeof window === 'undefined') return;
  const raw = (audioUrlOrText || '').trim();
  if (!raw) return;

  stopSpeaking();
  const sessionId = ++currentSpeechSessionId;

  // Map either a direct /audio/teacher/pronoun_X.wav path or text to the bundled human voice WAV
  let wavUrl = '';
  if (raw.startsWith('/audio/teacher/')) {
    wavUrl = raw;
  } else {
    const lower = raw.toLowerCase();
    if (lower.includes('pessoais')) wavUrl = '/audio/teacher/pronoun_1.wav';
    else if (lower.includes('tratamento')) wavUrl = '/audio/teacher/pronoun_2.wav';
    else if (lower.includes('possessivos')) wavUrl = '/audio/teacher/pronoun_3.wav';
    else if (lower.includes('demonstrativos')) wavUrl = '/audio/teacher/pronoun_4.wav';
    else if (lower.includes('reflexivos')) wavUrl = '/audio/teacher/pronoun_5.wav';
    else if (lower.includes('interrogativos')) wavUrl = '/audio/teacher/pronoun_6.wav';
    else if (lower.includes('indefinidos')) wavUrl = '/audio/teacher/pronoun_7.wav';
    else if (lower.includes('relativos')) wavUrl = '/audio/teacher/pronoun_8.wav';
    else wavUrl = '/audio/teacher/pronoun_1.wav';
  }

  try {
    if (document.hidden) return;
    const audio = new Audio(wavUrl);
    audio.volume = 1.0;
    audio.playbackRate = 1.0;
    activeAudioElement = audio;
    activeAudioPool.add(audio);

    audio.onplaying = () => {
      if (document.hidden || sessionId !== currentSpeechSessionId) {
        destroyAudioElement(audio);
        return;
      }
      setSpeakingState(true, 30000);
    };
    audio.onended = () => {
      activeAudioPool.delete(audio);
      if (activeAudioElement === audio) activeAudioElement = null;
      if (sessionId === currentSpeechSessionId) {
        notifyAudioExecuted();
        setSpeakingState(false);
      }
    };
    audio.onerror = () => {
      activeAudioPool.delete(audio);
      if (activeAudioElement === audio) activeAudioElement = null;
      if (sessionId === currentSpeechSessionId) {
        notifyAudioExecuted();
        setSpeakingState(false);
      }
    };

    const p = audio.play();
    if (p !== undefined) {
      p.catch(() => {
        activeAudioPool.delete(audio);
        if (activeAudioElement === audio) activeAudioElement = null;
        if (sessionId === currentSpeechSessionId) {
          setSpeakingState(false);
        }
      });
    }
  } catch {
    setSpeakingState(false);
  }
}

// Spaced Repetition (SM-2 variant update)
export function updateCardSpacedRepetition(card: Flashcard, known: boolean): Flashcard {
  const newBox = known ? Math.min(5, card.box + 1) : 1;
  const daysToAdd = known ? Math.pow(2, newBox) : 1;
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + daysToAdd);

  return {
    ...card,
    box: newBox,
    nextReviewDate: nextDate.toISOString(),
  };
}

// Calculate CEFR level automatically based on competency average
export function calculateSuggestedCefr(scores: CompetencyScores): UserProfile['cefrLevel'] {
  const vals = Object.values(scores);
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;

  if (avg >= 88) return 'C2';
  if (avg >= 78) return 'C1';
  if (avg >= 65) return 'B2';
  if (avg >= 50) return 'B1';
  if (avg >= 35) return 'A2';
  return 'A1';
}
