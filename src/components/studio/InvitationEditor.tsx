import React, { useState } from 'react';
import {
  Mail,
  Sparkles,
  Play,
  RotateCcw,
  Sliders,
  Type,
  Palette,
  Check,
  ArrowRight,
  ArrowLeft,
  Crown,
  Eye
} from 'lucide-react';
import { BirthdayProject, InvitationConfig, InvitationTemplateId, InvitationAnimation } from '../../types/studio';

interface InvitationEditorProps {
  project: BirthdayProject;
  onUpdateInvitation: (updated: Partial<InvitationConfig>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const TEMPLATES: { id: InvitationTemplateId; title: string; subtitle: string; bgStyle: string; textColor: string }[] = [
  {
    id: 'royal_gold',
    title: 'Royal Gold & Velvet',
    subtitle: 'Champagne gold typography, embossed wax seal, deep onyx luxury',
    bgStyle: 'from-[#1a140d] via-[#100d08] to-[#080705]',
    textColor: '#F4D58D'
  },
  {
    id: 'elegant_ivory',
    title: 'Warm Ivory & Rose Gold',
    subtitle: 'Soft creamy paper texture, delicate rose-gold foil accents',
    bgStyle: 'from-[#241c1d] via-[#1a1314] to-[#0f0a0b]',
    textColor: '#FCD5CE'
  },
  {
    id: 'midnight_luxury',
    title: 'Midnight Starlight & Gold',
    subtitle: 'Deep sapphire navy with celestial golden dust particles',
    bgStyle: 'from-[#0d1527] via-[#080d19] to-[#04060c]',
    textColor: '#90E0EF'
  },
  {
    id: 'floral_celebration',
    title: 'Celebration Bloom',
    subtitle: 'Romantic botanical borders with warm glowing candlelight tones',
    bgStyle: 'from-[#23121d] via-[#160b13] to-[#0b050a]',
    textColor: '#F8EDEB'
  },
  {
    id: 'cinematic_black_gold',
    title: 'Cinematic Noir 4K',
    subtitle: 'High contrast black and gold film invitation with lens sweep',
    bgStyle: 'from-[#141414] via-[#0a0a0a] to-[#000000]',
    textColor: '#FFD700'
  },
  {
    id: 'minimal_pastel',
    title: 'Modern Minimal Luxe',
    subtitle: 'Clean Swiss luxury typography with subtle ambient drop shadows',
    bgStyle: 'from-[#1b1c24] via-[#111218] to-[#0a0a0e]',
    textColor: '#E2E8F0'
  }
];

const ANIMATIONS: { id: InvitationAnimation; label: string; desc: string }[] = [
  { id: 'envelope_opens', label: '3D Envelope Unfolds', desc: 'Seal cracks, flap rises, card slides up majestically' },
  { id: 'letter_unfolds', label: 'Scroll / Parchment Unfold', desc: 'Graceful parchment unrolls into the scene' },
  { id: 'cinematic_reveal', label: 'Cinematic Light Sweep', desc: 'Anamorphic flare sweeps across golden text' },
  { id: 'golden_particle', label: 'Golden Dust Swirl', desc: 'Ethereal stardust gathers to materialize the card' },
  { id: 'luxury_reveal', label: 'Royal Stage Curtain', desc: 'Curtain-like velvet separation with warm backlighting' }
];

export const InvitationEditor: React.FC<InvitationEditorProps> = ({
  project,
  onUpdateInvitation,
  onNext,
  onPrev
}) => {
  const inv = project.invitation;
  const [isOpenPreview, setIsOpenPreview] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'template' | 'content' | 'styling' | 'animation'>('content');
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const activeTemplate = TEMPLATES.find(t => t.id === inv.templateId) || TEMPLATES[0];

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 space-y-6 animate-fade-in select-none">
      
      {/* Step Header */}
      <div className="border-b border-neutral-800 pb-6 text-left">
        <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase mb-1">
          <Mail className="w-4 h-4" />
          <span>Step 3 • Royal Birthday Invitation (Scene 1: 0:00 - 0:15)</span>
        </div>
        <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-white">
          Cinematic 3D Birthday Invitation Card
        </h2>
        <p className="text-xs sm:text-sm text-[#A8A8B3] font-montserrat mt-1">
          The opening movement of your film. The royal wax seal cracks open and seamlessly transitions into the photo memories.
        </p>
      </div>

      {/* Editor Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Live 3D Interactive Invitation Preview Canvas */}
        <div className="lg:col-span-7 bg-[#111118] border border-[#D4AF37]/30 rounded-3xl p-6 flex flex-col items-center justify-between min-h-[540px] shadow-2xl relative overflow-hidden group">
          
          {/* Top Preview Controls */}
          <div className="w-full flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs font-cinzel font-bold text-[#F4D58D] tracking-widest uppercase">
                {activeTemplate.title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsOpenPreview(!isOpenPreview)}
                className="px-3 py-1 rounded-xl bg-[#171720] hover:bg-neutral-800 border border-[#D4AF37]/40 text-[#F4D58D] text-xs font-montserrat font-medium flex items-center gap-1.5 transition"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{isOpenPreview ? 'Close Envelope' : 'Open Envelope'}</span>
              </button>
            </div>
          </div>

          {/* Interactive 3D Envelope & Card */}
          <div 
            className="my-auto w-full max-w-md perspective-1000 cursor-pointer"
            onClick={() => setIsOpenPreview(!isOpenPreview)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* The Envelope / Card Container */}
            <div
              className={`relative w-full rounded-2xl bg-gradient-to-b ${activeTemplate.bgStyle} border-2 border-[#D4AF37]/60 p-6 sm:p-8 shadow-2xl transition-all duration-700 transform ${
                isOpenPreview
                  ? 'translate-y-0 scale-100 shadow-[#D4AF37]/20'
                  : 'translate-y-3 scale-95 opacity-90'
              } ${isHovered ? 'shadow-2xl shadow-[#D4AF37]/30' : ''}`}
            >
              {/* Golden Corner Ornaments */}
              <div className="absolute top-2 left-2 text-[#D4AF37] text-xs font-serif opacity-70">╔</div>
              <div className="absolute top-2 right-2 text-[#D4AF37] text-xs font-serif opacity-70">╗</div>
              <div className="absolute bottom-2 left-2 text-[#D4AF37] text-xs font-serif opacity-70">╚</div>
              <div className="absolute bottom-2 right-2 text-[#D4AF37] text-xs font-serif opacity-70">╝</div>

              {/* Inner Golden Inset Border */}
              <div className="border border-[#D4AF37]/30 rounded-xl p-5 sm:p-6 space-y-4 text-center relative overflow-hidden backdrop-blur-sm">
                
                {/* Floating ambient shimmer */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#D4AF37]/10 blur-2xl rounded-full pointer-events-none" />

                {/* Subtitle / Callout */}
                <p 
                  className="font-cinzel text-[11px] sm:text-xs tracking-[0.25em] text-[#A8A8B3] uppercase font-bold"
                  style={{ letterSpacing: `${inv.letterSpacing}px` }}
                >
                  {inv.title1 || 'YOU ARE CORDIALLY INVITED'}
                </p>

                <p className="font-playfair italic text-xs sm:text-sm text-[#F4D58D]/90">
                  {inv.title2 || 'To Celebrate'}
                </p>

                {/* Recipient Big Glowing Name */}
                <div className="py-2">
                  <h1
                    className="font-cinzel text-3xl sm:text-4xl font-black tracking-widest uppercase transition-all duration-300"
                    style={{
                      color: inv.fontColor || '#D4AF37',
                      textShadow: inv.glowIntensity > 0 ? `0 0 ${inv.glowIntensity / 3}px ${inv.accentColor || '#D4AF37'}` : 'none'
                    }}
                  >
                    {inv.recipientName || project.birthdayPerson || 'KEERTHI'}
                  </h1>
                </div>

                <p className="font-montserrat text-[11px] sm:text-xs font-bold text-[#F4D58D] tracking-wider uppercase">
                  {inv.subtitle || 'ON HER SPECIAL DAY'}
                </p>

                <div className="h-[1px] w-24 mx-auto bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

                <p className="font-montserrat text-[10px] sm:text-xs text-[#A8A8B3] font-light">
                  {inv.tagline || 'Love • Laughter • Memories • Happiness'}
                </p>

                {/* Wax Seal / Crown Icon Emblem */}
                {inv.enableWaxSeal && (
                  <div className="pt-2 flex justify-center">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] via-[#F4D58D] to-[#996515] border-2 border-[#FFE8A3] flex items-center justify-center text-[#08080C] shadow-lg shadow-[#D4AF37]/50 transform hover:rotate-12 transition">
                      <Crown className="w-5 h-5 font-black" />
                    </div>
                  </div>
                )}

                <p className="font-montserrat text-[9px] text-[#A8A8B3]/80 italic pt-1">
                  {inv.footerText || "Let's make her birthday unforgettable."}
                </p>

              </div>
            </div>
          </div>

          {/* Bottom Hint */}
          <div className="w-full flex items-center justify-between text-[11px] text-[#A8A8B3] z-10 pt-4 border-t border-neutral-800/80">
            <span className="flex items-center gap-1 text-[#F4D58D]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Animated Morph to Video Scene 2 at 0:15</span>
            </span>
            <span className="font-mono text-emerald-400">Scene 1 / 7 (15s)</span>
          </div>

        </div>

        {/* Right Side: Customization Tabs (Content, Templates, Styling, Animation) */}
        <div className="lg:col-span-5 bg-[#171720] border border-neutral-800 rounded-3xl p-5 space-y-5 text-left shadow-xl">
          
          {/* Sub-tab Switcher */}
          <div className="flex items-center gap-1 bg-[#111118] p-1 rounded-2xl border border-neutral-800 text-xs">
            <button
              onClick={() => setActiveTab('content')}
              className={`flex-1 py-1.5 rounded-xl font-medium transition ${
                activeTab === 'content'
                  ? 'bg-[#D4AF37] text-[#08080C] font-bold shadow'
                  : 'text-[#A8A8B3] hover:text-white'
              }`}
            >
              Content Text
            </button>
            <button
              onClick={() => setActiveTab('template')}
              className={`flex-1 py-1.5 rounded-xl font-medium transition ${
                activeTab === 'template'
                  ? 'bg-[#D4AF37] text-[#08080C] font-bold shadow'
                  : 'text-[#A8A8B3] hover:text-white'
              }`}
            >
              Templates
            </button>
            <button
              onClick={() => setActiveTab('styling')}
              className={`flex-1 py-1.5 rounded-xl font-medium transition ${
                activeTab === 'styling'
                  ? 'bg-[#D4AF37] text-[#08080C] font-bold shadow'
                  : 'text-[#A8A8B3] hover:text-white'
              }`}
            >
              Colors & Glow
            </button>
            <button
              onClick={() => setActiveTab('animation')}
              className={`flex-1 py-1.5 rounded-xl font-medium transition ${
                activeTab === 'animation'
                  ? 'bg-[#D4AF37] text-[#08080C] font-bold shadow'
                  : 'text-[#A8A8B3] hover:text-white'
              }`}
            >
              3D Animation
            </button>
          </div>

          {/* TAB 1: Content Text */}
          {activeTab === 'content' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Recipient Name (Main Heading)
                </label>
                <input
                  type="text"
                  value={inv.recipientName}
                  onChange={(e) => onUpdateInvitation({ recipientName: e.target.value.toUpperCase() })}
                  placeholder="e.g. KEERTHI"
                  className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-white font-cinzel font-bold uppercase focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Header Invitation Line
                </label>
                <input
                  type="text"
                  value={inv.title1}
                  onChange={(e) => onUpdateInvitation({ title1: e.target.value })}
                  placeholder="YOU ARE CORDIALLY INVITED"
                  className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-xs text-white font-montserrat focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Subtitle Badge
                </label>
                <input
                  type="text"
                  value={inv.subtitle}
                  onChange={(e) => onUpdateInvitation({ subtitle: e.target.value })}
                  placeholder="ON HER SPECIAL DAY"
                  className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-xs text-white font-montserrat focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Tagline / Wishes
                </label>
                <input
                  type="text"
                  value={inv.tagline}
                  onChange={(e) => onUpdateInvitation({ tagline: e.target.value })}
                  placeholder="Love • Laughter • Memories • Happiness"
                  className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-xs text-white font-montserrat focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Footer Callout Text
                </label>
                <input
                  type="text"
                  value={inv.footerText}
                  onChange={(e) => onUpdateInvitation({ footerText: e.target.value })}
                  placeholder="Let's make her birthday unforgettable."
                  className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-xs text-white font-montserrat focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* TAB 2: Templates */}
          {activeTab === 'template' && (
            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {TEMPLATES.map(t => {
                const isSelected = inv.templateId === t.id;
                return (
                  <div
                    key={t.id}
                    onClick={() => onUpdateInvitation({ templateId: t.id, fontColor: t.textColor })}
                    className={`p-3 rounded-2xl border cursor-pointer transition text-left flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[#111118] border-[#D4AF37] ring-1 ring-[#D4AF37]'
                        : 'bg-[#111118]/50 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${t.bgStyle} border border-[#D4AF37]/40 shrink-0 flex items-center justify-center text-xs font-bold text-[#F4D58D]`}>
                      ✦
                    </div>
                    <div>
                      <h4 className="font-cinzel text-xs font-bold text-white flex items-center gap-1.5">
                        <span>{t.title}</span>
                        {isSelected && <span className="text-[10px] text-emerald-400 font-mono">SELECTED</span>}
                      </h4>
                      <p className="text-[10px] text-[#A8A8B3] font-montserrat mt-0.5">
                        {t.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: Colors & Glow */}
          {activeTab === 'styling' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Text Glow Intensity ({inv.glowIntensity}%)
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={inv.glowIntensity}
                  onChange={(e) => onUpdateInvitation({ glowIntensity: Number(e.target.value) })}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Letter Spacing ({inv.letterSpacing}px)
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={inv.letterSpacing}
                  onChange={(e) => onUpdateInvitation({ letterSpacing: Number(e.target.value) })}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="space-y-1">
                  <label className="block text-[10px] font-cinzel font-bold text-[#F4D58D] uppercase">
                    Font Color
                  </label>
                  <input
                    type="color"
                    value={inv.fontColor || '#F4D58D'}
                    onChange={(e) => onUpdateInvitation({ fontColor: e.target.value })}
                    className="w-full h-8 rounded-lg bg-[#111118] border border-neutral-800 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-cinzel font-bold text-[#F4D58D] uppercase">
                    Accent / Glow Color
                  </label>
                  <input
                    type="color"
                    value={inv.accentColor || '#D4AF37'}
                    onChange={(e) => onUpdateInvitation({ accentColor: e.target.value })}
                    className="w-full h-8 rounded-lg bg-[#111118] border border-neutral-800 cursor-pointer"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-neutral-800">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs text-[#A8A8B3] font-montserrat">Royal Wax Seal Emblem</span>
                  <input
                    type="checkbox"
                    checked={inv.enableWaxSeal}
                    onChange={(e) => onUpdateInvitation({ enableWaxSeal: e.target.checked })}
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs text-[#A8A8B3] font-montserrat">Floating Gold Sparkles</span>
                  <input
                    type="checkbox"
                    checked={inv.enableFloatingSparkles}
                    onChange={(e) => onUpdateInvitation({ enableFloatingSparkles: e.target.checked })}
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                </label>
              </div>
            </div>
          )}

          {/* TAB 4: 3D Animation */}
          {activeTab === 'animation' && (
            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {ANIMATIONS.map(anim => {
                const isSelected = inv.animationType === anim.id;
                return (
                  <div
                    key={anim.id}
                    onClick={() => onUpdateInvitation({ animationType: anim.id })}
                    className={`p-3 rounded-2xl border cursor-pointer transition text-left ${
                      isSelected
                        ? 'bg-[#111118] border-[#D4AF37] ring-1 ring-[#D4AF37]'
                        : 'bg-[#111118]/50 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    <h4 className="font-cinzel text-xs font-bold text-white flex items-center justify-between">
                      <span>{anim.label}</span>
                      {isSelected && <span className="text-[10px] text-emerald-400 font-mono">ACTIVE</span>}
                    </h4>
                    <p className="text-[10px] text-[#A8A8B3] font-montserrat mt-1">
                      {anim.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

      {/* Step Navigation Bar */}
      <div className="pt-6 border-t border-neutral-800 flex items-center justify-between">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl bg-[#171720] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800 text-xs font-montserrat transition flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Media</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-bold text-xs shadow-lg shadow-[#D4AF37]/25 transition flex items-center gap-2"
        >
          <span>Continue to AI Storyboard</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
