import React from 'react';
import { Sparkles, Cake, Heart, Crown } from 'lucide-react';
import { VideoSettings } from '../types/video';

interface InvitationCard3DProps {
  currentTime: number;
  settings: VideoSettings;
}

export const InvitationCard3D: React.FC<InvitationCard3DProps> = ({ currentTime, settings }) => {
  // Timeline progress for Scene 1 (0 to 15s) and Scene 2 (15 to 25s)
  const isScene1 = currentTime < 15;
  const isScene2 = currentTime >= 15 && currentTime < 25;

  // Keyframe calculations
  // 0-3s: Dark background with golden dust, envelope gently floats up
  // 3-6s: Envelope seal breaks & flap opens
  // 6-15s: Card slides up out of envelope, texts reveal sequentially, camera pushes in
  // 15-25s: Camera zooms deeper, "KEERTHI" glows brightly, golden particles swirl, dissolves into Photo 1

  const envelopeEnterProgress = Math.min(1, Math.max(0, currentTime / 3.0));
  const flapOpenProgress = Math.min(1, Math.max(0, (currentTime - 2.5) / 2.5));
  const cardSlideProgress = Math.min(1, Math.max(0, (currentTime - 4.5) / 3.5));
  
  // Scene 1 text reveals
  const showInvited = currentTime >= 5.0;
  const showToCelebrate = currentTime >= 7.0;
  const showKeerthi = currentTime >= 8.5;
  const showSpecialDay = currentTime >= 10.5;
  const showTagline = currentTime >= 12.0;
  const showFooter = currentTime >= 13.5;

  // Scene 2 push & glow
  const scene2Zoom = isScene2 ? 1 + ((currentTime - 15) / 10) * 0.45 : 1;
  const scene2Glow = isScene2 ? Math.min(1, (currentTime - 15) / 2.5) : 0;
  const scene2FadeOut = isScene2 ? Math.max(0, 1 - (currentTime - 22) / 3) : 1;

  if (!isScene1 && !isScene2) return null;

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-1000 z-20 overflow-hidden"
      style={{
        opacity: isScene2 && currentTime > 22 ? scene2FadeOut : 1,
        transform: `scale(${isScene1 ? 0.95 + (currentTime / 15) * 0.1 : scene2Zoom})`,
        transition: 'transform 0.4s ease-out'
      }}
    >
      {/* Ambient golden aura behind envelope */}
      <div 
        className="absolute w-[600px] h-[400px] rounded-full bg-amber-500/15 blur-[100px] pointer-events-none transition-all duration-1000"
        style={{
          opacity: envelopeEnterProgress * (1 + scene2Glow * 0.8),
          transform: `scale(${1 + envelopeEnterProgress * 0.3})`
        }}
      />

      <div className="relative w-[520px] md:w-[620px] h-[360px] md:h-[400px] flex items-center justify-center">
        
        {/* ========================================================================= */}
        {/* INVITATION CARD (Slides out of envelope and becomes central luxury focus) */}
        {/* ========================================================================= */}
        <div 
          className="absolute w-[460px] md:w-[560px] h-[310px] md:h-[350px] paper-texture rounded-xl shadow-2xl border border-amber-300/40 p-6 md:p-8 flex flex-col items-center justify-between text-neutral-900 z-10 transition-all duration-1000"
          style={{
            transform: `translateY(${
              isScene1 ? 60 - cardSlideProgress * 85 : -25
            }px) scale(${isScene1 ? 0.88 + cardSlideProgress * 0.16 : 1.04})`,
            boxShadow: `0 25px 50px -12px rgba(0,0,0,0.85), 0 0 ${20 + scene2Glow * 40}px rgba(212, 175, 55, ${0.3 + scene2Glow * 0.4})`
          }}
        >
          {/* Ornate Gold Border Inner Frame */}
          <div className="absolute inset-2.5 border border-amber-500/30 rounded-lg pointer-events-none flex flex-col justify-between p-2">
            <div className="flex justify-between items-center text-amber-600/60">
              <Sparkles className="w-3.5 h-3.5" />
              <div className="h-[1px] flex-1 mx-3 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
              <Crown className="w-3.5 h-3.5 text-amber-500/70" />
              <div className="h-[1px] flex-1 mx-3 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="flex justify-between items-center text-amber-600/60">
              <Sparkles className="w-3.5 h-3.5 rotate-90" />
              <div className="h-[1px] flex-1 mx-3 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
              <Heart className="w-3 h-3 text-amber-500/60 fill-amber-500/20" />
              <div className="h-[1px] flex-1 mx-3 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
              <Sparkles className="w-3.5 h-3.5 -rotate-90" />
            </div>
          </div>

          {/* Header text */}
          <div className="text-center pt-2 relative z-10">
            <p 
              className={`font-cinzel text-[11px] md:text-xs tracking-[0.35em] uppercase text-amber-900/80 font-bold transition-all duration-700 ${
                showInvited ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
              }`}
            >
              {settings.invitationGreeting}
            </p>
            <p 
              className={`font-script text-xl md:text-2xl text-amber-700 mt-1 transition-all duration-700 delay-100 ${
                showToCelebrate ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
            >
              {settings.invitationToCelebrate}
            </p>
          </div>

          {/* Prominent Name: KEERTHI */}
          <div className="relative text-center my-auto py-1 z-10">
            <div 
              className={`transition-all duration-1000 ${
                showKeerthi ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}
            >
              <h1 
                className="font-cinzel text-3xl md:text-5xl font-extrabold tracking-[0.2em] text-gold-gradient drop-shadow-md uppercase transition-all"
                style={{
                  filter: scene2Glow > 0 ? `drop-shadow(0 0 ${15 * scene2Glow}px rgba(212, 175, 55, 0.9))` : 'none'
                }}
              >
                {settings.recipientName}
              </h1>
              <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-2" />
            </div>
          </div>

          {/* Subtitle Details */}
          <div className="text-center pb-2 relative z-10 space-y-1.5">
            <p 
              className={`font-montserrat text-[10px] md:text-xs tracking-[0.25em] font-semibold text-neutral-700 uppercase transition-all duration-700 ${
                showSpecialDay ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {settings.invitationDateText}
            </p>

            <p 
              className={`font-cormorant text-xs md:text-sm italic tracking-wide text-amber-900/90 transition-all duration-700 ${
                showTagline ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {settings.invitationTagline}
            </p>

            <div 
              className={`flex items-center justify-center gap-2 pt-1 transition-all duration-700 ${
                showFooter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
              }`}
            >
              <Cake className="w-3.5 h-3.5 text-amber-600" />
              <p className="font-montserrat text-[10px] md:text-[11px] font-medium text-neutral-600 tracking-wider">
                {settings.invitationFooter}
              </p>
              <Cake className="w-3.5 h-3.5 text-amber-600" />
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3D LUXURY ENVELOPE BASE (Ivory / Champagne Gold / Embossed Finish)         */}
        {/* ========================================================================= */}
        <div 
          className="absolute w-[480px] md:w-[580px] h-[300px] md:h-[330px] rounded-xl shadow-2xl transition-all duration-1000 pointer-events-none"
          style={{
            opacity: isScene1 ? envelopeEnterProgress : Math.max(0, 1 - (currentTime - 15) / 3),
            transform: `translateY(${isScene1 ? (1 - envelopeEnterProgress) * 60 : 0}px)`,
          }}
        >
          {/* Envelope Back Body */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#2a241b] via-[#1a1712] to-[#120f0b] rounded-xl border border-amber-500/30 overflow-hidden shadow-2xl">
            {/* Elegant embossed pattern */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]" />
          </div>

          {/* Envelope Flap (Triangle Top that unfolds) */}
          <div 
            className="absolute top-0 left-0 right-0 h-[150px] md:h-[165px] origin-top transition-transform duration-1000 z-15"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${flapOpenProgress * 180}deg)`,
            }}
          >
            <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 580 165" preserveAspectRatio="none">
              <path 
                d="M 0 0 L 290 165 L 580 0 Z" 
                fill="#241e17" 
                stroke="#d4af37" 
                strokeWidth="1.5"
                strokeOpacity="0.4"
              />
            </svg>

            {/* Embossed Text on Envelope Flap: "A SPECIAL INVITATION" */}
            <div 
              className={`absolute top-8 left-0 right-0 text-center transition-opacity duration-500 ${
                flapOpenProgress < 0.3 ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="font-cinzel text-[10px] md:text-xs tracking-[0.3em] font-semibold text-amber-200/80 drop-shadow">
                A SPECIAL INVITATION
              </span>
            </div>

            {/* Wax Seal with initial & golden ribbon */}
            <div 
              className={`absolute bottom-2 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 via-amber-600 to-yellow-800 border-2 border-amber-300/80 shadow-lg flex items-center justify-center transition-all duration-700 ${
                flapOpenProgress > 0.1 ? 'opacity-0 scale-125' : 'opacity-100 scale-100'
              }`}
            >
              <span className="font-cinzel font-black text-amber-950 text-base drop-shadow-sm">
                K
              </span>
            </div>
          </div>

          {/* Envelope Front Pocket (Triangle Wings) */}
          <div className="absolute inset-0 pointer-events-none z-12 overflow-hidden rounded-xl">
            <svg className="w-full h-full drop-shadow-2xl" viewBox="0 0 580 330" preserveAspectRatio="none">
              <path 
                d="M 0 0 L 290 180 L 0 330 Z" 
                fill="#1f1a14" 
                stroke="#d4af37" 
                strokeWidth="1"
                strokeOpacity="0.25"
              />
              <path 
                d="M 580 0 L 290 180 L 580 330 Z" 
                fill="#1c1711" 
                stroke="#d4af37" 
                strokeWidth="1"
                strokeOpacity="0.25"
              />
              <path 
                d="M 0 330 L 290 170 L 580 330 Z" 
                fill="#18140e" 
                stroke="#d4af37" 
                strokeWidth="1.5"
                strokeOpacity="0.35"
              />
            </svg>
          </div>
        </div>

      </div>
    </div>
  );
};
