import React, { useState } from 'react';
import {
  Type,
  Sparkles,
  Sliders,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Eye,
  Check,
  ArrowRight,
  ArrowLeft,
  Wand2,
  Crown,
  Flame
} from 'lucide-react';
import { BirthdayProject, TextAnimationType } from '../../types/studio';
import { RoyalSilkRevealPreview } from './RoyalSilkRevealPreview';
import { GoldenParticleReveal } from './GoldenParticleReveal';

interface TextTypographyEditorProps {
  project: BirthdayProject;
  onUpdateProject: (updated: Partial<BirthdayProject>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const FONT_OPTIONS = [
  { id: 'Cinzel, serif', label: 'Cinzel Royal Luxury', category: 'Serif' },
  { id: 'Playfair Display, serif', label: 'Playfair Display Italic', category: 'Editorial' },
  { id: 'Great Vibes, cursive', label: 'Great Vibes Script', category: 'Calligraphy' },
  { id: 'Montserrat, sans-serif', label: 'Montserrat Modern Pro', category: 'Sans' },
  { id: 'Cormorant Garamond, serif', label: 'Cormorant Garamond Classic', category: 'Classic' }
];

const ANIMATION_OPTIONS: { id: TextAnimationType; label: string; desc: string; isFeatured?: boolean }[] = [
  {
    id: 'golden_reveal',
    label: '🔥 Golden Particle Ember Bloom (CSS Keyframes)',
    desc: 'Letters ignite & bloom into 24K gold foil from floating golden ember sparks',
    isFeatured: true
  },
  {
    id: 'royal_silk_sweep',
    label: '✨ 3D Royal Silk & Gold Filigree Reveal',
    desc: 'Satin silk wave sweep revealing 3D gold embossed lettering, baroque crown & dedication',
    isFeatured: true
  },
  {
    id: 'cinematic_rise',
    label: 'Cinematic Rise & Fade',
    desc: 'Slow elegant vertical push with atmospheric blur'
  },
  {
    id: 'typewriter',
    label: 'Poetic Typewriter',
    desc: 'Characters revealed rhythmically with cursor glow'
  },
  {
    id: 'glow_reveal',
    label: 'Ambient Lens Flare Glow',
    desc: 'Text blooms softly out of deep ambient darkness'
  },
  {
    id: 'split_text',
    label: 'Editorial Split Reveal',
    desc: 'Upper and lower lines slide apart harmoniously'
  },
  {
    id: 'elegant_slide',
    label: 'Gentle Horizon Slide',
    desc: 'Graceful horizontal glide with soft opacity taper'
  }
];

export const TextTypographyEditor: React.FC<TextTypographyEditorProps> = ({
  project,
  onUpdateProject,
  onNext,
  onPrev
}) => {
  const [selectedFont, setSelectedFont] = useState<string>('Cinzel, serif');
  const [selectedAnimation, setSelectedAnimation] = useState<TextAnimationType>('golden_reveal');
  const [previewText, setPreviewText] = useState<string>(`HAPPY BIRTHDAY ${project.birthdayPerson.toUpperCase()}`);
  const [glowSize, setGlowSize] = useState<number>(20);
  const [activeSubTab, setActiveSubTab] = useState<'golden_particle' | 'silk_reveal' | 'general_typography'>('golden_particle');

  const handleApplyGoldenParticle = (options: {
    headline: string;
    subtitle: string;
    recipientName: string;
    particleTheme: string;
  }) => {
    onUpdateProject({
      personalMessage: options.subtitle || project.personalMessage,
      scenes: project.scenes.map((scene) => {
        if (
          scene.sceneNumber === 7 ||
          scene.sceneNumber === 6 ||
          scene.title.toLowerCase().includes('climax') ||
          scene.title.toLowerCase().includes('finale') ||
          scene.title.toLowerCase().includes('celebration')
        ) {
          return {
            ...scene,
            textHeading: options.headline,
            textBody: options.subtitle,
            textAnimation: 'golden_reveal'
          };
        }
        return scene;
      })
    });
  };

  const handleApplySilkAnimation = (options: {
    headline: string;
    dedication: string;
    silkColor: string;
    layout: 'vertical_cinematic' | 'horizontal_grand';
  }) => {
    onUpdateProject({
      personalMessage: options.dedication || project.personalMessage,
      scenes: project.scenes.map((scene) => {
        if (scene.sceneNumber === 6 || scene.title.toLowerCase().includes('climax') || scene.title.toLowerCase().includes('celebration')) {
          return {
            ...scene,
            textHeading: options.headline,
            textBody: options.dedication,
            textAnimation: 'royal_silk_sweep'
          };
        }
        return scene;
      })
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 space-y-6 animate-fade-in select-none">
      
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 text-left">
        <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase mb-1">
          <Type className="w-4 h-4" />
          <span>Step 7 • Hollywood Typography & Text FX</span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-white">
              Cinematic Typography & Motion Reveals
            </h2>
            <p className="text-xs sm:text-sm text-[#A8A8B3] font-montserrat mt-1">
              Design screen titles, heartfelt quotes, and celebration climaxes with golden foil textures and animated entrance sweeps.
            </p>
          </div>

          {/* Sub-tab Switcher */}
          <div className="flex items-center flex-wrap gap-1.5 bg-[#111118] border border-neutral-800 rounded-2xl p-1 shrink-0">
            <button
              onClick={() => setActiveSubTab('golden_particle')}
              className={`px-3 py-1.5 rounded-xl text-xs font-montserrat font-bold flex items-center gap-1.5 transition cursor-pointer ${
                activeSubTab === 'golden_particle'
                  ? 'bg-gradient-to-r from-[#ffd700] via-[#ff9e00] to-[#b8860b] text-[#08080C] shadow-md shadow-[#ffd700]/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Golden Particle Reveal (CSS)</span>
            </button>

            <button
              onClick={() => setActiveSubTab('silk_reveal')}
              className={`px-3 py-1.5 rounded-xl text-xs font-montserrat font-bold flex items-center gap-1.5 transition cursor-pointer ${
                activeSubTab === 'silk_reveal'
                  ? 'bg-gradient-to-r from-[#00b4d8] to-[#D4AF37] text-[#08080C] shadow-md shadow-[#00b4d8]/20'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>3D Silk Ribbon Reveal</span>
            </button>

            <button
              onClick={() => setActiveSubTab('general_typography')}
              className={`px-3 py-1.5 rounded-xl text-xs font-montserrat font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                activeSubTab === 'general_typography'
                  ? 'bg-[#171720] text-[#F4D58D] border border-[#D4AF37]/40'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span>Font & Style Presets</span>
            </button>
          </div>
        </div>
      </div>

      {/* SUBTAB 1: Golden Particle & Ember Bloom Reveal (CSS Keyframes) */}
      {activeSubTab === 'golden_particle' && (
        <GoldenParticleReveal
          headlineText={`HAPPY BIRTHDAY`}
          subtitleText={project.personalMessage || `May your day ignite with boundless joy, magic & endless wonder ✨`}
          recipientName={project.birthdayPerson || 'KEERTHI'}
          senderName={project.senderName}
          onApply={handleApplyGoldenParticle}
        />
      )}

      {/* SUBTAB 2: 3D Royal Silk & Gold Filigree Reveal */}
      {activeSubTab === 'silk_reveal' && (
        <RoyalSilkRevealPreview
          birthdayPerson={project.birthdayPerson}
          senderName={project.senderName}
          onApplyToProject={handleApplySilkAnimation}
        />
      )}

      {/* SUBTAB 3: General Typography Controls */}
      {activeSubTab === 'general_typography' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left: Live Typography Preview */}
          <div className="lg:col-span-7 bg-[#0c0c12] border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between min-h-[480px] shadow-2xl relative overflow-hidden text-center">
            
            {/* Subtle Ambient Radial Light */}
            <div className="absolute inset-0 bg-radial from-[#D4AF37]/15 via-transparent to-transparent pointer-events-none" />

            <div className="w-full flex items-center justify-between z-10 text-xs text-[#A8A8B3]">
              <span className="font-cinzel text-[#D4AF37] font-bold uppercase tracking-wider">
                Live Title Preview
              </span>
              <span className="font-mono text-emerald-400">Typography Studio FX</span>
            </div>

            {/* Center Glowing Text */}
            <div className="my-auto space-y-4 max-w-lg z-10 py-8">
              <span className="text-[10px] font-cinzel font-bold text-[#A8A8B3] tracking-[0.3em] uppercase block">
                SCENE 7 GRAND FINALE
              </span>

              <h1
                className="text-3xl sm:text-5xl font-black tracking-widest uppercase transition-all duration-300"
                style={{
                  fontFamily: selectedFont,
                  color: '#FFD700',
                  textShadow: `0 0 ${glowSize}px rgba(212, 175, 55, 0.8), 0 0 ${glowSize * 2}px rgba(244, 213, 141, 0.4)`
                }}
              >
                {previewText}
              </h1>

              <p className="text-sm sm:text-base font-playfair italic text-[#F4D58D]">
                "May your life always be filled with boundless joy, peace, and endless love! ✨"
              </p>

              <div className="h-[1px] w-32 mx-auto bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
              
              <p className="text-xs font-montserrat text-[#A8A8B3]">
                With lots of love ❤️ — {project.senderName}
              </p>
            </div>

            <div className="w-full flex items-center justify-between text-[11px] text-[#A8A8B3] z-10 pt-4 border-t border-neutral-800">
              <span>Font: {selectedFont.split(',')[0]}</span>
              <span className="text-[#D4AF37]">FX: {selectedAnimation}</span>
            </div>

          </div>

          {/* Right: Controls Panel */}
          <div className="lg:col-span-5 bg-[#171720] border border-neutral-800 rounded-3xl p-5 space-y-5 text-left shadow-xl">
            
            {/* Quick Input for testing preview */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                Preview Heading Text
              </label>
              <input
                type="text"
                value={previewText}
                onChange={(e) => setPreviewText(e.target.value)}
                className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-white font-montserrat focus:outline-none"
              />
            </div>

            {/* Font Family Picker */}
            <div className="space-y-2">
              <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                Select Headline Font
              </label>
              <div className="space-y-1.5 max-h-[190px] overflow-y-auto pr-1">
                {FONT_OPTIONS.map(f => {
                  const isSelected = selectedFont === f.id;
                  return (
                    <button
                      key={f.id}
                      onClick={() => setSelectedFont(f.id)}
                      className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between text-xs transition ${
                        isSelected
                          ? 'bg-[#111118] border-[#D4AF37] text-white ring-1 ring-[#D4AF37]'
                          : 'bg-[#111118]/50 border-neutral-800 text-[#A8A8B3] hover:text-white'
                      }`}
                    >
                      <span style={{ fontFamily: f.id }} className="text-sm">
                        {f.label}
                      </span>
                      <span className="text-[10px] font-mono text-[#D4AF37]">
                        {f.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Text Animation Styles */}
            <div className="space-y-2">
              <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                Text Animation Entrance
              </label>
              <div className="space-y-1.5 max-h-[190px] overflow-y-auto pr-1">
                {ANIMATION_OPTIONS.map(a => {
                  const isSelected = selectedAnimation === a.id;
                  return (
                    <button
                      key={a.id}
                      onClick={() => setSelectedAnimation(a.id)}
                      className={`w-full p-2.5 rounded-xl border text-left transition ${
                        isSelected
                          ? 'bg-[#111118] border-[#D4AF37] ring-1 ring-[#D4AF37]'
                          : 'bg-[#111118]/50 border-neutral-800 hover:border-neutral-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-cinzel text-xs font-bold text-white">
                          {a.label}
                        </span>
                        {isSelected && <span className="text-[10px] text-emerald-400 font-mono">SELECTED</span>}
                      </div>
                      <p className="text-[10px] text-[#A8A8B3] font-montserrat mt-0.5">
                        {a.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Glow Intensity Slider */}
            <div className="space-y-1.5 pt-2 border-t border-neutral-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-cinzel text-[#F4D58D] font-bold uppercase">
                  Golden Bloom Glow ({glowSize}px)
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={glowSize}
                onChange={(e) => setGlowSize(Number(e.target.value))}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
            </div>

          </div>

        </div>
      )}

      {/* Step Navigation Bar */}
      <div className="pt-6 border-t border-neutral-800 flex items-center justify-between">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl bg-[#171720] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800 text-xs font-montserrat transition flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Music</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-bold text-xs shadow-lg shadow-[#D4AF37]/25 transition flex items-center gap-2"
        >
          <span>Continue to Cinematic Effects</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
