import React from 'react';
import {
  Sliders,
  Image as ImageIcon,
  Mail,
  Film,
  Layers,
  Music,
  Type,
  Sparkles,
  Mic,
  Play,
  FolderOpen,
  Settings,
  Flame,
  Award
} from 'lucide-react';
import { StudioTabId } from '../../types/studio';

interface SidebarProps {
  activeTab: StudioTabId;
  onSelectTab: (tab: StudioTabId) => void;
  mediaCount?: number;
  sceneCount?: number;
  onOpenProjects?: () => void;
  onOpenSettings?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  mediaCount = 9,
  sceneCount = 7,
  onOpenProjects,
  onOpenSettings
}) => {
  const steps: { id: StudioTabId; label: string; subLabel: string; icon: React.FC<{ className?: string }>; badge?: string }[] = [
    { id: 'overview', label: '1. Overview', subLabel: 'Details & Dedication', icon: Sliders },
    { id: 'media', label: `2. Photos (${mediaCount})`, subLabel: 'Real Face Media', icon: ImageIcon, badge: `${mediaCount}` },
    { id: 'invitation', label: '3. 3D Card', subLabel: 'Royal Envelope Reveal', icon: Mail },
    { id: 'storyboard', label: '4. AI Story', subLabel: `${sceneCount} Scenes Arc`, icon: Film },
    { id: 'timeline', label: '5. Timeline', subLabel: 'Multi-Track NLE', icon: Layers },
    { id: 'music', label: '6. Music Score', subLabel: 'Live Orchestral', icon: Music },
    { id: 'typography', label: '7. Typography', subLabel: 'Luxury Serif & Script', icon: Type },
    { id: 'effects', label: '8. Cinematic FX', subLabel: 'Gold Dust & Bokeh', icon: Sparkles },
    { id: 'voiceover', label: '9. Voiceover', subLabel: 'Spoken Narration', icon: Mic },
    { id: 'preview', label: '10. Preview', subLabel: '1080p Theater', icon: Play, badge: 'HD' },
  ];

  return (
    <aside className="w-16 md:w-64 bg-[#08080C] border-r border-[#D4AF37]/15 flex flex-col justify-between shrink-0 select-none py-3">
      
      {/* Upper Navigation */}
      <div className="space-y-4 px-2 md:px-3">
        
        {/* Header Title */}
        <div className="hidden md:flex items-center justify-between px-2">
          <span className="text-[10px] font-cinzel font-bold tracking-widest text-[#D4AF37] uppercase flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            Studio Workflow
          </span>
          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/60">
            10 STEPS
          </span>
        </div>

        {/* Step List */}
        <div className="space-y-1">
          {steps.map((step) => {
            const Icon = step.icon;
            const isSelected = activeTab === step.id;
            return (
              <button
                key={step.id}
                onClick={() => onSelectTab(step.id)}
                className={`w-full flex items-center justify-between p-2 md:px-3 md:py-2.5 rounded-xl transition text-left group relative ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#D4AF37]/25 via-[#D4AF37]/10 to-transparent text-[#F4D58D] border-l-2 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/10'
                    : 'text-[#A8A8B3] hover:text-white hover:bg-[#171720]/60'
                }`}
                title={step.label}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition ${
                    isSelected ? 'bg-[#D4AF37] text-[#08080C]' : 'bg-[#171720] text-neutral-400 group-hover:text-white'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="hidden md:block truncate">
                    <span className={`text-xs font-montserrat font-bold block truncate ${isSelected ? 'text-white' : 'text-neutral-300'}`}>
                      {step.label}
                    </span>
                    <span className="text-[10px] text-[#A8A8B3] font-montserrat truncate block">
                      {step.subLabel}
                    </span>
                  </div>
                </div>

                {step.badge && (
                  <span className="hidden md:inline-block text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#D4AF37]/20 text-[#F4D58D] border border-[#D4AF37]/30">
                    {step.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

      </div>

      {/* Bottom Shortcuts */}
      <div className="px-2 md:px-3 pt-3 border-t border-neutral-800/80 space-y-1">
        {onOpenProjects && (
          <button
            onClick={onOpenProjects}
            className="w-full flex items-center gap-3 p-2 md:px-3 md:py-2 rounded-xl text-xs font-medium text-neutral-400 hover:text-white hover:bg-[#171720] transition text-left"
            title="Projects Manager"
          >
            <FolderOpen className="w-4 h-4 shrink-0 text-[#D4AF37]" />
            <span className="hidden md:inline font-montserrat text-xs">All Projects</span>
          </button>
        )}

        {onOpenSettings && (
          <button
            onClick={onOpenSettings}
            className="w-full flex items-center gap-3 p-2 md:px-3 md:py-2 rounded-xl text-xs font-medium text-neutral-400 hover:text-white hover:bg-[#171720] transition text-left"
            title="Studio Settings"
          >
            <Settings className="w-4 h-4 shrink-0 text-neutral-400" />
            <span className="hidden md:inline font-montserrat text-xs">Engine Settings</span>
          </button>
        )}
      </div>

    </aside>
  );
};
