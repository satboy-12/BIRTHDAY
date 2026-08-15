import React, { useState } from 'react';
import {
  Film,
  Sparkles,
  Wand2,
  Clock,
  Layers,
  ChevronRight,
  Plus,
  Trash2,
  Edit3,
  Check,
  ArrowRight,
  ArrowLeft,
  Music,
  Video,
  Image as ImageIcon,
  RotateCw,
  Zap,
  Flame,
  Sun,
  Eye,
  Minimize2,
  Crown
} from 'lucide-react';
import { BirthdayProject, StoryScene, StudioMediaItem, TransitionType } from '../../types/studio';
import { aiService, AITransitionSuggestion } from '../../services/aiService';

interface AIStoryEditorProps {
  project: BirthdayProject;
  onUpdateScenes: (scenes: StoryScene[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

const TRANSITIONS_METADATA: Record<TransitionType, { label: string; desc: string; icon: any; color: string }> = {
  golden_particle: {
    label: 'Golden Particle Reveal',
    desc: 'Glowing golden embers bloom into existence with 24K foil shine',
    icon: Sparkles,
    color: '#D4AF37'
  },
  light_leak: {
    label: 'Ethereal Light Leak',
    desc: 'Warm golden sunlight sweep and anamorphic optical flare',
    icon: Sun,
    color: '#F4D58D'
  },
  film_burn: {
    label: 'Nostalgic Film Burn',
    desc: 'Warm analog amber film exposure with vintage edge bloom',
    icon: Flame,
    color: '#FF9E00'
  },
  cinematic_reveal: {
    label: 'Royal 3D Silk Reveal',
    desc: 'Grand sapphire ribbon sweep with 3D gold filigree letters',
    icon: Crown,
    color: '#4361EE'
  },
  cross_dissolve: {
    label: 'Velvet Cross Dissolve',
    desc: 'Smooth cinematic blending with soft contrast curve',
    icon: Eye,
    color: '#A8A8B3'
  },
  zoom: {
    label: 'Dynamic Push Zoom',
    desc: 'Energetic forward push-in with radial motion blur',
    icon: Zap,
    color: '#00F5D4'
  },
  fade: {
    label: 'Intimate Deep Fade',
    desc: 'Elegantly rises from deep cinematic black',
    icon: Minimize2,
    color: '#E8A598'
  },
  blur: {
    label: 'Dreamy Bokeh Blur',
    desc: 'Soft spherical defocus blooming into radiant clarity',
    icon: Sparkles,
    color: '#C77DFF'
  },
  whip: {
    label: 'Fast Whip Pan',
    desc: 'High velocity camera whip transition with directional blur',
    icon: Zap,
    color: '#FF70A6'
  },
  flash: {
    label: 'Luminous White Flash',
    desc: 'High key editorial flash burst celebrating milestones',
    icon: Sun,
    color: '#FDFFB6'
  },
  page_turn: {
    label: 'Storybook Page Turn',
    desc: 'Nostalgic album page flip unveiling the next chapter',
    icon: Eye,
    color: '#90DBF4'
  },
  match_cut: {
    label: 'Seamless Match Cut',
    desc: 'Direct subject eye-line alignment across memory frames',
    icon: Eye,
    color: '#B9FBC0'
  }
};

const TRANSITIONS = Object.keys(TRANSITIONS_METADATA) as TransitionType[];

export const AIStoryEditor: React.FC<AIStoryEditorProps> = ({
  project,
  onUpdateScenes,
  onNext,
  onPrev
}) => {
  const [selectedSceneId, setSelectedSceneId] = useState<string>(project.scenes[0]?.id || '');
  const [isGeneratingStory, setIsGeneratingStory] = useState<boolean>(false);
  const [isOptimizingTransitions, setIsOptimizingTransitions] = useState<boolean>(false);
  const [isHarmonizingSingleScene, setIsHarmonizingSingleScene] = useState<boolean>(false);
  const [aiTransitionNotes, setAiTransitionNotes] = useState<Record<number, string>>({});
  const [isAssigningMediaModal, setIsAssigningMediaModal] = useState<boolean>(false);
  const [promptTone, setPromptTone] = useState<string>('Cinematic Sister Tribute');

  const activeScene = project.scenes.find(s => s.id === selectedSceneId) || project.scenes[0];

  const handleRegenerateAllScenes = async () => {
    setIsGeneratingStory(true);
    try {
      const generated = await aiService.generateStoryWithAI({
        recipientName: project.birthdayPerson || 'Keerthi',
        relationship: project.relationship || 'Sister',
        senderName: project.senderName || 'Your Brother',
        personalMessage: project.personalMessage,
        mediaCount: project.media.length,
        tone: promptTone
      });

      // Preserve existing assigned media if possible
      const merged = generated.map((gen, idx) => ({
        ...gen,
        assignedMediaIds: project.scenes[idx]?.assignedMediaIds || []
      }));

      onUpdateScenes(merged);
      if (merged[0]) setSelectedSceneId(merged[0].id);
    } catch (e) {
      console.error('Failed to generate story with AI:', e);
    } finally {
      setIsGeneratingStory(false);
    }
  };

  /**
   * AI Transition Optimizer: Generates and applies transition pairings across all 7 scenes
   */
  const handleAIOptimizeTransitions = async () => {
    setIsOptimizingTransitions(true);
    try {
      const suggestions: AITransitionSuggestion[] = await aiService.suggestTransitionsWithAI({
        scenes: project.scenes,
        recipientName: project.birthdayPerson || 'Keerthi',
        relationship: project.relationship || 'Sister',
        tone: promptTone
      });

      const notesMap: Record<number, string> = {};
      const updatedScenes = project.scenes.map((s, idx) => {
        const suggestion = suggestions.find(sug => sug.sceneNumber === (s.sceneNumber || idx + 1));
        if (suggestion) {
          notesMap[s.sceneNumber || idx + 1] = suggestion.rationale;
          return {
            ...s,
            transitionIn: suggestion.recommendedTransition,
            textHeading: suggestion.suggestedHeadingText || s.textHeading,
            subtitle: suggestion.suggestedSubtitleText || s.subtitle,
            description: suggestion.cinematicPrompt || s.description
          };
        }
        return s;
      });

      setAiTransitionNotes(notesMap);
      onUpdateScenes(updatedScenes);
    } catch (e) {
      console.error('Failed to optimize transitions with AI:', e);
    } finally {
      setIsOptimizingTransitions(false);
    }
  };

  const handleUpdateActiveScene = (changes: Partial<StoryScene>) => {
    if (!activeScene) return;
    const updated = project.scenes.map(s =>
      s.id === activeScene.id ? { ...s, ...changes } : s
    );
    onUpdateScenes(updated);
  };

  /**
   * Triggers AI narrative & heading update specifically harmonized to the chosen transition
   */
  const handleHarmonizeSceneForTransition = async (targetTransition: TransitionType) => {
    if (!activeScene) return;
    setIsHarmonizingSingleScene(true);
    try {
      const aiUpdates = await aiService.generateTransitionAwareSceneUpdateAI({
        scene: activeScene,
        newTransition: targetTransition,
        recipientName: project.birthdayPerson || 'Keerthi',
        relationship: project.relationship || 'Sister'
      });

      handleUpdateActiveScene({
        transitionIn: targetTransition,
        textHeading: aiUpdates.textHeading,
        textBody: aiUpdates.textBody,
        description: aiUpdates.description,
        theme: aiUpdates.theme
      });
    } catch (e) {
      console.error('Failed to harmonize transition with AI:', e);
      handleUpdateActiveScene({ transitionIn: targetTransition });
    } finally {
      setIsHarmonizingSingleScene(false);
    }
  };

  const handleToggleMediaAssignment = (mediaId: string) => {
    if (!activeScene) return;
    const current = activeScene.assignedMediaIds || [];
    const isAssigned = current.includes(mediaId);
    const nextAssigned = isAssigned
      ? current.filter(id => id !== mediaId)
      : [...current, mediaId];

    handleUpdateActiveScene({ assignedMediaIds: nextAssigned });
  };

  const totalDuration = project.scenes.reduce((sum, s) => sum + (s.duration || 0), 0);

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 space-y-6 animate-fade-in select-none">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-800 pb-6 text-left">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase mb-1">
            <Film className="w-4 h-4" />
            <span>Step 4 • 7-Scene Narrative Storyboard</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-white">
            AI Cinematic Story Arc ({project.scenes.length} Scenes • {totalDuration}s)
          </h2>
          <p className="text-xs sm:text-sm text-[#A8A8B3] font-montserrat mt-1">
            Structured narrative flow with AI-driven scene transitions, blooming embers, light leaks, and emotional pacing.
          </p>
        </div>

        {/* AI Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={promptTone}
            onChange={(e) => setPromptTone(e.target.value)}
            className="bg-[#171720] border border-neutral-800 text-xs text-[#A8A8B3] rounded-xl px-3 py-2 focus:outline-none"
          >
            <option value="Cinematic Sister Tribute">Cinematic Sister Tribute</option>
            <option value="Deep Emotional Journey">Deep Emotional Journey</option>
            <option value="Joyful Sibling Celebration">Joyful Sibling Celebration</option>
            <option value="Royal Luxury Story">Royal Luxury Story</option>
          </select>

          {/* AI Transition Optimizer Button */}
          <button
            onClick={handleAIOptimizeTransitions}
            disabled={isOptimizingTransitions}
            className="px-3.5 py-2 rounded-xl bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/50 text-[#F4D58D] text-xs font-montserrat font-semibold flex items-center gap-1.5 transition disabled:opacity-50 shadow-md shadow-[#D4AF37]/10"
            title="AI analyzes the emotional arc and assigns the most cinematic transition to each scene"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-spin" style={{ animationDuration: '3s' }} />
            <span>{isOptimizingTransitions ? 'Optimizing Transitions...' : 'AI Optimize Transitions'}</span>
          </button>

          {/* AI Regenerate Story Button */}
          <button
            onClick={handleRegenerateAllScenes}
            disabled={isGeneratingStory}
            className="px-3.5 py-2 rounded-xl bg-[#171720] hover:bg-[#D4AF37]/20 border border-neutral-700 text-white text-xs font-montserrat font-semibold flex items-center gap-1.5 transition disabled:opacity-50"
          >
            <Wand2 className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            <span>{isGeneratingStory ? 'Synthesizing...' : 'AI Re-Generate Story'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Scenes List / Right Scene Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: 7-Scene Cards */}
        <div className="lg:col-span-6 space-y-3 max-h-[640px] overflow-y-auto pr-1">
          {project.scenes.map((scene, idx) => {
            const isSelected = scene.id === selectedSceneId;
            const assignedCount = scene.assignedMediaIds?.length || 0;
            const meta = TRANSITIONS_METADATA[scene.transitionIn] || TRANSITIONS_METADATA.cross_dissolve;
            const IconComponent = meta.icon;
            const note = aiTransitionNotes[scene.sceneNumber || idx + 1];

            return (
              <div
                key={scene.id}
                onClick={() => setSelectedSceneId(scene.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition text-left space-y-2.5 ${
                  isSelected
                    ? 'bg-[#171720] border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-lg shadow-[#D4AF37]/10'
                    : 'bg-[#111118]/80 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-xs font-mono font-bold text-[#F4D58D]">
                      {scene.sceneNumber || idx + 1}
                    </span>
                    <h4 className="font-cinzel text-xs font-bold text-white uppercase tracking-wider">
                      {scene.title}
                    </h4>
                  </div>

                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/60 border border-neutral-800 text-[#A8A8B3] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#D4AF37]" />
                    <span>{scene.duration}s</span>
                  </span>
                </div>

                <p className="text-xs text-[#F4D58D] font-playfair italic">
                  "{scene.subtitle}"
                </p>

                <p className="text-[11px] text-[#A8A8B3] font-montserrat line-clamp-2">
                  {scene.description}
                </p>

                {/* AI Rationale Tag if available */}
                {note && (
                  <div className="p-2 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[10px] font-montserrat text-[#F4D58D] flex items-start gap-1.5">
                    <Sparkles className="w-3 h-3 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </div>
                )}

                {/* Footer tags */}
                <div className="flex items-center justify-between pt-1 text-[10px] text-neutral-400 font-montserrat border-t border-neutral-800/60">
                  <span className="flex items-center gap-1">
                    <ImageIcon className="w-3 h-3 text-[#D4AF37]" />
                    <span>{assignedCount} Assigned Photos</span>
                  </span>

                  <span
                    className="font-mono px-2 py-0.5 rounded-md flex items-center gap-1 text-[9px]"
                    style={{ backgroundColor: `${meta.color}22`, color: meta.color, border: `1px solid ${meta.color}44` }}
                  >
                    <IconComponent className="w-2.5 h-2.5" />
                    <span>{meta.label}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Active Scene Customizer */}
        {activeScene ? (
          <div className="lg:col-span-6 bg-[#171720] border border-[#D4AF37]/30 rounded-3xl p-5 space-y-5 text-left shadow-xl">
            
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <span className="text-[10px] font-cinzel text-[#D4AF37] font-bold uppercase tracking-widest block">
                  Editing Scene #{activeScene.sceneNumber}
                </span>
                <h3 className="font-cinzel text-base font-black text-white uppercase">
                  {activeScene.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#A8A8B3]">Duration:</span>
                <input
                  type="number"
                  min="5"
                  max="60"
                  value={activeScene.duration}
                  onChange={(e) => handleUpdateActiveScene({ duration: Number(e.target.value) })}
                  className="w-16 bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-lg px-2 py-1 text-xs text-white font-mono text-center"
                />
                <span className="text-xs text-[#A8A8B3]">sec</span>
              </div>
            </div>

            {/* Scene Subtitle & Narrative Description */}
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Scene Title & Subtitle
                </label>
                <input
                  type="text"
                  value={activeScene.title}
                  onChange={(e) => handleUpdateActiveScene({ title: e.target.value })}
                  placeholder="Scene Title"
                  className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-white font-montserrat focus:outline-none mb-2"
                />
                <input
                  type="text"
                  value={activeScene.subtitle}
                  onChange={(e) => handleUpdateActiveScene({ subtitle: e.target.value })}
                  placeholder="Poetic subtitle"
                  className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-[#F4D58D] font-playfair italic focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Cinematic Director Narrative Prompt
                </label>
                <textarea
                  rows={2}
                  value={activeScene.description}
                  onChange={(e) => handleUpdateActiveScene({ description: e.target.value })}
                  placeholder="Visual and camera directives..."
                  className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl p-3 text-xs text-[#A8A8B3] font-montserrat focus:outline-none resize-none"
                />
              </div>
            </div>

            {/* Screen Typography for this scene */}
            <div className="space-y-3 pt-2 border-t border-neutral-800">
              <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                Scene Overlay Typography
              </label>
              <input
                type="text"
                value={activeScene.textHeading || ''}
                onChange={(e) => handleUpdateActiveScene({ textHeading: e.target.value })}
                placeholder="Screen Heading (e.g. Every Special Day Has A Story...)"
                className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-white font-montserrat focus:outline-none"
              />
              <input
                type="text"
                value={activeScene.textBody || ''}
                onChange={(e) => handleUpdateActiveScene({ textBody: e.target.value })}
                placeholder="Screen Sub-heading / Emotional Quote"
                className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-[#A8A8B3] font-montserrat focus:outline-none"
              />
            </div>

            {/* Transition Selector with AI Harmonization Trigger */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <div className="flex items-center justify-between">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Scene In-Transition FX
                </label>
                
                <button
                  onClick={() => handleHarmonizeSceneForTransition(activeScene.transitionIn)}
                  disabled={isHarmonizingSingleScene}
                  className="px-2.5 py-1 rounded-lg bg-[#111118] hover:bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F4D58D] text-[10px] font-montserrat flex items-center gap-1 transition disabled:opacity-50"
                  title="Uses AI to align this scene's heading, description, and visual prompt with this transition effect"
                >
                  <Wand2 className="w-3 h-3 text-[#D4AF37]" />
                  <span>{isHarmonizingSingleScene ? 'Harmonizing...' : '⚡ AI Harmonize Scene for FX'}</span>
                </button>
              </div>

              {/* Transition Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {TRANSITIONS.map(t => {
                  const isSelected = activeScene.transitionIn === t;
                  const meta = TRANSITIONS_METADATA[t];
                  const Icon = meta.icon;
                  return (
                    <button
                      key={t}
                      onClick={() => handleHarmonizeSceneForTransition(t)}
                      className={`p-2.5 rounded-xl border text-left transition flex flex-col justify-between space-y-1 ${
                        isSelected
                          ? 'bg-[#111118] border-[#D4AF37] ring-1 ring-[#D4AF37] shadow-md'
                          : 'bg-[#111118]/60 border-neutral-800 hover:border-neutral-700'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5" style={{ color: meta.color }} />
                        <span className="font-cinzel text-[11px] font-bold text-white truncate">
                          {meta.label}
                        </span>
                      </div>
                      <p className="text-[9px] text-[#A8A8B3] font-montserrat line-clamp-2 leading-tight">
                        {meta.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Assigned Photos Section */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <div className="flex items-center justify-between">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Assigned Media Clips ({activeScene.assignedMediaIds?.length || 0})
                </label>
                <button
                  onClick={() => setIsAssigningMediaModal(true)}
                  className="px-2.5 py-1 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F4D58D] text-[11px] font-montserrat hover:bg-[#D4AF37]/30 transition"
                >
                  + Assign / Select Photos
                </button>
              </div>

              {/* Photos assigned chips */}
              <div className="flex items-center gap-2 overflow-x-auto py-2">
                {activeScene.assignedMediaIds && activeScene.assignedMediaIds.length > 0 ? (
                  activeScene.assignedMediaIds.map(mId => {
                    const media = project.media.find(m => m.id === mId);
                    if (!media) return null;
                    return (
                      <div key={mId} className="relative group shrink-0 w-16 h-16 rounded-xl overflow-hidden border border-[#D4AF37]/50">
                        <img src={media.thumbnailUrl} alt={media.fileName} className="w-full h-full object-cover" />
                        <button
                          onClick={() => handleToggleMediaAssignment(mId)}
                          className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 flex items-center justify-center text-red-400 transition"
                          title="Remove from this scene"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-[#A8A8B3] italic py-2">
                    {activeScene.sceneNumber === 1 ? 'Scene 1 displays the 3D Birthday Invitation card.' : 'No specific photos assigned (uses default timeline sequence).'}
                  </p>
                )}
              </div>
            </div>

          </div>
        ) : null}

      </div>

      {/* Media Assignment Modal */}
      {isAssigningMediaModal && activeScene && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-[#171720] border border-[#D4AF37]/40 rounded-3xl p-6 max-w-2xl w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <h3 className="font-cinzel text-base font-bold text-white">
                  Assign Photos to Scene #{activeScene.sceneNumber}: {activeScene.title}
                </h3>
                <p className="text-xs text-[#A8A8B3] font-montserrat">
                  Select which memories should appear during this scene's {activeScene.duration}s timeframe.
                </p>
              </div>

              <button
                onClick={() => setIsAssigningMediaModal(false)}
                className="p-1.5 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-h-[350px] overflow-y-auto p-1">
              {project.media.map(item => {
                const isSelected = activeScene.assignedMediaIds?.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => handleToggleMediaAssignment(item.id)}
                    className={`relative rounded-xl overflow-hidden aspect-square cursor-pointer border transition ${
                      isSelected
                        ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]'
                        : 'border-neutral-800 hover:border-neutral-700 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={item.thumbnailUrl} alt={item.fileName} className="w-full h-full object-cover" />
                    {isSelected && (
                      <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#D4AF37] text-black flex items-center justify-center text-xs font-bold shadow">
                        ✓
                      </div>
                    )}
                    <span className="absolute bottom-1 left-1 px-1 rounded bg-black/80 text-[8px] font-mono text-[#F4D58D]">
                      #{item.orderIndex + 1}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-neutral-800 flex justify-end">
              <button
                onClick={() => setIsAssigningMediaModal(false)}
                className="px-5 py-2 rounded-xl bg-[#D4AF37] text-[#08080C] font-cinzel font-bold text-xs"
              >
                Done Assigning
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step Navigation Bar */}
      <div className="pt-6 border-t border-neutral-800 flex items-center justify-between">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl bg-[#171720] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800 text-xs font-montserrat transition flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Invitation</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-bold text-xs shadow-lg shadow-[#D4AF37]/25 transition flex items-center gap-2"
        >
          <span>Continue to Multi-Track Timeline</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
