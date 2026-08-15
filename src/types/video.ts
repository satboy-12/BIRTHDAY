export interface PhotoItem {
  id: string;
  url: string;
  caption?: string;
  subtitle?: string;
  category: 'intro' | 'memories' | 'sister' | 'emotional' | 'celebration' | 'finale';
  sceneTarget: number; // 2 to 7
  kenBurns: {
    scaleStart: number;
    scaleEnd: number;
    xStart: number;
    xEnd: number;
    yStart: number;
    yEnd: number;
  };
  rotation?: number;
}

export interface SceneConfig {
  id: number;
  name: string;
  startTime: number; // in seconds
  endTime: number; // in seconds
  chapterTitle: string;
  theme: string;
  musicMood: string;
}

export interface VideoSettings {
  recipientName: string;
  senderTitle: string;
  invitationGreeting: string;
  invitationToCelebrate: string;
  invitationDateText: string;
  invitationTagline: string;
  invitationFooter: string;
  
  // Custom scene messages
  scene2Text1: string;
  scene2Text2: string;
  
  scene3Text1: string;
  scene3Text2: string;
  scene3Text3: string;
  
  scene4Lead: string;
  scene4Lines: string[];
  scene4Ending: string;
  
  scene5Lines: string[];
  scene5Dramatics: string;
  
  scene6BirthdayHeader: string;
  scene6Wishes: string[];
  
  scene7Lead: string;
  scene7Quote: string;
  scene7FinalWish: string;
  scene7Affirmations: string[];
  scene7SignoffLead: string;
  scene7SignoffSender: string;

  // Effects toggles
  enableGoldenParticles: boolean;
  enableBokeh: boolean;
  enableLightLeaks: boolean;
  enableLensFlares: boolean;
  enableFilmGrain: boolean;
  enableConfetti: boolean;
  
  // Audio
  musicTheme: 'cinematic_orchestral' | 'acoustic_nostalgia' | 'royal_symphony' | 'custom';
  customAudioUrl?: string;
  customAudioName?: string;
  volume: number;

  // Total duration in seconds (standard 120s / 2:00)
  totalDuration: number;
}
