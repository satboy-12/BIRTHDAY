import React, { useState, useRef } from 'react';
import {
  Image as ImageIcon,
  Upload,
  Plus,
  Trash2,
  Star,
  Sparkles,
  Move,
  Eye,
  Sliders,
  Check,
  Film,
  FolderOpen,
  Camera,
  ArrowRight,
  ArrowLeft,
  Heart,
  Maximize2,
  CheckSquare,
  Square,
  MinusSquare,
  Layers,
  ChevronDown,
  Tag,
  Video
} from 'lucide-react';
import { StudioMediaItem, MediaCategory, PhotoAnimationType } from '../../types/studio';
import { aiService } from '../../services/aiService';

interface MediaManagerEditorProps {
  mediaList: StudioMediaItem[];
  onUpdateMediaList: (updated: StudioMediaItem[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

const CATEGORIES: MediaCategory[] = [
  'CHILDHOOD',
  'MEMORIES',
  'FAMILY',
  'SIBLINGS',
  'FRIENDS',
  'CELEBRATIONS',
  'RECENT',
  'BEST MOMENTS'
];

const ANIMATION_TYPES: { id: PhotoAnimationType; label: string; desc: string }[] = [
  { id: 'ken_burns', label: 'Ken Burns Motion', desc: 'Slow cinematic pan & zoom' },
  { id: 'slow_zoom_in', label: 'Slow Zoom In', desc: 'Subtle focus push to subject' },
  { id: 'slow_zoom_out', label: 'Slow Zoom Out', desc: 'Revealing full atmosphere' },
  { id: 'pan_left', label: 'Pan Left Sweep', desc: 'Gentle horizontal cinematic drift' },
  { id: 'pan_right', label: 'Pan Right Sweep', desc: 'Rightward memory glide' },
  { id: 'parallax', label: '3D Parallax Depth', desc: 'Simulated multi-plane camera' },
  { id: 'cinematic_push', label: 'Dramatic Push', desc: 'Climactic emotional emphasis' },
  { id: 'floating_photo', label: 'Floating Memory', desc: 'Dreamy floating frame effect' },
];

export const MediaManagerEditor: React.FC<MediaManagerEditorProps> = ({
  mediaList,
  onUpdateMediaList,
  onNext,
  onPrev
}) => {
  const [selectedMediaId, setSelectedMediaId] = useState<string>(mediaList[0]?.id || '');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [isAIOrganizing, setIsAIOrganizing] = useState<boolean>(false);
  const [isFindingBestMoments, setIsFindingBestMoments] = useState<boolean>(false);
  const [previewModalUrl, setPreviewModalUrl] = useState<string | null>(null);
  const [bulkCategoryMenuOpen, setBulkCategoryMenuOpen] = useState<boolean>(false);
  const [bulkMotionMenuOpen, setBulkMotionMenuOpen] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeItem = mediaList.find(m => m.id === selectedMediaId) || mediaList[0];

  const displayedList = mediaList.filter(m => {
    if (filterCategory === 'ALL') return true;
    if (filterCategory === 'FAVORITES') return m.isFavorite;
    return m.category === filterCategory;
  });

  // Selection state helpers
  const displayedIds = displayedList.map(m => m.id);
  const selectedInDisplayed = displayedIds.filter(id => selectedIds.has(id));
  const isAllDisplayedSelected = displayedIds.length > 0 && selectedInDisplayed.length === displayedIds.length;
  const isPartiallySelected = selectedInDisplayed.length > 0 && !isAllDisplayedSelected;

  const handleToggleSelectOne = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelectAllDisplayed = () => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      displayedIds.forEach(id => next.add(id));
      return next;
    });
  };

  const handleDeselectAll = () => {
    setSelectedIds(new Set());
  };

  const handleDeselectDisplayed = () => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      displayedIds.forEach(id => next.delete(id));
      return next;
    });
  };

  const handleToggleSelectAll = () => {
    if (isAllDisplayedSelected) {
      handleDeselectDisplayed();
    } else {
      handleSelectAllDisplayed();
    }
  };

  const handleInvertSelection = () => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      displayedIds.forEach(id => {
        if (next.has(id)) next.delete(id);
        else next.add(id);
      });
      return next;
    });
  };

  // Bulk Operations
  const handleBulkDelete = () => {
    if (selectedIds.size === 0) return;
    if (mediaList.length <= selectedIds.size) {
      // Keep at least one item
      const remaining = mediaList.filter(m => !selectedIds.has(m.id));
      if (remaining.length === 0) return;
      onUpdateMediaList(remaining);
      setSelectedIds(new Set());
      setSelectedMediaId(remaining[0]?.id || '');
      return;
    }
    const filtered = mediaList.filter(m => !selectedIds.has(m.id));
    onUpdateMediaList(filtered);
    setSelectedIds(new Set());
    if (selectedIds.has(selectedMediaId)) {
      setSelectedMediaId(filtered[0]?.id || '');
    }
  };

  const handleBulkFavorite = (isFavorite: boolean) => {
    if (selectedIds.size === 0) return;
    const updated = mediaList.map(m =>
      selectedIds.has(m.id) ? { ...m, isFavorite } : m
    );
    onUpdateMediaList(updated);
  };

  const handleBulkSetCategory = (category: MediaCategory) => {
    if (selectedIds.size === 0) return;
    const updated = mediaList.map(m =>
      selectedIds.has(m.id) ? { ...m, category } : m
    );
    onUpdateMediaList(updated);
    setBulkCategoryMenuOpen(false);
  };

  const handleBulkSetMotion = (animationType: PhotoAnimationType) => {
    if (selectedIds.size === 0) return;
    const updated = mediaList.map(m =>
      selectedIds.has(m.id) ? { ...m, animationType } : m
    );
    onUpdateMediaList(updated);
    setBulkMotionMenuOpen(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newItems: StudioMediaItem[] = Array.from(files).map((file: File, idx: number) => {
      const url = URL.createObjectURL(file);
      return {
        id: `media-upload-${Date.now()}-${idx}`,
        projectId: activeItem?.projectId || 'current',
        type: file.type.startsWith('video') ? 'video' : 'photo',
        fileName: file.name,
        url: url,
        thumbnailUrl: url,
        category: 'MEMORIES',
        orderIndex: mediaList.length + idx,
        isFavorite: false,
        starRating: 5,
        animationType: 'ken_burns',
        caption: 'Cherished Moment',
        subtitle: 'A memory preserved in time',
        kenBurns: {
          scaleStart: 1.0,
          scaleEnd: 1.15,
          xStart: 0,
          xEnd: -2,
          yStart: 0,
          yEnd: -2
        }
      };
    });

    const updated = [...mediaList, ...newItems];
    onUpdateMediaList(updated);
    if (newItems[0]) setSelectedMediaId(newItems[0].id);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDeleteMedia = (id: string) => {
    if (mediaList.length <= 1) return;
    const filtered = mediaList.filter(m => m.id !== id);
    onUpdateMediaList(filtered);
    if (selectedMediaId === id) {
      setSelectedMediaId(filtered[0]?.id || '');
    }
    if (selectedIds.has(id)) {
      setSelectedIds(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const handleUpdateActiveItem = (changes: Partial<StudioMediaItem>) => {
    if (!activeItem) return;
    const updated = mediaList.map(item =>
      item.id === activeItem.id ? { ...item, ...changes } : item
    );
    onUpdateMediaList(updated);
  };

  const handleMoveMedia = (id: string, direction: 'up' | 'down') => {
    const index = mediaList.findIndex(m => m.id === id);
    if (index < 0) return;
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === mediaList.length - 1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const copy = [...mediaList];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;

    // re-index
    const reindexed = copy.map((m, idx) => ({ ...m, orderIndex: idx }));
    onUpdateMediaList(reindexed);
  };

  const handleAIOrganize = async () => {
    setIsAIOrganizing(true);
    try {
      const organized = await aiService.analyzeAndOrganizeMedia(mediaList);
      onUpdateMediaList(organized);
    } catch {}
    finally {
      setIsAIOrganizing(false);
    }
  };

  const handleAIBestMoments = async () => {
    setIsFindingBestMoments(true);
    try {
      const tagged = await aiService.findBestMomentsAI(mediaList);
      onUpdateMediaList(tagged);
    } catch {}
    finally {
      setIsFindingBestMoments(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 space-y-6 animate-fade-in select-none">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-800 pb-6 text-left">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase mb-1">
            <ImageIcon className="w-4 h-4" />
            <span>Step 2 • Media & Memory Sequencing</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-white">
            Photos & Cherished Memories ({mediaList.length})
          </h2>
          <p className="text-xs sm:text-sm text-[#A8A8B3] font-montserrat mt-1">
            Preserves 100% real faces. Select and deselect photos for bulk actions, organize story chapters, and configure Ken Burns motions.
          </p>
        </div>

        {/* Action Buttons: Upload & AI Organizers */}
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            multiple
            accept="image/*,video/*"
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4D58D] text-[#08080C] font-cinzel font-bold text-xs shadow-md shadow-[#D4AF37]/20 flex items-center gap-2 hover:brightness-110 transition cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Photos</span>
          </button>

          <button
            onClick={handleAIOrganize}
            disabled={isAIOrganizing}
            className="px-3.5 py-2.5 rounded-xl bg-[#171720] hover:bg-neutral-800 border border-[#D4AF37]/40 text-[#F4D58D] text-xs font-montserrat font-medium flex items-center gap-1.5 transition disabled:opacity-50 cursor-pointer"
            title="Auto-organize categories & motion sequence"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{isAIOrganizing ? 'Organizing...' : 'AI Auto-Sequence'}</span>
          </button>

          <button
            onClick={handleAIBestMoments}
            disabled={isFindingBestMoments}
            className="px-3.5 py-2.5 rounded-xl bg-[#171720] hover:bg-neutral-800 border border-[#D4AF37]/40 text-[#F4D58D] text-xs font-montserrat font-medium flex items-center gap-1.5 transition disabled:opacity-50 cursor-pointer"
            title="Identify 5-Star Highlight Moments"
          >
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>{isFindingBestMoments ? 'Scanning...' : 'Best Moments AI'}</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setFilterCategory('ALL')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap cursor-pointer ${
            filterCategory === 'ALL'
              ? 'bg-[#D4AF37] text-[#08080C] font-bold shadow-md shadow-[#D4AF37]/20'
              : 'bg-[#171720] text-[#A8A8B3] hover:text-white border border-neutral-800'
          }`}
        >
          All Photos ({mediaList.length})
        </button>

        <button
          onClick={() => setFilterCategory('FAVORITES')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap flex items-center gap-1 cursor-pointer ${
            filterCategory === 'FAVORITES'
              ? 'bg-rose-600 text-white font-bold'
              : 'bg-[#171720] text-[#A8A8B3] hover:text-white border border-neutral-800'
          }`}
        >
          <Heart className="w-3 h-3 fill-current text-rose-400" />
          <span>Star Highlights ({mediaList.filter(m => m.isFavorite).length})</span>
        </button>

        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap cursor-pointer ${
              filterCategory === cat
                ? 'bg-[#D4AF37]/20 text-[#F4D58D] border border-[#D4AF37]'
                : 'bg-[#171720] text-[#A8A8B3] hover:text-white border border-neutral-800'
            }`}
          >
            {cat} ({mediaList.filter(m => m.category === cat).length})
          </button>
        ))}
      </div>

      {/* Select / Deselect Toolbar & Bulk Operations Bar */}
      <div className="bg-[#171720] border border-[#D4AF37]/30 rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-lg">
        
        {/* Left: Select All / Deselect All / Invert */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleToggleSelectAll}
            className="px-3 py-1.5 rounded-xl bg-[#111118] hover:bg-neutral-800 border border-neutral-700 text-xs font-montserrat font-semibold text-white flex items-center gap-2 transition cursor-pointer"
          >
            {isAllDisplayedSelected ? (
              <CheckSquare className="w-4 h-4 text-[#D4AF37]" />
            ) : isPartiallySelected ? (
              <MinusSquare className="w-4 h-4 text-[#F4D58D]" />
            ) : (
              <Square className="w-4 h-4 text-neutral-400" />
            )}
            <span>{isAllDisplayedSelected ? 'Deselect All' : 'Select All'}</span>
          </button>

          {selectedIds.size > 0 && (
            <button
              onClick={handleDeselectAll}
              className="px-3 py-1.5 rounded-xl bg-[#111118] hover:bg-neutral-800 border border-neutral-700 text-xs font-montserrat text-neutral-300 hover:text-white transition cursor-pointer"
            >
              Clear Selection
            </button>
          )}

          <button
            onClick={handleInvertSelection}
            className="px-3 py-1.5 rounded-xl bg-[#111118] hover:bg-neutral-800 border border-neutral-700 text-xs font-montserrat text-neutral-300 hover:text-white transition cursor-pointer hidden sm:inline-flex"
          >
            Invert Selection
          </button>

          <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#08080C] border border-neutral-800 text-[#F4D58D]">
            {selectedIds.size} of {mediaList.length} selected
          </span>
        </div>

        {/* Right: Bulk Action Buttons (Active when items are selected) */}
        {selectedIds.size > 0 ? (
          <div className="flex flex-wrap items-center gap-2 animate-fade-in relative">
            
            {/* Bulk Star / Favorite */}
            <button
              onClick={() => handleBulkFavorite(true)}
              className="px-3 py-1.5 rounded-xl bg-[#111118] hover:bg-neutral-800 border border-neutral-700 text-xs font-montserrat text-rose-300 hover:text-rose-200 flex items-center gap-1.5 transition cursor-pointer"
              title="Add Star Highlight to selected"
            >
              <Heart className="w-3.5 h-3.5 fill-current text-rose-500" />
              <span>Favorite ({selectedIds.size})</span>
            </button>

            {/* Bulk Set Category Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setBulkCategoryMenuOpen(!bulkCategoryMenuOpen);
                  setBulkMotionMenuOpen(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-[#111118] hover:bg-neutral-800 border border-neutral-700 text-xs font-montserrat text-white flex items-center gap-1.5 transition cursor-pointer"
              >
                <Tag className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Move to Category</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {bulkCategoryMenuOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-48 bg-[#111118] border border-[#D4AF37]/40 rounded-xl shadow-2xl p-1.5 z-40 space-y-1">
                  <span className="text-[10px] font-cinzel font-bold text-[#F4D58D] px-2 py-1 block">
                    Assign Category:
                  </span>
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => handleBulkSetCategory(cat)}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-montserrat text-neutral-300 hover:bg-[#171720] hover:text-white transition"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Bulk Set Camera Motion Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setBulkMotionMenuOpen(!bulkMotionMenuOpen);
                  setBulkCategoryMenuOpen(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-[#111118] hover:bg-neutral-800 border border-neutral-700 text-xs font-montserrat text-white flex items-center gap-1.5 transition cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 text-[#00b4d8]" />
                <span>Apply Motion</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {bulkMotionMenuOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-56 bg-[#111118] border border-[#D4AF37]/40 rounded-xl shadow-2xl p-1.5 z-40 space-y-1">
                  <span className="text-[10px] font-cinzel font-bold text-[#F4D58D] px-2 py-1 block">
                    Set Camera Movement:
                  </span>
                  {ANIMATION_TYPES.map(motion => (
                    <button
                      key={motion.id}
                      onClick={() => handleBulkSetMotion(motion.id)}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-montserrat text-neutral-300 hover:bg-[#171720] hover:text-white transition block"
                    >
                      <div className="font-semibold">{motion.label}</div>
                      <div className="text-[10px] text-neutral-400">{motion.desc}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Bulk Delete */}
            <button
              onClick={handleBulkDelete}
              className="px-3 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-800/60 text-xs font-montserrat text-rose-300 hover:text-white flex items-center gap-1.5 transition cursor-pointer"
              title="Delete all selected photos"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete ({selectedIds.size})</span>
            </button>

          </div>
        ) : (
          <span className="text-xs text-neutral-400 font-montserrat italic">
            Click checkboxes on photos to select multiple
          </span>
        )}
      </div>

      {/* Main Workspace: Left Grid Gallery / Right Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Media Grid */}
        <div className="lg:col-span-7 bg-[#111118] border border-neutral-800/80 rounded-2xl p-4 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#A8A8B3] px-1">
            <span>Click checkbox to select/deselect • Click card to inspect</span>
            <span>{displayedList.length} items showing</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[560px] overflow-y-auto pr-1">
            {displayedList.map((item) => {
              const isInspected = item.id === selectedMediaId;
              const isChecked = selectedIds.has(item.id);

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedMediaId(item.id)}
                  className={`group relative rounded-xl overflow-hidden aspect-square cursor-pointer border transition duration-300 ${
                    isChecked
                      ? 'border-[#D4AF37] ring-2 ring-[#D4AF37] shadow-lg shadow-[#D4AF37]/30 scale-[1.02] bg-[#1a1812]'
                      : isInspected
                      ? 'border-[#00b4d8] ring-2 ring-[#00b4d8]/50 shadow-lg shadow-[#00b4d8]/20'
                      : 'border-neutral-800 hover:border-neutral-700 opacity-85 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.thumbnailUrl}
                    alt={item.fileName}
                    className="w-full h-full object-cover"
                  />

                  {/* Top-Left: Checkbox for Select / Deselect */}
                  <div
                    onClick={(e) => handleToggleSelectOne(item.id, e)}
                    className="absolute top-2 left-2 z-20 cursor-pointer"
                    title={isChecked ? 'Deselect photo' : 'Select photo'}
                  >
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center transition backdrop-blur-md ${
                        isChecked
                          ? 'bg-[#D4AF37] text-[#08080C] shadow-md shadow-[#D4AF37]/40 ring-1 ring-white'
                          : 'bg-black/60 text-white/60 hover:text-white border border-white/30 hover:border-white'
                      }`}
                    >
                      {isChecked ? (
                        <Check className="w-4 h-4 stroke-[3]" />
                      ) : (
                        <Square className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-2 left-10 flex flex-col gap-1 items-start pointer-events-none">
                    <span className="px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-md text-[9px] font-mono text-[#F4D58D] border border-[#D4AF37]/30">
                      #{item.orderIndex + 1}
                    </span>
                    {item.aiMomentTag && (
                      <span className="px-1.5 py-0.5 rounded bg-[#D4AF37]/90 text-[8px] font-bold text-black shadow-sm">
                        {item.aiMomentTag}
                      </span>
                    )}
                  </div>

                  {/* Favorite button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      const updated = mediaList.map(m =>
                        m.id === item.id ? { ...m, isFavorite: !m.isFavorite } : m
                      );
                      onUpdateMediaList(updated);
                    }}
                    className={`absolute top-2 right-2 p-1 rounded-full backdrop-blur-md transition z-20 ${
                      item.isFavorite
                        ? 'bg-rose-500/90 text-white shadow-md'
                        : 'bg-black/50 text-white/70 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${item.isFavorite ? 'fill-current' : ''}`} />
                  </button>

                  {/* Bottom info bar */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent p-2 text-left pointer-events-none">
                    <span className="text-[9px] uppercase font-cinzel text-[#D4AF37] block truncate font-semibold">
                      {item.category}
                    </span>
                    <p className="text-[10px] text-white truncate font-montserrat">
                      {item.caption || item.fileName}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Media Inspector & Ken Burns Settings */}
        {activeItem ? (
          <div className="lg:col-span-5 bg-[#171720] border border-[#D4AF37]/30 rounded-2xl p-5 space-y-5 text-left shadow-xl shadow-black/40">
            
            {/* Header with quick controls */}
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => handleToggleSelectOne(activeItem.id, e)}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition ${
                    selectedIds.has(activeItem.id)
                      ? 'bg-[#D4AF37] text-[#08080C]'
                      : 'bg-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                  title="Select / Deselect this item"
                >
                  {selectedIds.has(activeItem.id) ? (
                    <Check className="w-4 h-4 stroke-[3]" />
                  ) : (
                    <Square className="w-3.5 h-3.5" />
                  )}
                </button>
                <span className="text-xs font-cinzel font-bold text-white uppercase tracking-wider truncate max-w-[160px]">
                  {activeItem.fileName}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleMoveMedia(activeItem.id, 'up')}
                  className="p-1.5 rounded-lg bg-[#111118] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800 text-xs cursor-pointer"
                  title="Move earlier in timeline"
                >
                  ↑ Up
                </button>
                <button
                  onClick={() => handleMoveMedia(activeItem.id, 'down')}
                  className="p-1.5 rounded-lg bg-[#111118] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800 text-xs cursor-pointer"
                  title="Move later in timeline"
                >
                  ↓ Down
                </button>
                <button
                  onClick={() => handleDeleteMedia(activeItem.id)}
                  className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 border border-red-800/40 cursor-pointer"
                  title="Delete memory"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Media Large Preview Box */}
            <div className="relative rounded-xl overflow-hidden aspect-video border border-neutral-800 bg-black group/preview">
              <img
                src={activeItem.url}
                alt={activeItem.fileName}
                className="w-full h-full object-cover transition duration-1000 group-hover/preview:scale-105"
              />

              <button
                onClick={() => setPreviewModalUrl(activeItem.url)}
                className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/70 backdrop-blur-md text-white hover:text-[#D4AF37] border border-white/20 transition cursor-pointer"
                title="View Full Resolution"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>

              <div className="absolute top-2 left-2">
                <span className="px-2 py-0.5 rounded-full bg-[#08080C]/80 backdrop-blur-md border border-[#D4AF37]/40 text-[#F4D58D] text-[10px] font-mono">
                  100% Real Photo
                </span>
              </div>
            </div>

            {/* Category Selector */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                Story Chapter Category
              </label>
              <select
                value={activeItem.category}
                onChange={(e) => handleUpdateActiveItem({ category: e.target.value as MediaCategory })}
                className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-white font-montserrat focus:outline-none"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Camera Motion & Ken Burns Animation */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                Cinematic Camera Movement
              </label>
              <select
                value={activeItem.animationType || 'ken_burns'}
                onChange={(e) => handleUpdateActiveItem({ animationType: e.target.value as PhotoAnimationType })}
                className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-white font-montserrat focus:outline-none"
              >
                {ANIMATION_TYPES.map(a => (
                  <option key={a.id} value={a.id}>
                    {a.label} — {a.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* Caption & Subtitle Overlays */}
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Screen Heading Overlay
                </label>
                <input
                  type="text"
                  value={activeItem.caption || ''}
                  onChange={(e) => handleUpdateActiveItem({ caption: e.target.value })}
                  placeholder="e.g. Every special day has a story..."
                  className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-white font-montserrat focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-cinzel font-bold text-[#F4D58D] uppercase">
                  Screen Subtitle
                </label>
                <input
                  type="text"
                  value={activeItem.subtitle || ''}
                  onChange={(e) => handleUpdateActiveItem({ subtitle: e.target.value })}
                  placeholder="e.g. And this one is about you, Keerthi."
                  className="w-full bg-[#111118] border border-neutral-800 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-[#A8A8B3] font-montserrat focus:outline-none"
                />
              </div>
            </div>

            {/* Star Rating & AI Highlight */}
            <div className="flex items-center justify-between pt-2 border-t border-neutral-800">
              <div className="flex items-center gap-1">
                <span className="text-[11px] text-[#A8A8B3] font-montserrat mr-2">Highlight:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleUpdateActiveItem({ starRating: star, isFavorite: star === 5 })}
                    className="p-1 hover:scale-110 transition cursor-pointer"
                  >
                    <Star
                      className={`w-3.5 h-3.5 ${
                        (activeItem.starRating || 4) >= star
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-neutral-600'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                <Check className="w-3 h-3" />
                <span>Ready for Render</span>
              </span>
            </div>

          </div>
        ) : null}

      </div>

      {/* Step Navigation Bar */}
      <div className="pt-6 border-t border-neutral-800 flex items-center justify-between">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl bg-[#171720] hover:bg-neutral-800 text-[#A8A8B3] hover:text-white border border-neutral-800 text-xs font-montserrat transition flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Details</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4D58D] to-[#D4AF37] hover:brightness-110 text-[#08080C] font-cinzel font-bold text-xs shadow-lg shadow-[#D4AF37]/25 transition flex items-center gap-2 cursor-pointer"
        >
          <span>Continue to Birthday Invitation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Lightbox Modal */}
      {previewModalUrl && (
        <div
          onClick={() => setPreviewModalUrl(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer"
        >
          <img
            src={previewModalUrl}
            alt="Preview"
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-2xl border border-[#D4AF37]/40 shadow-2xl"
          />
        </div>
      )}

    </div>
  );
};
