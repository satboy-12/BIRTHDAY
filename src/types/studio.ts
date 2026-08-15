export type AspectRatio = '16:9' | '9:16' | '1:1';

export type MediaCategory =
  | 'CHILDHOOD'
  | 'MEMORIES'
  | 'FAMILY'
  | 'SIBLINGS'
  | 'FRIENDS'
  | 'CELEBRATIONS'
  | 'RECENT'
  | 'BEST MOMENTS';

export type InvitationTemplateId =
  | 'royal_gold'
  | 'elegant_ivory'
  | 'midnight_luxury'
  | 'floral_celebration'
  | 'cinematic_black_gold'
  | 'minimal_pastel';

export type InvitationAnimation =
  | 'envelope_opens'
  | 'letter_unfolds'
  | 'cinematic_reveal'
  | 'golden_particle'
  | 'light_sweep'
  | 'elegant_fade'
  | 'luxury_reveal'
  | 'curtain_reveal';

export type PhotoAnimationType =
  | 'ken_burns'
  | 'slow_zoom_in'
  | 'slow_zoom_out'
  | 'pan_left'
  | 'pan_right'
  | 'pan_up'
  | 'pan_down'
  | 'parallax'
  | 'photo_3d'
  | 'cinematic_push'
  | 'floating_photo'
  | 'polaroid'
  | 'film_frame';

export type ColorGradePreset =
  | 'warm_memories'
  | 'golden_luxury'
  | 'cinematic'
  | 'dreamy'
  | 'vintage'
  | 'natural'
  | 'midnight'
  | 'birthday_glow';

export type TransitionType =
  | 'fade'
  | 'cross_dissolve'
  | 'film_burn'
  | 'light_leak'
  | 'zoom'
  | 'blur'
  | 'whip'
  | 'golden_particle'
  | 'page_turn'
  | 'flash'
  | 'cinematic_reveal'
  | 'match_cut';

export type TextAnimationType =
  | 'royal_silk_sweep'
  | 'silk_ribbon_gold_reveal'
  | 'fade_in'
  | 'fade_out'
  | 'typewriter'
  | 'letter_reveal'
  | 'cinematic_rise'
  | 'glow_reveal'
  | 'golden_reveal'
  | 'split_text'
  | 'blur_reveal'
  | 'elegant_slide';

export type MusicCategory =
  | 'emotional_piano'
  | 'emotional_cinematic'
  | 'elegant'
  | 'birthday_celebration'
  | 'romantic_strings'
  | 'inspirational'
  | 'happy_celebration'
  | 'cinematic'
  | 'soft_ambient';

export interface StudioMediaItem {
  id: string;
  projectId: string;
  type: 'photo' | 'video';
  fileName: string;
  url: string;
  thumbnailUrl: string;
  duration?: number; // seconds (for video)
  category: MediaCategory;
  orderIndex: number;
  isFavorite?: boolean;
  starRating?: number; // 1-5 stars for AI moments
  aiMomentTag?: string; // e.g. "Best Smile", "Emotional Moment"
  kenBurns?: {
    scaleStart: number;
    scaleEnd: number;
    xStart: number;
    xEnd: number;
    yStart: number;
    yEnd: number;
  };
  animationType?: PhotoAnimationType;
  caption?: string;
  subtitle?: string;
}

export interface StoryScene {
  id: string;
  sceneNumber: number;
  title: string;
  subtitle: string;
  duration: number; // in seconds
  description: string;
  assignedMediaIds: string[];
  theme: string;
  musicMood: string;
  transitionIn: TransitionType;
  textHeading?: string;
  textBody?: string;
  textAnimation?: TextAnimationType;
  isCustom?: boolean;
}

export interface InvitationConfig {
  templateId: InvitationTemplateId;
  animationType: InvitationAnimation;
  title1: string; // e.g. "YOU ARE CORDIALLY INVITED"
  title2: string; // e.g. "TO CELEBRATE"
  recipientName: string; // e.g. "KEERTHI"
  subtitle: string; // e.g. "ON HER SPECIAL DAY"
  tagline: string; // e.g. "Love • Laughter • Memories • Happiness"
  footerText: string; // e.g. "Let's make her birthday unforgettable."
  fontFamily: string;
  fontSize: number; // scale multiplier
  letterSpacing: number; // px
  fontColor: string;
  accentColor: string;
  glowIntensity: number; // 0 - 100
  enableWaxSeal: boolean;
  enableRibbon: boolean;
  enableFloatingSparkles: boolean;
}

export interface MusicTrackItem {
  id: string;
  title: string;
  category: MusicCategory;
  duration: number;
  bpm: number;
  isAiGenerated?: boolean;
  prompt?: string;
  audioUrl?: string;
  moodDescription: string;
}

export type StudioTabId =
  | 'overview'
  | 'media'
  | 'invitation'
  | 'storyboard'
  | 'timeline'
  | 'music'
  | 'typography'
  | 'effects'
  | 'voiceover'
  | 'preview';

export interface ExportConfig {
  resolution: '720p' | '1080p' | '4k';
  fps: 24 | 30 | 60;
  quality: 'medium' | 'high' | 'lossless' | 'standard' | 'ultra';
  format: 'mp4' | 'webm';
  aspectRatio: AspectRatio;
}

export interface ExportProgress {
  percentage: number;
  currentScene: number;
  totalScenes: number;
  stage: 'idle' | 'initializing' | 'loading_media' | 'building_tracks' | 'rendering_scenes' | 'finalizing' | 'completed';
}

export interface VoiceoverConfig {
  enabled: boolean;
  voiceGender: 'male' | 'female';
  voiceId?: string;
  tone: 'warm' | 'emotional' | 'cinematic';
  speed: number;
  speechRate?: number;
  pitch: number;
  speechPitch?: number;
  volume?: number;
  scriptText: string;
}

export interface EffectsConfig {
  colorGrade: ColorGradePreset;
  colorGradeIntensity: number; // 0 - 100
  enableGoldenParticles: boolean;
  particlesIntensity: number;
  enableSoftBokeh: boolean;
  bokehIntensity: number;
  enableFilmGrain: boolean;
  filmGrainIntensity: number;
  enableLensFlares: boolean;
  enableLightLeaks: boolean;
  enableConfetti: boolean;
  enableDreamyGlow: boolean;
  enableVignette: boolean;
}

export interface TimelineClip {
  id: string;
  trackType: 'video_photo' | 'text' | 'music' | 'effects' | 'transitions' | 'voiceover';
  title: string;
  startTime: number;
  duration: number;
  mediaId?: string;
  color?: string;
}

export interface BirthdayProject {
  id: string;
  name: string;
  title?: string;
  birthdayPerson: string;
  relationship: string;
  birthdayDate: string;
  age?: string;
  senderName: string;
  personalMessage: string;
  aspectRatio: AspectRatio;
  createdAt: string;
  updatedAt: string;
  thumbnailUrl: string;
  
  // Modules
  invitation: InvitationConfig;
  scenes: StoryScene[];
  media: StudioMediaItem[];
  music: {
    selectedTrackId: string;
    volume: number;
    fadeIn: boolean;
    fadeOut: boolean;
    customAudioUrl?: string;
    customAudioName?: string;
  };
  voiceover: VoiceoverConfig;
  effects: EffectsConfig;
  timelineClips: TimelineClip[];
}

export interface ExportSettings {
  format: 'mp4' | 'webm';
  resolution: '720p' | '1080p' | '4k';
  frameRate: 24 | 30 | 60;
  aspectRatio: AspectRatio;
  quality: 'standard' | 'high' | 'ultra';
  presetName?: string;
}
