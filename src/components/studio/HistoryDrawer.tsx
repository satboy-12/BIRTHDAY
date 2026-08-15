import React from 'react';
import { History, Undo2, Redo2, Clock, CheckCircle2, RotateCcw, X, ArrowUpRight } from 'lucide-react';
import { HistoryItem } from '../../hooks/useProjectHistory';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  past: HistoryItem[];
  future: HistoryItem[];
  currentProjectName: string;
  onUndo: () => void;
  onRedo: () => void;
  onJumpToItem: (item: HistoryItem, indexInPast: number) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  past,
  future,
  currentProjectName,
  onUndo,
  onRedo,
  onJumpToItem
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end animate-fade-in select-none">
      <div className="w-full max-w-md bg-[#111118] border-l border-[#D4AF37]/30 h-full flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-cinzel text-base font-bold text-white">
                Version & Action History
              </h2>
              <p className="text-[10px] text-[#A8A8B3] font-montserrat">
                {past.length} past revisions • {future.length} redo steps
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-800/80 text-neutral-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Controls */}
        <div className="p-4 border-b border-neutral-800/80 bg-[#0c0c12] flex items-center justify-between gap-3">
          <button
            onClick={onUndo}
            disabled={past.length === 0}
            className="flex-1 py-2 px-3 rounded-xl bg-[#171720] hover:bg-neutral-800 disabled:opacity-30 border border-neutral-800 hover:border-[#D4AF37]/40 text-xs font-montserrat font-semibold text-white flex items-center justify-center gap-2 transition"
          >
            <Undo2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Undo ({past.length})</span>
            <kbd className="text-[9px] font-mono text-neutral-400 bg-black/40 px-1.5 py-0.5 rounded border border-neutral-700">⌘Z</kbd>
          </button>

          <button
            onClick={onRedo}
            disabled={future.length === 0}
            className="flex-1 py-2 px-3 rounded-xl bg-[#171720] hover:bg-neutral-800 disabled:opacity-30 border border-neutral-800 hover:border-[#D4AF37]/40 text-xs font-montserrat font-semibold text-white flex items-center justify-center gap-2 transition"
          >
            <Redo2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Redo ({future.length})</span>
            <kbd className="text-[9px] font-mono text-neutral-400 bg-black/40 px-1.5 py-0.5 rounded border border-neutral-700">⌘⇧Z</kbd>
          </button>
        </div>

        {/* Action List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          
          {/* Current State Indicator */}
          <div className="p-3 rounded-2xl bg-gradient-to-r from-[#D4AF37]/15 via-[#171720] to-[#171720] border border-[#D4AF37]/50 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse" />
              <div>
                <span className="text-xs font-montserrat font-bold text-[#F4D58D] block">
                  Current Active State
                </span>
                <span className="text-[10px] text-neutral-400 font-mono">
                  {currentProjectName || 'Active Birthday Film'}
                </span>
              </div>
            </div>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#F4D58D] border border-[#D4AF37]/30">
              NOW
            </span>
          </div>

          {/* Past History List (Reversed to show newest first) */}
          {past.length > 0 ? (
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-cinzel font-bold text-neutral-400 uppercase tracking-wider">
                  Undoable Actions (Past)
                </span>
                <span className="text-[10px] font-mono text-neutral-400">
                  Click to revert
                </span>
              </div>

              {past.slice().reverse().map((item, revIndex) => {
                const actualIndex = past.length - 1 - revIndex;
                const timeStr = new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      onJumpToItem(item, actualIndex);
                    }}
                    className="p-3 rounded-xl bg-[#171720]/80 hover:bg-[#1d1d28] border border-neutral-800 hover:border-[#D4AF37]/40 cursor-pointer transition flex items-center justify-between group"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 group-hover:bg-[#D4AF37] transition" />
                        <span className="text-xs font-montserrat font-semibold text-neutral-200 group-hover:text-white transition">
                          {item.description}
                        </span>
                      </div>
                      <span className="text-[10px] text-neutral-400 font-mono pl-3.5 block">
                        {timeStr}
                      </span>
                    </div>

                    <div className="opacity-0 group-hover:opacity-100 transition flex items-center gap-1 text-[10px] font-montserrat font-bold text-[#F4D58D]">
                      <span>Jump</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center text-neutral-400 space-y-2">
              <Clock className="w-8 h-8 mx-auto text-neutral-400 opacity-60" />
              <p className="text-xs font-montserrat">No previous edits yet</p>
              <p className="text-[10px] text-neutral-400">Edits to timeline, media, text, or effects will appear here</p>
            </div>
          )}

          {/* Future Redo List */}
          {future.length > 0 && (
            <div className="space-y-2 pt-4 border-t border-neutral-800/80">
              <span className="text-[10px] font-cinzel font-bold text-neutral-400 uppercase tracking-wider block px-1">
                Redoable Actions (Future)
              </span>

              {future.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-xl bg-neutral-900/60 border border-dashed border-neutral-800 text-neutral-400 flex items-center justify-between text-xs font-montserrat"
                >
                  <div className="flex items-center gap-2">
                    <Redo2 className="w-3 h-3 text-neutral-400" />
                    <span>{item.description}</span>
                  </div>
                  <span className="text-[9px] font-mono text-neutral-400">Step +{idx + 1}</span>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-800 bg-[#0c0c12] text-[11px] text-neutral-400 font-montserrat flex items-center justify-between">
          <span>Global Undo/Redo is active across all 10 tabs</span>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-lg bg-[#D4AF37] text-[#08080C] font-bold text-xs"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
