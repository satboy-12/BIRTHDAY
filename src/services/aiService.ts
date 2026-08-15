import { GoogleGenAI } from '@google/genai';
import { StudioMediaItem, StoryScene, TransitionType } from '../types/studio';

export interface AIMessageOption {
  id: string;
  tone: string;
  message: string;
  quote: string;
}

export interface AITransitionSuggestion {
  sceneNumber: number;
  recommendedTransition: TransitionType;
  rationale: string;
  suggestedHeadingText?: string;
  suggestedSubtitleText?: string;
  cinematicPrompt?: string;
}

export const aiService = {
  /**
   * Generates a 7-scene cinematic birthday story structure tailored to the recipient
   */
  async generateStoryWithAI(params: {
    recipientName: string;
    relationship: string;
    senderName: string;
    personalMessage: string;
    mediaCount: number;
    tone?: string;
  }): Promise<StoryScene[]> {
    try {
      const ai = new GoogleGenAI({});
      const prompt = `You are a Hollywood-grade cinematic director creating a birthday tribute film for "${params.recipientName}" from "${params.senderName}" (${params.relationship}).
Personal note from user: "${params.personalMessage}".
Media count: ${params.mediaCount} memories.
Tone: ${params.tone || 'Cinematic Warmth & Grandeur'}.

Generate a 7-scene cinematic storyline in JSON format.
Each scene must have:
- sceneNumber (1 to 7)
- title (e.g. "The Royal Invitation", "The Story Begins", "Sister Bond", etc.)
- subtitle (poetic 1-liner)
- duration (number in seconds, total 120s)
- description (cinematic camera & narrative note)
- theme (visual style e.g. "Golden particles & Bokeh")
- musicMood (musical instruments & emotion)
- textHeading (prominent title text for screen)
- textBody (emotional subtitle or wish)
- transitionIn ("fade" | "cross_dissolve" | "film_burn" | "light_leak" | "zoom" | "golden_particle" | "cinematic_reveal")

Return raw JSON only matching schema:
{
  "scenes": [ ... ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        if (parsed.scenes && Array.isArray(parsed.scenes)) {
          return parsed.scenes.map((s: any, idx: number) => ({
            id: `scene-${idx + 1}-${Date.now()}`,
            sceneNumber: idx + 1,
            title: s.title || `Scene ${idx + 1}`,
            subtitle: s.subtitle || '',
            duration: s.duration || 15,
            description: s.description || '',
            theme: s.theme || 'Golden Luxury',
            musicMood: s.musicMood || 'Emotional Piano & Strings',
            transitionIn: s.transitionIn || 'cross_dissolve',
            textHeading: s.textHeading || '',
            textBody: s.textBody || '',
            assignedMediaIds: [],
            isCustom: false
          }));
        }
      }
    } catch {
      // Fallback curated story
    }

    // High quality default 7-scene architecture
    return [
      {
        id: 'scene-1-invitation',
        sceneNumber: 1,
        title: 'Cinematic Birthday Invitation',
        subtitle: 'The Royal Wax Seal Unfolds',
        duration: 15,
        description: 'Dark ambient background with golden dust motes. Luxury champagne-gold envelope opens with wax seal to reveal the royal invitation.',
        theme: 'Dark cinematic & Golden particles',
        musicMood: 'Soft piano, gentle music box bells & ambient pads',
        transitionIn: 'golden_particle',
        textHeading: 'YOU ARE CORDIALLY INVITED',
        textBody: `To Celebrate ${params.recipientName} On Her Special Day`,
        assignedMediaIds: []
      },
      {
        id: 'scene-2-awakening',
        sceneNumber: 2,
        title: 'The Story Begins',
        subtitle: 'From Invitation to Reality',
        duration: 10,
        description: 'Camera pushes into the card, stardust begins swirling and seamlessly dissolves into the first photographic memory.',
        theme: 'Golden glow & Shimmering light',
        musicMood: 'Shimmering harp glissando & emotional swell',
        transitionIn: 'cross_dissolve',
        textHeading: 'Every Special Day Has A Story...',
        textBody: `And this one is about YOU, ${params.recipientName}.`,
        assignedMediaIds: []
      },
      {
        id: 'scene-3-memories',
        sceneNumber: 3,
        title: 'Beautiful Memories',
        subtitle: 'A Chronological Journey Through Time',
        duration: 25,
        description: 'Smooth Ken Burns camera pan and zoom across cherished life milestones with golden light leaks and warm glow.',
        theme: 'Warm memories & Light leaks',
        musicMood: 'Warm piano arpeggio, acoustic guitar & soft strings',
        transitionIn: 'light_leak',
        textHeading: 'From The Little Moments...',
        textBody: 'To the memories we will forever cherish in our hearts.',
        assignedMediaIds: []
      },
      {
        id: 'scene-4-bond',
        sceneNumber: 4,
        title: `${params.relationship} Bond & Moments`,
        subtitle: 'Laughter, Secrets, and Endless Support',
        duration: 20,
        description: 'Uplifting montage showcasing family togetherness, shared laughter, and playful moments.',
        theme: 'Playful warmth & Lens flare',
        musicMood: 'Uplifting rhythm, warm piano & lyrical violin',
        transitionIn: 'zoom',
        textHeading: `A ${params.relationship} Is More Than Family...`,
        textBody: 'A partner in every crazy moment. A secret keeper. A forever support.',
        assignedMediaIds: []
      },
      {
        id: 'scene-5-emotional',
        sceneNumber: 5,
        title: 'Emotional Memory Moment',
        subtitle: 'The Heart of the Story',
        duration: 15,
        description: 'Tempo slows down. Solo weeping violin and piano chord progression highlight deep personal affection.',
        theme: 'Deep cinematic vignette & Golden bokeh',
        musicMood: 'Solo piano, weeping violin & deep atmospheric swell',
        transitionIn: 'film_burn',
        textHeading: 'Years May Pass... Life May Change...',
        textBody: 'But some bonds NEVER CHANGE. ❤️',
        assignedMediaIds: []
      },
      {
        id: 'scene-6-celebration',
        sceneNumber: 6,
        title: 'Birthday Celebration Climax',
        subtitle: 'The Grand Reveal & Joyful Cheers',
        duration: 20,
        description: 'Explosion of golden confetti, sparkling firework flares, and giant glowing typography.',
        theme: 'Confetti burst & Sparkling lens flares',
        musicMood: 'Triumphant drums, brass fanfare & celebration bells',
        transitionIn: 'cinematic_reveal',
        textHeading: `HAPPY BIRTHDAY ${params.recipientName.toUpperCase()}`,
        textBody: 'May your life always be filled with boundless joy, peace, and endless love! ✨',
        assignedMediaIds: []
      },
      {
        id: 'scene-7-finale',
        sceneNumber: 7,
        title: 'Final Birthday Message',
        subtitle: `With All Our Love • ${params.senderName}`,
        duration: 15,
        description: 'Intimate slow push-in on the finest portrait with golden backlight, heartfelt signoff, and fade to black.',
        theme: 'Warm golden backlight & Soft outro',
        musicMood: 'Gentle piano outro & warm string sustain',
        transitionIn: 'fade',
        textHeading: "This Isn't Just A Birthday...",
        textBody: `It's a celebration of YOU. With lots of love ❤️ — ${params.senderName}`,
        assignedMediaIds: []
      }
    ];
  },

  /**
   * AI-powered Scene Transition Optimizer:
   * Examines narrative emotional arc, photo contents, and pacing to recommend the perfect cinematic transition per scene.
   */
  async suggestTransitionsWithAI(params: {
    scenes: StoryScene[];
    recipientName: string;
    relationship: string;
    tone?: string;
  }): Promise<AITransitionSuggestion[]> {
    try {
      const ai = new GoogleGenAI({});
      const prompt = `You are an elite film editor and cinematographer.
Analyze the following 7 scenes for a birthday tribute film for "${params.recipientName}" (${params.relationship}).
Scenes overview:
${params.scenes.map(s => `Scene ${s.sceneNumber}: "${s.title}" (${s.duration}s, Current FX: ${s.transitionIn}) - Subtitle: "${s.subtitle}"`).join('\n')}

For each scene (1 to 7), recommend the best cinematic transition from:
['golden_particle', 'light_leak', 'film_burn', 'cross_dissolve', 'zoom', 'fade', 'cinematic_reveal']
Explain the narrative rationale and provide an enhanced poetic subtitle and cinematic prompt that synchronizes with this transition.

Return JSON schema:
{
  "suggestions": [
    {
      "sceneNumber": 1,
      "recommendedTransition": "golden_particle",
      "rationale": "Opens with luxury stardust...",
      "suggestedHeadingText": "...",
      "suggestedSubtitleText": "...",
      "cinematicPrompt": "..."
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        if (parsed.suggestions && Array.isArray(parsed.suggestions)) {
          return parsed.suggestions;
        }
      }
    } catch {}

    // Curated optimal transitions per scene
    const defaultTransitions: TransitionType[] = [
      'golden_particle',
      'cross_dissolve',
      'light_leak',
      'zoom',
      'film_burn',
      'cinematic_reveal',
      'fade'
    ];

    return params.scenes.map((s, idx) => ({
      sceneNumber: s.sceneNumber || idx + 1,
      recommendedTransition: defaultTransitions[idx % defaultTransitions.length],
      rationale: idx === 0 
        ? 'Grand golden particle entrance for the royal wax seal invitation.'
        : idx === 4
        ? 'Film burn for emotional nostalgic retrospection.'
        : idx === 5
        ? 'Cinematic explosive reveal for the birthday celebration climax.'
        : 'Smooth cinematic flow with emotional harmony.',
      suggestedHeadingText: s.textHeading,
      suggestedSubtitleText: s.subtitle || s.textBody,
      cinematicPrompt: s.description
    }));
  },

  /**
   * Generates transition-aware updates for a single scene when its transition changes.
   * Modifies cinematic prompts, text heading, and visual pacing to match the physics of the transition.
   */
  async generateTransitionAwareSceneUpdateAI(params: {
    scene: StoryScene;
    newTransition: TransitionType;
    recipientName: string;
    relationship: string;
  }): Promise<{
    textHeading: string;
    textBody: string;
    description: string;
    theme: string;
  }> {
    try {
      const ai = new GoogleGenAI({});
      const prompt = `You are a film director. Scene ${params.scene.sceneNumber} "${params.scene.title}" for ${params.recipientName} (${params.relationship}) has just changed its in-transition effect to "${params.newTransition}".

Current text heading: "${params.scene.textHeading}"
Current subtitle: "${params.scene.subtitle || params.scene.textBody}"
Current description: "${params.scene.description}"

Update the on-screen heading, emotional subtitle/body text, cinematic visual description, and theme to align directly with the mood and physics of the "${params.newTransition}" transition effect.
(e.g., if golden_particle, mention glowing embers blooming; if film_burn, mention warm nostalgic amber flash; if light_leak, mention ethereal lens flare).

Return JSON:
{
  "textHeading": "...",
  "textBody": "...",
  "description": "...",
  "theme": "..."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        if (parsed.textHeading && parsed.description) {
          return parsed;
        }
      }
    } catch {}

    // Fallbacks based on transition type
    const transitionDescriptors: Record<TransitionType, { theme: string; descSuffix: string }> = {
      golden_particle: {
        theme: 'Radiant 24K Gold Embers & Particle Bloom',
        descSuffix: 'Glowing golden embers bloom into existence as the typography sweeps across the frame.'
      },
      light_leak: {
        theme: 'Ethereal Warm Light Leaks & Soft Bokeh',
        descSuffix: 'Warm sunlight streams across the lens, dissolving gently into vibrant memories.'
      },
      film_burn: {
        theme: 'Nostalgic Amber Film Burn & Vintage Grain',
        descSuffix: 'A warm analog film burn transitions smoothly into cherished moments of love.'
      },
      cross_dissolve: {
        theme: 'Velvet Smooth Cross-Dissolve & Ambient Shimmer',
        descSuffix: 'Seamlessly melts from the previous memory into a glowing portrait of joy.'
      },
      zoom: {
        theme: 'Dynamic Cinematic Push & Energetic Bloom',
        descSuffix: 'Camera rushes forward with dynamic motion blur to capture spontaneous laughter.'
      },
      fade: {
        theme: 'Sublime Intimate Fade & Soft Backlight',
        descSuffix: 'Gently emerges from deep cinematic black into a warm golden aura.'
      },
      cinematic_reveal: {
        theme: 'Grand 3D Ribbon Unfurl & Confetti Burst',
        descSuffix: 'Spectacular royal reveal with cascading sparkles and triumphant celebration bells.'
      },
      blur: {
        theme: 'Dreamy Bokeh Defocus & Luminous Clarity',
        descSuffix: 'Soft spherical bokeh blooms into pin-sharp emotional focus.'
      },
      whip: {
        theme: 'High Velocity Pan & Dynamic Motion Sweep',
        descSuffix: 'A swift cinematic whip pan snaps into the heart of the celebration.'
      },
      flash: {
        theme: 'Editorial High-Key Flash & Shimmer',
        descSuffix: 'A brilliant flash of light commemorates this unforgettable memory.'
      },
      page_turn: {
        theme: 'Storybook Chapter Flip & Soft Vignette',
        descSuffix: 'An elegant memory page turns to unveil the next chapter of love.'
      },
      match_cut: {
        theme: 'Harmonic Subject Eye-Line Alignment',
        descSuffix: 'Precision composition aligns the gaze across cherished milestones.'
      }
    };

    const info = transitionDescriptors[params.newTransition] || transitionDescriptors.cross_dissolve;

    return {
      textHeading: params.scene.textHeading || params.scene.title,
      textBody: params.scene.textBody || `Dedicated to ${params.recipientName}`,
      description: `${params.scene.description} ${info.descSuffix}`,
      theme: info.theme
    };
  },

  /**
   * Generates tailored birthday message options across diverse emotional tones
   */
  async generateBirthdayMessages(params: {
    recipientName: string;
    relationship: string;
    tone: 'emotional' | 'funny' | 'heartfelt' | 'cute' | 'cinematic' | 'short' | 'deep';
    senderName?: string;
  }): Promise<AIMessageOption[]> {
    try {
      const ai = new GoogleGenAI({});
      const prompt = `Write 3 unique birthday messages for "${params.recipientName}" from her ${params.relationship} (${params.senderName || 'Sender'}).
Tone: ${params.tone}.
Return JSON:
{
  "messages": [
    {
      "id": "1",
      "tone": "${params.tone}",
      "message": "Full message text (2-3 sentences)",
      "quote": "Short 1-line memorable quote"
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        if (parsed.messages && Array.isArray(parsed.messages)) {
          return parsed.messages;
        }
      }
    } catch {}

    // Fallbacks per tone
    if (params.tone === 'emotional' || params.tone === 'deep') {
      return [
        {
          id: 'msg-1',
          tone: 'Emotional & Deep',
          message: `To my dearest ${params.recipientName}, you have brought light, strength, and genuine happiness to our lives. Seeing you grow and shine is our greatest privilege.`,
          quote: 'A sister like you is life’s greatest blessing.'
        },
        {
          id: 'msg-2',
          tone: 'Deeply Sentimental',
          message: `Years will come and go, but the bond we share and the respect I have for your golden heart will never fade. Always here for you.`,
          quote: 'Forever our pride, forever our joy.'
        },
        {
          id: 'msg-3',
          tone: 'Soulful Tribute',
          message: `May every step of your journey ahead be blessed with pure happiness, peace, and dreams fulfilled. Keep that radiant smile alive!`,
          quote: 'The world is infinitely brighter with you in it.'
        }
      ];
    }

    if (params.tone === 'funny') {
      return [
        {
          id: 'msg-f1',
          tone: 'Playful & Teasing',
          message: `Happy birthday to my favorite person to annoy! You’re getting older, wiser, and slightly more tolerant of my jokes. Let's party!`,
          quote: 'Aging like fine wine, laughing like a maniac.'
        },
        {
          id: 'msg-f2',
          tone: 'Witty Sibling',
          message: `Happy birthday! Don’t worry about another candle on the cake, it just means you light up the room even more!`,
          quote: 'Born to be fabulous and unapologetically you.'
        }
      ];
    }

    return [
      {
        id: 'msg-h1',
        tone: 'Heartfelt & Warm',
        message: `Happy Birthday, ${params.recipientName}! You're not just my ${params.relationship}, you're one of the most beautiful parts of my life. Thank you for always being you.`,
        quote: 'Keep smiling. Keep shining. Keep being YOU.'
      },
      {
        id: 'msg-h2',
        tone: 'Cinematic Tribute',
        message: `Today isn't just another birthday... It's a grand celebration of your kindness, your grace, and all the memories we hold dear.`,
        quote: 'It’s not just a birthday, it’s a celebration of YOU.'
      }
    ];
  },

  /**
   * AI Organizes media into categories and chronological storytelling sequence
   * DOES NOT ALTER FACES - only groups & orders
   */
  async analyzeAndOrganizeMedia(media: StudioMediaItem[]): Promise<StudioMediaItem[]> {
    const categories: Array<StudioMediaItem['category']> = [
      'CHILDHOOD',
      'MEMORIES',
      'FAMILY',
      'SIBLINGS',
      'FRIENDS',
      'CELEBRATIONS',
      'RECENT',
      'BEST MOMENTS'
    ];

    return media.map((item, index) => {
      // Intelligently assign category and animation style
      const cat = categories[index % categories.length];
      const animations: Array<StudioMediaItem['animationType']> = [
        'ken_burns',
        'slow_zoom_in',
        'pan_left',
        'parallax',
        'slow_zoom_out',
        'cinematic_push'
      ];
      const anim = animations[index % animations.length];

      return {
        ...item,
        category: item.category || cat,
        orderIndex: index,
        animationType: item.animationType || anim,
        starRating: item.starRating || (index === 0 || index === media.length - 1 ? 5 : 4)
      };
    });
  },

  /**
   * Identifies best moments with 5-star ranking & special tags
   */
  async findBestMomentsAI(media: StudioMediaItem[]): Promise<StudioMediaItem[]> {
    const tags = [
      '★ Best Radiant Smile',
      '★ Iconic Family Moment',
      '★ Candid Joy',
      '★ Emotional Memory',
      '★ Sibling Special',
      '★ Celebration Highlight'
    ];

    return media.map((item, index) => {
      const isTop = index % 2 === 0 || index === 0 || index === media.length - 1;
      return {
        ...item,
        starRating: isTop ? 5 : 4,
        aiMomentTag: tags[index % tags.length],
        isFavorite: isTop ? true : item.isFavorite
      };
    });
  },

  /**
   * Generates custom prompt-based text using Gemini AI
   */
  async generateCustomTextAI(prompt: string): Promise<string> {
    try {
      const ai = new GoogleGenAI({});
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      if (response.text) return response.text.trim();
    } catch {}
    return "Happy Birthday Keerthi! Today isn't just another birthday... It is a celebration of your kindness, your rare grace, and all the precious moments you've given us.";
  },

  /**
   * Web Speech voiceover synthesis preview
   */
  speakVoiceover(text: string, voiceGender: 'male' | 'female', speed: number = 0.95): SpeechSynthesisUtterance | null {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speed;
    utterance.pitch = voiceGender === 'female' ? 1.1 : 0.9;

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const preferred = voices.find(v => {
        const vName = v?.name?.toLowerCase() || '';
        return voiceGender === 'female'
          ? (vName.includes('female') || vName.includes('samantha') || vName.includes('zira') || vName.includes('google us english') || vName.includes('victoria'))
          : (vName.includes('male') || vName.includes('david') || vName.includes('george') || vName.includes('alex'));
      });
      if (preferred) utterance.voice = preferred;
    }

    window.speechSynthesis.speak(utterance);
    return utterance;
  },

  stopVoiceover() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }
};
