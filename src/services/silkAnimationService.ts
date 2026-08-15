/**
 * Silk Ribbon Wave & 3D Gold Filigree Reveal Animation Engine
 * Recreates the luxury 3D satin silk ribbon reveal with 3D embossed gold typography,
 * baroque filigree crown flourishes, secondary message ("YOU ALWAYS KEEP SMILING"),
 * specular glints, and floating diamond/gold bokeh dust.
 */

export interface SilkAnimationOptions {
  silkColor?: 'sapphire_blue' | 'emerald_green' | 'crimson_ruby' | 'imperial_gold' | 'midnight_purple';
  headlineText?: string;
  subtitleText?: string;
  dedicationText?: string;
  recipientName?: string;
  layout?: 'vertical_cinematic' | 'horizontal_grand';
  enableFiligree?: boolean;
  enableLightSweep?: boolean;
  enableDiamondDust?: boolean;
  silkIntensity?: number;
}

export const SILK_COLOR_PRESETS = {
  sapphire_blue: {
    name: 'Sapphire Royal Blue',
    primary: '#0077b6',
    secondary: '#00b4d8',
    dark: '#03045e',
    light: '#caf0f8',
    highlight: '#ffffff',
    glow: 'rgba(0, 180, 216, 0.6)'
  },
  emerald_green: {
    name: 'Imperial Emerald',
    primary: '#05668d',
    secondary: '#028090',
    dark: '#00281b',
    light: '#a3f7bf',
    highlight: '#ffffff',
    glow: 'rgba(2, 128, 144, 0.6)'
  },
  crimson_ruby: {
    name: 'Crimson Velvet',
    primary: '#9d0208',
    secondary: '#dc2f02',
    dark: '#370617',
    light: '#ffba08',
    highlight: '#ffffff',
    glow: 'rgba(220, 47, 2, 0.6)'
  },
  imperial_gold: {
    name: 'Champagne Gold Silk',
    primary: '#d4af37',
    secondary: '#f4d58d',
    dark: '#5c4505',
    light: '#fff9e6',
    highlight: '#ffffff',
    glow: 'rgba(244, 213, 141, 0.6)'
  },
  midnight_purple: {
    name: 'Midnight Royalty',
    primary: '#5a189a',
    secondary: '#7b2cbf',
    dark: '#240046',
    light: '#e0aaff',
    highlight: '#ffffff',
    glow: 'rgba(123, 44, 191, 0.6)'
  }
};

/**
 * Draws the baroque golden floral filigree ornament above/below text
 */
export function drawBaroqueFiligree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  isFlipped: boolean = false
) {
  ctx.save();
  ctx.translate(x, y);
  if (isFlipped) ctx.scale(1, -1);
  ctx.scale(scale, scale);

  // Gold gradient for filigree
  const goldGrad = ctx.createLinearGradient(-100, -20, 100, 20);
  goldGrad.addColorStop(0, '#f9e79f');
  goldGrad.addColorStop(0.3, '#d4af37');
  goldGrad.addColorStop(0.6, '#ffd700');
  goldGrad.addColorStop(1, '#aa7c11');

  ctx.fillStyle = goldGrad;
  ctx.strokeStyle = '#fff2a8';
  ctx.lineWidth = 1.5;
  ctx.shadowColor = 'rgba(212, 175, 55, 0.6)';
  ctx.shadowBlur = 12;

  // Center crest crown / diamond
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(8, -6);
  ctx.lineTo(0, 4);
  ctx.lineTo(-8, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Center flower / rosette
  ctx.beginPath();
  ctx.arc(0, -6, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // Left ornate acanthus leaf swirl
  ctx.beginPath();
  ctx.moveTo(-10, -6);
  ctx.bezierCurveTo(-25, -22, -60, -15, -75, -2);
  ctx.bezierCurveTo(-90, 10, -110, 0, -125, -12);
  ctx.bezierCurveTo(-112, 16, -78, 18, -55, 6);
  ctx.bezierCurveTo(-40, -2, -25, 4, -10, -3);
  ctx.closePath();
  ctx.fillStyle = goldGrad;
  ctx.fill();

  // Right ornate acanthus leaf swirl (symmetric)
  ctx.beginPath();
  ctx.moveTo(10, -6);
  ctx.bezierCurveTo(25, -22, 60, -15, 75, -2);
  ctx.bezierCurveTo(90, 10, 110, 0, 125, -12);
  ctx.bezierCurveTo(112, 16, 78, 18, 55, 6);
  ctx.bezierCurveTo(40, -2, 25, 4, 10, -3);
  ctx.closePath();
  ctx.fill();

  // Tiny golden buds
  [-85, -45, 45, 85].forEach((bx) => {
    ctx.beginPath();
    ctx.arc(bx, -4, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff4cc';
    ctx.fill();
  });

  ctx.restore();
}

/**
 * Draws the 3D satin silk ribbon wave sweeping dynamically across the screen
 */
export function drawSilkRibbonWave(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  colorPresetKey: keyof typeof SILK_COLOR_PRESETS = 'sapphire_blue'
) {
  const preset = SILK_COLOR_PRESETS[colorPresetKey] || SILK_COLOR_PRESETS.sapphire_blue;

  // Wave phase over animation cycle (0.0s to 5.0s loop/sequence)
  const animTime = (timeSec % 7.0);

  // Sweep displacement: moves across the screen from top-right to bottom-left then curls
  const sweepProgress = Math.min(1.0, animTime / 3.8);
  const exitProgress = animTime > 4.2 ? (animTime - 4.2) / 2.8 : 0;

  // When fully revealed, keep a subtle ambient waving silk aura on the corner or fading out
  const globalAlpha = animTime < 4.5 ? 1.0 : Math.max(0, 1.0 - (animTime - 4.5) / 1.5);
  if (globalAlpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = globalAlpha;

  // Ribbon ribbon wave 1 (Main heavy satin fold)
  const ribbonStartX = w * (1.2 - sweepProgress * 1.5);
  const ribbonStartY = -h * 0.2 + sweepProgress * h * 0.4;
  const ribbonEndX = w * (-0.3 + sweepProgress * 0.2);
  const ribbonEndY = h * (1.2 + sweepProgress * 0.1);

  // Build fluid 3D ribbon path with sinusoidal curvature
  const pointsTop: { x: number; y: number }[] = [];
  const pointsBottom: { x: number; y: number }[] = [];
  const steps = 40;

  const ribbonWidth = Math.max(80, w * 0.28);
  const waveFreq = 2.8;
  const waveSpeed = animTime * 3.2;

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // Linear interpolation from start to end
    const baseX = ribbonStartX + (ribbonEndX - ribbonStartX) * t;
    const baseY = ribbonStartY + (ribbonEndY - ribbonStartY) * t;

    // Organic harmonic wave offsets
    const wave1 = Math.sin(t * Math.PI * waveFreq - waveSpeed) * (w * 0.12);
    const wave2 = Math.cos(t * Math.PI * 4.0 - waveSpeed * 1.2) * (w * 0.05);
    const totalWave = wave1 + wave2;

    // Normal vector perpendicular to ribbon trajectory
    const angle = Math.atan2(ribbonEndY - ribbonStartY, ribbonEndX - ribbonStartX) + Math.PI / 2;
    const nx = Math.cos(angle);
    const ny = Math.sin(angle);

    const halfW = (ribbonWidth * (0.8 + 0.4 * Math.sin(t * Math.PI))) / 2;

    pointsTop.push({
      x: baseX + nx * (halfW + totalWave),
      y: baseY + ny * (halfW + totalWave)
    });

    pointsBottom.push({
      x: baseX - nx * (halfW - totalWave),
      y: baseY - ny * (halfW - totalWave)
    });
  }

  // Draw Ribbon Dark Underside (Depth Shadow)
  ctx.beginPath();
  ctx.moveTo(pointsTop[0].x - 10, pointsTop[0].y + 15);
  for (let i = 1; i <= steps; i++) {
    ctx.lineTo(pointsTop[i].x - 10, pointsTop[i].y + 15);
  }
  for (let i = steps; i >= 0; i--) {
    ctx.lineTo(pointsBottom[i].x - 10, pointsBottom[i].y + 15);
  }
  ctx.closePath();
  ctx.fillStyle = preset.dark;
  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = 30;
  ctx.fill();

  // Draw Ribbon Face with Rich Satin Gradient
  ctx.beginPath();
  ctx.moveTo(pointsTop[0].x, pointsTop[0].y);
  for (let i = 1; i <= steps; i++) {
    ctx.lineTo(pointsTop[i].x, pointsTop[i].y);
  }
  for (let i = steps; i >= 0; i--) {
    ctx.lineTo(pointsBottom[i].x, pointsBottom[i].y);
  }
  ctx.closePath();

  // Diagonal satin luster gradient
  const satinGrad = ctx.createLinearGradient(
    pointsTop[10]?.x || 0,
    pointsTop[10]?.y || 0,
    pointsBottom[30]?.x || w,
    pointsBottom[30]?.y || h
  );
  satinGrad.addColorStop(0, preset.dark);
  satinGrad.addColorStop(0.2, preset.primary);
  satinGrad.addColorStop(0.45, preset.light); // silk specular sheen
  satinGrad.addColorStop(0.65, preset.secondary);
  satinGrad.addColorStop(0.9, preset.primary);
  satinGrad.addColorStop(1, preset.dark);

  ctx.fillStyle = satinGrad;
  ctx.shadowColor = preset.glow;
  ctx.shadowBlur = 25;
  ctx.fill();

  // Draw Glowing Silk Rim / Specular Fold Line
  ctx.beginPath();
  ctx.moveTo(pointsTop[0].x, pointsTop[0].y);
  for (let i = 1; i <= steps; i++) {
    ctx.lineTo(pointsTop[i].x, pointsTop[i].y);
  }
  ctx.strokeStyle = preset.light;
  ctx.lineWidth = Math.max(2, w * 0.004);
  ctx.stroke();

  // Secondary Trailing Ribbon Flutter
  const subStartX = ribbonStartX + w * 0.15;
  const subStartY = ribbonStartY - h * 0.1;
  ctx.beginPath();
  ctx.moveTo(subStartX, subStartY);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const sx = subStartX + (ribbonEndX - subStartX) * t + Math.sin(t * 8 - waveSpeed * 1.5) * (w * 0.06);
    const sy = subStartY + (ribbonEndY - subStartY) * t + Math.cos(t * 6 - waveSpeed * 1.5) * (h * 0.04);
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.strokeStyle = preset.secondary;
  ctx.lineWidth = Math.max(3, w * 0.012);
  ctx.stroke();

  // Sparkling diamond dust trails along ribbon edge
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 20; i++) {
    const pIdx = Math.floor((i / 20) * steps);
    const pt = pointsTop[pIdx];
    if (pt) {
      const pAlpha = (Math.sin(animTime * 6 + i * 1.5) * 0.5 + 0.5);
      ctx.save();
      ctx.globalAlpha = globalAlpha * pAlpha;
      ctx.beginPath();
      ctx.arc(pt.x + (i % 5) * 4, pt.y + ((i * 7) % 20) - 10, (i % 3) + 1.2, 0, Math.PI * 2);
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();
}

/**
 * Draws the 3D Gold Extruded Typography with Metallic Bevel, Filigree, and Side Dedication
 */
export function drawRoyalSilkGoldTypography(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  options: SilkAnimationOptions = {}
) {
  const {
    headlineText = 'HAPPY BIRTHDAY',
    dedicationText = 'YOU ALWAYS KEEP SMILING',
    recipientName = 'KEERTHI',
    layout = 'vertical_cinematic',
    enableFiligree = true,
    enableLightSweep = true,
    enableDiamondDust = true,
    silkColor = 'sapphire_blue'
  } = options;

  const animTime = (timeSec % 7.0);

  // Text entrance reveal: starts in 3D depth, then emerges fully aligned as silk sweeps
  const revealProgress = Math.min(1.0, animTime / 2.2);
  const easeOutBack = (x: number): number => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  const scale = 0.92 + easeOutBack(revealProgress) * 0.08;
  const textAlpha = Math.min(1.0, animTime / 0.8);

  ctx.save();
  ctx.globalAlpha = textAlpha;

  // Center coordinate
  const cx = w / 2;
  const cy = h / 2;

  // Background atmospheric cosmic radial gradient
  const bgGrad = ctx.createRadialGradient(cx, cy, w * 0.1, cx, cy, Math.max(w, h) * 0.85);
  bgGrad.addColorStop(0, '#15131e');
  bgGrad.addColorStop(0.5, '#0b0a11');
  bgGrad.addColorStop(1, '#030305');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // 1. Floating Gold Particles & Diamond Dust
  if (enableDiamondDust) {
    ctx.save();
    for (let i = 0; i < 35; i++) {
      const px = (Math.sin(timeSec * 0.4 + i * 3) * 0.5 + 0.5) * w;
      const py = ((timeSec * 25 + i * 50) % h);
      const pSize = (i % 3) + 1.2;
      const pTwinkle = Math.sin(timeSec * 4 + i * 2) * 0.4 + 0.6;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 215, 0, 0.7)' : 'rgba(255, 255, 255, 0.85)';
      ctx.shadowColor = '#ffd700';
      ctx.shadowBlur = 8;
      ctx.globalAlpha = textAlpha * pTwinkle;
      ctx.beginPath();
      ctx.arc(px, py, pSize, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 2. Render 3D Gold Typography (Vertical or Cinematic Stack)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const isVertical = layout === 'vertical_cinematic';

  if (isVertical) {
    // ----------------------------------------------------
    // VERTICAL LAYOUT (As shown in uploaded reference video)
    // ----------------------------------------------------
    const headlineFontSize = Math.floor(Math.min(w * 0.085, h * 0.06));
    const dedicationFontSize = Math.floor(Math.min(w * 0.032, h * 0.024));

    // Top Baroque Filigree Crown
    if (enableFiligree) {
      drawBaroqueFiligree(ctx, 0, -h * 0.32, Math.max(0.6, w * 0.0012), false);
    }

    // Main 3D Metallic Gold Headline ("HAPPY BIRTHDAY")
    // Split into "HAPPY" and "BIRTHDAY" lines
    const lines = headlineText.split(' ');
    const line1 = lines[0] || 'HAPPY';
    const line2 = lines.slice(1).join(' ') || 'BIRTHDAY';

    // 3D Bevel Extrusion Layers (Dark Bronze to Bright 24k Gold)
    const bevelSteps = 6;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${headlineFontSize}px "Cinzel", "Times New Roman", Georgia, serif`;
    ctx.letterSpacing = `${Math.floor(w * 0.008)}px`;

    // Drop shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 10;

    // Extrusion depth
    for (let b = bevelSteps; b >= 1; b--) {
      ctx.fillStyle = b === 1 ? '#b8860b' : b === 2 ? '#8b6508' : '#4a3604';
      ctx.fillText(line1, 0 + b * 0.8, -h * 0.12 + b * 1.2);
      ctx.fillText(line2, 0 + b * 0.8, -h * 0.02 + b * 1.2);
    }

    // Main Gold Face Metallic Gradient
    const goldFaceGrad = ctx.createLinearGradient(0, -h * 0.2, 0, h * 0.1);
    goldFaceGrad.addColorStop(0, '#ffffff'); // Top rim sheen
    goldFaceGrad.addColorStop(0.15, '#fff0a6');
    goldFaceGrad.addColorStop(0.4, '#ffd700');
    goldFaceGrad.addColorStop(0.7, '#d4af37');
    goldFaceGrad.addColorStop(0.9, '#aa7c11');
    goldFaceGrad.addColorStop(1, '#664903');

    ctx.fillStyle = goldFaceGrad;
    ctx.shadowColor = 'rgba(255, 215, 0, 0.75)';
    ctx.shadowBlur = 18;
    ctx.fillText(line1, 0, -h * 0.12);
    ctx.fillText(line2, 0, -h * 0.02);

    // Specular Light Sweep across gold letters
    if (enableLightSweep && animTime > 1.8) {
      const sweepX = ((animTime * 1.5) % 4.0 - 2.0) * (w * 0.5);
      ctx.save();
      ctx.globalCompositeOperation = 'source-atop';
      const glintGrad = ctx.createLinearGradient(sweepX - 80, -h * 0.2, sweepX + 80, 0);
      glintGrad.addColorStop(0, 'rgba(255,255,255,0)');
      glintGrad.addColorStop(0.5, 'rgba(255,255,255,0.95)');
      glintGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glintGrad;
      ctx.fillText(line1, 0, -h * 0.12);
      ctx.fillText(line2, 0, -h * 0.02);
      ctx.restore();
    }

    // Secondary Dedication Text ("YOU ALWAYS KEEP SMILING")
    ctx.font = `700 ${dedicationFontSize}px "Montserrat", "Cinzel", sans-serif`;
    ctx.letterSpacing = `${Math.floor(w * 0.005)}px`;
    ctx.fillStyle = '#f4d58d';
    ctx.shadowColor = 'rgba(244, 213, 141, 0.8)';
    ctx.shadowBlur = 12;
    ctx.fillText(dedicationText.toUpperCase(), 0, h * 0.12);

    // Recipient Name Highlight (e.g., "DEAR KEERTHI")
    if (recipientName) {
      ctx.font = `italic 700 ${Math.floor(dedicationFontSize * 1.15)}px "Playfair Display", serif`;
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#d4af37';
      ctx.shadowBlur = 15;
      ctx.fillText(`✨ ${recipientName.toUpperCase()} ✨`, 0, h * 0.20);
    }

    // Bottom Baroque Filigree Ornament
    if (enableFiligree) {
      drawBaroqueFiligree(ctx, 0, h * 0.30, Math.max(0.6, w * 0.0012), true);
    }

  } else {
    // ----------------------------------------------------
    // HORIZONTAL GRAND LAYOUT (Widescreen 16:9 Cinema)
    // ----------------------------------------------------
    const headlineFontSize = Math.floor(Math.min(w * 0.06, h * 0.10));
    const dedicationFontSize = Math.floor(Math.min(w * 0.022, h * 0.04));

    if (enableFiligree) {
      drawBaroqueFiligree(ctx, 0, -h * 0.25, Math.max(0.7, w * 0.0014), false);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${headlineFontSize}px "Cinzel", Georgia, serif`;
    ctx.letterSpacing = `${Math.floor(w * 0.006)}px`;

    // Extrusions
    for (let b = 5; b >= 1; b--) {
      ctx.fillStyle = b === 1 ? '#b8860b' : '#5c4505';
      ctx.fillText(headlineText, 0 + b * 0.8, -h * 0.04 + b * 1.2);
    }

    // Face
    const goldFaceGrad = ctx.createLinearGradient(0, -h * 0.15, 0, h * 0.05);
    goldFaceGrad.addColorStop(0, '#ffffff');
    goldFaceGrad.addColorStop(0.3, '#ffd700');
    goldFaceGrad.addColorStop(0.7, '#d4af37');
    goldFaceGrad.addColorStop(1, '#8b6508');

    ctx.fillStyle = goldFaceGrad;
    ctx.shadowColor = 'rgba(255, 215, 0, 0.8)';
    ctx.shadowBlur = 20;
    ctx.fillText(headlineText, 0, -h * 0.04);

    // Dedication
    ctx.font = `700 ${dedicationFontSize}px "Montserrat", sans-serif`;
    ctx.fillStyle = '#f4d58d';
    ctx.shadowBlur = 10;
    ctx.fillText(dedicationText.toUpperCase(), 0, h * 0.10);

    if (recipientName) {
      ctx.font = `italic 700 ${Math.floor(dedicationFontSize * 1.2)}px "Playfair Display", serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`Dearest ${recipientName} • Wishing You Endless Joy ❤️`, 0, h * 0.18);
    }

    if (enableFiligree) {
      drawBaroqueFiligree(ctx, 0, h * 0.28, Math.max(0.7, w * 0.0014), true);
    }
  }

  ctx.restore();

  // 3. Draw the flowing 3D Satin Silk Ribbon across the screen
  drawSilkRibbonWave(ctx, w, h, timeSec, silkColor);

  ctx.restore();
}
