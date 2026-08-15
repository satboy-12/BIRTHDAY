import React, { useState } from 'react';
import {
  Mic,
  Play,
  Pause,
  Sparkles,
  Wand2,
  Volume2,
  Sliders,
  Check,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  UserCheck
} from 'lucide-react';
import { BirthdayProject, VoiceoverConfig } from '../../types/studio';
import { aiService } from '../../services/aiService';

interface VoiceoverStudioEditorProps {
  project: BirthdayProject;
  onUpdateVoiceover: (vo: Partial<VoiceoverConfig>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const VOICE_PRESETS = [
  { id: 'warm_brother', label: 'Warm Brother (Emotional & Heartfelt)', gender: 'male', desc: 'Deep, loving, brotherly warmth' },
  { id: 'gentle_sister', label: 'Gentle Soul (Soft & Sweet)', gender: 'female', desc: 'Delicate, emotional, and comforting tone' },
  { id: 'cinematic_epic', label: 'Hollywood Storyteller (Deep Baritone)', gender: 'male', desc: 'Grand, inspirational cinematic narration' },
  { id: 'joyful_friend', label: 'Joyful & Radiant (Upbeat)', gender: 'female', desc: 'Enthusiastic celebration and laughter' }
];

export const VoiceoverStudioEditor: React.FC<VoiceoverStudioEditorProps> = ({
  project,
  onUpdateVoiceover,
  onNext,
  onPrev
}) => {
  const vo = project.voiceover;
  const [isPlayingVoice, setIsPlayingVoice] = useState<boolean>(false);
  const [isGeneratingScript, setIsGeneratingScript] = useState<boolean>(false);

  const handleToggleSpeechPreview = () => {
    if (!('speechSynthesis' in window)) return;

    if (isPlayingVoice) {
      window.speechSynthesis.cancel();
      setIsPlayingVoice(false);
      return;
    }

    if (!vo.scriptText) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(vo.scriptText);
    utterance.rate = vo.speechRate || 0.95;
    utterance.pitch = vo.speechPitch || 1.0;
    utterance.volume = vo.volume || 1.0;

    utterance.onend = () => setIsPlayingVoice(false);
    utterance.onerror = () => setIsPlayingVoice(false);

    setIsPlayingVoice(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleGenerateAIScript = async () => {
    setIsGeneratingScript(true);
    try {
      const prompt = `Write a deeply moving, 60-second spoken cinematic birthday tribute narration script for my sister named ${project.birthdayPerson}. Sender is ${project.senderName}. It should be poetic, heartfelt, praising her gentle kindness, laughter, and wonderful soul. Return only the spoken narration text.`;
      const generated = await aiService.generateCustomTextAI(prompt);
      onUpdateVoiceover({ scriptText: generated });
    } catch {}
    finally {
      setIsGeneratingScript(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 space-y-6 animate-fade-in select-none">
      
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 text-left">
        <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase mb-1">
          <Mic className="w-4 h-4" />
          <span>Step 9 • AI Narration & Voiceover Studio</span>
        </div>
        <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-white">
          AI Voiceover & Spoken Story Narration
        </h2>
        <p className="text-xs sm:text-sm text-[#A8A8B3] font-montserrat mt-1">
          Add a warm, emotional spoken narrator track synchronized to the film scenes.
        </p>
      </div>

      {/* Main Grid: Left Script & Voice Generator / Right Voice Profiles & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Script Editor */}
        <div className="lg:col-span-7 bg-[#171720] border border-neutral-800 rounded-3xl p-5 space-y-4 text-left shadow-xl">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <div className="flex items-center gap-2">
              <Mic className="w-4 h-4 text-[#D4AF37]" />
              <h3 className="font-cinzel text-sm font-bold text-white uppercase tracking-wider">
                Voiceover Narration Script
              </h3>
            </div>

            <button
              onClick={handleGenerateAIScript}
              disabled={isGeneratingScript}
              className="px-3 py-1.5 rounded-xl bg-[#111118] hover:bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F4D58D] text-xs font-montserrat font-medium flex items-center gap-1.5 transition disabled:opacity-50"
            >
              <Wand2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{isGeneratingScript ? 'Writing Script...' : 'AI Generate Script'}</span>
            </button>
          </div>

          {/* Script Textarea */}
          <div className="space-y-1.5">
            <textarea
              rows={8}
              value={vo.scriptText}
              onChange={(e) => onUpdateVoiceover({ scriptText: e.target.value })}
              placeholder="Enter spoken narration text..."
              className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-2xl p-4 text-xs sm:text-sm text-white font-serif leading-relaxed focus:outline-none resize-none"
            />
          </div>

          {/* Live Preview Button */}
          <div className="flex items-center justify-between pt-2 border-t border-neutral-800">
            <button
              onClick={handleToggleSpeechPreview}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4D58D] text-[#08080C] font-cinzel font-bold text-xs shadow-md shadow-[#D4AF37]/20 flex items-center gap-2 hover:brightness-110 transition"
            >
              {isPlayingVoice ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isPlayingVoice ? 'Stop Narration' : 'Play Voice Preview'}</span>
            </button>

            <span className="text-[11px] text-[#A8A8B3] font-montserrat">
              Estimated duration: ~{Math.round(vo.scriptText.split(' ').length / 2.2)}s
            </span>
          </div>
        </div>

        {/* Right: Voice Persona Selection & Voice Tuning */}
        <div className="lg:col-span-5 bg-[#171720] border border-neutral-800 rounded-3xl p-5 space-y-5 text-left shadow-xl">
          
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <h3 className="font-cinzel text-sm font-bold text-white uppercase tracking-wider">
              Voice Persona Profile
            </h3>
            <label className="flex items-center gap-2 cursor-pointer text-xs text-[#A8A8B3]">
              <input
                type="checkbox"
                checked={vo.enabled}
                onChange={(e) => onUpdateVoiceover({ enabled: e.target.checked })}
                className="accent-[#D4AF37] w-4 h-4"
              />
              <span>Enable in Video</span>
            </label>
          </div>

          {/* Voice Presets */}
          <div className="space-y-2">
            {VOICE_PRESETS.map(preset => {
              const isSelected = vo.voiceId === preset.id;
              return (
                <div
                  key={preset.id}
                  onClick={() => onUpdateVoiceover({ voiceId: preset.id })}
                  className={`p-3 rounded-2xl border cursor-pointer transition text-left ${
                    isSelected
                      ? 'bg-[#111118] border-[#D4AF37] ring-1 ring-[#D4AF37]'
                      : 'bg-[#111118]/50 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-cinzel text-xs font-bold text-white">
                      {preset.label}
                    </h4>
                    {isSelected && <span className="text-[10px] text-emerald-400 font-mono">SELECTED</span>}
                  </div>
                  <p className="text-[10px] text-[#A8A8B3] font-montserrat mt-0.5">
                    {preset.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Rate & Pitch controls */}
          <div className="space-y-3 pt-2 border-t border-neutral-800">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-cinzel text-[#F4D58D] font-bold uppercase">
                  Speech Pace ({vo.speechRate}x)
                </span>
              </div>
              <input
                type="range"
                min="0.75"
                max="1.25"
                step="0.05"
                value={vo.speechRate}
                onChange={(e) => onUpdateVoiceover({ speechRate: Number(e.target.value) })}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-cinzel text-[#F4D58D] font-bold uppercase">
                  Voice Volume ({Math.round(vo.volume * 100)}%)
                </span>
                <Volume2 className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={vo.volume}
                onChange={(e) => onUpdateVoiceover({ volume: Number(e.target.value) })}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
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
          <span>Back to Effects</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-bold text-xs shadow-lg shadow-[#D4AF37]/25 transition flex items-center gap-2"
        >
          <span>Watch Full Video Preview</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
