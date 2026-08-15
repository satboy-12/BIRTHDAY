import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  Check,
  Crown,
  Eye,
  Wand2,
  Maximize2
} from 'lucide-react';
import {
  drawRoyalSilkGoldTypography,
  SILK_COLOR_PRESETS,
  SilkAnimationOptions
} from '../../services/silkAnimationService';

interface RoyalSilkRevealPreviewProps {
  birthdayPerson: string;
  senderName?: string;
  onApplyToProject?: (options: {
    headline: string;
    dedication: string;
    silkColor: keyof typeof SILK_COLOR_PRESETS;
    layout: 'vertical_cinematic' | 'horizontal_grand';
  }) => void;
}

export const RoyalSilkRevealPreview: React.FC<RoyalSilkRevealPreviewProps> = ({
  birthdayPerson,
  senderName,
  onApplyToProject
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [silkColor, setSilkColor] = useState<keyof typeof SILK_COLOR_PRESETS>('sapphire_blue');
  const [headline, setHeadline] = useState<string>('HAPPY BIRTHDAY');
  const [dedication, setDedication] = useState<string>('YOU ALWAYS KEEP SMILING');
  const [recipient, setRecipient] = useState<string>(birthdayPerson || 'KEERTHI');
  const [layout, setLayout] = useState<'vertical_cinematic' | 'horizontal_grand'>('vertical_cinematic');
  const [enableFiligree, setEnableFiligree] = useState<boolean>(true);
  const [enableLightSweep, setEnableLightSweep] = useState<boolean>(true);
  const [appliedSuccess, setAppliedSuccess] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastTsRef = useRef<number>(0);

  useEffect(() => {
    setRecipient(birthdayPerson || 'KEERTHI');
  }, [birthdayPerson]);

  // Main animation render loop
  useEffect(() => {
    let animId: number;

    const render = (timestamp: number) => {
      if (isPlaying) {
        if (!lastTsRef.current) lastTsRef.current = timestamp;
        const delta = (timestamp - lastTsRef.current) / 1000;
        lastTsRef.current = timestamp;

        setCurrentTime((prev) => {
          const next = prev + delta;
          if (next >= 7.0) return 0; // Loop every 7s
          return next;
        });
      } else {
        lastTsRef.current = timestamp;
      }

      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          const w = canvasRef.current.width;
          const h = canvasRef.current.height;

          drawRoyalSilkGoldTypography(ctx, w, h, currentTime, {
            headlineText: headline,
            dedicationText: dedication,
            recipientName: recipient,
            silkColor,
            layout,
            enableFiligree,
            enableLightSweep,
            enableDiamondDust: true
          });
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, currentTime, headline, dedication, recipient, silkColor, layout, enableFiligree, enableLightSweep]);

  const handleReplay = () => {
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleApply = () => {
    if (onApplyToProject) {
      onApplyToProject({
        headline,
        dedication,
        silkColor,
        layout
      });
      setAppliedSuccess(true);
      setTimeout(() => setAppliedSuccess(false), 2500);
    }
  };

  return (
    <div className="bg-[#111118] border border-[#D4AF37]/40 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0077b6] via-[#00b4d8] to-[#D4AF37] p-0.5 shadow-lg shadow-[#00b4d8]/20 flex items-center justify-center">
            <div className="w-full h-full bg-[#08080C] rounded-[14px] flex items-center justify-center">
              <Crown className="w-5 h-5 text-[#F4D58D]" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-cinzel text-lg font-black text-white">
                3D Royal Silk & Gold Filigree Reveal
              </h3>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#0077b6]/20 border border-[#00b4d8]/40 text-[#00b4d8] uppercase font-bold">
                As Seen In Video
              </span>
            </div>
            <p className="text-xs text-[#A8A8B3] font-montserrat">
              High-impact satin silk cloth sweep revealing 3D gold embossed typography and baroque ornaments
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReplay}
            className="px-3 py-1.5 rounded-xl bg-[#171720] hover:bg-[#20202d] border border-neutral-700 text-xs font-montserrat font-semibold text-white flex items-center gap-1.5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Replay</span>
          </button>

          <button
            onClick={handleApply}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] text-[#08080C] font-cinzel font-black text-xs shadow-md shadow-[#D4AF37]/25 hover:brightness-110 flex items-center gap-1.5 transition cursor-pointer"
          >
            {appliedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 font-black" />
                <span>Applied to Climax!</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 font-black" />
                <span>Apply Animation</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Grid: Live Canvas Player on Left / Customizer Controls on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Canvas Player with Aspect Ratio Switcher */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div
            className={`relative rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl bg-black flex items-center justify-center transition-all ${
              layout === 'vertical_cinematic'
                ? 'w-[280px] sm:w-[320px] aspect-[9/16]'
                : 'w-full aspect-[16/9]'
            }`}
          >
            <canvas
              ref={canvasRef}
              width={layout === 'vertical_cinematic' ? 720 : 1280}
              height={layout === 'vertical_cinematic' ? 1280 : 720}
              className="w-full h-full object-cover"
            />

            {/* Play/Pause Overlay Control */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition flex items-center gap-1.5"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />}
                <span className="text-[11px] font-mono">{currentTime.toFixed(1)}s / 7.0s</span>
              </button>

              <span className="text-[10px] font-mono text-[#F4D58D]">
                60 FPS SILK ENGINE
              </span>
            </div>
          </div>

          {/* Layout Mode Switcher */}
          <div className="flex items-center gap-2 mt-4 bg-[#0c0c12] p-1 rounded-xl border border-neutral-800 text-xs">
            <button
              onClick={() => setLayout('vertical_cinematic')}
              className={`px-3 py-1 rounded-lg transition font-medium cursor-pointer ${
                layout === 'vertical_cinematic'
                  ? 'bg-[#D4AF37]/20 text-[#F4D58D] border border-[#D4AF37]/40'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              9:16 Vertical Reel (Instagram / Shorts)
            </button>
            <button
              onClick={() => setLayout('horizontal_grand')}
              className={`px-3 py-1 rounded-lg transition font-medium cursor-pointer ${
                layout === 'horizontal_grand'
                  ? 'bg-[#D4AF37]/20 text-[#F4D58D] border border-[#D4AF37]/40'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              16:9 Cinema Widescreen
            </button>
          </div>
        </div>

        {/* Right: Customization Controls */}
        <div className="lg:col-span-5 space-y-4 text-left">
          
          {/* Silk Color Palette Switcher */}
          <div className="space-y-2">
            <label className="text-xs font-cinzel font-bold text-[#F4D58D] uppercase tracking-wider block">
              3D Silk Ribbon Color
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(SILK_COLOR_PRESETS).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => setSilkColor(key as keyof typeof SILK_COLOR_PRESETS)}
                  className={`p-2.5 rounded-xl border flex items-center gap-2 transition cursor-pointer text-left ${
                    silkColor === key
                      ? 'bg-[#171720] border-[#00b4d8] shadow-md shadow-[#00b4d8]/20'
                      : 'bg-[#111118] border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <div
                    className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                    style={{ backgroundColor: item.primary }}
                  />
                  <span className="text-[11px] font-montserrat font-medium text-white truncate">
                    {item.name.replace('Royal ', '')}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Text Fields */}
          <div className="space-y-3 pt-2">
            <div>
              <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                Main 3D Gold Headline
              </label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0c0c12] border border-neutral-800 text-white font-cinzel font-bold text-xs focus:border-[#D4AF37] outline-none"
                placeholder="HAPPY BIRTHDAY"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                Dedication Text (As in reference video)
              </label>
              <input
                type="text"
                value={dedication}
                onChange={(e) => setDedication(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0c0c12] border border-neutral-800 text-white font-montserrat text-xs focus:border-[#D4AF37] outline-none"
                placeholder="YOU ALWAYS KEEP SMILING"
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
                className="w-full px-3 py-2 rounded-xl bg-[#0c0c12] border border-neutral-800 text-white font-cinzel text-xs focus:border-[#D4AF37] outline-none"
                placeholder="KEERTHI"
              />
            </div>
          </div>

          {/* Feature Toggles */}
          <div className="space-y-2 pt-2 border-t border-neutral-800">
            <label className="flex items-center justify-between p-2 rounded-xl bg-[#171720] hover:bg-[#1d1d28] border border-neutral-800 cursor-pointer">
              <span className="text-xs font-montserrat text-neutral-300">
                Baroque Crown & Floral Filigree
              </span>
              <input
                type="checkbox"
                checked={enableFiligree}
                onChange={(e) => setEnableFiligree(e.target.checked)}
                className="accent-[#D4AF37] w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2 rounded-xl bg-[#171720] hover:bg-[#1d1d28] border border-neutral-800 cursor-pointer">
              <span className="text-xs font-montserrat text-neutral-300">
                45° Specular Light Sweep Glint
              </span>
              <input
                type="checkbox"
                checked={enableLightSweep}
                onChange={(e) => setEnableLightSweep(e.target.checked)}
                className="accent-[#D4AF37] w-4 h-4 cursor-pointer"
              />
            </label>
          </div>

        </div>

      </div>

    </div>
  );
};
