import React, { useState, useRef } from 'react';
import { 
  X, 
  Download, 
  Film, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Play,
  Share2,
  HardDrive
} from 'lucide-react';
import { PhotoItem, VideoSettings } from '../types/video';
import { SCENES } from '../data/defaultData';
import { audioEngine } from '../services/audioEngine';

interface VideoExporterProps {
  isOpen: boolean;
  onClose: () => void;
  photos: PhotoItem[];
  settings: VideoSettings;
}

export const VideoExporter: React.FC<VideoExporterProps> = ({
  isOpen,
  onClose,
  photos,
  settings
}) => {
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [renderedBlobUrl, setRenderedBlobUrl] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportQuality, setExportQuality] = useState<'1080p' | '720p'>('1080p');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  if (!isOpen) return null;

  const handleStartExport = async () => {
    try {
      setIsRecording(true);
      setProgress(0);
      setRenderedBlobUrl(null);
      setExportError(null);
      recordedChunksRef.current = [];

      const width = exportQuality === '1080p' ? 1920 : 1280;
      const height = exportQuality === '1080p' ? 1080 : 720;

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvasRef.current = canvas;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Could not create Canvas 2D context');

      // Preload images into memory
      const loadedImages: HTMLImageElement[] = await Promise.all(
        photos.map((p) => {
          return new Promise<HTMLImageElement>((resolve) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = () => resolve(img);
            img.src = p.url;
          });
        })
      );

      // Setup audio capture stream
      const audioDest = audioEngine.getMediaStreamDestination();
      const canvasStream = canvas.captureStream(30);

      const combinedTracks: MediaStreamTrack[] = [
        ...canvasStream.getVideoTracks()
      ];

      if (audioDest && audioDest.stream.getAudioTracks().length > 0) {
        combinedTracks.push(audioDest.stream.getAudioTracks()[0]);
      }

      const combinedStream = new MediaStream(combinedTracks);

      let mimeType = 'video/webm;codecs=vp9,opus';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm';
      }
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = '';
      }

      const recorder = new MediaRecorder(combinedStream, mimeType ? { mimeType } : undefined);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          recordedChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const finalBlob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(finalBlob);
        setRenderedBlobUrl(url);
        setIsRecording(false);
        setProgress(100);
      };

      recorder.start(100);
      audioEngine.play(0);

      const totalDuration = settings.totalDuration || 120;
      const startTime = performance.now();

      // Render Loop
      const renderFrame = () => {
        const elapsed = (performance.now() - startTime) / 1000;
        const currentProgress = Math.min(100, Math.round((elapsed / totalDuration) * 100));
        setProgress(currentProgress);

        // Clear canvas
        ctx.fillStyle = '#070609';
        ctx.fillRect(0, 0, width, height);

        // Find active scene & photo
        const activeScene = SCENES.find((s) => elapsed >= s.startTime && elapsed < s.endTime) || SCENES[SCENES.length - 1];

        // Draw visual background & photos
        if (elapsed < 15) {
          // Scene 1: Invitation Envelope
          ctx.fillStyle = '#0c0a10';
          ctx.fillRect(0, 0, width, height);
          
          // Glowing border
          ctx.strokeStyle = '#d4af37';
          ctx.lineWidth = 4;
          ctx.strokeRect(width * 0.15, height * 0.15, width * 0.7, height * 0.7);

          // Embossed text
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 36px serif';
          ctx.textAlign = 'center';
          ctx.fillText(settings.invitationGreeting, width / 2, height * 0.32);

          ctx.fillStyle = '#ffd700';
          ctx.font = 'italic 44px serif';
          ctx.fillText(settings.invitationToCelebrate, width / 2, height * 0.42);

          ctx.fillStyle = '#fdfbf7';
          ctx.font = '900 84px serif';
          ctx.fillText(settings.recipientName, width / 2, height * 0.58);

          ctx.fillStyle = '#e2e8f0';
          ctx.font = '28px sans-serif';
          ctx.fillText(settings.invitationDateText, width / 2, height * 0.70);

          ctx.font = 'italic 26px serif';
          ctx.fillStyle = '#ffd700';
          ctx.fillText(settings.invitationTagline, width / 2, height * 0.78);
        } else {
          // Photo Scenes
          const photoIndex = Math.min(loadedImages.length - 1, Math.floor(((elapsed - 15) / (totalDuration - 15)) * loadedImages.length));
          const img = loadedImages[photoIndex];
          if (img && img.complete && img.naturalWidth > 0) {
            // Draw image with smooth zoom
            const scale = 1.0 + ((elapsed % 10) / 10) * 0.08;
            ctx.save();
            ctx.translate(width / 2, height / 2);
            ctx.scale(scale, scale);
            ctx.drawImage(img, -width / 2, -height / 2, width, height);
            ctx.restore();

            // Dark vignette
            const grad = ctx.createRadialGradient(width / 2, height / 2, height * 0.3, width / 2, height / 2, width * 0.7);
            grad.addColorStop(0, 'rgba(0,0,0,0.1)');
            grad.addColorStop(1, 'rgba(0,0,0,0.85)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
          }

          // Scene 6: Birthday reveal text
          if (elapsed >= 85 && elapsed < 105) {
            ctx.fillStyle = '#ffd700';
            ctx.font = '900 96px serif';
            ctx.textAlign = 'center';
            ctx.fillText(settings.recipientName, width / 2, height * 0.5);

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 42px serif';
            ctx.fillText('HAPPY BIRTHDAY', width / 2, height * 0.35);
          }
          // Scene 7: Sign-off
          else if (elapsed >= 105) {
            ctx.fillStyle = '#ffffff';
            ctx.font = 'italic 48px serif';
            ctx.textAlign = 'center';
            ctx.fillText(settings.scene7Lead, width / 2, height * 0.42);

            ctx.fillStyle = '#ffd700';
            ctx.font = 'bold 64px serif';
            ctx.fillText(`HAPPY BIRTHDAY, ${settings.recipientName} ❤️`, width / 2, height * 0.54);

            ctx.font = '32px sans-serif';
            ctx.fillStyle = '#ffffff';
            ctx.fillText(`With lots of love • ${settings.senderTitle}`, width / 2, height * 0.68);
          }
        }

        // Draw golden dust motes
        for (let i = 0; i < 30; i++) {
          const px = (Math.sin(elapsed + i) * 0.5 + 0.5) * width;
          const py = ((elapsed * 50 + i * 80) % height);
          ctx.fillStyle = 'rgba(255, 215, 0, 0.6)';
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Letterbox bars
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, width, height * 0.05);
        ctx.fillRect(0, height * 0.95, width, height * 0.05);

        if (elapsed < totalDuration && recorder.state === 'recording') {
          requestAnimationFrame(renderFrame);
        } else {
          if (recorder.state === 'recording') {
            recorder.stop();
            audioEngine.stop();
          }
        }
      };

      requestAnimationFrame(renderFrame);

    } catch (err: any) {
      setExportError(err.message || 'Failed to export video');
      setIsRecording(false);
      audioEngine.stop();
    }
  };

  const handleDownloadFile = () => {
    if (!renderedBlobUrl) return;
    const a = document.createElement('a');
    a.href = renderedBlobUrl;
    a.download = `Keerthi_Cinematic_Birthday_Tribute_${exportQuality}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-cinzel text-lg font-bold text-white">
                Export Cinematic Film
              </h2>
              <p className="text-xs text-neutral-400 font-montserrat">
                Render and download the 16:9 HD video file with full soundtrack & visual effects
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            disabled={isRecording}
            className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 flex items-center justify-center transition disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {exportError && (
            <div className="p-4 rounded-xl bg-red-950/50 border border-red-500/30 flex items-center gap-3 text-red-300 text-xs">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{exportError}</span>
            </div>
          )}

          {!renderedBlobUrl ? (
            <div className="space-y-5">
              
              {/* Settings Card */}
              <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-2">
                    Resolution Quality
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setExportQuality('1080p')}
                      disabled={isRecording}
                      className={`p-3 rounded-xl border text-left transition ${
                        exportQuality === '1080p'
                          ? 'border-amber-400 bg-amber-500/10 text-white'
                          : 'border-neutral-800 bg-neutral-900 text-neutral-400'
                      }`}
                    >
                      <p className="font-cinzel text-xs font-bold text-amber-400">1080p Full HD</p>
                      <p className="text-[11px] text-neutral-500">1920 × 1080 • Crystal Cinematic</p>
                    </button>

                    <button
                      onClick={() => setExportQuality('720p')}
                      disabled={isRecording}
                      className={`p-3 rounded-xl border text-left transition ${
                        exportQuality === '720p'
                          ? 'border-amber-400 bg-amber-500/10 text-white'
                          : 'border-neutral-800 bg-neutral-900 text-neutral-400'
                      }`}
                    >
                      <p className="font-cinzel text-xs font-bold text-amber-400">720p HD</p>
                      <p className="text-[11px] text-neutral-500">1280 × 720 • Fast Render</p>
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400 font-montserrat">
                  <span>Aspect Ratio: 16:9 Widescreen</span>
                  <span>Duration: ~{settings.totalDuration} seconds</span>
                </div>
              </div>

              {/* Recording status progress */}
              {isRecording ? (
                <div className="bg-neutral-950 p-6 rounded-2xl border border-amber-500/30 text-center space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <Loader2 className="w-6 h-6 text-amber-400 animate-spin" />
                    <span className="font-cinzel text-base font-bold text-gold-gradient">
                      Rendering Film: {progress}%
                    </span>
                  </div>

                  <div className="w-full bg-neutral-800 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <p className="text-xs text-neutral-400 font-montserrat">
                    Capturing frames, golden particles & synchronizing procedural soundtrack...
                  </p>
                </div>
              ) : (
                <button
                  onClick={handleStartExport}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-neutral-950 font-cinzel font-bold text-sm shadow-xl shadow-amber-500/25 transition active:scale-98 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Start HD Video Render</span>
                </button>
              )}

            </div>
          ) : (
            /* Render Complete Preview & Download */
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-center gap-3 text-emerald-300 text-xs">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Your cinematic birthday film for Keerthi has been successfully rendered!</span>
              </div>

              {/* Video Player Preview */}
              <div className="aspect-[16/9] bg-black rounded-2xl overflow-hidden border border-amber-500/30">
                <video
                  src={renderedBlobUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleDownloadFile}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-neutral-950 font-cinzel font-bold text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  <span>Save Video File (.webm / .mp4)</span>
                </button>

                <button
                  onClick={() => {
                    setRenderedBlobUrl(null);
                    setProgress(0);
                  }}
                  className="px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-montserrat font-semibold transition"
                >
                  Render Again
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-950/80 flex items-center justify-between text-xs text-neutral-500">
          <span>Compatible with WhatsApp, Instagram, TV, and YouTube</span>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-white transition"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
