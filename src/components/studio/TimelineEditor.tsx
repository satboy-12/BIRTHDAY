import React, { useState, useEffect, useRef } from 'react';
import {
  Layers,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Plus,
  Trash2,
  Scissors,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Type,
  Music,
  Film,
  Mic,
  ArrowRight,
  ArrowLeft,
  Clock
} from 'lucide-react';
import { BirthdayProject, TimelineClip } from '../../types/studio';
import { audioEngine } from '../../services/audioEngine';

interface TimelineEditorProps {
  project: BirthdayProject;
  onUpdateTimeline: (clips: TimelineClip[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const TimelineEditor: React.FC<TimelineEditorProps> = ({
  project,
  onUpdateTimeline,
  onNext,
  onPrev
}) => {
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1.0); // 1.0 = 100%
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);
  const [mutedTracks, setMutedTracks] = useState<{ [track: string]: boolean }>({});
  
  const totalDuration = 120; // 120s
  const timelineRef = useRef<HTMLDivElement>(null);

  // Synchronize playback with requestAnimationFrame or interval
  useEffect(() => {
    let timer: number;
    if (isPlaying) {
      const startTime = Date.now() - (currentTime * 1000);
      timer = window.setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        if (elapsed >= totalDuration) {
          setCurrentTime(0);
          setIsPlaying(false);
          audioEngine.pause();
        } else {
          setCurrentTime(elapsed);
        }
      }, 50);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      audioEngine.pause();
      setIsPlaying(false);
    } else {
      audioEngine.play(currentTime);
      setIsPlaying(true);
    }
  };

  const handleSeek = (time: number) => {
    const clamped = Math.max(0, Math.min(totalDuration, time));
    setCurrentTime(clamped);
    audioEngine.seek(clamped);
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = clickX / rect.width;
    handleSeek(ratio * totalDuration);
  };

  const toggleMuteTrack = (trackName: string) => {
    setMutedTracks(prev => ({
      ...prev,
      [trackName]: !prev[trackName]
    }));
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    const ms = Math.floor((secs % 1) * 10);
    return `${mins}:${s < 10 ? '0' : ''}${s}.${ms}`;
  };

  // Group clips by trackType
  const trackGroups = [
    { id: 'video_photo', label: '1. Video / Photos', icon: Film, color: '#D4AF37' },
    { id: 'text', label: '2. Text Typography', icon: Type, color: '#FB8500' },
    { id: 'music', label: '3. AI Music Score', icon: Music, color: '#4361EE' },
    { id: 'effects', label: '4. Visual Effects & Particles', icon: Sparkles, color: '#9B5DE5' },
    { id: 'voiceover', label: '5. AI Voice Narration', icon: Mic, color: '#00F5D4' }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 space-y-6 animate-fade-in select-none">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-800 pb-6 text-left">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase mb-1">
            <Layers className="w-4 h-4" />
            <span>Step 5 • Professional Multi-Track NLE Timeline</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-white">
            Multi-Track Film Timeline (120s)
          </h2>
          <p className="text-xs sm:text-sm text-[#A8A8B3] font-montserrat mt-1">
            Precision synchronized timeline layers. Preview camera transitions, audio swells, text reveals, and effects in real-time.
          </p>
        </div>

        {/* Master Playback & Time Display */}
        <div className="flex items-center gap-3 bg-[#111118] border border-neutral-800 rounded-2xl p-2 px-4 shadow-lg">
          <button
            onClick={() => handleSeek(0)}
            className="p-2 rounded-xl hover:bg-neutral-800 text-[#A8A8B3] hover:text-white transition"
            title="Rewind to start"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handleTogglePlay}
            className="p-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4D58D] text-[#08080C] font-bold shadow-md shadow-[#D4AF37]/20 hover:scale-105 transition"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
          </button>

          <div className="text-left font-mono">
            <span className="text-sm font-bold text-white block">
              {formatTime(currentTime)}
            </span>
            <span className="text-[10px] text-[#A8A8B3] block">
              / {formatTime(totalDuration)}
            </span>
          </div>
        </div>
      </div>

      {/* Timeline Controls Toolbar */}
      <div className="flex items-center justify-between bg-[#171720] border border-neutral-800 rounded-2xl p-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-[#F4D58D] font-cinzel font-bold uppercase tracking-wider text-[11px]">
            Timeline Zoom:
          </span>
          <button
            onClick={() => setZoomLevel(Math.max(0.5, zoomLevel - 0.25))}
            className="p-1.5 rounded-lg bg-[#111118] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-xs text-white">{Math.round(zoomLevel * 100)}%</span>
          <button
            onClick={() => setZoomLevel(Math.min(2.0, zoomLevel + 0.25))}
            className="p-1.5 rounded-lg bg-[#111118] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-4 text-[#A8A8B3] text-[11px]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
            <span>Photo Track</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4361EE]" />
            <span>Music Track</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FB8500]" />
            <span>Text FX</span>
          </span>
        </div>
      </div>

      {/* Multi-Track Canvas Viewport */}
      <div className="bg-[#0c0c12] border border-neutral-800 rounded-3xl p-4 space-y-3 shadow-2xl overflow-x-auto">
        
        {/* Time ruler bar */}
        <div className="relative h-7 border-b border-neutral-800 flex items-center text-[10px] font-mono text-[#A8A8B3] pl-40">
          <div className="absolute left-40 right-0 h-full flex justify-between items-center pr-2">
            {[0, 15, 30, 45, 60, 75, 90, 105, 120].map(sec => (
              <div key={sec} className="flex flex-col items-center">
                <span className="text-[9px] text-[#D4AF37]">{sec}s</span>
                <span className="h-2 w-[1px] bg-neutral-700" />
              </div>
            ))}
          </div>
        </div>

        {/* Tracks List */}
        <div 
          ref={timelineRef}
          onClick={handleTimelineClick}
          className="relative space-y-2 cursor-pointer select-none"
          style={{ minWidth: `${zoomLevel * 800}px` }}
        >
          {/* Vertical Playhead Cursor */}
          <div
            className="absolute top-0 bottom-0 z-30 pointer-events-none transition-all duration-75 flex flex-col items-center"
            style={{
              left: `calc(10rem + ${(currentTime / totalDuration) * 100} * (100% - 10rem) / 100)`
            }}
          >
            <div className="w-3.5 h-3.5 bg-[#D4AF37] rotate-45 -mt-1 shadow-lg shadow-[#D4AF37]/50" />
            <div className="w-[2px] h-full bg-[#D4AF37] shadow-md shadow-[#D4AF37]" />
          </div>

          {/* Track 1: Video / Photos */}
          <div className="flex items-center gap-2 h-12">
            <div className="w-36 shrink-0 flex items-center justify-between px-3 py-2 bg-[#171720] rounded-xl border border-neutral-800 text-xs">
              <span className="font-cinzel text-white font-bold truncate flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Photos</span>
              </span>
              <button 
                onClick={(e) => { e.stopPropagation(); toggleMuteTrack('video_photo'); }}
                className="text-neutral-500 hover:text-white"
              >
                {mutedTracks['video_photo'] ? <VolumeX className="w-3 h-3 text-red-400" /> : <Volume2 className="w-3 h-3" />}
              </button>
            </div>

            <div className="flex-1 h-full bg-[#111118] rounded-xl border border-neutral-800 relative overflow-hidden flex">
              {project.timelineClips
                .filter(c => c.trackType === 'video_photo')
                .map(clip => {
                  const widthPercent = (clip.duration / totalDuration) * 100;
                  const leftPercent = (clip.startTime / totalDuration) * 100;
                  return (
                    <div
                      key={clip.id}
                      onClick={(e) => { e.stopPropagation(); setSelectedClipId(clip.id); }}
                      className="absolute top-1 bottom-1 rounded-lg border border-[#D4AF37]/50 px-2 flex items-center justify-between text-[11px] font-montserrat truncate text-white shadow-sm transition hover:brightness-125"
                      style={{
                        left: `${leftPercent}%`,
                        width: `${widthPercent}%`,
                        backgroundColor: `${clip.color || '#D4AF37'}33`
                      }}
                    >
                      <span className="truncate font-semibold">{clip.title}</span>
                      <span className="text-[9px] font-mono text-[#F4D58D] shrink-0 ml-1">{clip.duration}s</span>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Track 2: Text Typography */}
          <div className="flex items-center gap-2 h-10">
            <div className="w-36 shrink-0 flex items-center justify-between px-3 py-2 bg-[#171720] rounded-xl border border-neutral-800 text-xs">
              <span className="font-cinzel text-white font-bold truncate flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-[#FB8500]" />
                <span>Text FX</span>
              </span>
            </div>

            <div className="flex-1 h-full bg-[#111118] rounded-xl border border-neutral-800 relative overflow-hidden">
              {project.timelineClips
                .filter(c => c.trackType === 'text')
                .map(clip => {
                  const widthPercent = (clip.duration / totalDuration) * 100;
                  const leftPercent = (clip.startTime / totalDuration) * 100;
                  return (
                    <div
                      key={clip.id}
                      className="absolute top-1 bottom-1 rounded-lg border border-[#FB8500]/60 px-2 flex items-center text-[10px] font-montserrat truncate text-[#F4D58D]"
                      style={{
                        left: `${leftPercent}%`,
                        width: `${widthPercent}%`,
                        backgroundColor: 'rgba(251, 133, 0, 0.25)'
                      }}
                    >
                      <span className="truncate">{clip.title}</span>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Track 3: AI Music Score */}
          <div className="flex items-center gap-2 h-12">
            <div className="w-36 shrink-0 flex items-center justify-between px-3 py-2 bg-[#171720] rounded-xl border border-neutral-800 text-xs">
              <span className="font-cinzel text-white font-bold truncate flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-[#4361EE]" />
                <span>Music Score</span>
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); toggleMuteTrack('music'); }}
                className="text-neutral-500 hover:text-white"
              >
                {mutedTracks['music'] ? <VolumeX className="w-3 h-3 text-red-400" /> : <Volume2 className="w-3 h-3" />}
              </button>
            </div>

            <div className="flex-1 h-full bg-[#111118] rounded-xl border border-neutral-800 relative overflow-hidden">
              <div
                className="absolute inset-y-1 left-0 right-0 rounded-lg border border-[#4361EE]/60 px-3 flex items-center justify-between text-xs text-white"
                style={{ backgroundColor: 'rgba(67, 97, 238, 0.2)' }}
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-montserrat font-medium truncate text-[11px]">
                    7-Movement Orchestral Score (Piano, Strings, Chimes & Brass)
                  </span>
                </div>
                <span className="text-[10px] font-mono text-cyan-300 shrink-0">120s • 78 BPM</span>
              </div>
            </div>
          </div>

          {/* Track 4: Effects & Golden Dust */}
          <div className="flex items-center gap-2 h-10">
            <div className="w-36 shrink-0 flex items-center justify-between px-3 py-2 bg-[#171720] rounded-xl border border-neutral-800 text-xs">
              <span className="font-cinzel text-white font-bold truncate flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#9B5DE5]" />
                <span>Golden FX</span>
              </span>
            </div>

            <div className="flex-1 h-full bg-[#111118] rounded-xl border border-neutral-800 relative overflow-hidden">
              <div
                className="absolute inset-y-1 left-0 right-0 rounded-lg border border-[#9B5DE5]/50 px-3 flex items-center text-[10px] text-purple-200"
                style={{ backgroundColor: 'rgba(155, 93, 229, 0.18)' }}
              >
                <span>Atmospheric Golden Particles • Soft Bokeh • Dreamy Glow • Film Vignette</span>
              </div>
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
          <span>Back to Storyboard</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-bold text-xs shadow-lg shadow-[#D4AF37]/25 transition flex items-center gap-2"
        >
          <span>Continue to Music Studio</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
