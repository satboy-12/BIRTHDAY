import React, { useState } from 'react';
import { BirthdayProject, AspectRatio } from '../../types/studio';
import { Sliders, Sparkles, Wand2, Calendar, User, Heart, ArrowRight, Check } from 'lucide-react';
import { aiService } from '../../services/aiService';

interface ProjectDetailsEditorProps {
  project: BirthdayProject;
  onUpdateProject: (updated: Partial<BirthdayProject>) => void;
  onNext: () => void;
}

export const ProjectDetailsEditor: React.FC<ProjectDetailsEditorProps> = ({
  project,
  onUpdateProject,
  onNext
}) => {
  const [isGeneratingMessage, setIsGeneratingMessage] = useState<boolean>(false);
  const [tone, setTone] = useState<'emotional' | 'heartfelt' | 'funny' | 'cinematic'>('heartfelt');

  const handleGenerateAIMessage = async () => {
    setIsGeneratingMessage(true);
    try {
      const msgs = await aiService.generateBirthdayMessages({
        recipientName: project.birthdayPerson || 'Keerthi',
        relationship: project.relationship || 'Sister',
        tone,
        senderName: project.senderName || 'Your Brother'
      });

      if (msgs.length > 0) {
        onUpdateProject({
          personalMessage: msgs[0].message
        });
      }
    } catch {}
    finally {
      setIsGeneratingMessage(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-8 space-y-8 animate-fade-in select-none">
      
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 text-left">
        <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase mb-1">
          <Sliders className="w-4 h-4" />
          <span>Step 1 • Project Information</span>
        </div>
        <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-white">
          Birthday Film Details
        </h2>
        <p className="text-xs sm:text-sm text-[#A8A8B3] font-montserrat mt-1">
          Configure the recipient details, relationship, and personal birthday message for {project.birthdayPerson}.
        </p>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        
        {/* Birthday Person Name */}
        <div className="space-y-2">
          <label className="block text-xs font-cinzel font-bold tracking-wider text-[#F4D58D] uppercase">
            Birthday Person Name *
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              value={project.birthdayPerson}
              onChange={(e) => onUpdateProject({ 
                birthdayPerson: e.target.value,
                name: `${e.target.value || 'Birthday'} Tribute Film`
              })}
              placeholder="e.g. Keerthi"
              className="w-full bg-[#171720] border border-neutral-800 focus:border-[#D4AF37] rounded-xl pl-10 pr-4 py-3 text-sm text-white font-montserrat focus:outline-none transition shadow-sm"
            />
          </div>
        </div>

        {/* Relationship */}
        <div className="space-y-2">
          <label className="block text-xs font-cinzel font-bold tracking-wider text-[#F4D58D] uppercase">
            Relationship *
          </label>
          <div className="relative">
            <Heart className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              value={project.relationship}
              onChange={(e) => onUpdateProject({ relationship: e.target.value })}
              placeholder="e.g. Sister, Best Friend, Mother, Brother"
              className="w-full bg-[#171720] border border-neutral-800 focus:border-[#D4AF37] rounded-xl pl-10 pr-4 py-3 text-sm text-white font-montserrat focus:outline-none transition shadow-sm"
            />
          </div>
        </div>

        {/* Birthday Date */}
        <div className="space-y-2">
          <label className="block text-xs font-cinzel font-bold tracking-wider text-[#F4D58D] uppercase">
            Birthday Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-500" />
            <input
              type="date"
              value={project.birthdayDate}
              onChange={(e) => onUpdateProject({ birthdayDate: e.target.value })}
              className="w-full bg-[#171720] border border-neutral-800 focus:border-[#D4AF37] rounded-xl pl-10 pr-4 py-3 text-sm text-white font-montserrat focus:outline-none transition shadow-sm"
            />
          </div>
        </div>

        {/* Age (Optional) */}
        <div className="space-y-2">
          <label className="block text-xs font-cinzel font-bold tracking-wider text-[#F4D58D] uppercase">
            Age (Optional)
          </label>
          <input
            type="text"
            value={project.age || ''}
            onChange={(e) => onUpdateProject({ age: e.target.value })}
            placeholder="e.g. 21, Sweet 16, 25"
            className="w-full bg-[#171720] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-sm text-white font-montserrat focus:outline-none transition shadow-sm"
          />
        </div>

        {/* From / Sender Title */}
        <div className="md:col-span-2 space-y-2">
          <label className="block text-xs font-cinzel font-bold tracking-wider text-[#F4D58D] uppercase">
            From (Your Name / Title) *
          </label>
          <input
            type="text"
            value={project.senderName}
            onChange={(e) => onUpdateProject({ senderName: e.target.value })}
            placeholder="e.g. Your Brother, Mom & Dad, The Whole Squad"
            className="w-full bg-[#171720] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-sm text-white font-montserrat focus:outline-none transition shadow-sm"
          />
        </div>

        {/* Birthday Message with AI Assistant */}
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-cinzel font-bold tracking-wider text-[#F4D58D] uppercase">
              Personal Birthday Message & Tribute
            </label>

            <div className="flex items-center gap-2">
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as any)}
                className="bg-[#08080C] border border-neutral-800 text-[11px] text-[#A8A8B3] rounded-lg px-2 py-1 focus:outline-none"
              >
                <option value="heartfelt">Warm & Heartfelt</option>
                <option value="emotional">Deeply Emotional</option>
                <option value="funny">Playful / Sibling</option>
                <option value="cinematic">Cinematic Tribute</option>
              </select>

              <button
                onClick={handleGenerateAIMessage}
                disabled={isGeneratingMessage}
                className="flex items-center gap-1 px-3 py-1 rounded-lg bg-[#D4AF37]/15 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/40 text-[#F4D58D] text-xs font-montserrat font-medium transition disabled:opacity-50"
              >
                <Wand2 className="w-3 h-3 text-[#D4AF37]" />
                <span>{isGeneratingMessage ? 'Writing...' : 'AI Generate'}</span>
              </button>
            </div>
          </div>

          <textarea
            rows={4}
            value={project.personalMessage}
            onChange={(e) => onUpdateProject({ personalMessage: e.target.value })}
            placeholder="Write heartfelt sentiments, childhood memories, or blessings..."
            className="w-full bg-[#171720] border border-neutral-800 focus:border-[#D4AF37] rounded-xl p-4 text-sm text-white font-montserrat focus:outline-none transition shadow-sm resize-none"
          />
        </div>

      </div>

      {/* Action Footer */}
      <div className="pt-6 border-t border-neutral-800 flex items-center justify-between">
        <div className="text-xs text-[#A8A8B3] font-montserrat flex items-center gap-1.5">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>Project details automatically synchronized</span>
        </div>

        <button
          onClick={onNext}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-bold text-xs md:text-sm shadow-lg shadow-[#D4AF37]/25 transition flex items-center gap-2"
        >
          <span>Continue to Media Upload</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
