import { PhotoItem, SceneConfig, VideoSettings } from '../types/video';

export const SCENES: SceneConfig[] = [
  {
    id: 1,
    name: 'Cinematic Birthday Invitation',
    startTime: 0,
    endTime: 15,
    chapterTitle: 'Scene 1 • The Invitation',
    theme: 'Dark cinematic & Golden dust',
    musicMood: 'Soft piano, gentle bells, ambient atmosphere'
  },
  {
    id: 2,
    name: 'The Invitation Comes to Life',
    startTime: 15,
    endTime: 25,
    chapterTitle: 'Scene 2 • The Awakening',
    theme: 'Golden flow & Magical photo transformation',
    musicMood: 'Shimmering harp glissando & emotional swell'
  },
  {
    id: 3,
    name: 'Her Beautiful Memories',
    startTime: 25,
    endTime: 50,
    chapterTitle: 'Scene 3 • Cherished Memories',
    theme: 'Chronological photo journey with light leaks',
    musicMood: 'Warm piano, soft acoustic guitar, emotional strings'
  },
  {
    id: 4,
    name: 'The Sister Bond',
    startTime: 50,
    endTime: 70,
    chapterTitle: 'Scene 4 • The Sister Bond',
    theme: 'Warm, playful & emotional sibling moments',
    musicMood: 'Uplifting rhythm, warm piano, lyrical strings'
  },
  {
    id: 5,
    name: 'Emotional Memory Moment',
    startTime: 70,
    endTime: 85,
    chapterTitle: 'Scene 5 • Timeless Bonds',
    theme: 'Slow peaceful emotion & golden bokeh',
    musicMood: 'Solo piano, soft weeping violin, deep atmospheric pads'
  },
  {
    id: 6,
    name: 'Birthday Celebration',
    startTime: 85,
    endTime: 105,
    chapterTitle: 'Scene 6 • Celebration & Joy',
    theme: 'Confetti, lens flare, sparkling lights & dramatic reveal',
    musicMood: 'Uplifting drums, fanfare strings, celebratory bells'
  },
  {
    id: 7,
    name: 'Final Emotional Message',
    startTime: 105,
    endTime: 120,
    chapterTitle: 'Scene 7 • From Your Brother',
    theme: 'Intimate golden push-in & heartfelt sign-off',
    musicMood: 'Gentle piano, soft violin & warm ambient outro'
  }
];

export const DEFAULT_PHOTOS: PhotoItem[] = [
  {
    id: 'photo-1',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
    caption: 'Every special day has a story...',
    subtitle: 'And this one is about YOU, Keerthi.',
    category: 'intro',
    sceneTarget: 2,
    kenBurns: {
      scaleStart: 1.0,
      scaleEnd: 1.15,
      xStart: 0,
      xEnd: -2,
      yStart: 0,
      yEnd: -4
    }
  },
  {
    id: 'photo-2',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop',
    caption: 'From the little moments...',
    subtitle: 'That lit up our worlds',
    category: 'memories',
    sceneTarget: 3,
    kenBurns: {
      scaleStart: 1.18,
      scaleEnd: 1.02,
      xStart: 2,
      xEnd: 0,
      yStart: -3,
      yEnd: 0
    }
  },
  {
    id: 'photo-3',
    url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop',
    caption: 'To the memories we will always cherish...',
    subtitle: 'Unforgettable smiles and milestones',
    category: 'memories',
    sceneTarget: 3,
    kenBurns: {
      scaleStart: 1.0,
      scaleEnd: 1.14,
      xStart: -3,
      xEnd: 2,
      yStart: 0,
      yEnd: -2
    }
  },
  {
    id: 'photo-4',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop',
    caption: 'Every picture tells a story...',
    subtitle: 'Of grace, warmth, and resilience',
    category: 'memories',
    sceneTarget: 3,
    kenBurns: {
      scaleStart: 1.12,
      scaleEnd: 1.0,
      xStart: 0,
      xEnd: 0,
      yStart: -2,
      yEnd: 2
    }
  },
  {
    id: 'photo-5',
    url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop',
    caption: 'A sister is more than family...',
    subtitle: 'A partner in every crazy moment',
    category: 'sister',
    sceneTarget: 4,
    kenBurns: {
      scaleStart: 1.02,
      scaleEnd: 1.16,
      xStart: 2,
      xEnd: -3,
      yStart: 0,
      yEnd: -3
    }
  },
  {
    id: 'photo-6',
    url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop',
    caption: 'A secret keeper. A forever support.',
    subtitle: 'A beautiful part of life.',
    category: 'sister',
    sceneTarget: 4,
    kenBurns: {
      scaleStart: 1.15,
      scaleEnd: 1.0,
      xStart: -2,
      xEnd: 1,
      yStart: -2,
      yEnd: 0
    }
  },
  {
    id: 'photo-7',
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop',
    caption: 'Years may pass, life may change...',
    subtitle: 'But some bonds NEVER CHANGE ❤️',
    category: 'emotional',
    sceneTarget: 5,
    kenBurns: {
      scaleStart: 1.0,
      scaleEnd: 1.18,
      xStart: 0,
      xEnd: 0,
      yStart: 0,
      yEnd: -4
    }
  },
  {
    id: 'photo-8',
    url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1200&auto=format&fit=crop',
    caption: 'May you always keep that beautiful smile ✨',
    subtitle: 'Celebration of a radiant soul',
    category: 'celebration',
    sceneTarget: 6,
    kenBurns: {
      scaleStart: 1.08,
      scaleEnd: 1.2,
      xStart: -2,
      xEnd: 2,
      yStart: 0,
      yEnd: -2
    }
  },
  {
    id: 'photo-9',
    url: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1200&auto=format&fit=crop',
    caption: 'Keep smiling. Keep shining. Keep being YOU.',
    subtitle: 'With lots of love ❤️',
    category: 'finale',
    sceneTarget: 7,
    kenBurns: {
      scaleStart: 1.0,
      scaleEnd: 1.12,
      xStart: 0,
      xEnd: 0,
      yStart: 0,
      yEnd: -3
    }
  }
];

export const DEFAULT_SETTINGS: VideoSettings = {
  recipientName: 'KEERTHI',
  senderTitle: 'Your Brother',
  invitationGreeting: 'YOU ARE CORDIALLY INVITED',
  invitationToCelebrate: 'To Celebrate',
  invitationDateText: 'ON HER SPECIAL DAY',
  invitationTagline: 'Love • Laughter • Memories • Happiness',
  invitationFooter: "Let's make her birthday unforgettable.",

  scene2Text1: 'Every special day has a story...',
  scene2Text2: 'And this one is about YOU, Keerthi.',

  scene3Text1: 'From the little moments...',
  scene3Text2: 'To the memories we will always cherish...',
  scene3Text3: 'Every picture tells a story.',

  scene4Lead: 'A sister is more than family...',
  scene4Lines: [
    'A friend.',
    'A partner in every crazy moment.',
    'A secret keeper.',
    'A forever support.'
  ],
  scene4Ending: 'A beautiful part of life.',

  scene5Lines: [
    'Years may pass...',
    'Life may change...',
    'But some bonds...'
  ],
  scene5Dramatics: 'NEVER CHANGE. ❤️',

  scene6BirthdayHeader: 'HAPPY BIRTHDAY',
  scene6Wishes: [
    'May your life always be filled with happiness. ✨',
    'May every dream you have come true. 🌟',
    'And may you always keep that beautiful smile. ❤️'
  ],

  scene7Lead: "This isn't just a birthday...",
  scene7Quote: "It's a celebration of YOU.",
  scene7FinalWish: 'HAPPY BIRTHDAY, KEERTHI ❤️',
  scene7Affirmations: [
    'Keep smiling.',
    'Keep shining.',
    'Keep being YOU.'
  ],
  scene7SignoffLead: 'With lots of love ❤️',
  scene7SignoffSender: 'Your Brother',

  enableGoldenParticles: true,
  enableBokeh: true,
  enableLightLeaks: true,
  enableLensFlares: true,
  enableFilmGrain: true,
  enableConfetti: true,

  musicTheme: 'cinematic_orchestral',
  volume: 0.85,
  totalDuration: 120
};
