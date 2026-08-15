import React from 'react';
import { Sparkles, Heart, Clock, Music, Camera, CheckCircle } from 'lucide-react';
import { SCENES } from '../data/defaultData';
import { VideoSettings } from '../types/video';

interface StoryOutlineProps {
  settings: VideoSettings;
  onOpenPhotoManager: () => void;
  onOpenCustomizer: () => void;
}

export const StoryOutline: React.FC<StoryOutlineProps> = ({
  settings,
  onOpenPhotoManager,
  onOpenCustomizer
}) => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      {/* Narrative Flow Grid */}
      <div className="bg-neutral-900/60 border border-amber-500/20 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-6 mb-6">
          <div>
            <span className="text-xs font-cinzel tracking-[0.25em] text-amber-400 font-bold uppercase">
              Film Storyline Progression
            </span>
            <h3 className="font-playfair text-2xl font-bold text-white mt-1">
              7-Scene Cinematic Journey for {settings.recipientName}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 text-xs font-mono text-neutral-300">
              Total Duration: ~120s (2:00)
            </span>
            <span className="px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-montserrat text-amber-300 font-semibold">
              16:9 Widescreen
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Scene 1 */}
          <div className="bg-neutral-950/70 border border-neutral-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-cinzel text-amber-400 font-bold">SCENE 1 (0:00 - 0:15)</span>
              <span className="text-neutral-500 font-mono">15s</span>
            </div>
            <h4 className="font-playfair text-sm font-bold text-white">
              Cinematic Birthday Invitation
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-montserrat">
              Dark background with golden floating dust motes. A luxury cream/gold embossed envelope unfolds with wax seal revealing formal invitation card to celebrate <strong className="text-amber-300">KEERTHI</strong>.
            </p>
          </div>

          {/* Scene 2 */}
          <div className="bg-neutral-950/70 border border-neutral-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-cinzel text-amber-400 font-bold">SCENE 2 (0:15 - 0:25)</span>
              <span className="text-neutral-500 font-mono">10s</span>
            </div>
            <h4 className="font-playfair text-sm font-bold text-white">
              The Invitation Comes to Life
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-montserrat">
              Camera pushes into the card, "KEERTHI" glows with golden warmth, stardust begins swirling and seamlessly dissolves into Keerthi's first real photograph.
            </p>
          </div>

          {/* Scene 3 */}
          <div className="bg-neutral-950/70 border border-neutral-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-cinzel text-amber-400 font-bold">SCENE 3 (0:25 - 0:50)</span>
              <span className="text-neutral-500 font-mono">25s</span>
            </div>
            <h4 className="font-playfair text-sm font-bold text-white">
              Her Beautiful Memories
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-montserrat">
              Chronological photo journey with slow Ken Burns sweeps, cinematic parallax, light leaks, warm golden glow and poignant captions honoring her life story.
            </p>
          </div>

          {/* Scene 4 */}
          <div className="bg-neutral-950/70 border border-neutral-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-cinzel text-amber-400 font-bold">SCENE 4 (0:50 - 1:10)</span>
              <span className="text-neutral-500 font-mono">20s</span>
            </div>
            <h4 className="font-playfair text-sm font-bold text-white">
              The Sister Bond
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-montserrat">
              Warm, playful, and deeply emotional tribute highlighting family and sibling moments. Dynamic text reveals: <em>"A friend. A partner in every crazy moment. A secret keeper. A forever support."</em>
            </p>
          </div>

          {/* Scene 5 */}
          <div className="bg-neutral-950/70 border border-neutral-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-cinzel text-amber-400 font-bold">SCENE 5 (1:10 - 1:25)</span>
              <span className="text-neutral-500 font-mono">15s</span>
            </div>
            <h4 className="font-playfair text-sm font-bold text-white">
              Emotional Memory Moment
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-montserrat">
              Tempo slows into solo piano and violin. Peaceful cinematic atmosphere leading up to the heartfelt climax: <em>"Years may pass... Life may change... But some bonds NEVER CHANGE. ❤️"</em>
            </p>
          </div>

          {/* Scene 6 */}
          <div className="bg-neutral-950/70 border border-neutral-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-cinzel text-amber-400 font-bold">SCENE 6 (1:25 - 1:45)</span>
              <span className="text-neutral-500 font-mono">20s</span>
            </div>
            <h4 className="font-playfair text-sm font-bold text-white">
              Birthday Celebration Climax
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-montserrat">
              Uplifting cinematic drums, golden confetti bursts, sparkling lights & lens flares. Grand reveal: <strong className="text-amber-300">"HAPPY BIRTHDAY KEERTHI"</strong> with glowing typography.
            </p>
          </div>

        </div>

        {/* Scene 7 Banner */}
        <div className="mt-4 bg-gradient-to-r from-neutral-950 via-[#18130d] to-neutral-950 border border-amber-500/30 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center md:text-left">
            <span className="font-cinzel text-xs text-amber-400 font-bold">SCENE 7 (1:45 - 2:00) • Grand Finale & Brother's Wish</span>
            <h4 className="font-playfair text-lg font-bold text-white">
              "This isn't just a birthday... It's a celebration of YOU."
            </h4>
            <p className="text-xs text-neutral-300">
              Slow cinematic push-in on Keerthi's best portrait, golden aura, heartfelt sign-off: <em>"With lots of love ❤️ — {settings.senderTitle}"</em>
            </p>
          </div>

          <button
            onClick={onOpenCustomizer}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-montserrat font-bold text-xs shrink-0 transition"
          >
            Customize Quotes & Music
          </button>
        </div>

      </div>

      {/* Preservation & Photo Fidelity Guarantee */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-5 space-y-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Camera className="w-4 h-4" />
          </div>
          <h5 className="font-cinzel text-sm font-bold text-white">
            100% Real Face Preservation
          </h5>
          <p className="text-xs text-neutral-400 font-montserrat leading-relaxed">
            Keerthi's real photographs are utilized directly as the source of truth without AI facial distortion, unnatural morphing, or generative hallucinations.
          </p>
        </div>

        <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-5 space-y-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Music className="w-4 h-4" />
          </div>
          <h5 className="font-cinzel text-sm font-bold text-white">
            Procedural Orchestral Score
          </h5>
          <p className="text-xs text-neutral-400 font-montserrat leading-relaxed">
            High-fidelity Web Audio synthesizer composes live piano arpeggios, gentle music box bells, and string section swells synchronized with every visual beat.
          </p>
        </div>

        <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-5 space-y-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <h5 className="font-cinzel text-sm font-bold text-white">
            1080p HD Video Export
          </h5>
          <p className="text-xs text-neutral-400 font-montserrat leading-relaxed">
            Export the complete 16:9 cinematic video file to your device ready for WhatsApp, TV streaming, birthday party screening, or Instagram.
          </p>
        </div>

      </div>

    </div>
  );
};
