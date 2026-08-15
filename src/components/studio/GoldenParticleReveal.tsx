import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  RotateCcw,
  Flame,
  Crown,
  Check,
  Play,
  Sliders,
  Wand2,
  Heart,
  Layers,
  Maximize2
} from 'lucide-react';

export interface GoldenParticleRevealProps {
  headlineText?: string;
  subtitleText?: string;
  recipientName?: string;
  senderName?: string;
  particleTheme?: 'royal_24k' | 'champagne' | 'sunburst_amber' | 'rose_gold';
  onApply?: (options: {
    headline: string;
    subtitle: string;
    recipientName: string;
    particleTheme: string;
  }) => void;
}

interface EmberSparkData {
  id: number;
  dx: number;
  dy: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

const THEMES = {
  royal_24k: {
    name: '24K Royal Gold Embers',
    primary: '#ffd700',
    secondary: '#d4af37',
    glow: 'rgba(255, 215, 0, 0.8)',
    darkGlow: 'rgba(184, 134, 11, 0.5)',
    emberColors: ['#ffffff', '#fff4cc', '#ffd700', '#ffb703', '#fb8500']
  },
  champagne: {
    name: 'Champagne Shimmer',
    primary: '#f4d58d',
    secondary: '#e0c080',
    glow: 'rgba(244, 213, 141, 0.8)',
    darkGlow: 'rgba(170, 140, 70, 0.4)',
    emberColors: ['#ffffff', '#fffdf5', '#f4d58d', '#f7ede2', '#e0c080']
  },
  sunburst_amber: {
    name: 'Sunburst Molten Flame',
    primary: '#ff9e00',
    secondary: '#ff6200',
    glow: 'rgba(255, 158, 0, 0.85)',
    darkGlow: 'rgba(230, 81, 0, 0.6)',
    emberColors: ['#fff4cc', '#ffd000', '#ff9e00', '#ff6000', '#ff0054']
  },
  rose_gold: {
    name: 'Rose Gold Starlight',
    primary: '#e8b4b8',
    secondary: '#c97b84',
    glow: 'rgba(232, 180, 184, 0.85)',
    darkGlow: 'rgba(164, 74, 86, 0.5)',
    emberColors: ['#ffffff', '#ffe5ec', '#f8bbd0', '#e8b4b8', '#ff4d6d']
  }
};

export const GoldenParticleReveal: React.FC<GoldenParticleRevealProps> = ({
  headlineText = 'HAPPY BIRTHDAY',
  subtitleText = 'May your day ignite with boundless joy, magic & endless wonder ✨',
  recipientName = 'KEERTHI',
  senderName = 'With love',
  particleTheme = 'royal_24k',
  onApply
}) => {
  const [headline, setHeadline] = useState<string>(headlineText);
  const [subtitle, setSubtitle] = useState<string>(subtitleText);
  const [recipient, setRecipient] = useState<string>(recipientName);
  const [themeKey, setThemeKey] = useState<keyof typeof THEMES>(particleTheme);
  const [animationKey, setAnimationKey] = useState<number>(0);
  const [particleDensity, setParticleDensity] = useState<'moderate' | 'ultra' | 'cinematic_blaze'>('ultra');
  const [appliedSuccess, setAppliedSuccess] = useState<boolean>(false);

  const currentTheme = THEMES[themeKey] || THEMES.royal_24k;

  useEffect(() => {
    setHeadline(headlineText);
  }, [headlineText]);

  useEffect(() => {
    setRecipient(recipientName);
  }, [recipientName]);

  const handleReplay = () => {
    setAnimationKey((prev) => prev + 1);
  };

  // Generate randomized ember sparks for background and letter surroundings
  const backgroundEmbers = useMemo(() => {
    const count = particleDensity === 'moderate' ? 25 : particleDensity === 'ultra' ? 45 : 70;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${(i * 100) / count + (Math.sin(i * 99) * 4)}%`,
      bottom: `${(i * 7) % 30}%`,
      size: (i % 4) + 2,
      delay: (i * 0.08) % 2.5,
      duration: 2.2 + (i % 5) * 0.4,
      color: currentTheme.emberColors[i % currentTheme.emberColors.length],
      dx: (Math.cos(i * 2.3) * 60),
      dy: -(80 + (i % 6) * 20)
    }));
  }, [particleDensity, currentTheme, animationKey]);

  // Split headline text into characters with metadata for ember sparks
  const letterTokens = useMemo(() => {
    const letters = headline.split('');
    const sparksPerLetter = particleDensity === 'moderate' ? 4 : particleDensity === 'ultra' ? 7 : 10;

    return letters.map((char, charIdx) => {
      const isSpace = char === ' ';
      const baseDelay = charIdx * 0.085; // cinematic stagger

      const sparks: EmberSparkData[] = isSpace
        ? []
        : Array.from({ length: sparksPerLetter }).map((_, sIdx) => {
            const angle = (sIdx / sparksPerLetter) * Math.PI * 2 + (charIdx * 0.5);
            const dist = 30 + (sIdx % 4) * 18;
            return {
              id: sIdx,
              dx: Math.cos(angle) * dist,
              dy: Math.sin(angle) * dist - 15,
              size: (sIdx % 3) + 1.8,
              delay: baseDelay + (sIdx * 0.04),
              duration: 1.1 + (sIdx % 3) * 0.3,
              color: currentTheme.emberColors[(charIdx + sIdx) % currentTheme.emberColors.length]
            };
          });

      return {
        char,
        isSpace,
        charIdx,
        baseDelay,
        sparks
      };
    });
  }, [headline, particleDensity, currentTheme, animationKey]);

  const handleApplyToProject = () => {
    if (onApply) {
      onApply({
        headline,
        subtitle,
        recipientName: recipient,
        particleTheme: themeKey
      });
      setAppliedSuccess(true);
      setTimeout(() => setAppliedSuccess(false), 2500);
    }
  };

  return (
    <div className="bg-[#0f0e14] border border-[#D4AF37]/40 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-4 text-left">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#ffd700] via-[#ff9e00] to-[#b8860b] p-0.5 shadow-lg shadow-[#ffd700]/25 flex items-center justify-center">
            <div className="w-full h-full bg-[#08080C] rounded-[14px] flex items-center justify-center">
              <Flame className="w-5 h-5 text-[#FFD700] animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-cinzel text-lg font-black text-white">
                Golden Particle & Ember Bloom Reveal
              </h3>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#ffd700]/20 border border-[#ffd700]/40 text-[#ffd700] uppercase font-bold">
                CSS Cinematic Keyframes
              </span>
            </div>
            <p className="text-xs text-[#A8A8B3] font-montserrat">
              Letters emerge and ignite into 24K gold foil from floating, glowing golden ember bursts
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReplay}
            className="px-3.5 py-1.5 rounded-xl bg-[#171720] hover:bg-[#22222f] border border-neutral-700 text-xs font-montserrat font-semibold text-white flex items-center gap-1.5 transition cursor-pointer shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Replay Entrance</span>
          </button>

          <button
            onClick={handleApplyToProject}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] text-[#08080C] font-cinzel font-black text-xs shadow-lg shadow-[#D4AF37]/25 hover:brightness-110 flex items-center gap-1.5 transition cursor-pointer"
          >
            {appliedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 font-black" />
                <span>Applied to Finale!</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 font-black" />
                <span>Apply Entrance</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Grid: Live Cinematic Stage (Left) & Controls (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Cinematic Stage */}
        <div className="lg:col-span-8 flex flex-col items-center">
          <div
            key={animationKey}
            className="relative w-full aspect-video rounded-3xl overflow-hidden border border-[#D4AF37]/40 bg-[#07060a] shadow-2xl flex flex-col items-center justify-center p-6 sm:p-10 select-none text-center"
            style={{
              background: 'radial-gradient(ellipse at center, #1b1610 0%, #0d0b08 45%, #050406 100%)'
            }}
          >
            {/* Top Atmospheric Aura */}
            <div
              className="absolute -top-24 w-96 h-96 rounded-full blur-[90px] pointer-events-none opacity-40 animate-golden-aura-pulse"
              style={{ background: currentTheme.primary }}
            />

            {/* Background Floating Ember Sparks */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {backgroundEmbers.map((ember) => (
                <div
                  key={ember.id}
                  className="animate-ember-dust absolute rounded-full"
                  style={{
                    left: ember.left,
                    bottom: ember.bottom,
                    width: `${ember.size}px`,
                    height: `${ember.size}px`,
                    backgroundColor: ember.color,
                    boxShadow: `0 0 10px ${ember.color}, 0 0 20px ${currentTheme.glow}`,
                    animationDelay: `${ember.delay}s`,
                    animationDuration: `${ember.duration}s`
                  }}
                />
              ))}
            </div>

            {/* Top Chapter Tag */}
            <div
              className="z-10 mb-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#D4AF37]/40 text-[#F4D58D] text-[10px] font-cinzel tracking-[0.25em] uppercase font-bold animate-ember-letter"
              style={{ animationDelay: '0.1s' }}
            >
              ✦ GRAND FINALE CELEBRATION ✦
            </div>

            {/* Main Blooming Ember Typography: "HAPPY BIRTHDAY" */}
            <div className="z-10 my-auto py-2 relative flex flex-wrap justify-center items-center gap-x-3 gap-y-1">
              
              {/* Words Wrapper */}
              <h1 className="font-cinzel font-black text-3xl sm:text-5xl md:text-6xl tracking-wider uppercase inline-flex flex-wrap justify-center items-center">
                {letterTokens.map((item, idx) => {
                  if (item.isSpace) {
                    return <span key={idx} className="w-3 sm:w-5 inline-block" />;
                  }

                  return (
                    <span
                      key={idx}
                      className="relative inline-block"
                    >
                      {/* Character with Ember Bloom Keyframe Animation */}
                      <span
                        className="animate-ember-letter animate-gold-foil-sweep"
                        style={{
                          animationDelay: `${item.baseDelay}s`,
                          filter: `drop-shadow(0 0 12px ${currentTheme.glow})`
                        }}
                      >
                        {item.char}
                      </span>

                      {/* Golden Ember Sparks radiating outward around each letter */}
                      {item.sparks.map((spark) => (
                        <span
                          key={spark.id}
                          className="animate-ember-spark rounded-full"
                          style={{
                            '--dx': `${spark.dx}px`,
                            '--dy': `${spark.dy}px`,
                            width: `${spark.size}px`,
                            height: `${spark.size}px`,
                            backgroundColor: spark.color,
                            boxShadow: `0 0 8px ${spark.color}, 0 0 16px ${currentTheme.glow}`,
                            top: '45%',
                            left: '45%',
                            animationDelay: `${spark.delay}s`,
                            animationDuration: `${spark.duration}s`
                          } as React.CSSProperties}
                        />
                      ))}
                    </span>
                  );
                })}
              </h1>

            </div>

            {/* Recipient Name Reveal (Staggered Bloom) */}
            {recipient && (
              <div
                className="z-10 mt-3 animate-ember-letter"
                style={{ animationDelay: '1.4s' }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-gradient-to-r from-transparent via-[#ffd700]/15 to-transparent border-y border-[#ffd700]/30 backdrop-blur-sm">
                  <Sparkles className="w-4 h-4 text-[#ffd700] animate-pulse" />
                  <span className="font-cinzel text-lg sm:text-2xl font-black text-white tracking-widest uppercase">
                    {recipient}
                  </span>
                  <Sparkles className="w-4 h-4 text-[#ffd700] animate-pulse" />
                </div>
              </div>
            )}

            {/* Subtitle Dedication Text */}
            {subtitle && (
              <p
                className="z-10 mt-4 max-w-xl text-xs sm:text-sm font-playfair italic text-[#f4d58d] animate-ember-letter px-4"
                style={{
                  animationDelay: '1.8s',
                  textShadow: '0 0 15px rgba(244, 213, 141, 0.6)'
                }}
              >
                "{subtitle}"
              </p>
            )}

            {/* Bottom Glow Horizon Line */}
            <div
              className="z-10 mt-5 w-48 h-[1.5px] bg-gradient-to-r from-transparent via-[#ffd700] to-transparent animate-ember-letter shadow-lg shadow-[#ffd700]/50"
              style={{ animationDelay: '2.1s' }}
            />

            {/* Replay Overlay Trigger at Bottom */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs">
              <span className="text-[10px] font-mono text-[#F4D58D] flex items-center gap-1.5">
                <Flame className="w-3 h-3 text-[#ff9e00]" />
                <span>ACTIVE: {currentTheme.name.toUpperCase()}</span>
              </span>

              <button
                onClick={handleReplay}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3 text-[#D4AF37]" />
                <span className="text-[11px] font-montserrat">Trigger Bloom</span>
              </button>
            </div>

          </div>
        </div>

        {/* Right: Controls & Customization Panel */}
        <div className="lg:col-span-4 bg-[#14131b] border border-neutral-800 rounded-3xl p-5 space-y-5 text-left shadow-xl">
          
          {/* Theme Switcher */}
          <div className="space-y-2">
            <label className="text-xs font-cinzel font-bold text-[#F4D58D] uppercase tracking-wider block">
              Golden Ember Color Tone
            </label>
            <div className="space-y-1.5">
              {Object.entries(THEMES).map(([key, t]) => {
                const isSelected = themeKey === key;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setThemeKey(key as keyof typeof THEMES);
                      handleReplay();
                    }}
                    className={`w-full p-2.5 rounded-xl border flex items-center justify-between transition cursor-pointer text-left ${
                      isSelected
                        ? 'bg-[#1e1c28] border-[#ffd700] shadow-md shadow-[#ffd700]/20'
                        : 'bg-[#0f0e14] border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-4 h-4 rounded-full border border-white/40 shrink-0 shadow-sm"
                        style={{ backgroundColor: t.primary }}
                      />
                      <span className="text-xs font-montserrat font-medium text-white">
                        {t.name}
                      </span>
                    </div>
                    {isSelected && <span className="text-[10px] font-mono text-[#ffd700]">ACTIVE</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ember Density Selector */}
          <div className="space-y-2 pt-1 border-t border-neutral-800">
            <label className="text-xs font-cinzel font-bold text-[#F4D58D] uppercase tracking-wider block">
              Particle Burst Density
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(['moderate', 'ultra', 'cinematic_blaze'] as const).map((density) => (
                <button
                  key={density}
                  onClick={() => {
                    setParticleDensity(density);
                    handleReplay();
                  }}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-montserrat font-semibold capitalize border transition cursor-pointer text-center ${
                    particleDensity === density
                      ? 'bg-[#ffd700]/20 border-[#ffd700] text-[#ffd700]'
                      : 'bg-[#0f0e14] border-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                >
                  {density.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Text Inputs */}
          <div className="space-y-3 pt-1 border-t border-neutral-800">
            <div>
              <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                Headline Text
              </label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                onBlur={handleReplay}
                className="w-full px-3 py-2 rounded-xl bg-[#0a090e] border border-neutral-800 text-white font-cinzel font-bold text-xs focus:border-[#ffd700] outline-none"
                placeholder="HAPPY BIRTHDAY"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                Recipient Name
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                onBlur={handleReplay}
                className="w-full px-3 py-2 rounded-xl bg-[#0a090e] border border-neutral-800 text-white font-cinzel text-xs focus:border-[#ffd700] outline-none"
                placeholder="KEERTHI"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                Dedication Subtitle
              </label>
              <textarea
                rows={2}
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                onBlur={handleReplay}
                className="w-full px-3 py-2 rounded-xl bg-[#0a090e] border border-neutral-800 text-white font-playfair text-xs focus:border-[#ffd700] outline-none resize-none"
                placeholder="May your day ignite with boundless joy..."
              />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
