import React, { useState } from 'react';
import {
  Download,
  Film,
  Sparkles,
  CheckCircle2,
  Sliders,
  AlertCircle,
  X,
  Share2,
  Copy,
  Check,
  Play
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BirthdayProject, ExportConfig, ExportProgress } from '../../types/studio';
import { renderProjectToVideoBlob } from '../../services/videoRenderingService';

interface ExportModalProps {
  project: BirthdayProject;
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  project,
  isOpen,
  onClose
}) => {
  const [config, setConfig] = useState<ExportConfig>({
    resolution: '1080p',
    fps: 30,
    quality: 'high',
    format: 'mp4',
    aspectRatio: '16:9'
  });

  const [isRendering, setIsRendering] = useState<boolean>(false);
  const [progress, setProgress] = useState<ExportProgress>({
    percentage: 0,
    currentScene: 1,
    totalScenes: project.scenes.length,
    stage: 'idle'
  });
  const [renderedBlobUrl, setRenderedBlobUrl] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleStartRender = async () => {
    setIsRendering(true);
    setRenderedBlobUrl(null);

    try {
      const blob = await renderProjectToVideoBlob(project, config, (prog) => {
        setProgress(prog);
      });

      const url = URL.createObjectURL(blob);
      setRenderedBlobUrl(url);

      // Trigger celebratory golden confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#F4D58D', '#FFE5A3', '#FFFFFF', '#E63946']
      });
    } catch (err) {
      console.error('Render error:', err);
    } finally {
      setIsRendering(false);
    }
  };

  const handleDownloadFile = () => {
    if (!renderedBlobUrl) return;
    const a = document.createElement('a');
    a.href = renderedBlobUrl;
    a.download = `${project.birthdayPerson || 'Keerthi'}_Cinematic_Birthday_Tribute.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 select-none animate-fade-in">
      <div className="bg-[#171720] border border-[#D4AF37]/50 rounded-3xl p-6 sm:p-8 max-w-xl w-full space-y-6 shadow-2xl relative text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-neutral-800 text-neutral-400 hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase">
            <Film className="w-4 h-4" />
            <span>Master Video Export Center</span>
          </div>
          <h2 className="font-cinzel text-xl sm:text-2xl font-black text-white">
            Export Cinematic Film (120s)
          </h2>
          <p className="text-xs text-[#A8A8B3] font-montserrat">
            Render your custom film with synchronized audio, 3D invitation card, Ken Burns photos, and golden particles.
          </p>
        </div>

        {/* Configuration Options (when not rendering or completed) */}
        {!isRendering && !renderedBlobUrl && (
          <div className="space-y-4">
            
            {/* Resolution selection */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                Resolution & Clarity
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: '1080p', label: '1080p Full HD', desc: 'Crisp & Fast' },
                  { id: '4k', label: '4K Cinema', desc: 'Ultra Luxury' },
                  { id: '720p', label: '720p HD', desc: 'Compact' }
                ].map(res => (
                  <button
                    key={res.id}
                    onClick={() => setConfig({ ...config, resolution: res.id as any })}
                    className={`p-2.5 rounded-xl border text-center transition ${
                      config.resolution === res.id
                        ? 'bg-[#111118] border-[#D4AF37] text-white ring-1 ring-[#D4AF37]'
                        : 'bg-[#111118]/50 border-neutral-800 text-[#A8A8B3] hover:text-white'
                    }`}
                  >
                    <span className="font-cinzel text-xs font-bold block">{res.label}</span>
                    <span className="text-[9px] text-[#A8A8B3] block">{res.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Frame Rate */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                Frame Rate (FPS)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 30, label: '30 FPS', desc: 'Standard Video' },
                  { id: 60, label: '60 FPS', desc: 'Ultra Smooth' },
                  { id: 24, label: '24 FPS', desc: 'Cinematic Film' }
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setConfig({ ...config, fps: f.id as any })}
                    className={`p-2.5 rounded-xl border text-center transition ${
                      config.fps === f.id
                        ? 'bg-[#111118] border-[#D4AF37] text-white ring-1 ring-[#D4AF37]'
                        : 'bg-[#111118]/50 border-neutral-800 text-[#A8A8B3] hover:text-white'
                    }`}
                  >
                    <span className="font-cinzel text-xs font-bold block">{f.label}</span>
                    <span className="text-[9px] text-[#A8A8B3] block">{f.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quality bitrate */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                Bitrate & Quality Profile
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'high', label: 'High Bitrate (25 Mbps)' },
                  { id: 'lossless', label: 'Master (50 Mbps)' },
                  { id: 'medium', label: 'Balanced (12 Mbps)' }
                ].map(q => (
                  <button
                    key={q.id}
                    onClick={() => setConfig({ ...config, quality: q.id as any })}
                    className={`p-2 rounded-xl border text-center text-xs transition ${
                      config.quality === q.id
                        ? 'bg-[#111118] border-[#D4AF37] text-white ring-1 ring-[#D4AF37]'
                        : 'bg-[#111118]/50 border-neutral-800 text-[#A8A8B3] hover:text-white'
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Start Export Button */}
            <div className="pt-3">
              <button
                onClick={handleStartRender}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-black text-sm shadow-xl shadow-[#D4AF37]/30 transition flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Start Video Rendering</span>
              </button>
            </div>

          </div>
        )}

        {/* Rendering Progress View */}
        {isRendering && (
          <div className="space-y-5 py-4 text-center">
            <div className="w-16 h-16 rounded-full bg-[#111118] border-2 border-[#D4AF37] flex items-center justify-center mx-auto shadow-lg shadow-[#D4AF37]/20 animate-spin">
              <Sparkles className="w-8 h-8 text-[#D4AF37]" />
            </div>

            <div className="space-y-1">
              <h3 className="font-cinzel text-lg font-bold text-white uppercase">
                Rendering Cinematic Film...
              </h3>
              <p className="text-xs text-[#A8A8B3] font-montserrat">
                Stage: {progress.stage.replace('_', ' ').toUpperCase()} • Scene {progress.currentScene} / {progress.totalScenes}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="h-3 bg-neutral-800 rounded-full overflow-hidden p-0.5 border border-neutral-700">
                <div
                  className="h-full bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] rounded-full transition-all duration-300"
                  style={{ width: `${progress.percentage}%` }}
                />
              </div>
              <span className="font-mono text-sm font-bold text-[#F4D58D]">
                {progress.percentage}% Completed
              </span>
            </div>
          </div>
        )}

        {/* Render Complete View */}
        {renderedBlobUrl && !isRendering && (
          <div className="space-y-5 py-2 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border-2 border-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>

            <div className="space-y-1">
              <h3 className="font-cinzel text-xl font-black text-white">
                Film Render Completed! ✨
              </h3>
              <p className="text-xs text-[#A8A8B3] font-montserrat">
                Your cinematic birthday video tribute for {project.birthdayPerson || 'Keerthi'} is ready for download.
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleDownloadFile}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-black text-sm shadow-xl shadow-[#D4AF37]/30 transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download MP4 File Now</span>
              </button>

              <button
                onClick={handleCopyShareLink}
                className="w-full py-2.5 rounded-xl bg-[#111118] hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-montserrat font-medium flex items-center justify-center gap-2 transition"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedLink ? 'Link Copied to Clipboard!' : 'Copy Web Studio Link'}</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
