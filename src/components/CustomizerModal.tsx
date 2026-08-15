import React, { useState } from 'react';
import { 
  X, 
  Sliders, 
  Sparkles, 
  Music, 
  Type, 
  Heart, 
  Volume2, 
  RotateCcw, 
  Upload,
  Check
} from 'lucide-react';
import { VideoSettings } from '../types/video';
import { DEFAULT_SETTINGS } from '../data/defaultData';

interface CustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: VideoSettings;
  onUpdateSettings: (updated: VideoSettings) => void;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings
}) => {
  const [tab, setTab] = useState<'general' | 'invitation' | 'messages' | 'effects' | 'audio'>('general');
  const [localSettings, setLocalSettings] = useState<VideoSettings>(settings);

  if (!isOpen) return null;

  const handleChange = <K extends keyof VideoSettings>(key: K, value: VideoSettings[K]) => {
    const updated = { ...localSettings, [key]: value };
    setLocalSettings(updated);
    onUpdateSettings(updated);
  };

  const handleCustomAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    handleChange('musicTheme', 'custom');
    handleChange('customAudioUrl', url);
    handleChange('customAudioName', file.name);
  };

  const handleResetDefaults = () => {
    if (confirm('Reset all quotes and settings to default?')) {
      setLocalSettings(DEFAULT_SETTINGS);
      onUpdateSettings(DEFAULT_SETTINGS);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-neutral-900 border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-cinzel text-lg font-bold text-white">
                Customize Video & Invitation
              </h2>
              <p className="text-xs text-neutral-400 font-montserrat">
                Personalize text, typography, emotional quotes and cinematic score
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between px-6 pt-3 border-b border-neutral-800 overflow-x-auto gap-2">
          <div className="flex gap-1">
            {[
              { id: 'general', label: 'Names & Role', icon: Heart },
              { id: 'invitation', label: 'Invitation Card', icon: Type },
              { id: 'messages', label: 'Scene Quotes', icon: Sparkles },
              { id: 'effects', label: 'Cinematic FX', icon: Sliders },
              { id: 'audio', label: 'Soundtrack', icon: Music },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id as any)}
                  className={`pb-3 px-3 text-xs font-montserrat font-semibold flex items-center gap-1.5 border-b-2 transition shrink-0 ${
                    tab === t.id
                      ? 'border-amber-400 text-amber-400'
                      : 'border-transparent text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={handleResetDefaults}
            className="text-xs font-montserrat text-neutral-400 hover:text-amber-300 flex items-center gap-1 pb-3 shrink-0"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* TAB 1: General Names */}
          {tab === 'general' && (
            <div className="space-y-4">
              <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-amber-300 uppercase tracking-wider mb-1.5">
                    Birthday Star Name (Recipient)
                  </label>
                  <input
                    type="text"
                    value={localSettings.recipientName}
                    onChange={(e) => handleChange('recipientName', e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm font-cinzel font-bold text-amber-400 focus:outline-none focus:border-amber-400"
                    placeholder="KEERTHI"
                  />
                  <p className="text-[11px] text-neutral-500 mt-1">
                    Displayed prominently on the embossed envelope, invitation card, and celebration reveal.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-amber-300 uppercase tracking-wider mb-1.5">
                    From (Sender Sign-off)
                  </label>
                  <input
                    type="text"
                    value={localSettings.senderTitle}
                    onChange={(e) => {
                      handleChange('senderTitle', e.target.value);
                      handleChange('scene7SignoffSender', e.target.value);
                    }}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm font-cinzel font-semibold text-white focus:outline-none focus:border-amber-400"
                    placeholder="Your Brother"
                  />
                  <p className="text-[11px] text-neutral-500 mt-1">
                    Displayed on the final emotional tribute frame (Scene 7).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Invitation Card (Scene 1 & 2) */}
          {tab === 'invitation' && (
            <div className="space-y-4 bg-neutral-950 p-5 rounded-2xl border border-neutral-800">
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Card Header Greeting
                </label>
                <input
                  type="text"
                  value={localSettings.invitationGreeting}
                  onChange={(e) => handleChange('invitationGreeting', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Invitation Subtitle
                </label>
                <input
                  type="text"
                  value={localSettings.invitationToCelebrate}
                  onChange={(e) => handleChange('invitationToCelebrate', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Occasion Text
                </label>
                <input
                  type="text"
                  value={localSettings.invitationDateText}
                  onChange={(e) => handleChange('invitationDateText', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Card Tagline
                </label>
                <input
                  type="text"
                  value={localSettings.invitationTagline}
                  onChange={(e) => handleChange('invitationTagline', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Card Footer
                </label>
                <input
                  type="text"
                  value={localSettings.invitationFooter}
                  onChange={(e) => handleChange('invitationFooter', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          )}

          {/* TAB 3: Scene Quotes */}
          {tab === 'messages' && (
            <div className="space-y-4">
              {/* Scene 3 */}
              <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 space-y-2">
                <p className="text-xs font-cinzel font-bold text-amber-400 uppercase">Scene 3 • Her Memories</p>
                <input
                  type="text"
                  value={localSettings.scene3Text1}
                  onChange={(e) => handleChange('scene3Text1', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-1.5 text-xs text-white"
                />
                <input
                  type="text"
                  value={localSettings.scene3Text2}
                  onChange={(e) => handleChange('scene3Text2', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-1.5 text-xs text-white"
                />
                <input
                  type="text"
                  value={localSettings.scene3Text3}
                  onChange={(e) => handleChange('scene3Text3', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-1.5 text-xs text-white"
                />
              </div>

              {/* Scene 4 */}
              <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 space-y-2">
                <p className="text-xs font-cinzel font-bold text-amber-400 uppercase">Scene 4 • The Sister Bond</p>
                <input
                  type="text"
                  value={localSettings.scene4Lead}
                  onChange={(e) => handleChange('scene4Lead', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-1.5 text-xs text-white"
                />
                <input
                  type="text"
                  value={localSettings.scene4Ending}
                  onChange={(e) => handleChange('scene4Ending', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-1.5 text-xs text-white"
                />
              </div>

              {/* Scene 5 */}
              <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 space-y-2">
                <p className="text-xs font-cinzel font-bold text-amber-400 uppercase">Scene 5 • Emotional Climax</p>
                <input
                  type="text"
                  value={localSettings.scene5Dramatics}
                  onChange={(e) => handleChange('scene5Dramatics', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-1.5 text-xs text-amber-400 font-bold"
                />
              </div>
            </div>
          )}

          {/* TAB 4: Cinematic Effects */}
          {tab === 'effects' && (
            <div className="space-y-3 bg-neutral-950 p-5 rounded-2xl border border-neutral-800">
              {[
                { key: 'enableGoldenParticles', label: 'Floating Golden Particles', desc: 'Luminescent ambient golden dust motes' },
                { key: 'enableBokeh', label: 'Soft Bokeh Spheres', desc: 'Dreamy drifting golden optical flares' },
                { key: 'enableLightLeaks', label: 'Cinematic Light Leaks', desc: 'Warm ambient golden glow across corners' },
                { key: 'enableConfetti', label: 'Celebration Confetti', desc: 'Golden celebration bursts in Scene 6' },
                { key: 'enableFilmGrain', label: 'Subtle 35mm Film Grain', desc: 'Realistic cinematic analog texture' }
              ].map((fx) => (
                <div key={fx.key} className="flex items-center justify-between py-2 border-b border-neutral-800/80 last:border-none">
                  <div>
                    <p className="text-xs font-semibold text-neutral-200">{fx.label}</p>
                    <p className="text-[11px] text-neutral-500">{fx.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={(localSettings as any)[fx.key]}
                    onChange={(e) => handleChange(fx.key as any, e.target.checked)}
                    className="w-5 h-5 rounded bg-neutral-800 border-neutral-600 text-amber-500 accent-amber-500 cursor-pointer"
                  />
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: Soundtrack */}
          {tab === 'audio' && (
            <div className="space-y-4">
              <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-amber-300 uppercase tracking-wider mb-2">
                    Soundtrack Score
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => handleChange('musicTheme', 'cinematic_orchestral')}
                      className={`p-3.5 rounded-xl border text-left transition ${
                        localSettings.musicTheme === 'cinematic_orchestral'
                          ? 'border-amber-400 bg-amber-500/10 text-white'
                          : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-neutral-200'
                      }`}
                    >
                      <p className="font-cinzel text-xs font-bold text-amber-400">Cinematic Orchestral</p>
                      <p className="text-[11px] text-neutral-400 mt-0.5">
                        Piano, soft bells, emotional strings & grand celebration drums
                      </p>
                    </button>

                    <button
                      onClick={() => handleChange('musicTheme', 'acoustic_nostalgia')}
                      className={`p-3.5 rounded-xl border text-left transition ${
                        localSettings.musicTheme === 'acoustic_nostalgia'
                          ? 'border-amber-400 bg-amber-500/10 text-white'
                          : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-neutral-200'
                      }`}
                    >
                      <p className="font-cinzel text-xs font-bold text-amber-400">Acoustic Nostalgia</p>
                      <p className="text-[11px] text-neutral-400 mt-0.5">
                        Warm fingerpicked guitar, intimate piano & cello
                      </p>
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-neutral-800">
                  <label className="block text-xs font-medium text-neutral-300 mb-2">
                    Or Upload Custom Background Song (MP3 / WAV)
                  </label>
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-amber-500/40 hover:border-amber-400 bg-neutral-900/50 cursor-pointer transition">
                    <Upload className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-xs text-neutral-300 font-montserrat truncate">
                      {localSettings.customAudioName || 'Choose custom audio file from device...'}
                    </span>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleCustomAudioUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="pt-2 border-t border-neutral-800">
                  <div className="flex items-center justify-between text-xs text-neutral-300 mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                      Soundtrack Volume
                    </span>
                    <span className="font-mono text-amber-400">
                      {Math.round(localSettings.volume * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={localSettings.volume}
                    onChange={(e) => handleChange('volume', parseFloat(e.target.value))}
                    className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-950/80 flex items-center justify-between">
          <p className="text-xs text-neutral-400">
            Changes are saved and updated live
          </p>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-neutral-950 text-xs font-montserrat font-bold shadow-lg shadow-amber-500/20 transition"
          >
            Apply & Watch Video
          </button>
        </div>

      </div>
    </div>
  );
};
