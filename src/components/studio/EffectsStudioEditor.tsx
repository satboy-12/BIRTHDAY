import React from 'react';
import {
  Sparkles,
  Sliders,
  Sun,
  Flame,
  Film,
  Camera,
  Heart,
  Check,
  ArrowRight,
  ArrowLeft,
  Layers,
  Wand2
} from 'lucide-react';
import { BirthdayProject, EffectsConfig, ColorGradePreset } from '../../types/studio';

interface EffectsStudioEditorProps {
  project: BirthdayProject;
  onUpdateEffects: (effects: Partial<EffectsConfig>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const COLOR_GRADES: { id: ColorGradePreset; title: string; desc: string; previewCss: string }[] = [
  { id: 'golden_luxury', title: 'Golden Luxury 24K', desc: 'Warm champagne highlights, deep rich shadows', previewCss: 'from-amber-900/40 via-yellow-700/20 to-black' },
  { id: 'warm_memories', title: 'Warm Nostalgia', desc: 'Soft golden hour glow, tender skin tones', previewCss: 'from-orange-950/40 via-amber-800/20 to-black' },
  { id: 'cinematic', title: 'Hollywood Teal & Gold', desc: 'High dynamic range with gentle cinematic tone curve', previewCss: 'from-teal-950/40 via-amber-900/20 to-black' },
  { id: 'dreamy', title: 'Dreamy Ethereal Bloom', desc: 'Soft focus highlight dispersion and pastel tones', previewCss: 'from-pink-950/40 via-purple-900/20 to-black' },
  { id: 'vintage', title: '35mm Classic Film', desc: 'Kodak Portra warmth with organic grain', previewCss: 'from-amber-950/50 via-stone-900/30 to-black' },
  { id: 'birthday_glow', title: 'Celebration Fireworks', desc: 'Vibrant punchy festive radiance', previewCss: 'from-rose-900/40 via-yellow-600/20 to-black' }
];

export const EffectsStudioEditor: React.FC<EffectsStudioEditorProps> = ({
  project,
  onUpdateEffects,
  onNext,
  onPrev
}) => {
  const fx = project.effects;

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 space-y-6 animate-fade-in select-none">
      
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 text-left">
        <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase mb-1">
          <Sparkles className="w-4 h-4" />
          <span>Step 8 • Cinematic Effects & Visual Grading</span>
        </div>
        <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-white">
          Visual FX, Light Leaks & Color Grading
        </h2>
        <p className="text-xs sm:text-sm text-[#A8A8B3] font-montserrat mt-1">
          Layer atmospheric golden dust motes, soft bokeh, anamorphic lens flares, celebratory confetti, and professional color grading.
        </p>
      </div>

      {/* Main Grid: Left Color Grading / Right Particles & Lens Effects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Color Grading Presets */}
        <div className="lg:col-span-6 bg-[#171720] border border-neutral-800 rounded-3xl p-5 space-y-4 text-left shadow-xl">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <h3 className="font-cinzel text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sun className="w-4 h-4 text-[#D4AF37]" />
              <span>Color Grading Master Presets</span>
            </h3>
            <span className="text-xs font-mono text-[#D4AF37]">{fx.colorGradeIntensity}% Intensity</span>
          </div>

          <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
            {COLOR_GRADES.map(grade => {
              const isSelected = fx.colorGrade === grade.id;
              return (
                <div
                  key={grade.id}
                  onClick={() => onUpdateEffects({ colorGrade: grade.id })}
                  className={`p-3 rounded-2xl border cursor-pointer transition text-left flex items-start gap-3 ${
                    isSelected
                      ? 'bg-[#111118] border-[#D4AF37] ring-1 ring-[#D4AF37]'
                      : 'bg-[#111118]/50 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${grade.previewCss} border border-[#D4AF37]/30 shrink-0 flex items-center justify-center text-xs font-bold text-[#F4D58D]`}>
                    ✦
                  </div>
                  <div>
                    <h4 className="font-cinzel text-xs font-bold text-white flex items-center gap-1.5">
                      <span>{grade.title}</span>
                      {isSelected && <span className="text-[10px] text-emerald-400 font-mono">APPLIED</span>}
                    </h4>
                    <p className="text-[10px] text-[#A8A8B3] font-montserrat mt-0.5">
                      {grade.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Color Grade Intensity Slider */}
          <div className="space-y-1.5 pt-3 border-t border-neutral-800">
            <div className="flex items-center justify-between text-xs">
              <span className="font-cinzel text-[#F4D58D] font-bold uppercase">
                Color Grade Blend ({fx.colorGradeIntensity}%)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={fx.colorGradeIntensity}
              onChange={(e) => onUpdateEffects({ colorGradeIntensity: Number(e.target.value) })}
              className="w-full accent-[#D4AF37] cursor-pointer"
            />
          </div>
        </div>

        {/* Right: Atmospheric Particles & Layer FX */}
        <div className="lg:col-span-6 bg-[#171720] border border-neutral-800 rounded-3xl p-5 space-y-4 text-left shadow-xl">
          <h3 className="font-cinzel text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-neutral-800 pb-3">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Atmospheric Particle & Light Layers</span>
          </h3>

          <div className="space-y-3.5">
            
            {/* 1. Golden Dust Particles */}
            <div className="p-3 rounded-2xl bg-[#111118] border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={fx.enableGoldenParticles}
                    onChange={(e) => onUpdateEffects({ enableGoldenParticles: e.target.checked })}
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                  <span className="text-xs font-cinzel font-bold text-white">
                    Golden Stardust Motes
                  </span>
                </label>
                <span className="text-[10px] font-mono text-[#D4AF37]">{fx.particlesIntensity}%</span>
              </div>
              {fx.enableGoldenParticles && (
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={fx.particlesIntensity}
                  onChange={(e) => onUpdateEffects({ particlesIntensity: Number(e.target.value) })}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
              )}
            </div>

            {/* 2. Soft Bokeh Lights */}
            <div className="p-3 rounded-2xl bg-[#111118] border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={fx.enableSoftBokeh}
                    onChange={(e) => onUpdateEffects({ enableSoftBokeh: e.target.checked })}
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                  <span className="text-xs font-cinzel font-bold text-white">
                    Soft Out-of-Focus Bokeh
                  </span>
                </label>
                <span className="text-[10px] font-mono text-[#D4AF37]">{fx.bokehIntensity}%</span>
              </div>
              {fx.enableSoftBokeh && (
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={fx.bokehIntensity}
                  onChange={(e) => onUpdateEffects({ bokehIntensity: Number(e.target.value) })}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
              )}
            </div>

            {/* 3. 35mm Film Grain */}
            <div className="p-3 rounded-2xl bg-[#111118] border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={fx.enableFilmGrain}
                    onChange={(e) => onUpdateEffects({ enableFilmGrain: e.target.checked })}
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                  <span className="text-xs font-cinzel font-bold text-white">
                    35mm Organic Film Grain
                  </span>
                </label>
                <span className="text-[10px] font-mono text-[#D4AF37]">{fx.filmGrainIntensity}%</span>
              </div>
              {fx.enableFilmGrain && (
                <input
                  type="range"
                  min="5"
                  max="80"
                  value={fx.filmGrainIntensity}
                  onChange={(e) => onUpdateEffects({ filmGrainIntensity: Number(e.target.value) })}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
              )}
            </div>

            {/* Quick toggles */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <label className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111118] border border-neutral-800 cursor-pointer text-xs text-[#A8A8B3]">
                <input
                  type="checkbox"
                  checked={fx.enableLensFlares}
                  onChange={(e) => onUpdateEffects({ enableLensFlares: e.target.checked })}
                  className="accent-[#D4AF37] w-4 h-4"
                />
                <span>Anamorphic Flares</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111118] border border-neutral-800 cursor-pointer text-xs text-[#A8A8B3]">
                <input
                  type="checkbox"
                  checked={fx.enableLightLeaks}
                  onChange={(e) => onUpdateEffects({ enableLightLeaks: e.target.checked })}
                  className="accent-[#D4AF37] w-4 h-4"
                />
                <span>Warm Light Leaks</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111118] border border-neutral-800 cursor-pointer text-xs text-[#A8A8B3]">
                <input
                  type="checkbox"
                  checked={fx.enableConfetti}
                  onChange={(e) => onUpdateEffects({ enableConfetti: e.target.checked })}
                  className="accent-[#D4AF37] w-4 h-4"
                />
                <span>Celebration Confetti</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111118] border border-neutral-800 cursor-pointer text-xs text-[#A8A8B3]">
                <input
                  type="checkbox"
                  checked={fx.enableVignette}
                  onChange={(e) => onUpdateEffects({ enableVignette: e.target.checked })}
                  className="accent-[#D4AF37] w-4 h-4"
                />
                <span>Cinematic Vignette</span>
              </label>
            </div>

          </div>
        </div>

      </div>

      {/* Step Navigation Bar */}
      <div className="pt-6 border-t border-neutral-800 flex items-center justify-between">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl bg-[#171720] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800 text-xs font-montserrat transition flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Typography</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-bold text-xs shadow-lg shadow-[#D4AF37]/25 transition flex items-center gap-2"
        >
          <span>Continue to AI Voiceover</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
