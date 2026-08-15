import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  alpha: number;
  alphaSpeed: number;
  color: string;
  isConfetti?: boolean;
  angle?: number;
  angularSpeed?: number;
}

interface Bokeh {
  x: number;
  y: number;
  radius: number;
  speedX: number;
  speedY: number;
  alpha: number;
  color: string;
}

interface CinematicCanvasFXProps {
  currentTime: number;
  enableParticles?: boolean;
  enableBokeh?: boolean;
  enableLightLeaks?: boolean;
  enableConfetti?: boolean;
  onCanvasRef?: (canvas: HTMLCanvasElement | null) => void;
}

export const CinematicCanvasFX: React.FC<CinematicCanvasFXProps> = ({
  currentTime,
  enableParticles = true,
  enableBokeh = true,
  enableLightLeaks = true,
  enableConfetti = true,
  onCanvasRef
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const bokehRef = useRef<Bokeh[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  // Scene detection
  const isCelebration = currentTime >= 85 && currentTime <= 105;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (onCanvasRef) {
      onCanvasRef(canvas);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 1920;
      canvas.height = canvas.parentElement?.clientHeight || 1080;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize golden dust particles
    const particleCount = 75;
    const particles: Particle[] = [];
    const colors = ['#ffe89c', '#d4af37', '#ffffff', '#fadb7f', '#ffd15c'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.8,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: -Math.random() * 0.6 - 0.2, // gentle upward drift
        alpha: Math.random() * 0.7 + 0.2,
        alphaSpeed: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    particlesRef.current = particles;

    // Initialize Bokeh circles
    const bokehList: Bokeh[] = [];
    const bokehColors = ['rgba(212, 175, 55, 0.08)', 'rgba(255, 235, 160, 0.06)', 'rgba(255, 180, 80, 0.05)'];
    for (let i = 0; i < 18; i++) {
      bokehList.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 60 + 30,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.12 + 0.04,
        color: bokehColors[Math.floor(Math.random() * bokehColors.length)]
      });
    }
    bokehRef.current = bokehList;

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Render Bokeh orbs
      if (enableBokeh) {
        bokehRef.current.forEach((b) => {
          b.x += b.speedX;
          b.y += b.speedY;

          if (b.x < -b.radius) b.x = canvas.width + b.radius;
          if (b.x > canvas.width + b.radius) b.x = -b.radius;
          if (b.y < -b.radius) b.y = canvas.height + b.radius;
          if (b.y > canvas.height + b.radius) b.y = -b.radius;

          const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
          grad.addColorStop(0, b.color);
          grad.addColorStop(1, 'rgba(0,0,0,0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 2. Render Light Leaks across corners
      if (enableLightLeaks) {
        const timeSec = now * 0.001;
        const leakIntensity = 0.12 + Math.sin(timeSec * 0.5) * 0.05;
        
        // Top right amber glow
        const gradTR = ctx.createRadialGradient(
          canvas.width * 0.9, 0, 0,
          canvas.width * 0.9, 0, canvas.width * 0.6
        );
        gradTR.addColorStop(0, `rgba(255, 200, 100, ${leakIntensity})`);
        gradTR.addColorStop(0.5, `rgba(212, 175, 55, ${leakIntensity * 0.4})`);
        gradTR.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradTR;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Bottom left soft warm tint
        const gradBL = ctx.createRadialGradient(
          0, canvas.height, 0,
          0, canvas.height, canvas.height * 0.5
        );
        gradBL.addColorStop(0, `rgba(255, 180, 120, ${leakIntensity * 0.8})`);
        gradBL.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradBL;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // 3. Render Golden particles
      if (enableParticles) {
        particlesRef.current.forEach((p) => {
          p.x += p.speedX;
          p.y += p.speedY;
          p.alpha += p.alphaSpeed;

          if (p.alpha > 0.85 || p.alpha < 0.15) {
            p.alphaSpeed = -p.alphaSpeed;
          }

          // Reset wrapping
          if (p.y < -10) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
          }
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;

          // Draw shimmering particle
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
          ctx.fillStyle = p.color;
          ctx.shadowColor = '#ffd700';
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      // 4. Celebration Confetti (Scene 6)
      if (enableConfetti && isCelebration) {
        const confettiCount = 35;
        for (let i = 0; i < confettiCount; i++) {
          const cx = (Math.sin(now * 0.001 + i * 2) * 0.5 + 0.5) * canvas.width;
          const cy = ((now * 0.15 + i * 40) % (canvas.height + 100)) - 50;
          const angle = now * 0.003 + i;
          
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle);
          ctx.fillStyle = i % 2 === 0 ? '#d4af37' : '#fff3be';
          ctx.globalAlpha = 0.55;
          ctx.fillRect(-4, -2, 8, 4);
          ctx.restore();
        }
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [enableParticles, enableBokeh, enableLightLeaks, enableConfetti, isCelebration, onCanvasRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-30 w-full h-full"
    />
  );
};
