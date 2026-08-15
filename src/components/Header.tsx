import React from 'react';
import { Sparkles, Film, Image as ImageIcon, Sliders, Wand2, Download, Heart } from 'lucide-react';
import { VideoSettings } from '../types/video';

interface HeaderProps {
  settings: VideoSettings;
  photoCount: number;
  onOpenPhotoManager: () => void;
  onOpenCustomizer: () => void;
  onOpenAIWishes: () => void;
  onOpenExport: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  photoCount,
  onOpenPhotoManager,
  onOpenCustomizer,
  onOpenAIWishes,
  onOpenExport
}) => {
  return (
    <header className="w-full border-b border-amber-500/20 bg-neutral-950/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        
        {/* Brand / Title */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-700 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <Film className="w-5 h-5 text-neutral-950" />
            </div>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-cinzel text-base sm:text-lg font-black tracking-widest text-gold-gradient uppercase">
                {settings.recipientName}
              </h1>
              <span className="hidden sm:inline-block text-[10px] font-montserrat uppercase px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-semibold">
                16:9 Cinematic Tribute
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 font-montserrat flex items-center gap-1.5">
              <span>By {settings.senderTitle}</span>
              <span className="text-neutral-600">•</span>
              <span className="text-amber-400/90 flex items-center gap-1">
                <Heart className="w-3 h-3 text-rose-400 fill-rose-400/40" />
                Special Birthday Film
              </span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            onClick={onOpenPhotoManager}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-montserrat font-medium rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700/80 transition active:scale-95 shadow-sm"
          >
            <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">Manage Photos ({photoCount})</span>
          </button>

          <button
            onClick={onOpenCustomizer}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-montserrat font-medium rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700/80 transition active:scale-95 shadow-sm"
          >
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">Customize</span>
          </button>

          <button
            onClick={onOpenAIWishes}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-montserrat font-medium rounded-xl bg-neutral-900 hover:bg-neutral-800 text-amber-300 border border-amber-500/30 transition active:scale-95 shadow-sm"
          >
            <Wand2 className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">AI Wishes</span>
          </button>

          <button
            onClick={onOpenExport}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-montserrat font-bold rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-neutral-950 shadow-md shadow-amber-500/25 transition active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export HD Video</span>
          </button>
        </div>

      </div>
    </header>
  );
};
