import { BirthdayProject, ExportConfig, ExportProgress, ExportSettings } from '../types/studio';
import { audioEngine } from './audioEngine';
import { drawRoyalSilkGoldTypography } from './silkAnimationService';

export interface RenderProgress {
  stage: string;
  percent: number;
  currentSecond: number;
  totalSeconds: number;
}

/**
 * Preload all images for smooth canvas rendering and video export
 */
export async function preloadAllProjectMedia(project: BirthdayProject): Promise<Map<string, HTMLImageElement>> {
  const loadedImages = new Map<string, HTMLImageElement>();
  
  await Promise.all(
    project.media.map((item) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          loadedImages.set(item.id, img);
          resolve();
        };
        img.onerror = () => {
          resolve();
        };
        img.src = item.url;
      });
    })
  );

  return loadedImages;
}

/**
 * Draw frame to canvas during live preview or video recording
 */
export function drawCanvasFrame(
  ctx: CanvasRenderingContext2D,
  canvasOrWidth: HTMLCanvasElement | number,
  projectOrHeight: BirthdayProject | number,
  timeOrTime: number,
  imagesOrProject?: Map<string, HTMLImageElement> | BirthdayProject,
  maybeImages?: Map<string, HTMLImageElement>
) {
  let w: number;
  let h: number;
  let time: number;
  let project: BirthdayProject;
  let images: Map<string, HTMLImageElement>;

  if (typeof canvasOrWidth === 'object' && canvasOrWidth !== null && 'width' in canvasOrWidth) {
    w = canvasOrWidth.width;
    h = canvasOrWidth.height;
    project = projectOrHeight as BirthdayProject;
    time = timeOrTime;
    images = (imagesOrProject as Map<string, HTMLImageElement>) || new Map();
  } else {
    w = canvasOrWidth as number;
    h = projectOrHeight as number;
    time = timeOrTime;
    project = imagesOrProject as BirthdayProject;
    images = maybeImages || new Map();
  }

  // 1. Atmospheric Gradient
  const grad = ctx.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, Math.max(w, h));
  grad.addColorStop(0, '#1a1424');
  grad.addColorStop(0.6, '#0f0c18');
  grad.addColorStop(1, '#050508');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // 2. Scene Rendering
  // Scene 1: 0 - 15s (Invitation Card)
  if (time < 15) {
    const alpha = Math.min(1, time / 2);
    ctx.save();
    ctx.globalAlpha = alpha;

    // Golden border
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = Math.max(2, Math.floor(w * 0.003));
    ctx.strokeRect(w * 0.15, h * 0.15, w * 0.7, h * 0.7);

    ctx.fillStyle = '#F4D58D';
    ctx.textAlign = 'center';
    ctx.font = `bold ${Math.floor(w * 0.02)}px Cinzel, Georgia, serif`;
    ctx.fillText(project.invitation.title1 || 'YOU ARE CORDIALLY INVITED', w / 2, h * 0.3);

    ctx.font = `italic ${Math.floor(w * 0.016)}px Playfair Display, serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(project.invitation.title2 || 'To Celebrate', w / 2, h * 0.38);

    ctx.font = `900 ${Math.floor(w * 0.048)}px Cinzel, Georgia, serif`;
    ctx.fillStyle = project.invitation.fontColor || '#D4AF37';
    ctx.fillText(project.birthdayPerson.toUpperCase(), w / 2, h * 0.52);

    ctx.font = `bold ${Math.floor(w * 0.016)}px Montserrat, sans-serif`;
    ctx.fillStyle = '#F4D58D';
    ctx.fillText(project.invitation.subtitle || 'ON HER SPECIAL DAY', w / 2, h * 0.62);

    ctx.font = `${Math.floor(w * 0.014)}px Montserrat, sans-serif`;
    ctx.fillStyle = '#A8A8B3';
    ctx.fillText(project.invitation.tagline || 'Love • Laughter • Memories • Happiness', w / 2, h * 0.72);
    ctx.restore();
  }
  // Scene 2 - 7: Photographs with Ken Burns
  else {
    const activeMediaIdx = Math.floor(((time - 15) / 105) * project.media.length) % project.media.length;
    const mediaItem = project.media[activeMediaIdx] || project.media[0];
    const img = mediaItem ? images.get(mediaItem.id) : null;

    if (img && img.complete) {
      ctx.save();
      const localProgress = ((time - 15) % (105 / project.media.length)) / (105 / project.media.length);
      const scale = 1.0 + localProgress * 0.12;
      
      ctx.translate(w / 2, h / 2);
      ctx.scale(scale, scale);
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();
    }

    // Vignette
    if (project.effects.enableVignette) {
      const vigGrad = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.7);
      vigGrad.addColorStop(0, 'rgba(0,0,0,0)');
      vigGrad.addColorStop(1, 'rgba(0,0,0,0.75)');
      ctx.fillStyle = vigGrad;
      ctx.fillRect(0, 0, w, h);
    }

    // Text Overlay
    if (time >= 85 && time < 105) {
      // Climax: 3D Royal Silk & Gold Filigree Reveal (Exact video animation style)
      ctx.save();
      const climaxLocalTime = time - 85;
      const isPortrait = h > w;
      drawRoyalSilkGoldTypography(ctx, w, h, climaxLocalTime, {
        headlineText: 'HAPPY BIRTHDAY',
        dedicationText: 'YOU ALWAYS KEEP SMILING',
        recipientName: project.birthdayPerson.toUpperCase(),
        silkColor: 'sapphire_blue',
        layout: isPortrait ? 'vertical_cinematic' : 'horizontal_grand',
        enableFiligree: true,
        enableLightSweep: true,
        enableDiamondDust: true
      });
      ctx.restore();
    } else if (time >= 105) {
      // Finale
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = `italic 700 ${Math.floor(w * 0.03)}px Playfair Display, serif`;
      ctx.fillStyle = '#F4D58D';
      ctx.fillText("This isn't just a birthday... It's a celebration of YOU.", w / 2, h * 0.45);

      ctx.font = `bold ${Math.floor(w * 0.02)}px Montserrat, sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(`With lots of love ❤️ — ${project.senderName}`, w / 2, h * 0.58);
      ctx.restore();
    } else if (mediaItem && mediaItem.caption) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.floor(w * 0.024)}px Playfair Display, serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 10;
      ctx.fillText(mediaItem.caption, w / 2, h * 0.82);

      if (mediaItem.subtitle) {
        ctx.font = `${Math.floor(w * 0.016)}px Montserrat, sans-serif`;
        ctx.fillStyle = '#F4D58D';
        ctx.fillText(mediaItem.subtitle, w / 2, h * 0.88);
      }
      ctx.restore();
    }
  }

  // 3. Floating Golden Dust Particles & Transition FX
  if (project.effects.enableGoldenParticles) {
    ctx.save();
    ctx.fillStyle = 'rgba(244, 213, 141, 0.45)';
    for (let i = 0; i < 25; i++) {
      const px = (Math.sin(time * 0.5 + i * 2) * 0.5 + 0.5) * w;
      const py = ((time * 20 + i * 40) % h);
      const rad = (i % 3) + 1.5;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 4. Scene Transition In-Effects (First 1.5s of each scene)
  let accumulatedSceneTime = 0;
  for (let i = 0; i < project.scenes.length; i++) {
    const scene = project.scenes[i];
    const sceneStart = accumulatedSceneTime;
    const sceneEnd = sceneStart + (scene.duration || 15);
    accumulatedSceneTime = sceneEnd;

    if (time >= sceneStart && time < sceneStart + 1.5) {
      const transProgress = (time - sceneStart) / 1.5; // 0 to 1
      const transAlpha = Math.sin(transProgress * Math.PI) * 0.7;

      ctx.save();
      if (scene.transitionIn === 'golden_particle') {
        ctx.fillStyle = `rgba(212, 175, 55, ${transAlpha * 0.5})`;
        ctx.fillRect(0, 0, w, h);
        // Golden burst sparks
        for (let p = 0; p < 18; p++) {
          const sparkX = w / 2 + Math.cos(p * 0.35 + transProgress * 4) * (w * 0.4 * transProgress);
          const sparkY = h / 2 + Math.sin(p * 0.35 + transProgress * 4) * (h * 0.4 * transProgress);
          const rad = (1 - transProgress) * 6 + 2;
          ctx.beginPath();
          ctx.arc(sparkX, sparkY, rad, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 235, 150, ${transAlpha})`;
          ctx.fill();
        }
      } else if (scene.transitionIn === 'light_leak') {
        const grad = ctx.createLinearGradient(0, 0, w * transProgress, h);
        grad.addColorStop(0, `rgba(255, 200, 100, ${transAlpha * 0.7})`);
        grad.addColorStop(0.5, `rgba(255, 140, 50, ${transAlpha * 0.3})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      } else if (scene.transitionIn === 'film_burn') {
        const grad = ctx.createRadialGradient(w * 0.8, h * 0.2, 10, w * 0.8, h * 0.2, w * 0.8);
        grad.addColorStop(0, `rgba(255, 120, 30, ${transAlpha * 0.8})`);
        grad.addColorStop(0.6, `rgba(200, 60, 10, ${transAlpha * 0.4})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.restore();
      break;
    }
  }
}

/**
 * High quality video rendering to Blob
 */
export async function renderProjectToVideoBlob(
  project: BirthdayProject,
  config: ExportConfig,
  onProgress: (progress: ExportProgress) => void
): Promise<Blob> {
  const width = config.resolution === '4k' ? 3840 : config.resolution === '720p' ? 1280 : 1920;
  const height = config.resolution === '4k' ? 2160 : config.resolution === '720p' ? 720 : 1080;

  onProgress({
    percentage: 5,
    currentScene: 1,
    totalScenes: project.scenes.length,
    stage: 'initializing'
  });

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context not available');

  onProgress({
    percentage: 15,
    currentScene: 1,
    totalScenes: project.scenes.length,
    stage: 'loading_media'
  });

  const loadedImages = await preloadAllProjectMedia(project);

  onProgress({
    percentage: 25,
    currentScene: 1,
    totalScenes: project.scenes.length,
    stage: 'building_tracks'
  });

  const canvasStream = canvas.captureStream(config.fps);
  const audioDest = audioEngine.getMediaStreamDestination();
  
  const tracks = [...canvasStream.getVideoTracks()];
  if (audioDest && audioDest.stream.getAudioTracks().length > 0) {
    tracks.push(...audioDest.stream.getAudioTracks());
  }

  const combinedStream = new MediaStream(tracks);
  const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : MediaRecorder.isTypeSupported('video/webm')
    ? 'video/webm'
    : 'video/mp4';

  const recordedChunks: Blob[] = [];
  const recorder = new MediaRecorder(combinedStream, {
    mimeType,
    videoBitsPerSecond: config.quality === 'lossless' ? 15000000 : config.quality === 'high' ? 8000000 : 4000000
  });

  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) recordedChunks.push(e.data);
  };

  recorder.start(100);
  audioEngine.play(0);

  const totalDuration = 120;
  const fps = config.fps;
  const totalFrames = totalDuration * fps;

  return new Promise<Blob>((resolve) => {
    let frameIndex = 0;
    const stepInterval = 1000 / fps;

    const renderInterval = setInterval(() => {
      const currentSec = frameIndex / fps;
      const progressPercent = 30 + Math.floor((currentSec / totalDuration) * 65);
      const sceneNum = Math.min(project.scenes.length, Math.floor((currentSec / totalDuration) * project.scenes.length) + 1);

      onProgress({
        percentage: Math.min(98, progressPercent),
        currentScene: sceneNum,
        totalScenes: project.scenes.length,
        stage: 'rendering_scenes'
      });

      drawCanvasFrame(ctx, width, height, currentSec, project, loadedImages);
      frameIndex++;

      if (currentSec >= totalDuration || frameIndex >= totalFrames) {
        clearInterval(renderInterval);
        audioEngine.pause();

        onProgress({
          percentage: 99,
          currentScene: project.scenes.length,
          totalScenes: project.scenes.length,
          stage: 'finalizing'
        });

        recorder.onstop = () => {
          const finalBlob = new Blob(recordedChunks, { type: mimeType });
          onProgress({
            percentage: 100,
            currentScene: project.scenes.length,
            totalScenes: project.scenes.length,
            stage: 'completed'
          });
          resolve(finalBlob);
        };

        recorder.stop();
      }
    }, stepInterval);
  });
}

export const videoRenderingService = {
  renderProjectVideo: async (
    project: BirthdayProject,
    settings: ExportSettings,
    onProgress: (progress: RenderProgress) => void
  ): Promise<Blob> => {
    const config: ExportConfig = {
      resolution: settings.resolution as any,
      fps: settings.frameRate,
      quality: settings.quality as any,
      format: 'mp4',
      aspectRatio: settings.aspectRatio as any
    };

    return renderProjectToVideoBlob(project, config, (prog) => {
      onProgress({
        stage: prog.stage,
        percent: prog.percentage,
        currentSecond: Math.floor((prog.percentage / 100) * 120),
        totalSeconds: 120
      });
    });
  }
};
