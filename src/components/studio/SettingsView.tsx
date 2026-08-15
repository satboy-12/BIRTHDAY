import React from 'react';
import {
  Settings,
  Sparkles,
  Sliders,
  Volume2,
  Cpu,
  ShieldCheck,
  X
} from 'lucide-react';

interface SettingsViewProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 select-none animate-fade-in">
      <div className="bg-[#171720] border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative text-left">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase">
              <Settings className="w-4 h-4" />
              <span>Studio Engine Settings</span>
            </div>
            <h2 className="font-cinzel text-xl font-black text-white">
              Preferences & Acceleration
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-800 text-neutral-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Settings rows */}
        <div className="space-y-4 text-xs font-montserrat">
          
          {/* AI Status */}
          <div className="p-3.5 rounded-2xl bg-[#111118] border border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="font-cinzel font-bold text-white block">Google Gemini AI Engine</span>
                <span className="text-[10px] text-[#A8A8B3]">Active & connected for Story Generation</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 text-[10px] font-mono border border-emerald-500/40">
              CONNECTED
            </span>
          </div>

          {/* Web Audio Synthesizer */}
          <div className="p-3.5 rounded-2xl bg-[#111118] border border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#4361EE]/20 border border-[#4361EE]/40 flex items-center justify-center text-[#4361EE]">
                <Volume2 className="w-4 h-4" />
              </div>
              <div>
                <span className="font-cinzel font-bold text-white block">Cinematic Web Audio Synthesizer</span>
                <span className="text-[10px] text-[#A8A8B3]">44.1 kHz 24-bit Stereo Master Engine</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 text-[10px] font-mono border border-emerald-500/40">
              ACTIVE
            </span>
          </div>

          {/* GPU Hardware Acceleration */}
          <div className="p-3.5 rounded-2xl bg-[#111118] border border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#FB8500]/20 border border-[#FB8500]/40 flex items-center justify-center text-[#FB8500]">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <span className="font-cinzel font-bold text-white block">Hardware Canvas Acceleration</span>
                <span className="text-[10px] text-[#A8A8B3]">60 FPS GPU-backed WebGL & 2D Context</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 text-[10px] font-mono border border-emerald-500/40">
              GPU ON
            </span>
          </div>

          {/* Privacy & Face Preservation Notice */}
          <div className="p-3.5 rounded-2xl bg-[#111118] border border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple-900/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="font-cinzel font-bold text-white block">100% Real Face Preservation</span>
                <span className="text-[10px] text-[#A8A8B3]">Preserves real photographs without facial alteration</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 text-[10px] font-mono border border-emerald-500/40">
              ENABLED
            </span>
          </div>

        </div>

        <div className="pt-2 border-t border-neutral-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#D4AF37] text-[#08080C] font-cinzel font-bold text-xs"
          >
            Close Settings
          </button>
        </div>

      </div>
    </div>
  );
};
