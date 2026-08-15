import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize, 
  Sparkles, 
  Heart, 
  Film, 
  Sliders,
  Image as ImageIcon,
  Download,
  Share2,
  Check
} from 'lucide-react';
import { PhotoItem, SceneConfig, VideoSettings } from '../types/video';
import { SCENES } from '../data/defaultData';
import { audioEngine } from '../services/audioEngine';
import { InvitationCard3D } from './InvitationCard3D';
import { CinematicCanvasFX } from './CinematicCanvasFX';

interface CinematicPlayerProps {
  photos: PhotoItem[];
  settings: VideoSettings;
  onOpenPhotoManager: () => void;
  onOpenCustomizer: () => void;
  onOpenExport: () => void;
}

export const CinematicPlayer: React.FC<CinematicPlayerProps> = ({
  photos,
  settings,
  onOpenPhotoManager,
  onOpenCustomizer,
  onOpenExport
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [currentScene, setCurrentScene] = useState<SceneConfig>(SCENES[0]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const duration = settings.totalDuration || 120;

  // Sync scene by current time
  useEffect(() => {
    const matched = SCENES.find(
      (s) => currentTime >= s.startTime && currentTime < s.endTime
    ) || SCENES[SCENES.length - 1];
    setCurrentScene(matched);
  }, [currentTime]);

  // Audio initialization & volume sync
  useEffect(() => {
    audioEngine.setVolume(isMuted ? 0 : settings.volume);
    if (settings.musicTheme === 'custom' && settings.customAudioUrl) {
      audioEngine.setCustomAudio(settings.customAudioUrl);
    } else {
      audioEngine.setCustomAudio(null);
    }
  }, [settings.volume, isMuted, settings.musicTheme, settings.customAudioUrl]);

  // Playback Loop
  const tick = useCallback((now: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = now;
    const delta = (now - lastTimeRef.current) / 1000;
    lastTimeRef.current = now;

    setCurrentTime((prev) => {
      const next = prev + delta;
      if (next >= duration) {
        setIsPlaying(false);
        audioEngine.stop();
        return duration;
      }
      return next;
    });

    animationFrameRef.current = requestAnimationFrame(tick);
  }, [duration]);

  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = performance.now();
      animationFrameRef.current = requestAnimationFrame(tick);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, tick]);

  const handleTogglePlay = () => {
    if (currentTime >= duration) {
      setCurrentTime(0);
      audioEngine.play(0);
      setIsPlaying(true);
      return;
    }

    if (isPlaying) {
      audioEngine.pause();
      setIsPlaying(false);
    } else {
      audioEngine.play(currentTime);
      setIsPlaying(true);
    }
  };

  const handleSeek = (newTime: number) => {
    const clamped = Math.max(0, Math.min(duration, newTime));
    setCurrentTime(clamped);
    audioEngine.seek(clamped);
  };

  const handleJumpToScene = (scene: SceneConfig) => {
    handleSeek(scene.startTime);
    if (!isPlaying) {
      audioEngine.play(scene.startTime);
      setIsPlaying(true);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.code === 'ArrowRight') {
        handleSeek(currentTime + 5);
      } else if (e.code === 'ArrowLeft') {
        handleSeek(currentTime - 5);
      } else if (e.code === 'KeyF') {
        toggleFullscreen();
      } else if (e.code === 'KeyM') {
        setIsMuted(!isMuted);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, currentTime, isMuted]);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // -------------------------------------------------------------
  // Dynamic Photo Selection & Ken Burns computation per scene
  // -------------------------------------------------------------
  const getActivePhotoForCurrentTime = (): { photo: PhotoItem | null; progress: number; opacity: number } => {
    // Scene 1 (0-15s): Envelope only, no photo
    if (currentTime < 15) {
      return { photo: null, progress: 0, opacity: 0 };
    }

    // Scene 2 (15-25s): First photo transition from invitation
    if (currentTime >= 15 && currentTime < 25) {
      const p1 = photos.find(p => p.sceneTarget === 2) || photos[0];
      const prog = (currentTime - 15) / 10;
      // Crossfade in from 18s onwards
      const op = Math.min(1, Math.max(0, (currentTime - 17) / 3));
      return { photo: p1, progress: prog, opacity: op };
    }

    // Scene 3 (25-50s): Memories (Photos 2, 3, 4)
    if (currentTime >= 25 && currentTime < 50) {
      const memPhotos = photos.filter(p => p.sceneTarget === 3);
      const list = memPhotos.length > 0 ? memPhotos : photos.slice(1, 4);
      const sceneTime = currentTime - 25;
      const slotDuration = 25 / Math.max(1, list.length);
      const idx = Math.min(list.length - 1, Math.floor(sceneTime / slotDuration));
      const slotProgress = (sceneTime % slotDuration) / slotDuration;
      
      // Smooth crossfade between photo transitions
      const crossfadeDuration = 0.15;
      let op = 1;
      if (slotProgress < crossfadeDuration) op = slotProgress / crossfadeDuration;
      if (slotProgress > 1 - crossfadeDuration) op = (1 - slotProgress) / crossfadeDuration;

      return { photo: list[idx] || photos[0], progress: slotProgress, opacity: Math.max(0.2, op) };
    }

    // Scene 4 (50-70s): Sister Bond (Photos 5, 6)
    if (currentTime >= 50 && currentTime < 70) {
      const sisterPhotos = photos.filter(p => p.sceneTarget === 4);
      const list = sisterPhotos.length > 0 ? sisterPhotos : photos.slice(4, 6);
      const sceneTime = currentTime - 50;
      const slotDuration = 20 / Math.max(1, list.length);
      const idx = Math.min(list.length - 1, Math.floor(sceneTime / slotDuration));
      const slotProgress = (sceneTime % slotDuration) / slotDuration;
      return { photo: list[idx] || photos[0], progress: slotProgress, opacity: 1 };
    }

    // Scene 5 (70-85s): Emotional Moment (Photo 7)
    if (currentTime >= 70 && currentTime < 85) {
      const emoPhotos = photos.filter(p => p.sceneTarget === 5);
      const p = emoPhotos[0] || photos[6] || photos[0];
      const prog = (currentTime - 70) / 15;
      return { photo: p, progress: prog, opacity: 1 };
    }

    // Scene 6 (85-105s): Celebration (Photo 8 & dynamic beats)
    if (currentTime >= 85 && currentTime < 105) {
      const celebPhotos = photos.filter(p => p.sceneTarget === 6);
      const p = celebPhotos[0] || photos[7] || photos[0];
      const prog = (currentTime - 85) / 20;
      return { photo: p, progress: prog, opacity: 0.9 };
    }

    // Scene 7 (105-120s): Finale / Brother Wish (Photo 9 / Best Photo)
    const finalePhotos = photos.filter(p => p.sceneTarget === 7);
    const p = finalePhotos[0] || photos[photos.length - 1] || photos[0];
    const prog = (currentTime - 105) / 15;
    
    // Slow fade to black in the last 2.5 seconds
    const fadeToBlack = currentTime > 117.5 ? Math.max(0, 1 - (currentTime - 117.5) / 2.5) : 1;
    return { photo: p, progress: prog, opacity: fadeToBlack };
  };

  const activePhotoData = getActivePhotoForCurrentTime();
  const currentPhoto = activePhotoData.photo;
  const photoProgress = activePhotoData.progress;
  const photoOpacity = activePhotoData.opacity;

  // Calculate smooth Ken Burns 2D transform
  const getKenBurnsStyle = () => {
    if (!currentPhoto) return {};
    const kb = currentPhoto.kenBurns || { scaleStart: 1.0, scaleEnd: 1.15, xStart: 0, xEnd: 0, yStart: 0, yEnd: 0 };
    const currentScale = kb.scaleStart + (kb.scaleEnd - kb.scaleStart) * photoProgress;
    const currentX = kb.xStart + (kb.xEnd - kb.xStart) * photoProgress;
    const currentY = kb.yStart + (kb.yEnd - kb.yStart) * photoProgress;

    return {
      transform: `scale(${currentScale}) translate(${currentX}%, ${currentY}%)`,
      transition: 'transform 0.1s linear, opacity 0.6s ease-in-out',
      opacity: photoOpacity
    };
  };

  return (
    <div className="flex flex-col items-center w-full max-w-6xl mx-auto px-2 sm:px-4 py-4 md:py-6 gap-4">
      
      {/* ========================================================================= */}
      {/* TOP BAR / CONTROL ACTIONS                                                 */}
      {/* ========================================================================= */}
      <div className="w-full flex items-center justify-between bg-neutral-900/80 backdrop-blur-md border border-amber-500/20 rounded-2xl px-4 py-3 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-700 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Sparkles className="w-5 h-5 text-neutral-950" />
          </div>
          <div>
            <h2 className="font-cinzel text-sm sm:text-base font-bold text-gold-gradient">
              {settings.recipientName} • Cinematic Tribute
            </h2>
            <p className="text-[11px] text-neutral-400 font-montserrat flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              {currentScene.chapterTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPhotoManager}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-montserrat font-medium rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 transition"
            title="Upload Keerthi's real photos"
          >
            <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Photos ({photos.length})</span>
          </button>

          <button
            onClick={onOpenCustomizer}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-montserrat font-medium rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 transition"
            title="Customize text, names & soundtrack"
          >
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Customize</span>
          </button>

          <button
            onClick={onOpenExport}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-montserrat font-semibold rounded-lg bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-neutral-950 shadow-md shadow-amber-500/20 transition active:scale-95"
            title="Download HD Video File"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export HD Video</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 16:9 CINEMATIC DISPLAY CONTAINER                                          */}
      {/* ========================================================================= */}
      <div 
        ref={containerRef}
        className="relative w-full aspect-[16/9] bg-[#070609] rounded-2xl overflow-hidden shadow-2xl border border-amber-500/30 flex items-center justify-center select-none group"
      >
        {/* Dark Cinematic Vignette Backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900/60 via-[#0a090f] to-[#040306] z-0 pointer-events-none" />

        {/* Dynamic Subtle Film Grain Overlay */}
        {settings.enableFilmGrain && (
          <div className="absolute inset-0 opacity-[0.035] pointer-events-none z-35 mix-blend-screen dark-paper-texture" />
        )}

        {/* ------------------------------------------------------------- */}
        {/* PHOTOGRAPH LAYER (High Resolution & Ken Burns with Zero Distortion) */}
        {/* ------------------------------------------------------------- */}
        {currentPhoto && (
          <div className="absolute inset-0 overflow-hidden z-5 flex items-center justify-center">
            <img 
              src={currentPhoto.url} 
              alt={settings.recipientName}
              className="w-full h-full object-cover origin-center"
              style={getKenBurnsStyle()}
            />
            {/* Cinematic Gradient Vignettes for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/60 pointer-events-none" />
            <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/80 pointer-events-none" />
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* 3D LUXURY INVITATION ENVELOPE (Scene 1 & 2)                  */}
        {/* ------------------------------------------------------------- */}
        <InvitationCard3D currentTime={currentTime} settings={settings} />

        {/* ------------------------------------------------------------- */}
        {/* REAL-TIME CANVAS FX (Particles, Bokeh, Light Leaks, Confetti) */}
        {/* ------------------------------------------------------------- */}
        <CinematicCanvasFX 
          currentTime={currentTime}
          enableParticles={settings.enableGoldenParticles}
          enableBokeh={settings.enableBokeh}
          enableLightLeaks={settings.enableLightLeaks}
          enableConfetti={settings.enableConfetti}
        />

        {/* ------------------------------------------------------------- */}
        {/* SCENE-BY-SCENE CINEMATIC TEXT & TYPOGRAPHY OVERLAYS          */}
        {/* ------------------------------------------------------------- */}
        
        {/* SCENE 2: The Invitation Comes to Life (15 - 25s) */}
        {currentTime >= 15 && currentTime < 25 && (
          <div className="absolute bottom-12 md:bottom-16 left-0 right-0 text-center px-6 z-25 transition-all duration-700 pointer-events-none">
            <p className="font-playfair text-lg md:text-2xl text-amber-100/90 italic drop-shadow-md">
              {currentTime < 20 ? settings.scene2Text1 : settings.scene2Text2}
            </p>
          </div>
        )}

        {/* SCENE 3: Her Beautiful Memories (25 - 50s) */}
        {currentTime >= 25 && currentTime < 50 && (
          <div className="absolute bottom-10 md:bottom-16 left-0 right-0 text-center px-8 z-25 pointer-events-none">
            <div className="inline-block bg-black/40 backdrop-blur-md px-6 py-3 rounded-2xl border border-amber-500/20 shadow-xl">
              <p className="font-playfair text-xl md:text-3xl text-gold-gradient font-semibold tracking-wide drop-shadow-lg">
                {currentTime < 33 
                  ? settings.scene3Text1 
                  : currentTime < 42 
                  ? settings.scene3Text2 
                  : settings.scene3Text3}
              </p>
            </div>
          </div>
        )}

        {/* SCENE 4: The Sister Bond (50 - 70s) */}
        {currentTime >= 50 && currentTime < 70 && (
          <div className="absolute bottom-12 md:bottom-16 left-0 right-0 text-center px-6 z-25 pointer-events-none">
            <div className="max-w-xl mx-auto space-y-2 bg-black/45 backdrop-blur-md p-5 rounded-2xl border border-amber-500/20">
              <p className="font-cinzel text-xs md:text-sm tracking-[0.25em] text-amber-300/80 uppercase font-semibold">
                {settings.scene4Lead}
              </p>
              <h3 className="font-playfair text-2xl md:text-4xl text-white font-bold drop-shadow-lg transition-all duration-500">
                {currentTime < 55 
                  ? settings.scene4Lines[0] 
                  : currentTime < 60 
                  ? settings.scene4Lines[1] 
                  : currentTime < 65 
                  ? settings.scene4Lines[2] 
                  : settings.scene4Lines[3]}
              </h3>
              {currentTime >= 65 && (
                <p className="font-script text-2xl md:text-3xl text-amber-300 pt-1 animate-pulse">
                  {settings.scene4Ending}
                </p>
              )}
            </div>
          </div>
        )}

        {/* SCENE 5: Emotional Memory Moment (70 - 85s) */}
        {currentTime >= 70 && currentTime < 85 && (
          <div className="absolute inset-0 flex items-center justify-center text-center px-8 z-25 pointer-events-none">
            <div className="max-w-2xl bg-black/55 backdrop-blur-lg p-8 md:p-12 rounded-3xl border border-amber-500/30 shadow-2xl transition-all duration-1000">
              {currentTime < 79 ? (
                <p className="font-cormorant text-2xl md:text-4xl italic text-neutral-200 tracking-wider">
                  {currentTime < 73 
                    ? settings.scene5Lines[0] 
                    : currentTime < 76 
                    ? settings.scene5Lines[1] 
                    : settings.scene5Lines[2]}
                </p>
              ) : (
                <div className="space-y-4">
                  <h2 className="font-cinzel text-3xl md:text-6xl font-black text-gold-gradient tracking-[0.15em] drop-shadow-2xl animate-scale">
                    {settings.scene5Dramatics}
                  </h2>
                  <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto" />
                </div>
              )}
            </div>
          </div>
        )}

        {/* SCENE 6: Birthday Celebration (85 - 105s) */}
        {currentTime >= 85 && currentTime < 105 && (
          <div className="absolute inset-0 flex flex-col items-center justify-between py-10 md:py-16 px-6 z-25 pointer-events-none">
            {/* Top Celebration Sparkle Banner */}
            <div className="flex items-center gap-3 bg-amber-950/60 backdrop-blur-md px-5 py-1.5 rounded-full border border-amber-400/30">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              <span className="font-cinzel text-xs md:text-sm tracking-[0.3em] text-amber-200 uppercase font-bold">
                {settings.scene6BirthdayHeader}
              </span>
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            </div>

            {/* Huge Glowing Name */}
            <div className="text-center my-auto space-y-2">
              <h1 className="font-cinzel text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-[0.2em] text-gold-shimmer drop-shadow-2xl">
                {settings.recipientName}
              </h1>
              <p className="font-script text-2xl sm:text-4xl md:text-5xl text-amber-300 drop-shadow-md">
                Queen of the Day
              </p>
            </div>

            {/* Rotating birthday wishes */}
            <div className="bg-black/60 backdrop-blur-md px-6 py-3 rounded-2xl border border-amber-500/30 max-w-xl text-center">
              <p className="font-montserrat text-sm md:text-base font-medium text-amber-100">
                {currentTime < 91 
                  ? settings.scene6Wishes[0] 
                  : currentTime < 98 
                  ? settings.scene6Wishes[1] 
                  : settings.scene6Wishes[2]}
              </p>
            </div>
          </div>
        )}

        {/* SCENE 7: Final Emotional Message (105 - 120s) */}
        {currentTime >= 105 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-25 pointer-events-none">
            <div className="max-w-2xl bg-black/65 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-amber-400/30 shadow-2xl space-y-4">
              {currentTime < 110 ? (
                <>
                  <p className="font-cormorant text-2xl md:text-3xl text-neutral-300 italic">
                    {settings.scene7Lead}
                  </p>
                  <p className="font-playfair text-3xl md:text-5xl font-bold text-gold-gradient">
                    {settings.scene7Quote}
                  </p>
                </>
              ) : currentTime < 115 ? (
                <>
                  <h2 className="font-cinzel text-3xl md:text-5xl font-extrabold text-gold-gradient tracking-wider">
                    {settings.scene7FinalWish}
                  </h2>
                  <div className="flex justify-center gap-4 text-xs md:text-sm font-montserrat text-amber-200/90 tracking-widest uppercase pt-2">
                    {settings.scene7Affirmations.map((aff, i) => (
                      <span key={i} className="flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        {aff}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <p className="font-script text-3xl md:text-4xl text-amber-300">
                    {settings.scene7SignoffLead}
                  </p>
                  <h3 className="font-cinzel text-2xl md:text-4xl font-black tracking-[0.2em] text-white">
                    {settings.scene7SignoffSender}
                  </h3>
                  <div className="flex justify-center pt-2">
                    <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-bounce" />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* CINEMATIC LETTERBOX BARS (Top & Bottom Widescreen Mattes)     */}
        {/* ------------------------------------------------------------- */}
        <div className="absolute top-0 left-0 right-0 h-4 md:h-6 bg-black z-30 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-4 md:h-6 bg-black z-30 pointer-events-none" />

        {/* Play Overlay Button on first launch / paused */}
        {!isPlaying && currentTime === 0 && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40 flex flex-col items-center justify-center gap-4">
            <button
              onClick={handleTogglePlay}
              className="group/btn relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 p-[2px] shadow-2xl shadow-amber-500/40 hover:scale-110 active:scale-95 transition-all duration-300"
            >
              <div className="w-full h-full rounded-full bg-neutral-950/80 backdrop-blur-md flex items-center justify-center text-amber-400 group-hover/btn:text-amber-300 group-hover/btn:bg-neutral-900/60 transition">
                <Play className="w-8 h-8 md:w-10 md:h-10 ml-1 fill-current" />
              </div>
            </button>
            <div className="text-center space-y-1">
              <p className="font-cinzel text-lg md:text-xl font-bold text-gold-gradient tracking-widest uppercase">
                A Special Tribute for Keerthi
              </p>
              <p className="font-montserrat text-xs text-neutral-400">
                Click Play to begin the 16:9 cinematic experience with soundtrack
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* SCRUBBER TIMELINE WITH SCENE CUES                                         */}
      {/* ========================================================================= */}
      <div className="w-full bg-neutral-900/90 border border-neutral-800 rounded-2xl p-4 shadow-xl space-y-3">
        
        {/* Scrubber track */}
        <div className="relative w-full flex items-center">
          <input
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={currentTime}
            onChange={(e) => handleSeek(parseFloat(e.target.value))}
            className="w-full h-2.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500 z-10"
          />

          {/* Scene cue dividers on timeline */}
          <div className="absolute inset-0 flex pointer-events-none">
            {SCENES.map((s) => {
              const leftPercent = (s.startTime / duration) * 100;
              return (
                <div
                  key={s.id}
                  className="absolute top-0 bottom-0 border-l border-amber-500/40"
                  style={{ left: `${leftPercent}%` }}
                />
              );
            })}
          </div>
        </div>

        {/* Playback Controls & Scene Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          
          {/* Left: Play/Pause/Replay/Time */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleTogglePlay}
              className="w-10 h-10 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 flex items-center justify-center font-bold shadow-md shadow-amber-500/20 transition active:scale-95"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 ml-0.5 fill-current" />}
            </button>

            <button
              onClick={() => handleSeek(0)}
              className="w-9 h-9 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 flex items-center justify-center transition"
              title="Restart from beginning"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <div className="font-montserrat text-xs font-semibold text-neutral-300 tracking-wider">
              <span className="text-amber-400">{formatTime(currentTime)}</span>
              <span className="text-neutral-500"> / </span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Center: Quick Scene Jump Pills */}
          <div className="hidden lg:flex items-center gap-1.5 bg-neutral-950/70 p-1 rounded-xl border border-neutral-800">
            {SCENES.map((scene) => {
              const isActive = currentTime >= scene.startTime && currentTime < scene.endTime;
              return (
                <button
                  key={scene.id}
                  onClick={() => handleJumpToScene(scene)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-montserrat font-medium transition ${
                    isActive 
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                      : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
                  }`}
                  title={`${scene.name} (${formatTime(scene.startTime)} - ${formatTime(scene.endTime)})`}
                >
                  S{scene.id}
                </button>
              );
            })}
          </div>

          {/* Right: Audio / Fullscreen / Share */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="w-9 h-9 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 flex items-center justify-center transition"
              title={isMuted ? 'Unmute score' : 'Mute score'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
            </button>

            <button
              onClick={handleShare}
              className="w-9 h-9 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 flex items-center justify-center transition"
              title="Copy video link"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button
              onClick={toggleFullscreen}
              className="w-9 h-9 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 flex items-center justify-center transition"
              title="Fullscreen"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* SCENE STORYBOARD THUMBNAILS & CHAPTER GUIDE                               */}
      {/* ========================================================================= */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {SCENES.map((scene) => {
          const isCurrent = currentTime >= scene.startTime && currentTime < scene.endTime;
          return (
            <button
              key={scene.id}
              onClick={() => handleJumpToScene(scene)}
              className={`p-3 rounded-xl text-left border transition-all flex flex-col justify-between h-24 ${
                isCurrent
                  ? 'bg-neutral-900 border-amber-400 shadow-lg shadow-amber-500/10 ring-1 ring-amber-400/50'
                  : 'bg-neutral-950/60 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/60'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className={`text-[10px] font-montserrat font-bold uppercase tracking-wider ${
                  isCurrent ? 'text-amber-400' : 'text-neutral-500'
                }`}>
                  Scene 0{scene.id}
                </span>
                <span className="text-[10px] font-mono text-neutral-500">
                  {formatTime(scene.startTime)}
                </span>
              </div>
              <p className={`text-xs font-cinzel font-semibold line-clamp-2 ${
                isCurrent ? 'text-white' : 'text-neutral-300'
              }`}>
                {scene.name}
              </p>
              <div className="w-full bg-neutral-800 h-1 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${isCurrent ? 'bg-amber-400' : 'bg-neutral-700'}`}
                  style={{
                    width: currentTime >= scene.endTime 
                      ? '100%' 
                      : currentTime >= scene.startTime 
                      ? `${((currentTime - scene.startTime) / (scene.endTime - scene.startTime)) * 100}%` 
                      : '0%'
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

    </div>
  );
};
