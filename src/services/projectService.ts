import { BirthdayProject, StudioMediaItem, StoryScene } from '../types/studio';

export const DEFAULT_KEERTHI_MEDIA: StudioMediaItem[] = [
  {
    id: 'media-1',
    projectId: 'project-keerthi-default',
    type: 'photo',
    fileName: 'keerthi_portrait_gold.jpg',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
    category: 'RECENT',
    orderIndex: 0,
    isFavorite: true,
    starRating: 5,
    aiMomentTag: '★ Best Radiant Smile',
    animationType: 'ken_burns',
    caption: 'Every special day has a story...',
    subtitle: 'And this one is about YOU, Keerthi.',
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
    id: 'media-2',
    projectId: 'project-keerthi-default',
    type: 'photo',
    fileName: 'keerthi_candid_laughter.jpg',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop',
    category: 'MEMORIES',
    orderIndex: 1,
    isFavorite: true,
    starRating: 5,
    aiMomentTag: '★ Pure Candid Joy',
    animationType: 'slow_zoom_in',
    caption: 'From the little moments...',
    subtitle: 'That lit up our entire world',
    kenBurns: {
      scaleStart: 1.15,
      scaleEnd: 1.02,
      xStart: 2,
      xEnd: 0,
      yStart: -2,
      yEnd: 0
    }
  },
  {
    id: 'media-3',
    projectId: 'project-keerthi-default',
    type: 'photo',
    fileName: 'keerthi_travel_milestone.jpg',
    url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop',
    category: 'MEMORIES',
    orderIndex: 2,
    starRating: 4,
    animationType: 'pan_left',
    caption: 'To the memories we will always cherish...',
    subtitle: 'Adventures, dreams, and milestones',
    kenBurns: {
      scaleStart: 1.0,
      scaleEnd: 1.12,
      xStart: -3,
      xEnd: 2,
      yStart: 0,
      yEnd: -2
    }
  },
  {
    id: 'media-4',
    projectId: 'project-keerthi-default',
    type: 'photo',
    fileName: 'keerthi_grace_moment.jpg',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
    category: 'MEMORIES',
    orderIndex: 3,
    starRating: 4,
    animationType: 'parallax',
    caption: 'Every picture tells a story...',
    subtitle: 'Of grace, warmth, and resilience',
    kenBurns: {
      scaleStart: 1.1,
      scaleEnd: 1.0,
      xStart: 0,
      xEnd: 0,
      yStart: -2,
      yEnd: 2
    }
  },
  {
    id: 'media-5',
    projectId: 'project-keerthi-default',
    type: 'photo',
    fileName: 'keerthi_siblings_fun.jpg',
    url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=400&auto=format&fit=crop',
    category: 'SIBLINGS',
    orderIndex: 4,
    isFavorite: true,
    starRating: 5,
    aiMomentTag: '★ Sibling Bond Special',
    animationType: 'cinematic_push',
    caption: 'A sister is more than family...',
    subtitle: 'A partner in every crazy moment',
    kenBurns: {
      scaleStart: 1.0,
      scaleEnd: 1.15,
      xStart: 2,
      xEnd: -2,
      yStart: 0,
      yEnd: -3
    }
  },
  {
    id: 'media-6',
    projectId: 'project-keerthi-default',
    type: 'photo',
    fileName: 'keerthi_family_gathering.jpg',
    url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=400&auto=format&fit=crop',
    category: 'FAMILY',
    orderIndex: 5,
    starRating: 4,
    animationType: 'floating_photo',
    caption: 'A secret keeper. A forever support.',
    subtitle: 'A beautiful part of our life.',
    kenBurns: {
      scaleStart: 1.14,
      scaleEnd: 1.0,
      xStart: -2,
      xEnd: 1,
      yStart: -2,
      yEnd: 0
    }
  },
  {
    id: 'media-7',
    projectId: 'project-keerthi-default',
    type: 'photo',
    fileName: 'keerthi_nostalgic_smile.jpg',
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    category: 'BEST MOMENTS',
    orderIndex: 6,
    isFavorite: true,
    starRating: 5,
    aiMomentTag: '★ Heartfelt Sincerity',
    animationType: 'slow_zoom_out',
    caption: 'Years may pass, life may change...',
    subtitle: 'But some bonds NEVER CHANGE ❤️',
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
    id: 'media-8',
    projectId: 'project-keerthi-default',
    type: 'photo',
    fileName: 'keerthi_birthday_cheer.jpg',
    url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1200&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=400&auto=format&fit=crop',
    category: 'CELEBRATIONS',
    orderIndex: 7,
    starRating: 5,
    aiMomentTag: '★ Celebration Highlight',
    animationType: 'ken_burns',
    caption: 'May you always keep that beautiful smile ✨',
    subtitle: 'Celebration of a radiant soul',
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
    id: 'media-9',
    projectId: 'project-keerthi-default',
    type: 'photo',
    fileName: 'keerthi_grand_portrait.jpg',
    url: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1200&auto=format&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=400&auto=format&fit=crop',
    category: 'BEST MOMENTS',
    orderIndex: 8,
    isFavorite: true,
    starRating: 5,
    aiMomentTag: '★ Finale Masterpiece',
    animationType: 'cinematic_push',
    caption: 'Keep smiling. Keep shining. Keep being YOU.',
    subtitle: 'With lots of love ❤️',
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

export const DEFAULT_KEERTHI_SCENES: StoryScene[] = [
  {
    id: 'scene-1',
    sceneNumber: 1,
    title: 'Cinematic Birthday Invitation',
    subtitle: 'The Royal Wax Seal Unfolds',
    duration: 15,
    description: 'Dark ambient background with golden dust motes. Luxury champagne-gold envelope opens with wax seal to reveal the royal invitation.',
    theme: 'Dark cinematic & Golden particles',
    musicMood: 'Soft piano, gentle music box bells & ambient pads',
    transitionIn: 'golden_particle',
    textHeading: 'YOU ARE CORDIALLY INVITED',
    textBody: 'To Celebrate KEERTHI On Her Special Day',
    assignedMediaIds: []
  },
  {
    id: 'scene-2',
    sceneNumber: 2,
    title: 'The Story Begins',
    subtitle: 'From Invitation to Reality',
    duration: 10,
    description: 'Camera pushes into the card, stardust begins swirling and seamlessly dissolves into the first photographic memory.',
    theme: 'Golden glow & Shimmering light',
    musicMood: 'Shimmering harp glissando & emotional swell',
    transitionIn: 'cross_dissolve',
    textHeading: 'Every Special Day Has A Story...',
    textBody: 'And this one is about YOU, Keerthi.',
    assignedMediaIds: ['media-1']
  },
  {
    id: 'scene-3',
    sceneNumber: 3,
    title: 'Beautiful Memories',
    subtitle: 'A Chronological Journey',
    duration: 25,
    description: 'Smooth Ken Burns camera pan and zoom across cherished life milestones with golden light leaks and warm glow.',
    theme: 'Warm memories & Light leaks',
    musicMood: 'Warm piano arpeggio, acoustic guitar & soft strings',
    transitionIn: 'light_leak',
    textHeading: 'From The Little Moments...',
    textBody: 'To the memories we will forever cherish in our hearts.',
    assignedMediaIds: ['media-2', 'media-3', 'media-4']
  },
  {
    id: 'scene-4',
    sceneNumber: 4,
    title: 'Sister Bond',
    subtitle: 'Laughter, Secrets, and Support',
    duration: 20,
    description: 'Uplifting montage showcasing sibling moments, shared laughter, and playful memories.',
    theme: 'Playful warmth & Lens flare',
    musicMood: 'Uplifting rhythm, warm piano & lyrical violin',
    transitionIn: 'zoom',
    textHeading: 'A Sister Is More Than Family...',
    textBody: 'A partner in every crazy moment. A secret keeper. A forever support.',
    assignedMediaIds: ['media-5', 'media-6']
  },
  {
    id: 'scene-5',
    sceneNumber: 5,
    title: 'Emotional Memory Moment',
    subtitle: 'The Heart of the Story',
    duration: 15,
    description: 'Tempo slows down. Emotive solo violin and piano chord progression highlight deep affection.',
    theme: 'Deep cinematic vignette & Golden bokeh',
    musicMood: 'Solo piano, weeping violin & deep atmospheric swell',
    transitionIn: 'film_burn',
    textHeading: 'Years May Pass... Life May Change...',
    textBody: 'But some bonds NEVER CHANGE. ❤️',
    assignedMediaIds: ['media-7']
  },
  {
    id: 'scene-6',
    sceneNumber: 6,
    title: 'Birthday Celebration Climax',
    subtitle: 'Confetti, Cheers & Grand Reveal',
    duration: 20,
    description: 'Explosion of golden confetti, sparkling firework flares, and giant glowing typography.',
    theme: 'Confetti burst & Sparkling lens flares',
    musicMood: 'Triumphant drums, brass fanfare & celebration bells',
    transitionIn: 'cinematic_reveal',
    textHeading: 'HAPPY BIRTHDAY KEERTHI',
    textBody: 'May your life always be filled with boundless joy, peace, and endless love! ✨',
    assignedMediaIds: ['media-8']
  },
  {
    id: 'scene-7',
    sceneNumber: 7,
    title: 'Final Birthday Message',
    subtitle: 'With All My Love • Your Brother',
    duration: 15,
    description: 'Intimate slow push-in on the finest portrait with golden backlight, heartfelt signoff, and fade to black.',
    theme: 'Warm golden backlight & Soft outro',
    musicMood: 'Gentle piano outro & warm string sustain',
    transitionIn: 'fade',
    textHeading: "This Isn't Just A Birthday...",
    textBody: "It's a celebration of YOU. With lots of love ❤️ — Your Brother",
    assignedMediaIds: ['media-9']
  }
];

export const DEFAULT_KEERTHI_PROJECT: BirthdayProject = {
  id: 'project-keerthi-default',
  name: 'Keerthi Birthday Film',
  birthdayPerson: 'Keerthi',
  relationship: 'Sister',
  birthdayDate: '2026-08-20',
  age: '24',
  senderName: 'Your Brother',
  personalMessage: 'To my dearest sister Keerthi: Thank you for bringing endless joy, laughter, and support to my life. Happy Birthday!',
  aspectRatio: '16:9',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
  
  invitation: {
    templateId: 'royal_gold',
    animationType: 'envelope_opens',
    title1: 'YOU ARE CORDIALLY INVITED',
    title2: 'TO CELEBRATE',
    recipientName: 'KEERTHI',
    subtitle: 'ON HER SPECIAL DAY',
    tagline: 'Love • Laughter • Memories • Happiness',
    footerText: "Let's make her birthday unforgettable.",
    fontFamily: 'Cinzel, Playfair Display, serif',
    fontSize: 1.0,
    letterSpacing: 2,
    fontColor: '#F4D58D',
    accentColor: '#D4AF37',
    glowIntensity: 75,
    enableWaxSeal: true,
    enableRibbon: true,
    enableFloatingSparkles: true
  },

  scenes: DEFAULT_KEERTHI_SCENES,
  media: DEFAULT_KEERTHI_MEDIA,

  music: {
    selectedTrackId: 'track-cinematic-orchestral',
    volume: 0.85,
    fadeIn: true,
    fadeOut: true
  },

  voiceover: {
    enabled: false,
    voiceGender: 'female',
    tone: 'emotional',
    speed: 0.95,
    pitch: 1.0,
    scriptText: "Happy birthday, Keerthi. Today isn't just another birthday... It is a celebration of your kindness, your rare grace, and all the precious moments you've given us."
  },

  effects: {
    colorGrade: 'golden_luxury',
    colorGradeIntensity: 80,
    enableGoldenParticles: true,
    particlesIntensity: 85,
    enableSoftBokeh: true,
    bokehIntensity: 70,
    enableFilmGrain: true,
    filmGrainIntensity: 30,
    enableLensFlares: true,
    enableLightLeaks: true,
    enableConfetti: true,
    enableDreamyGlow: true,
    enableVignette: true
  },

  timelineClips: [
    { id: 'clip-invitation', trackType: 'video_photo', title: 'Scene 1: Invitation', startTime: 0, duration: 15, color: '#D4AF37' },
    { id: 'clip-awakening', trackType: 'video_photo', title: 'Scene 2: Story Begins', startTime: 15, duration: 10, mediaId: 'media-1', color: '#F4D58D' },
    { id: 'clip-memories', trackType: 'video_photo', title: 'Scene 3: Memories Journey', startTime: 25, duration: 25, mediaId: 'media-2', color: '#E8A598' },
    { id: 'clip-sister', trackType: 'video_photo', title: 'Scene 4: Sister Bond', startTime: 50, duration: 20, mediaId: 'media-5', color: '#9B5DE5' },
    { id: 'clip-emotional', trackType: 'video_photo', title: 'Scene 5: Emotional Climax', startTime: 70, duration: 15, mediaId: 'media-7', color: '#F15BB5' },
    { id: 'clip-celebration', trackType: 'video_photo', title: 'Scene 6: Birthday Climax', startTime: 85, duration: 20, mediaId: 'media-8', color: '#00F5D4' },
    { id: 'clip-finale', trackType: 'video_photo', title: 'Scene 7: Finale Wish', startTime: 105, duration: 15, mediaId: 'media-9', color: '#FEE440' },
    
    // Music track
    { id: 'clip-music-main', trackType: 'music', title: 'Orchestral Symphony Score (7 Movements)', startTime: 0, duration: 120, color: '#4361EE' },
    
    // Text overlay tracks
    { id: 'clip-text-1', trackType: 'text', title: 'Invitation Typography', startTime: 3, duration: 10, color: '#FFB703' },
    { id: 'clip-text-2', trackType: 'text', title: 'Opening Line', startTime: 16, duration: 8, color: '#FB8500' },
    { id: 'clip-text-3', trackType: 'text', title: 'Cherished Memories Text', startTime: 26, duration: 22, color: '#FB8500' },
    { id: 'clip-text-4', trackType: 'text', title: 'Sister Bond Tribute', startTime: 51, duration: 18, color: '#FB8500' },
    { id: 'clip-text-5', trackType: 'text', title: 'Timeless Affirmation', startTime: 71, duration: 13, color: '#FB8500' },
    { id: 'clip-text-6', trackType: 'text', title: 'HAPPY BIRTHDAY KEERTHI', startTime: 86, duration: 18, color: '#FB8500' },
    { id: 'clip-text-7', trackType: 'text', title: 'Brother Signoff Quote', startTime: 106, duration: 13, color: '#FB8500' }
  ]
};

const STORAGE_KEY = 'birthday_studio_projects';
const ACTIVE_PROJECT_KEY = 'birthday_studio_active_project_id';

/**
 * Deep clone utility
 */
function deepClone<T>(obj: T): T {
  if (typeof structuredClone === 'function') {
    try {
      return structuredClone(obj);
    } catch {
      // fallback
    }
  }
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Ensures any project loaded from storage or created has all necessary valid properties
 */
export function sanitizeAndMigrateProject(raw: any): BirthdayProject {
  if (!raw || typeof raw !== 'object') {
    return deepClone(DEFAULT_KEERTHI_PROJECT);
  }

  const base = deepClone(DEFAULT_KEERTHI_PROJECT);

  const sanitized: BirthdayProject = {
    ...base,
    ...raw,
    id: raw.id || `project-${Date.now()}`,
    name: raw.name || `${raw.birthdayPerson || 'Birthday'} Tribute Film`,
    birthdayPerson: raw.birthdayPerson || 'Keerthi',
    relationship: raw.relationship || 'Sister',
    birthdayDate: raw.birthdayDate || new Date().toISOString().split('T')[0],
    age: raw.age || '',
    senderName: raw.senderName || 'Your Brother',
    personalMessage: typeof raw.personalMessage === 'string' ? raw.personalMessage : base.personalMessage,
    aspectRatio: raw.aspectRatio === '9:16' || raw.aspectRatio === '1:1' ? raw.aspectRatio : '16:9',
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || new Date().toISOString(),
    thumbnailUrl: raw.thumbnailUrl || base.thumbnailUrl,

    invitation: {
      ...base.invitation,
      ...(raw.invitation || {}),
      recipientName: raw.invitation?.recipientName || (raw.birthdayPerson || 'KEERTHI').toUpperCase()
    },

    music: {
      ...base.music,
      ...(raw.music || {})
    },

    voiceover: {
      ...base.voiceover,
      ...(raw.voiceover || {})
    },

    effects: {
      ...base.effects,
      ...(raw.effects || {})
    }
  };

  // Sanitize media items
  if (Array.isArray(raw.media) && raw.media.length > 0) {
    sanitized.media = raw.media.map((item: any, idx: number) => ({
      id: item.id || `media-${idx + 1}-${Date.now()}`,
      projectId: sanitized.id,
      type: item.type || 'photo',
      fileName: item.fileName || `photo_${idx + 1}.jpg`,
      url: item.url || base.media[0].url,
      thumbnailUrl: item.thumbnailUrl || item.url || base.media[0].thumbnailUrl,
      category: item.category || 'MEMORIES',
      orderIndex: typeof item.orderIndex === 'number' ? item.orderIndex : idx,
      isFavorite: Boolean(item.isFavorite),
      starRating: typeof item.starRating === 'number' ? item.starRating : 5,
      aiMomentTag: item.aiMomentTag || '★ Cherished Memory',
      animationType: item.animationType || 'ken_burns',
      caption: item.caption || '',
      subtitle: item.subtitle || '',
      kenBurns: item.kenBurns || { scaleStart: 1.0, scaleEnd: 1.15, xStart: 0, xEnd: 0, yStart: 0, yEnd: -2 }
    }));
  } else {
    sanitized.media = deepClone(base.media).map(m => ({ ...m, projectId: sanitized.id }));
  }

  // Sanitize scenes
  if (Array.isArray(raw.scenes) && raw.scenes.length > 0) {
    sanitized.scenes = raw.scenes.map((s: any, idx: number) => ({
      id: s.id || `scene-${idx + 1}-${Date.now()}`,
      sceneNumber: typeof s.sceneNumber === 'number' ? s.sceneNumber : idx + 1,
      title: s.title || `Scene ${idx + 1}`,
      subtitle: s.subtitle || '',
      duration: typeof s.duration === 'number' && s.duration > 0 ? s.duration : (base.scenes[idx]?.duration || 15),
      description: s.description || '',
      theme: s.theme || 'Golden Luxury',
      musicMood: s.musicMood || 'Emotional Piano & Strings',
      transitionIn: s.transitionIn || (base.scenes[idx]?.transitionIn || 'cross_dissolve'),
      textHeading: s.textHeading || '',
      textBody: s.textBody || '',
      assignedMediaIds: Array.isArray(s.assignedMediaIds) ? s.assignedMediaIds : []
    }));
  } else {
    sanitized.scenes = deepClone(base.scenes);
  }

  // Sync timeline clips with scenes
  sanitized.timelineClips = syncTimelineClipsWithScenes(sanitized.scenes, raw.timelineClips);

  return sanitized;
}

/**
 * Re-aligns multi-track timeline clips to match story scene durations and metadata
 */
export function syncTimelineClipsWithScenes(scenes: StoryScene[], existingClips?: any[]): any[] {
  let accumulatedTime = 0;
  const colors = ['#D4AF37', '#F4D58D', '#E8A598', '#9B5DE5', '#F15BB5', '#00F5D4', '#FEE440'];

  const videoClips = scenes.map((s, idx) => {
    const startTime = accumulatedTime;
    const duration = s.duration || 15;
    accumulatedTime += duration;

    return {
      id: `clip-scene-${s.id || idx + 1}`,
      trackType: 'video_photo' as const,
      title: `Scene ${s.sceneNumber || idx + 1}: ${s.title}`,
      startTime,
      duration,
      mediaId: s.assignedMediaIds?.[0],
      color: colors[idx % colors.length]
    };
  });

  const totalDuration = Math.max(120, accumulatedTime);

  const musicClip = {
    id: 'clip-music-main',
    trackType: 'music' as const,
    title: 'Orchestral Symphony Score (7 Movements)',
    startTime: 0,
    duration: totalDuration,
    color: '#4361EE'
  };

  const textClips = scenes.map((s, idx) => {
    const start = videoClips[idx]?.startTime || 0;
    const dur = Math.max(4, Math.floor((s.duration || 15) * 0.75));
    return {
      id: `clip-text-${s.id || idx + 1}`,
      trackType: 'text' as const,
      title: s.textHeading || s.title || `Scene ${idx + 1} Text`,
      startTime: start + 1,
      duration: dur,
      color: '#FB8500'
    };
  });

  return [...videoClips, musicClip, ...textClips];
}

export const projectService = {
  getProjects(): BirthdayProject[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(p => sanitizeAndMigrateProject(p));
        }
      }
    } catch (e) {
      console.warn('Failed to parse stored projects, resetting to default.', e);
    }
    // Seed with Keerthi project
    const defaultList = [deepClone(DEFAULT_KEERTHI_PROJECT)];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultList));
    return defaultList;
  },

  getAllProjects(): BirthdayProject[] {
    return this.getProjects();
  },

  setActiveProjectId(id: string): void {
    localStorage.setItem(ACTIVE_PROJECT_KEY, id);
  },

  getActiveProject(): BirthdayProject {
    const projects = this.getProjects();
    const activeId = localStorage.getItem(ACTIVE_PROJECT_KEY);
    if (activeId) {
      const found = projects.find(p => p.id === activeId);
      if (found) return found;
    }
    return projects[0] || deepClone(DEFAULT_KEERTHI_PROJECT);
  },

  saveProject(project: BirthdayProject): void {
    if (!project || !project.id) return;
    const sanitized = sanitizeAndMigrateProject(project);
    const projects = this.getProjects();
    const index = projects.findIndex(p => p.id === sanitized.id);
    
    if (index >= 0) {
      projects[index] = sanitized;
    } else {
      projects.unshift(sanitized);
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
      localStorage.setItem(ACTIVE_PROJECT_KEY, sanitized.id);
    } catch (e) {
      console.error('Failed to save project to localStorage:', e);
    }
  },

  createNewProject(name?: string): BirthdayProject {
    return this.createProject({
      birthdayPerson: name || 'Keerthi',
      relationship: 'Sister'
    });
  },

  createProject(details: {
    birthdayPerson: string;
    relationship: string;
    birthdayDate?: string;
    age?: string;
    senderName?: string;
    personalMessage?: string;
    aspectRatio?: '16:9' | '9:16' | '1:1';
  }): BirthdayProject {
    const id = `project-${Date.now()}`;
    const name = `${details.birthdayPerson || 'Birthday'} Tribute Film`;

    const scenes: StoryScene[] = DEFAULT_KEERTHI_SCENES.map((s, idx) => ({
      ...s,
      id: `scene-${idx + 1}-${Date.now()}`,
      textHeading: s.textHeading.replace(/KEERTHI/gi, (details.birthdayPerson || 'Keerthi').toUpperCase()),
      textBody: s.textBody.replace(/Keerthi/gi, details.birthdayPerson || 'Keerthi'),
      assignedMediaIds: []
    }));

    const newProject: BirthdayProject = {
      ...deepClone(DEFAULT_KEERTHI_PROJECT),
      id,
      name,
      birthdayPerson: details.birthdayPerson || 'Keerthi',
      relationship: details.relationship || 'Sister',
      birthdayDate: details.birthdayDate || new Date().toISOString().split('T')[0],
      age: details.age || '',
      senderName: details.senderName || 'Your Brother',
      personalMessage: details.personalMessage || '',
      aspectRatio: details.aspectRatio || '16:9',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      invitation: {
        ...deepClone(DEFAULT_KEERTHI_PROJECT.invitation),
        recipientName: (details.birthdayPerson || 'KEERTHI').toUpperCase(),
        subtitle: 'ON HER SPECIAL DAY'
      },
      scenes,
      timelineClips: syncTimelineClipsWithScenes(scenes)
    };

    const sanitized = sanitizeAndMigrateProject(newProject);
    this.saveProject(sanitized);
    return sanitized;
  },

  duplicateProject(projectId: string): BirthdayProject | null {
    const projects = this.getProjects();
    const target = projects.find(p => p.id === projectId);
    if (!target) return null;

    const copyId = `project-${Date.now()}`;
    const copy: BirthdayProject = {
      ...deepClone(target),
      id: copyId,
      name: `${target.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      scenes: target.scenes.map((s, idx) => ({
        ...s,
        id: `scene-${idx + 1}-${Date.now()}`
      }))
    };

    const sanitized = sanitizeAndMigrateProject(copy);
    this.saveProject(sanitized);
    return sanitized;
  },

  deleteProject(projectId: string): BirthdayProject[] {
    let projects = this.getProjects();
    if (projects.length <= 1) {
      const reset = [deepClone(DEFAULT_KEERTHI_PROJECT)];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reset));
      localStorage.setItem(ACTIVE_PROJECT_KEY, reset[0].id);
      return reset;
    }
    projects = projects.filter(p => p.id !== projectId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    if (projects[0]) {
      localStorage.setItem(ACTIVE_PROJECT_KEY, projects[0].id);
    }
    return projects;
  },

  exportProjectAsJSON(project: BirthdayProject): string {
    const sanitized = sanitizeAndMigrateProject(project);
    return JSON.stringify(sanitized, null, 2);
  },

  importProjectFromJSON(jsonStr: string): BirthdayProject {
    try {
      const parsed = JSON.parse(jsonStr);
      const migrated = sanitizeAndMigrateProject({
        ...parsed,
        id: `project-${Date.now()}`,
        name: `${parsed.name || 'Imported'} (Imported)`,
        updatedAt: new Date().toISOString()
      });
      this.saveProject(migrated);
      return migrated;
    } catch (err) {
      throw new Error(`Failed to import project: ${err instanceof Error ? err.message : 'Invalid JSON'}`);
    }
  }
};
