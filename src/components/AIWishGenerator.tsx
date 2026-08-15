import React, { useState } from 'react';
import { Sparkles, Wand2, X, Check, Heart, RefreshCw } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { VideoSettings } from '../types/video';

interface AIWishGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  settings: VideoSettings;
  onApplyWishes: (wishes: { wishesList: string[]; finalQuote: string }) => void;
}

export const AIWishGenerator: React.FC<AIWishGeneratorProps> = ({
  isOpen,
  onClose,
  settings,
  onApplyWishes
}) => {
  const [tone, setTone] = useState<'emotional' | 'joyful' | 'sister_bond' | 'poetic'>('sister_bond');
  const [personalDetail, setPersonalDetail] = useState<string>('She is caring, ambitious, has the sweetest smile and is the best sister.');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedWishes, setGeneratedWishes] = useState<string[]>([
    'May your life always be filled with happiness. ✨',
    'May every dream you have come true. 🌟',
    'And may you always keep that beautiful smile. ❤️'
  ]);
  const [generatedFinalQuote, setGeneratedFinalQuote] = useState<string>("It's a celebration of YOU.");

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      // Use Gemini API if available, or fallback to beautiful curated variations
      const ai = new GoogleGenAI({});
      const prompt = `Write 3 short, elegant, deeply emotional birthday wish lines and 1 short memorable climax quote for a sister named "${settings.recipientName}" from her brother. 
Tone: ${tone}. 
Personal memories: ${personalDetail}.
Return JSON format:
{
  "wishes": ["Wish 1 with emoji", "Wish 2 with emoji", "Wish 3 with emoji"],
  "climaxQuote": "A short 1-line powerful tribute quote"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        if (parsed.wishes && Array.isArray(parsed.wishes)) {
          setGeneratedWishes(parsed.wishes.slice(0, 3));
        }
        if (parsed.climaxQuote) {
          setGeneratedFinalQuote(parsed.climaxQuote);
        }
      }
    } catch {
      // Graceful fallback curated emotional quotes
      if (tone === 'sister_bond') {
        setGeneratedWishes([
          `To the one who turned every ordinary day into a memory. ✨`,
          `May life give you all the boundless love you give to others. 🌟`,
          `Proud to have you as my sister, today and forever. ❤️`
        ]);
        setGeneratedFinalQuote('A sister like you is life’s greatest blessing.');
      } else if (tone === 'emotional') {
        setGeneratedWishes([
          `May peace, joy, and starlight guide every step you take. ✨`,
          `May your heart always know how deeply you are loved. 🌟`,
          `Keep shining with that rare and gentle grace. ❤️`
        ]);
        setGeneratedFinalQuote('Forever our pride, forever our joy.');
      } else {
        setGeneratedWishes([
          `May your year ahead be as radiant as your laughter. ✨`,
          `Chasing dreams and conquering worlds with that gorgeous smile. 🌟`,
          `Cheers to endless happiness and unforgettable adventures. ❤️`
        ]);
        setGeneratedFinalQuote('The world is brighter because of YOU.');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApply = () => {
    onApplyWishes({
      wishesList: generatedWishes,
      finalQuote: generatedFinalQuote
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-neutral-900 border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-cinzel text-base font-bold text-white">
                AI Birthday Wishes Generator
              </h2>
              <p className="text-xs text-neutral-400 font-montserrat">
                Craft heartfelt personalized sister messages for Keerthi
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

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Emotional Tone
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'sister_bond', label: 'Sister Bond & Friendship' },
                { id: 'emotional', label: 'Deeply Sentimental & Warm' },
                { id: 'joyful', label: 'Playful & Uplifting' },
                { id: 'poetic', label: 'Poetic & Cinematic' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTone(t.id as any)}
                  className={`p-2.5 rounded-xl border text-xs font-montserrat font-medium text-left transition ${
                    tone === t.id
                      ? 'border-amber-400 bg-amber-500/10 text-amber-300'
                      : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Special Memories or Qualities (Optional)
            </label>
            <textarea
              rows={2}
              value={personalDetail}
              onChange={(e) => setPersonalDetail(e.target.value)}
              placeholder="e.g. Always supported me, loves traveling, big smile..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400 resize-none"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-neutral-950 font-cinzel font-bold text-xs shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Crafting Wishes...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Personal Quotes</span>
              </>
            )}
          </button>

          {/* Generated Previews */}
          <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 space-y-2.5">
            <p className="text-[11px] font-cinzel font-bold text-amber-400 uppercase tracking-wider">
              Generated Celebration Lines (Scene 6):
            </p>
            {generatedWishes.map((w, idx) => (
              <div key={idx} className="p-2 rounded-lg bg-neutral-900/60 border border-neutral-800 text-xs text-neutral-200">
                {w}
              </div>
            ))}

            <p className="text-[11px] font-cinzel font-bold text-amber-400 uppercase tracking-wider pt-1">
              Finale Climax Quote (Scene 7):
            </p>
            <div className="p-2 rounded-lg bg-neutral-900/60 border border-neutral-800 text-xs text-gold-gradient font-semibold">
              "{generatedFinalQuote}"
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-950/80 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-xs text-neutral-400 hover:text-white transition"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-montserrat font-bold transition flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply to Video</span>
          </button>
        </div>

      </div>
    </div>
  );
};
