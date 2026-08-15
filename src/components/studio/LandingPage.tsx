import React from 'react';
import {
  Sparkles,
  Film,
  Play,
  Wand2,
  Mail,
  Music,
  Image as ImageIcon,
  Heart,
  ArrowRight,
  Gift,
  Star,
  CheckCircle,
  Clock,
  Layers,
  Crown,
  X
} from 'lucide-react';
import { BirthdayProject } from '../../types/studio';

interface LandingPageProps {
  project?: BirthdayProject;
  onStartCreating?: () => void;
  onWatchPreview?: () => void;
  onCreateProject?: () => void;
  onOpenTemplates?: () => void;
  onOpenEditor?: () => void;
  onOpenPreview?: () => void;
  onClose?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  project,
  onStartCreating,
  onWatchPreview,
  onCreateProject,
  onOpenTemplates,
  onOpenEditor,
  onOpenPreview,
  onClose
}) => {
  const handleStart = onStartCreating || onOpenEditor || onCreateProject || (() => {});
  const handlePreview = onWatchPreview || onOpenPreview || (() => {});
  const handleClose = onClose || handleStart;

  const currentPerson = project?.birthdayPerson || 'Keerthi';
  const currentTitle = project?.name || `${currentPerson}'s Birthday Tribute Film`;
  const currentRelation = project?.relationship || 'Sister';
  const currentThumb = project?.thumbnailUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop';

  const featureCards = [
    {
      icon: Film,
      title: '🎬 7-Scene Cinematic Arc',
      description: 'From Royal 3D Invitation to Sisterhood Journey, Emotional Heart, Golden Confetti Climax, and Brother Signoff.'
    },
    {
      icon: ImageIcon,
      title: '📸 100% Real Face Preservation',
      description: 'Preserves your authentic photographs without facial alteration. Ken Burns camera motions with smooth 60 FPS transitions.'
    },
    {
      icon: Music,
      title: '🎵 7-Movement Orchestral Symphony',
      description: 'Synthesized live with grand piano, lyrical cello, chimes, and triumphal brass fanfare synchronized to each chapter.'
    },
    {
      icon: Mail,
      title: '✉️ 3D Royal Invitation Card',
      description: 'Luxurious gold foil envelope simulation with wax seal opening that smoothly dissolves into the film at 0:15.'
    },
    {
      icon: Wand2,
      title: '✨ Google Gemini AI Story Engine',
      description: 'Generates poetic on-screen captions, personalized dedications, and multi-scene narrative arcs instantly.'
    },
    {
      icon: Layers,
      title: '🎛️ Multi-Track NLE Video Timeline',
      description: 'Full studio control over photo durations, golden particle emitters, text typography bloom, and voice narration.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#08080C]/95 backdrop-blur-2xl overflow-y-auto select-none p-4 sm:p-8 animate-fade-in text-white">
      
      {/* Top Bar with Close Button */}
      <div className="max-w-6xl mx-auto flex items-center justify-between pb-6 border-b border-neutral-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] via-[#F4D58D] to-[#B38728] flex items-center justify-center shadow-lg shadow-[#D4AF37]/25">
            <Crown className="w-5 h-5 text-[#08080C] font-black" />
          </div>
          <div>
            <span className="font-cinzel text-lg font-black text-white tracking-wider block">
              BIRTHDAY STUDIO <span className="text-[#D4AF37]">PRO</span>
            </span>
            <span className="text-xs text-[#A8A8B3] font-montserrat">
              Cinematic Birthday Tribute Video Creation Platform
            </span>
          </div>
        </div>

        <button
          onClick={handleClose}
          className="p-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white transition"
          title="Enter Studio"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-5xl mx-auto py-8 space-y-12 text-center">

        {/* Hero Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F4D58D] text-xs font-mono">
          <Sparkles className="w-4 h-4 text-[#D4AF37] animate-pulse" />
          <span>CELEBRATING {currentPerson.toUpperCase()} • 2-MINUTE CINEMATIC TRIBUTE</span>
        </div>

        {/* Hero Title */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-[#F4D58D] to-[#D4AF37] leading-tight">
            Create A Royal Cinematic Tribute Film
          </h1>
          <p className="text-sm sm:text-base text-[#A8A8B3] font-montserrat leading-relaxed">
            Turn real photographs and heartfelt memories into a 1080p Hollywood-grade cinematic movie with orchestral music, 3D golden invitation, and Gemini AI storytelling.
          </p>
        </div>

        {/* Hero CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={handleStart}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-black text-sm shadow-xl shadow-[#D4AF37]/30 flex items-center gap-2.5 transition active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 font-black" />
            <span>OPEN STUDIO EDITOR</span>
            <ArrowRight className="w-4 h-4 font-black" />
          </button>

          <button
            onClick={handlePreview}
            className="px-6 py-3.5 rounded-2xl bg-[#171720] hover:bg-[#20202c] text-white border border-[#D4AF37]/40 font-cinzel font-bold text-sm flex items-center gap-2 transition hover:shadow-lg hover:shadow-[#D4AF37]/10 cursor-pointer"
          >
            <Play className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            <span>PLAY FULL PREVIEW (2:00)</span>
          </button>
        </div>

        {/* Featured Project Preview Card */}
        <div className="bg-[#111118] border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto shadow-2xl relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
            <div className="w-full sm:w-48 h-48 rounded-2xl overflow-hidden border border-[#D4AF37]/40 shrink-0 relative group">
              <img
                src={currentThumb}
                alt={currentPerson}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2.5">
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  PRELOADED
                </span>
              </div>
            </div>

            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#F4D58D] border border-[#D4AF37]/30 uppercase">
                  Featured Tribute
                </span>
                <span className="text-[10px] text-neutral-400 font-mono">16:9 • 120s • 7 Scenes</span>
              </div>

              <h3 className="font-cinzel text-xl font-bold text-white">
                {currentTitle}
              </h3>

              <p className="text-xs text-[#A8A8B3] font-montserrat leading-relaxed">
                Dedicated to <strong className="text-white">{currentPerson}</strong> ({currentRelation}) featuring real photo preservation, luxury typography, Ken Burns motion, and live Web Audio orchestral synthesizer.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={handleStart}
                  className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#08080C] font-cinzel font-bold text-xs hover:bg-[#F4D58D] transition shadow-md shadow-[#D4AF37]/20"
                >
                  Edit In Studio
                </button>
                <button
                  onClick={handlePreview}
                  className="px-4 py-2 rounded-xl bg-[#171720] border border-neutral-700 text-white font-cinzel font-bold text-xs hover:border-[#D4AF37] transition flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
                  <span>Watch Film</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="pt-6 space-y-6">
          <h2 className="font-cinzel text-2xl font-bold text-white">
            Built-In Professional Features
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
            {featureCards.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#111118]/80 border border-neutral-800 hover:border-[#D4AF37]/40 transition space-y-2.5 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#171720] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-105 transition">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-cinzel text-sm font-bold text-white">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-[#A8A8B3] font-montserrat leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
