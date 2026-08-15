import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  Trash2, 
  Plus, 
  Check, 
  Sparkles, 
  Move, 
  Info, 
  RotateCcw,
  Camera,
  Layers
} from 'lucide-react';
import { PhotoItem } from '../types/video';
import { DEFAULT_PHOTOS } from '../data/defaultData';

interface PhotoManagerProps {
  isOpen: boolean;
  onClose: () => void;
  photos: PhotoItem[];
  onUpdatePhotos: (updated: PhotoItem[]) => void;
}

export const PhotoManager: React.FC<PhotoManagerProps> = ({
  isOpen,
  onClose,
  photos,
  onUpdatePhotos
}) => {
  const [activeTab, setActiveTab] = useState<'manage' | 'add'>('manage');
  const [newPhotoUrl, setNewPhotoUrl] = useState<string>('');
  const [newCaption, setNewCaption] = useState<string>('');
  const [newSubtitle, setNewSubtitle] = useState<string>('');
  const [newTargetScene, setNewTargetScene] = useState<number>(3);
  const [newKenBurnsMotion, setNewKenBurnsMotion] = useState<'zoom_in' | 'zoom_out' | 'pan_left' | 'pan_right'>('zoom_in');

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file: File, index: number) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        if (!base64) return;

        const newPhoto: PhotoItem = {
          id: `photo-${Date.now()}-${index}`,
          url: base64,
          caption: file.name.replace(/\.[^/.]+$/, ''),
          subtitle: 'Cherished memory of Keerthi',
          category: 'memories',
          sceneTarget: Math.min(7, Math.max(2, 2 + ((photos.length + index) % 6))),
          kenBurns: {
            scaleStart: 1.0,
            scaleEnd: 1.15,
            xStart: 0,
            xEnd: -2,
            yStart: 0,
            yEnd: -2
          }
        };

        onUpdatePhotos([...photos, newPhoto]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddUrl = () => {
    if (!newPhotoUrl.trim()) return;

    let kb = {
      scaleStart: 1.0,
      scaleEnd: 1.15,
      xStart: 0,
      xEnd: 0,
      yStart: 0,
      yEnd: -3
    };

    if (newKenBurnsMotion === 'zoom_out') {
      kb = { scaleStart: 1.18, scaleEnd: 1.0, xStart: 0, xEnd: 0, yStart: -2, yEnd: 0 };
    } else if (newKenBurnsMotion === 'pan_left') {
      kb = { scaleStart: 1.08, scaleEnd: 1.12, xStart: 3, xEnd: -3, yStart: 0, yEnd: 0 };
    } else if (newKenBurnsMotion === 'pan_right') {
      kb = { scaleStart: 1.08, scaleEnd: 1.12, xStart: -3, xEnd: 3, yStart: 0, yEnd: 0 };
    }

    const newItem: PhotoItem = {
      id: `photo-${Date.now()}`,
      url: newPhotoUrl.trim(),
      caption: newCaption || 'Special moment with Keerthi',
      subtitle: newSubtitle || '',
      category: newTargetScene === 4 ? 'sister' : newTargetScene === 5 ? 'emotional' : newTargetScene === 6 ? 'celebration' : newTargetScene === 7 ? 'finale' : 'memories',
      sceneTarget: newTargetScene,
      kenBurns: kb
    };

    onUpdatePhotos([...photos, newItem]);
    setNewPhotoUrl('');
    setNewCaption('');
    setNewSubtitle('');
    setActiveTab('manage');
  };

  const handleDeletePhoto = (id: string) => {
    if (photos.length <= 1) {
      alert('Please keep at least 1 photo for the video.');
      return;
    }
    onUpdatePhotos(photos.filter((p) => p.id !== id));
  };

  const handleUpdateSceneTarget = (id: string, newScene: number) => {
    onUpdatePhotos(
      photos.map((p) => (p.id === id ? { ...p, sceneTarget: newScene } : p))
    );
  };

  const handleResetDefaults = () => {
    if (confirm('Reset to original sample photographs?')) {
      onUpdatePhotos(DEFAULT_PHOTOS);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-neutral-900 border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-cinzel text-lg font-bold text-white">
                Keerthi's Photographs
              </h2>
              <p className="text-xs text-neutral-400 font-montserrat">
                Upload real photos preserving Keerthi's natural beauty and facial fidelity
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

        {/* Info Banner */}
        <div className="px-6 py-2.5 bg-amber-950/30 border-b border-amber-500/20 flex items-center gap-2.5 text-xs text-amber-200/90 font-montserrat">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            Photos are displayed with cinematic Ken Burns camera sweeps, maintaining 100% natural facial features without distortion.
          </span>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-between px-6 pt-4 border-b border-neutral-800">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('manage')}
              className={`pb-3 px-3 text-xs font-montserrat font-semibold flex items-center gap-1.5 border-b-2 transition ${
                activeTab === 'manage'
                  ? 'border-amber-400 text-amber-400'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Timeline Photos ({photos.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('add')}
              className={`pb-3 px-3 text-xs font-montserrat font-semibold flex items-center gap-1.5 border-b-2 transition ${
                activeTab === 'add'
                  ? 'border-amber-400 text-amber-400'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Upload / Add New</span>
            </button>
          </div>

          <button
            onClick={handleResetDefaults}
            className="text-xs font-montserrat text-neutral-400 hover:text-amber-300 flex items-center gap-1 pb-3 transition"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Defaults</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {activeTab === 'manage' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden group hover:border-amber-500/40 transition shadow-lg flex flex-col"
                >
                  {/* Photo Preview */}
                  <div className="relative aspect-[4/3] bg-neutral-900 overflow-hidden">
                    <img
                      src={photo.url}
                      alt={photo.caption || 'Photo'}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono text-amber-300 border border-amber-500/30">
                      #{idx + 1}
                    </div>

                    <button
                      onClick={() => handleDeletePhoto(photo.id)}
                      className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-red-950/80 hover:bg-red-800 text-red-300 flex items-center justify-center border border-red-500/40 transition opacity-0 group-hover:opacity-100"
                      title="Delete photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Settings per photo */}
                  <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-neutral-200 line-clamp-1">
                        {photo.caption || `Keerthi Photo ${idx + 1}`}
                      </p>
                      <p className="text-[11px] text-neutral-400 line-clamp-1">
                        {photo.subtitle || 'Cinematic tribute frame'}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-neutral-400 font-montserrat">
                        Assigned Scene:
                      </span>
                      <select
                        value={photo.sceneTarget}
                        onChange={(e) => handleUpdateSceneTarget(photo.id, parseInt(e.target.value))}
                        className="bg-neutral-900 border border-neutral-700 text-amber-300 rounded-lg px-2 py-1 text-xs font-medium focus:outline-none focus:border-amber-500"
                      >
                        <option value={2}>Scene 2 (Intro Awakening)</option>
                        <option value={3}>Scene 3 (Memories)</option>
                        <option value={4}>Scene 4 (Sister Bond)</option>
                        <option value={5}>Scene 5 (Emotional)</option>
                        <option value={6}>Scene 6 (Celebration)</option>
                        <option value={7}>Scene 7 (Finale)</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-xl mx-auto space-y-6">
              
              {/* File Dropzone */}
              <label className="border-2 border-dashed border-amber-500/40 hover:border-amber-400 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer bg-neutral-950/40 hover:bg-neutral-950/80 transition group text-center">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-cinzel text-sm font-bold text-white">
                    Select Keerthi's Photos From Computer
                  </p>
                  <p className="text-xs text-neutral-400 font-montserrat mt-1">
                    Upload JPG, PNG or WEBP photos (supports multiple selection)
                  </p>
                </div>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <div className="flex items-center gap-4 text-xs text-neutral-500">
                <div className="h-[1px] flex-1 bg-neutral-800" />
                <span>OR ADD VIA DIRECT IMAGE URL</span>
                <div className="h-[1px] flex-1 bg-neutral-800" />
              </div>

              {/* URL Input Form */}
              <div className="space-y-4 bg-neutral-950 p-5 rounded-2xl border border-neutral-800">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Image Direct URL
                  </label>
                  <input
                    type="url"
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/... or cloud image link"
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">
                      Caption
                    </label>
                    <input
                      type="text"
                      value={newCaption}
                      onChange={(e) => setNewCaption(e.target.value)}
                      placeholder="e.g. Cherished laughter"
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">
                      Target Scene
                    </label>
                    <select
                      value={newTargetScene}
                      onChange={(e) => setNewTargetScene(parseInt(e.target.value))}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value={2}>Scene 2 (Intro Awakening)</option>
                      <option value={3}>Scene 3 (Her Memories)</option>
                      <option value={4}>Scene 4 (The Sister Bond)</option>
                      <option value={5}>Scene 5 (Emotional Moment)</option>
                      <option value={6}>Scene 6 (Birthday Celebration)</option>
                      <option value={7}>Scene 7 (Final Wish)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Camera Movement Style (Ken Burns)
                  </label>
                  <select
                    value={newKenBurnsMotion}
                    onChange={(e) => setNewKenBurnsMotion(e.target.value as any)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="zoom_in">Slow Zoom In (Emotional & Intimate)</option>
                    <option value="zoom_out">Slow Zoom Out (Revealing Grace)</option>
                    <option value="pan_left">Gentle Pan Right to Left</option>
                    <option value="pan_right">Gentle Pan Left to Right</option>
                  </select>
                </div>

                <button
                  onClick={handleAddUrl}
                  disabled={!newPhotoUrl.trim()}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-neutral-950 font-montserrat font-bold text-xs shadow-lg shadow-amber-500/20 disabled:opacity-50 transition"
                >
                  Add Photo to Video
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-950/80 flex items-center justify-between">
          <p className="text-xs text-neutral-400">
            Total {photos.length} photographs sequenced in timeline
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-montserrat font-bold transition"
          >
            Done & Apply
          </button>
        </div>

      </div>
    </div>
  );
};
