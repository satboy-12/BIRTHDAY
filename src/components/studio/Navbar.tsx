import React from 'react';
import {
  Sparkles,
  Film,
  Download,
  Maximize2,
  Wand2,
  Undo2,
  Redo2,
  Check,
  Smartphone,
  Monitor,
  Square,
  FolderOpen,
  Settings,
  History
} from 'lucide-react';
import { BirthdayProject, AspectRatio, StudioTabId } from '../../types/studio';

interface NavbarProps {
  currentProject?: BirthdayProject;
  project?: BirthdayProject;
  activeTab?: StudioTabId | string;
  onSelectTab?: (tab: StudioTabId) => void;
  onUpdateAspectRatio?: (ratio: AspectRatio) => void;
  onOpenExport?: () => void;
  onOpenProjects?: () => void;
  onOpenSettings?: () => void;
  onOpenLanding?: () => void;
  onOpenAIStory?: () => void;
  onOpenFullscreen?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
  undoCount?: number;
  redoCount?: number;
  onOpenHistory?: () => void;
  lastSavedText?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentProject,
  project: propProject,
  activeTab = 'overview',
  onSelectTab,
  onUpdateAspectRatio,
  onOpenExport,
  onOpenProjects,
  onOpenSettings,
  onOpenLanding,
  onOpenAIStory,
  onOpenFullscreen,
  onUndo,
  onRedo,
  canUndo = false,
  canRedo = false,
  undoCount = 0,
  redoCount = 0,
  onOpenHistory,
  lastSavedText = 'Saved just now'
}) => {
  const activeProj = currentProject || propProject || {
    name: 'Keerthi Birthday Film',
    birthdayPerson: 'Keerthi',
    aspectRatio: '16:9' as AspectRatio
  };

  const handleRatioClick = (ratio: AspectRatio) => {
    if (onUpdateAspectRatio) {
      onUpdateAspectRatio(ratio);
    }
  };

  return (
    <nav className="w-full bg-[#08080C]/95 backdrop-blur-xl border-b border-[#D4AF37]/20 sticky top-0 z-50 select-none">
      <div className="max-w-[1700px] mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        
        {/* Brand & Project Info */}
        <div className="flex items-center gap-3">
          <div 
            onClick={() => onOpenLanding ? onOpenLanding() : (onSelectTab && onSelectTab('overview'))}
            className="cursor-pointer flex items-center gap-2.5 group"
            title="Open Welcome Showcase"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D4AF37] via-[#F4D58D] to-[#B38728] flex items-center justify-center shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition">
              <Film className="w-4 h-4 text-[#08080C] font-black" />
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="font-cinzel text-sm font-black tracking-widest text-[#F4D58D] uppercase">
                  Birthday Studio
                </span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F4D58D] font-mono font-bold">
                  PRO AI
                </span>
              </div>
              <p className="text-[10px] text-[#A8A8B3] flex items-center gap-1">
                <span className="font-medium text-white/90 truncate max-w-[140px]">{activeProj.name || 'Birthday Tribute'}</span>
                <span>•</span>
                <span className="text-[#F4D58D] font-semibold">{activeProj.birthdayPerson || 'Keerthi'}</span>
              </p>
            </div>
          </div>

          <div className="h-6 w-[1px] bg-neutral-800 hidden md:block" />

          {/* Quick Access: Projects & Landing */}
          <div className="hidden lg:flex items-center gap-2 text-xs">
            {onOpenProjects && (
              <button
                onClick={onOpenProjects}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#111118] hover:bg-[#171720] border border-neutral-800 text-neutral-300 hover:text-white transition cursor-pointer"
              >
                <FolderOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="font-montserrat text-[11px]">Projects</span>
              </button>
            )}
            
            {onOpenLanding && (
              <button
                onClick={onOpenLanding}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#111118] hover:bg-[#171720] border border-neutral-800 text-neutral-300 hover:text-white transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="font-montserrat text-[11px]">Showcase</span>
              </button>
            )}
          </div>

          <div className="h-6 w-[1px] bg-neutral-800 hidden xl:block" />

          {/* Global Undo / Redo & Version History */}
          <div className="flex items-center gap-1 bg-[#111118] border border-neutral-800 rounded-xl p-1 text-xs">
            <button
              onClick={onUndo}
              disabled={!canUndo}
              className="px-2 py-1 rounded-lg hover:bg-neutral-800/80 disabled:opacity-30 disabled:hover:bg-transparent transition text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
              title="Undo last edit (Ctrl/Cmd+Z)"
            >
              <Undo2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden 2xl:inline font-mono text-[11px]">Undo</span>
              {undoCount > 0 && (
                <span className="text-[9px] font-mono px-1 py-0.2 bg-[#D4AF37]/20 text-[#F4D58D] rounded">
                  {undoCount}
                </span>
              )}
            </button>

            <button
              onClick={onRedo}
              disabled={!canRedo}
              className="px-2 py-1 rounded-lg hover:bg-neutral-800/80 disabled:opacity-30 disabled:hover:bg-transparent transition text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
              title="Redo edit (Ctrl/Cmd+Shift+Z or Ctrl+Y)"
            >
              <Redo2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden 2xl:inline font-mono text-[11px]">Redo</span>
              {redoCount > 0 && (
                <span className="text-[9px] font-mono px-1 py-0.2 bg-[#D4AF37]/20 text-[#F4D58D] rounded">
                  {redoCount}
                </span>
              )}
            </button>

            {onOpenHistory && (
              <button
                onClick={onOpenHistory}
                className="px-2 py-1 rounded-lg hover:bg-neutral-800/80 transition text-neutral-400 hover:text-[#F4D58D] flex items-center gap-1 cursor-pointer"
                title="View Action & Version History"
              >
                <History className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="hidden 2xl:inline font-mono text-[11px]">History</span>
              </button>
            )}
          </div>

          {/* Auto-save status */}
          <div className="hidden 2xl:flex items-center gap-1 text-[11px] text-emerald-400/90 font-mono pl-1">
            <Check className="w-3 h-3" />
            <span>{lastSavedText}</span>
          </div>
        </div>

        {/* Aspect Ratio Switcher */}
        <div className="hidden md:flex items-center bg-[#111118] border border-neutral-800 rounded-xl p-0.5">
          <button
            onClick={() => handleRatioClick('16:9')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
              activeProj.aspectRatio === '16:9'
                ? 'bg-[#D4AF37]/20 text-[#F4D58D] border border-[#D4AF37]/40 shadow-sm'
                : 'text-[#A8A8B3] hover:text-white'
            }`}
            title="16:9 Cinematic Widescreen"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>16:9</span>
          </button>

          <button
            onClick={() => handleRatioClick('9:16')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
              activeProj.aspectRatio === '9:16'
                ? 'bg-[#D4AF37]/20 text-[#F4D58D] border border-[#D4AF37]/40 shadow-sm'
                : 'text-[#A8A8B3] hover:text-white'
            }`}
            title="9:16 Vertical (Reels / Shorts / WhatsApp)"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>9:16</span>
          </button>

          <button
            onClick={() => handleRatioClick('1:1')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
              activeProj.aspectRatio === '1:1'
                ? 'bg-[#D4AF37]/20 text-[#F4D58D] border border-[#D4AF37]/40 shadow-sm'
                : 'text-[#A8A8B3] hover:text-white'
            }`}
            title="1:1 Square Post"
          >
            <Square className="w-3.5 h-3.5" />
            <span>1:1</span>
          </button>
        </div>

        {/* Right Actions: AI Story, Settings, Fullscreen, Export */}
        <div className="flex items-center gap-2">
          {onSelectTab && (
            <button
              onClick={() => onOpenAIStory ? onOpenAIStory() : onSelectTab('storyboard')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#171720] border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[#F4D58D] text-xs font-medium transition shadow-sm hover:shadow-[#D4AF37]/10 cursor-pointer"
            >
              <Wand2 className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
              <span className="hidden sm:inline font-cinzel text-[11px] font-bold">AI Story</span>
            </button>
          )}

          {onOpenSettings && (
            <button
              onClick={onOpenSettings}
              className="p-2 rounded-xl bg-[#171720] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800 transition cursor-pointer"
              title="Studio Engine Settings"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          )}

          {onOpenFullscreen && (
            <button
              onClick={onOpenFullscreen}
              className="p-2 rounded-xl bg-[#171720] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800 transition cursor-pointer"
              title="Fullscreen Theater Mode"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}

          {onOpenExport && (
            <button
              onClick={onOpenExport}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-bold text-xs shadow-md shadow-[#D4AF37]/25 transition active:scale-95 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 font-bold" />
              <span>Export Video</span>
            </button>
          )}
        </div>

      </div>
    </nav>
  );
};
