import { MusicTrackItem, MusicCategory } from '../types/studio';

export const PRESET_MUSIC_TRACKS: MusicTrackItem[] = [
  {
    id: 'track-cinematic-orchestral',
    title: 'Orchestral Birthday Symphony (Live Multi-Movement)',
    category: 'cinematic',
    duration: 120,
    bpm: 78,
    moodDescription: '7-Movement cinematic journey: Soft piano intro, string swells, emotive violin, and triumphant celebration drums.'
  },
  {
    id: 'track-emotional-piano',
    title: 'Nostalgic Starlight Piano',
    category: 'emotional_piano',
    duration: 120,
    bpm: 72,
    moodDescription: 'Intimate grand piano with delicate music box chimes, warm arpeggios, and peaceful emotional resonance.'
  },
  {
    id: 'track-emotional-cinematic',
    title: 'Eternal Sister Bond (Cello & Strings)',
    category: 'emotional_cinematic',
    duration: 120,
    bpm: 80,
    moodDescription: 'Heart-touching cello melodies layered over cinematic violin harmonies and gentle sub-bass warmth.'
  },
  {
    id: 'track-royal-elegant',
    title: 'Royal Gold Chamber Waltz',
    category: 'elegant',
    duration: 120,
    bpm: 84,
    moodDescription: 'Baroque-inspired classical harp, pizzicato strings, and graceful orchestral swells suited for royal invitations.'
  },
  {
    id: 'track-birthday-celebration',
    title: 'Golden Jubilee Celebration Fanfare',
    category: 'birthday_celebration',
    duration: 120,
    bpm: 112,
    moodDescription: 'Dynamic celebration brass, joyful glockenspiel, upbeat acoustic rhythm, and grand birthday fanfare.'
  },
  {
    id: 'track-romantic-strings',
    title: 'Sweet Memories & Gentle Grace',
    category: 'romantic_strings',
    duration: 120,
    bpm: 76,
    moodDescription: 'Lush romantic violin section with tender acoustic guitar fingerpicking and warm pads.'
  },
  {
    id: 'track-inspirational',
    title: 'Rising Dreams & Radiance',
    category: 'inspirational',
    duration: 120,
    bpm: 92,
    moodDescription: 'Uplifting crescendo with soaring violins, modern cinematic beat, and triumphant energy.'
  },
  {
    id: 'track-happy-celebration',
    title: 'Laughter, Sparkles & Joy',
    category: 'happy_celebration',
    duration: 120,
    bpm: 120,
    moodDescription: 'Bouncy playful marimba, upbeat acoustic strums, clapping percussion, and festive happiness.'
  },
  {
    id: 'track-soft-ambient',
    title: 'Midnight Stardust Dreams',
    category: 'soft_ambient',
    duration: 120,
    bpm: 64,
    moodDescription: 'Ethereal ambient textures, crystal glass bells, and calm soothing chords.'
  }
];

export const musicService = {
  getTracks(): MusicTrackItem[] {
    return PRESET_MUSIC_TRACKS;
  },

  getTrackById(id: string): MusicTrackItem {
    return PRESET_MUSIC_TRACKS.find(t => t.id === id) || PRESET_MUSIC_TRACKS[0];
  },

  generateAiMusicTrack(prompt: string, recipientName: string): MusicTrackItem {
    const id = `track-ai-${Date.now()}`;
    return {
      id,
      title: `AI Symphony: For ${recipientName} • "${prompt.slice(0, 30)}..."`,
      category: 'cinematic',
      duration: 120,
      bpm: 82,
      isAiGenerated: true,
      prompt,
      moodDescription: `Custom AI-arranged 7-movement score: ${prompt}`
    };
  }
};
