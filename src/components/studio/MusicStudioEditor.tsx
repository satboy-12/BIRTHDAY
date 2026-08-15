import React, { useState, useEffect, useRef } from 'react';
import {
  Music,
  Play,
  Pause,
  Volume2,
  Upload,
  Sparkles,
  Wand2,
  Sliders,
  Check,
  Disc,
  ArrowRight,
  ArrowLeft,
  Radio,
  FileAudio
} from 'lucide-react';
import { BirthdayProject, MusicTrackItem } from '../../types/studio';
import { musicService, PRESET_MUSIC_TRACKS } from '../../services/musicService';
import { audioEngine } from '../../services/audioEngine';

interface MusicStudioEditorProps {
  project: BirthdayProject;
  onUpdateMusic: (music: BirthdayProject['music']) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const MusicStudioEditor: React.FC<MusicStudioEditorProps> = ({
  project,
  onUpdateMusic,
  onNext,
  onPrev
}) => {
  const [isPlayingPreview, setIsPlayingPreview] = useState<boolean>(false);
  const [activeTrackId, setActiveTrackId] = useState<string>(project.music.selectedTrackId);
  const [aiPrompt, setAiPrompt] = useState<string>('Cinematic 7-movement emotional symphony with grand piano, soaring cello, soft chime bells, and celebration fanfare');
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [tracks, setTracks] = useState<MusicTrackItem[]>(PRESET_MUSIC_TRACKS);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeTrack = tracks.find(t => t.id === activeTrackId) || tracks[0];

  const handleTogglePreview = () => {
    if (isPlayingPreview) {
      audioEngine.pause();
      setIsPlayingPreview(false);
    } else {
      audioEngine.play(0);
      setIsPlayingPreview(true);
    }
  };

  const handleSelectTrack = (track: MusicTrackItem) => {
    setActiveTrackId(track.id);
    onUpdateMusic({
      ...project.music,
      selectedTrackId: track.id,
      customAudioUrl: track.audioUrl,
      customAudioName: track.title
    });

    if (track.audioUrl) {
      audioEngine.setCustomAudio(track.audioUrl);
    } else {
      audioEngine.setCustomAudio(null);
    }

    if (isPlayingPreview) {
      audioEngine.play(0);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    onUpdateMusic({
      ...project.music,
      volume: newVol
    });
    audioEngine.setVolume(newVol);
  };

  const handleCustomAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const customTrack: MusicTrackItem = {
      id: `custom-track-${Date.now()}`,
      title: `Uploaded: ${file.name.replace(/\.[^/.]+$/, '')}`,
      category: 'cinematic',
      duration: 120,
      bpm: 80,
      audioUrl: url,
      moodDescription: 'Custom uploaded audio track'
    };

    setTracks([customTrack, ...tracks]);
    handleSelectTrack(customTrack);
  };

  const handleGenerateAIMusic = () => {
    setIsGeneratingAI(true);
    setTimeout(() => {
      const generated = musicService.generateAiMusicTrack(aiPrompt, project.birthdayPerson || 'Keerthi');
      setTracks([generated, ...tracks]);
      handleSelectTrack(generated);
      setIsGeneratingAI(false);
    }, 1200);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 space-y-6 animate-fade-in select-none">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-800 pb-6 text-left">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase mb-1">
            <Music className="w-4 h-4" />
            <span>Step 6 • Cinematic Audio & Music Studio</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-white">
            Live Orchestral Soundtrack Studio
          </h2>
          <p className="text-xs sm:text-sm text-[#A8A8B3] font-montserrat mt-1">
            Procedurally synthesized 7-movement live soundtrack or upload your own audio file. Perfectly synced to every emotional beat.
          </p>
        </div>

        {/* Global Preview Play Button */}
        <div className="flex items-center gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleCustomAudioUpload}
            accept="audio/*"
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-2 rounded-xl bg-[#171720] hover:bg-neutral-800 border border-neutral-700 text-[#A8A8B3] hover:text-white text-xs font-montserrat flex items-center gap-2 transition"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload MP3 / Audio</span>
          </button>

          <button
            onClick={handleTogglePreview}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4D58D] text-[#08080C] font-cinzel font-bold text-xs shadow-md shadow-[#D4AF37]/20 flex items-center gap-2 hover:brightness-110 transition"
          >
            {isPlayingPreview ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isPlayingPreview ? 'Pause Audio' : 'Preview Audio'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Tracks Catalog / Right Audio Mixer & AI Arranger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Music Tracks List */}
        <div className="lg:col-span-7 space-y-3 max-h-[580px] overflow-y-auto pr-1">
          <div className="flex items-center justify-between text-xs text-[#A8A8B3] px-1">
            <span className="font-cinzel font-bold text-[#F4D58D] uppercase tracking-wider">
              Available Soundtracks ({tracks.length})
            </span>
            <span>7-Movement Synchronized</span>
          </div>

          {tracks.map(track => {
            const isSelected = track.id === activeTrackId;
            return (
              <div
                key={track.id}
                onClick={() => handleSelectTrack(track)}
                className={`p-4 rounded-2xl border cursor-pointer transition text-left space-y-2 ${
                  isSelected
                    ? 'bg-[#171720] border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-lg shadow-[#D4AF37]/10'
                    : 'bg-[#111118]/80 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-[#D4AF37] text-black' : 'bg-[#171720] text-[#D4AF37] border border-[#D4AF37]/30'
                    }`}>
                      <Disc className={`w-4 h-4 ${isSelected && isPlayingPreview ? 'animate-spin' : ''}`} />
                    </div>
                    <div>
                      <h4 className="font-cinzel text-xs font-bold text-white uppercase tracking-wider">
                        {track.title}
                      </h4>
                      <span className="text-[10px] text-[#D4AF37] font-mono uppercase">
                        {track.category.replace('_', ' ')} • {track.bpm} BPM
                      </span>
                    </div>
                  </div>

                  {isSelected && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400">
                      ACTIVE SCORE
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#A8A8B3] font-montserrat leading-relaxed">
                  {track.moodDescription}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right: Audio Mixer & AI Score Generator */}
        <div className="lg:col-span-5 space-y-5 text-left">
          
          {/* Active Audio Waveform & Mixer Card */}
          <div className="bg-[#171720] border border-[#D4AF37]/30 rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <span className="text-[10px] font-cinzel text-[#D4AF37] font-bold uppercase tracking-widest block">
                  Active Musical Score
                </span>
                <h3 className="font-cinzel text-sm font-bold text-white truncate max-w-[220px]">
                  {activeTrack.title}
                </h3>
              </div>

              <div className="flex items-center gap-1">
                <Radio className={`w-4 h-4 ${isPlayingPreview ? 'text-emerald-400 animate-pulse' : 'text-neutral-500'}`} />
              </div>
            </div>

            {/* Live Simulated Waveform Visualizer */}
            <div className="h-16 bg-[#0c0c12] rounded-2xl border border-neutral-800 p-2 flex items-center justify-center gap-1 overflow-hidden">
              {Array.from({ length: 36 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1 rounded-full transition-all duration-150 ${
                    isPlayingPreview ? 'bg-[#D4AF37]' : 'bg-neutral-800'
                  }`}
                  style={{
                    height: isPlayingPreview
                      ? `${Math.sin(i * 0.4 + Date.now() * 0.005) * 40 + 50}%`
                      : '15%'
                  }}
                />
              ))}
            </div>

            {/* Volume & Fade Controls */}
            <div className="space-y-3 pt-2">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-cinzel text-[#F4D58D] font-bold uppercase">
                    Master Music Volume ({Math.round(project.music.volume * 100)}%)
                  </span>
                  <Volume2 className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={project.music.volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-[#A8A8B3] font-montserrat">
                  <input
                    type="checkbox"
                    checked={project.music.fadeIn}
                    onChange={(e) => onUpdateMusic({ ...project.music, fadeIn: e.target.checked })}
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                  <span>Fade In (0-3s)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs text-[#A8A8B3] font-montserrat">
                  <input
                    type="checkbox"
                    checked={project.music.fadeOut}
                    onChange={(e) => onUpdateMusic({ ...project.music, fadeOut: e.target.checked })}
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                  <span>Fade Out (115-120s)</span>
                </label>
              </div>
            </div>
          </div>

          {/* AI Score Arranger Box */}
          <div className="bg-[#171720] border border-neutral-800 rounded-3xl p-5 space-y-3 shadow-xl">
            <div className="flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-cinzel text-xs font-bold text-white uppercase tracking-wider">
                AI Music Composer & Mood Prompt
              </span>
            </div>

            <textarea
              rows={3}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Describe the musical journey..."
              className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl p-3 text-xs text-white font-montserrat focus:outline-none resize-none"
            />

            <button
              onClick={handleGenerateAIMusic}
              disabled={isGeneratingAI}
              className="w-full py-2.5 rounded-xl bg-[#111118] hover:bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F4D58D] text-xs font-montserrat font-bold transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{isGeneratingAI ? 'Composing AI Movements...' : 'Compose AI Score'}</span>
            </button>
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
          <span>Back to Timeline</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-bold text-xs shadow-lg shadow-[#D4AF37]/25 transition flex items-center gap-2"
        >
          <span>Continue to Typography & Text FX</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
