export const RECORDING_SCRIPTS = {
  bn: {
    label: 'বাংলা',
    voiceLabel: 'মেয়ে কণ্ঠ • বাংলা',
    lines: [
      'QT-BHARATH এমন একটি প্ল্যাটফর্ম, যেখানে ট্রান্স ও কুইয়ার মানুষদের জন্য রয়েছে নতুন সুযোগ ও সম্ভাবনা।',
      'এখানে আপনি খুঁজে পাবেন কাজ, শিক্ষা, স্বাস্থ্য ও প্রয়োজনীয় সহায়তার তথ্য।',
      'জানতে পারবেন নানা মানুষের জীবনকথা, নতুন উদ্যোগ এবং একসঙ্গে এগিয়ে চলার গল্প।',
      'আসুন, QT-BHARATH-এর সঙ্গে যুক্ত হোন, নিজের সুযোগ খুঁজে নিন এবং এগিয়ে চলুন।',
    ],
  },
  en: {
    label: 'English',
    voiceLabel: 'Male Voice • English',
    lines: [
      'QT-BHARATH is a platform that brings new opportunities and possibilities for the trans and queer community.',
      'Here, you can explore information on jobs, education, healthcare and essential support.',
      'Discover real-life stories, inspiring initiatives and people working together to create change.',
      'Join QT-BHARATH, explore new possibilities and take your next step forward.',
    ],
  },
} as const;

export type AudioMode = 'dual' | 'bn' | 'en';
export type ActiveSpeaker = {
  lang: 'bn' | 'en';
  gender: 'female' | 'male';
  lineIndex: number;
} | null;

let activeTimeouts: number[] = [];
let audioCtx: AudioContext | null = null;
let playbackToken = 0;
let cachedVoices: SpeechSynthesisVoice[] = [];

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) {
    cachedVoices = list;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

function playGentleChime() {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const notes = [261.63, 329.63, 392.0, 493.88];

    notes.forEach((freq, idx) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.03, now + idx * 0.07 + 0.16);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 1.9);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 2.0);
    });
  } catch {
    // Web Audio unavailable; ignore gracefully
  }
}

function pickVoice(
  voices: SpeechSynthesisVoice[],
  lang: 'bn' | 'en',
  gender: 'female' | 'male'
): SpeechSynthesisVoice | undefined {
  const langVoices = voices.filter((v) => {
    const code = v.lang.toLowerCase();
    const name = v.name.toLowerCase();
    if (lang === 'bn') {
      return code.startsWith('bn') || name.includes('bengali') || name.includes('bangla');
    }
    return code.startsWith('en');
  });

  const pool = langVoices.length > 0 ? langVoices : voices;

  const femaleHints = [
    'female',
    'woman',
    'neerja',
    'heera',
    'aditi',
    'kalpana',
    'tanisha',
    'raveena',
    'priya',
    'samantha',
    'victoria',
    'karen',
    'tanishaa',
    'google বাংলা',
  ];
  const maleHints = [
    'male',
    'man',
    'prabhat',
    'ravi',
    'hemant',
    'rishabh',
    'bashkar',
    'daniel',
    'alex',
    'david',
    'mark',
  ];

  const hints = gender === 'female' ? femaleHints : maleHints;
  const matched = pool.find((v) => hints.some((h) => v.name.toLowerCase().includes(h)));

  if (matched) return matched;
  if (gender === 'male' && pool.length > 1) return pool[1];
  return pool[0];
}

export function startIntroAudio(
  mode: AudioMode,
  onEnd: () => void,
  onSpeakerChange?: (speaker: ActiveSpeaker) => void
): () => void {
  stopIntroAudio();
  playGentleChime();

  const token = ++playbackToken;

  type Segment = {
    lang: 'bn' | 'en';
    gender: 'female' | 'male';
    lineIndex: number;
    text: string;
  };

  const segments: Segment[] = [];

  if (mode === 'dual') {
    RECORDING_SCRIPTS.bn.lines.forEach((line, idx) => {
      segments.push({ lang: 'bn', gender: 'female', lineIndex: idx, text: line });
    });
    RECORDING_SCRIPTS.en.lines.forEach((line, idx) => {
      segments.push({ lang: 'en', gender: 'male', lineIndex: idx, text: line });
    });
  } else if (mode === 'bn') {
    RECORDING_SCRIPTS.bn.lines.forEach((line, idx) => {
      segments.push({
        lang: 'bn',
        gender: idx < 2 ? 'female' : 'male',
        lineIndex: idx,
        text: line,
      });
    });
  } else {
    RECORDING_SCRIPTS.en.lines.forEach((line, idx) => {
      segments.push({
        lang: 'en',
        gender: idx < 2 ? 'female' : 'male',
        lineIndex: idx,
        text: line,
      });
    });
  }

  let finished = false;
  const finish = () => {
    if (token !== playbackToken) return;
    if (!finished) {
      finished = true;
      onSpeakerChange?.(null);
      onEnd();
    }
  };

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const voices = refreshVoices();

      const speakIndex = (idx: number) => {
        if (token !== playbackToken) return;
        if (idx >= segments.length) {
          finish();
          return;
        }

        const seg = segments[idx];
        onSpeakerChange?.({
          lang: seg.lang,
          gender: seg.gender,
          lineIndex: seg.lineIndex,
        });

        const utterance = new SpeechSynthesisUtterance(seg.text);
        const chosenVoice = pickVoice(voices, seg.lang, seg.gender);

        if (chosenVoice && (seg.lang === 'en' || chosenVoice.lang.toLowerCase().startsWith('bn'))) {
          utterance.voice = chosenVoice;
          utterance.lang = chosenVoice.lang;
        } else {
          utterance.lang = seg.lang === 'bn' ? 'bn-IN' : 'en-IN';
        }

        utterance.rate = seg.lang === 'bn' ? 0.94 : 0.96;
        utterance.pitch = seg.gender === 'female' ? 1.15 : 0.84;

        let advanced = false;
        const next = () => {
          if (!advanced && token === playbackToken) {
            advanced = true;
            speakIndex(idx + 1);
          }
        };

        utterance.onend = next;
        utterance.onerror = () => {
          const fallbackTimer = window.setTimeout(next, 3200);
          activeTimeouts.push(fallbackTimer);
        };

        window.speechSynthesis.speak(utterance);
      };

      speakIndex(0);
      const maxTimer = window.setTimeout(finish, mode === 'dual' ? 56000 : 30000);
      activeTimeouts.push(maxTimer);
      return () => stopIntroAudio();
    } catch {
      // Fallback timer cadence below
    }
  }

  segments.forEach((seg, idx) => {
    const t = window.setTimeout(() => {
      if (token === playbackToken) {
        onSpeakerChange?.({
          lang: seg.lang,
          gender: seg.gender,
          lineIndex: seg.lineIndex,
        });
      }
    }, idx * 3200);
    activeTimeouts.push(t);
  });

  const endTimer = window.setTimeout(finish, segments.length * 3200 + 400);
  activeTimeouts.push(endTimer);
  return () => stopIntroAudio();
}

export function stopIntroAudio() {
  playbackToken++;
  activeTimeouts.forEach((id) => window.clearTimeout(id));
  activeTimeouts = [];
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
