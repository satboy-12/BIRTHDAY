import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Sparkles,
  Download,
  Share2,
  Layers,
  Film,
  Crown,
  Heart,
  Flame
} from 'lucide-react';
import { BirthdayProject } from '../../types/studio';
import { audioEngine } from '../../services/audioEngine';
import { drawCanvasFrame, preloadAllProjectMedia } from '../../services/videoRenderingService';

interface FullPreviewPlayerProps {
  project: BirthdayProject;
  onOpenExportModal: () => void;
}

export const FullPreviewPlayer: React.FC<FullPreviewPlayerProps> = ({
  project,
  onOpenExportModal
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [loadedImages, setLoadedImages] = useState<Map<string, HTMLImageElement>>(new Map());
  const [showGoldenParticleOverlay, setShowGoldenParticleOverlay] = useState<boolean>(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const totalDuration = 120; // 120 seconds

  // Preload images
  useEffect(() => {
    let isMounted = true;
    preloadAllProjectMedia(project).then(imgMap => {
      if (isMounted) {
        setLoadedImages(imgMap);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [project]);

  // Main render and playback animation loop
  useEffect(() => {
    let animId: number;

    const renderLoop = (timestamp: number) => {
      if (isPlaying) {
        if (!lastTimeRef.current) lastTimeRef.current = timestamp;
        const delta = (timestamp - lastTimeRef.current) / 1000;
        lastTimeRef.current = timestamp;

        setCurrentTime(prev => {
          const next = prev + delta;
          if (next >= totalDuration) {
            setIsPlaying(false);
            audioEngine.pause();
            return 0;
          }
          return next;
        });
      } else {
        lastTimeRef.current = timestamp;
      }

      // Draw current canvas frame
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          drawCanvasFrame(ctx, canvasRef.current, project, currentTime, loadedImages);
        }
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, currentTime, project, loadedImages]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      audioEngine.pause();
      setIsPlaying(false);
    } else {
      audioEngine.play(currentTime);
      setIsPlaying(true);
    }
  };

  const handleSeek = (newTime: number) => {
    const clamped = Math.max(0, Math.min(totalDuration, newTime));
    setCurrentTime(clamped);
    audioEngine.seek(clamped);
  };

  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    audioEngine.setVolume(nextMute ? 0 : project.music.volume);
  };

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  // Determine current active scene name
  const currentScene = project.scenes.find((s, idx) => {
    let start = 0;
    for (let i = 0; i < idx; i++) start += project.scenes[i].duration;
    const end = start + s.duration;
    return currentTime >= start && currentTime < end;
  }) || project.scenes[0];

  const isFinalScene = currentTime >= 85;
  const headlineLetters = 'HAPPY BIRTHDAY'.split('');

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 space-y-6 animate-fade-in select-none">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-800 pb-6 text-left">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase mb-1">
            <Film className="w-4 h-4" />
            <span>Step 10 • Full Cinematic Film Preview & Export</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-white">
            {project.title || `Happy Birthday ${project.birthdayPerson}`} (1080p 60FPS)
          </h2>
          <p className="text-xs sm:text-sm text-[#A8A8B3] font-montserrat mt-1">
            Watch the complete film with synchronized 3D invitation card, Ken Burns photo sequences, golden particles, and orchestral score.
          </p>
        </div>

        {/* Master Export Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenExportModal}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-black text-xs shadow-xl shadow-[#D4AF37]/30 transition flex items-center gap-2.5"
          >
            <Download className="w-4 h-4" />
            <span>Export & Download 1080p MP4</span>
          </button>
        </div>
      </div>

      {/* Video Viewport Container */}
      <div
        ref={containerRef}
        className="relative bg-black rounded-3xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl group/viewport flex flex-col items-center justify-center aspect-video w-full max-w-5xl mx-auto"
      >
        {/* Main Canvas Frame */}
        <canvas
          ref={canvasRef}
          width={1920}
          height={1080}
          className="w-full h-full object-contain"
        />

        {/* Golden Particle Reveal CSS Keyframe Overlay during Final Climax (85s-105s) */}
        {showGoldenParticleOverlay && currentTime >= 85 && currentTime < 105 && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 sm:p-10 pointer-events-none text-center">
            
            {/* Top Chapter Tag */}
            <div
              className="mb-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#D4AF37]/50 text-[#F4D58D] text-[10px] sm:text-xs font-cinzel tracking-[0.3em] uppercase font-bold animate-ember-letter shadow-lg"
              style={{ animationDelay: '0.1s' }}
            >
              ✦ GRAND FINALE CELEBRATION ✦
            </div>

            {/* Glowing Golden Embers Typography: HAPPY BIRTHDAY */}
            <div className="my-auto py-2 relative flex flex-wrap justify-center items-center gap-x-3 gap-y-1">
              <h1 className="font-cinzel font-black text-3xl sm:text-5xl md:text-6xl tracking-wider uppercase inline-flex flex-wrap justify-center items-center">
                {headlineLetters.map((char, charIdx) => {
                  if (char === ' ') {
                    return <span key={charIdx} className="w-3 sm:w-5 inline-block" />;
                  }

                  const baseDelay = charIdx * 0.085;
                  const sparks = Array.from({ length: 6 }).map((_, sIdx) => {
                    const angle = (sIdx / 6) * Math.PI * 2 + (charIdx * 0.5);
                    const dist = 32 + (sIdx % 3) * 16;
                    return {
                      id: sIdx,
                      dx: Math.cos(angle) * dist,
                      dy: Math.sin(angle) * dist - 15,
                      size: (sIdx % 3) + 2,
                      delay: baseDelay + (sIdx * 0.04),
                      duration: 1.2 + (sIdx % 3) * 0.3
                    };
                  });

                  return (
                    <span key={charIdx} className="relative inline-block">
                      <span
                        className="animate-ember-letter animate-gold-foil-sweep"
                        style={{
                          animationDelay: `${baseDelay}s`,
                          filter: 'drop-shadow(0 0 16px rgba(255, 215, 0, 0.85))'
                        }}
                      >
                        {char}
                      </span>

                      {sparks.map((spark) => (
                        <span
                          key={spark.id}
                          className="animate-ember-spark rounded-full"
                          style={{
                            '--dx': `${spark.dx}px`,
                            '--dy': `${spark.dy}px`,
                            width: `${spark.size}px`,
                            height: `${spark.size}px`,
                            backgroundColor: spark.id % 2 === 0 ? '#ffd700' : '#ff9e00',
                            boxShadow: '0 0 8px #ffd700, 0 0 16px rgba(255, 158, 0, 0.8)',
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

            {/* Recipient Name Staggered Bloom */}
            <div
              className="mt-2 animate-ember-letter"
              style={{ animationDelay: '1.4s' }}
            >
              <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-2xl bg-gradient-to-r from-transparent via-[#ffd700]/20 to-transparent border-y border-[#ffd700]/40 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-[#ffd700] animate-pulse" />
                <span className="font-cinzel text-lg sm:text-2xl font-black text-white tracking-widest uppercase">
                  {project.birthdayPerson.toUpperCase()}
                </span>
                <Sparkles className="w-4 h-4 text-[#ffd700] animate-pulse" />
              </div>
            </div>

            {/* Personal Dedication Message */}
            {project.personalMessage && (
              <p
                className="mt-3 max-w-xl text-xs sm:text-sm font-playfair italic text-[#f4d58d] animate-ember-letter px-4"
                style={{
                  animationDelay: '1.8s',
                  textShadow: '0 0 15px rgba(244, 213, 141, 0.6)'
                }}
              >
                "{project.personalMessage}"
              </p>
            )}

            {/* Glowing Accent Line */}
            <div
              className="mt-4 w-48 h-[1.5px] bg-gradient-to-r from-transparent via-[#ffd700] to-transparent animate-ember-letter shadow-lg shadow-[#ffd700]/50"
              style={{ animationDelay: '2.1s' }}
            />

          </div>
        )}

        {/* Top Overlay Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 opacity-0 group-hover/viewport:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#D4AF37]/40 text-[#F4D58D] text-xs font-cinzel font-bold flex items-center gap-1.5">
            <Crown className="w-3.5 h-3.5" />
            <span>{currentScene ? currentScene.title : 'Cinematic Tribute'}</span>
          </span>
        </div>

        {/* Center Big Play Button (when paused) */}
        {!isPlaying && (
          <button
            onClick={handleTogglePlay}
            className="absolute z-20 w-20 h-20 rounded-full bg-black/60 backdrop-blur-md border-2 border-[#D4AF37] text-[#F4D58D] flex items-center justify-center shadow-2xl hover:scale-110 hover:bg-[#D4AF37] hover:text-black transition duration-300"
          >
            <Play className="w-8 h-8 fill-current ml-1" />
          </button>
        )}

        {/* Bottom Floating Control Bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-4 sm:p-6 opacity-0 group-hover/viewport:opacity-100 transition-opacity duration-300 space-y-3">
          
          {/* Scrubber Bar */}
          <div className="relative group/scrubber cursor-pointer">
            <div 
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = (e.clientX - rect.left) / rect.width;
                handleSeek(ratio * totalDuration);
              }}
              className="h-2 bg-neutral-700/80 rounded-full overflow-hidden relative"
            >
              <div
                className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F4D58D] rounded-full"
                style={{ width: `${(currentTime / totalDuration) * 100}%` }}
              />
            </div>
          </div>

          {/* Controls Row */}
          <div className="flex items-center justify-between text-white text-xs">
            
            {/* Left Controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleTogglePlay}
                className="p-2 rounded-xl bg-[#D4AF37] text-black font-bold hover:brightness-110 transition shadow-md shadow-[#D4AF37]/30"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              </button>

              <button
                onClick={() => handleSeek(0)}
                className="p-2 text-[#A8A8B3] hover:text-white transition"
                title="Replay from start"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={handleToggleMute}
                className="p-2 text-[#A8A8B3] hover:text-white transition"
                title="Mute / Unmute"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <span className="font-mono text-xs text-[#F4D58D]">
                {formatTime(currentTime)} <span className="text-[#A8A8B3]">/ {formatTime(totalDuration)}</span>
              </span>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  handleSeek(85);
                  if (!isPlaying) {
                    audioEngine.play(85);
                    setIsPlaying(true);
                  }
                }}
                className="px-2.5 py-1 rounded-lg bg-[#ffd700]/20 hover:bg-[#ffd700]/30 border border-[#ffd700]/40 text-[#ffd700] text-[10px] font-mono flex items-center gap-1 transition cursor-pointer"
                title="Jump to Grand Finale Golden Particle Climax"
              >
                <Flame className="w-3 h-3 text-[#ff9e00]" />
                <span>Jump to Climax (85s)</span>
              </button>

              <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-neutral-800 text-[10px] font-mono text-emerald-400">
                1080p Ultra HD
              </span>

              <button
                onClick={handleToggleFullscreen}
                className="p-2 text-[#A8A8B3] hover:text-white transition"
                title="Toggle Fullscreen"
              >
                {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Narrative Scene Chapters Quick Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-2">
        {project.scenes.map((scene, idx) => {
          let startSec = 0;
          for (let i = 0; i < idx; i++) startSec += project.scenes[i].duration;
          const isActive = currentTime >= startSec && currentTime < startSec + scene.duration;

          return (
            <button
              key={scene.id}
              onClick={() => handleSeek(startSec)}
              className={`p-2.5 rounded-xl border text-left transition ${
                isActive
                  ? 'bg-[#171720] border-[#D4AF37] ring-1 ring-[#D4AF37] text-white shadow-md'
                  : 'bg-[#111118]/60 border-neutral-800 hover:border-neutral-700 text-[#A8A8B3]'
              }`}
            >
              <span className="text-[9px] font-mono text-[#D4AF37] block">
                Scene {idx + 1} • {startSec}s
              </span>
              <span className="text-[11px] font-cinzel font-bold truncate block text-white mt-0.5">
                {scene.title}
              </span>
            </button>
          );
        })}
      </div>

    </div>
  );
};
