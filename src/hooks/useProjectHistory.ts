import { useState, useCallback, useEffect, useRef } from 'react';
import { BirthdayProject } from '../types/studio';

export interface HistoryItem {
  id: string;
  timestamp: number;
  description: string;
  project: BirthdayProject;
}

const MAX_HISTORY_LENGTH = 50;

function deepClone<T>(obj: T): T {
  if (typeof structuredClone === 'function') {
    try {
      return structuredClone(obj);
    } catch {
      // fallback if symbols or functions present
    }
  }
  return JSON.parse(JSON.stringify(obj));
}

function deriveActionDescription(prev: BirthdayProject, next: Partial<BirthdayProject>): string {
  if (next.timelineClips && next.timelineClips !== prev.timelineClips) {
    return 'Updated Timeline Track';
  }
  if (next.scenes && next.scenes !== prev.scenes) {
    if (next.scenes.length !== prev.scenes.length) {
      return next.scenes.length > prev.scenes.length ? 'Added Story Scene' : 'Removed Story Scene';
    }
    return 'Reordered Story Scenes';
  }
  if (next.media && next.media !== prev.media) {
    if (next.media.length !== prev.media.length) {
      return next.media.length > prev.media.length ? 'Added Media Photos' : 'Removed Media Item';
    }
    return 'Updated Media Captions / Order';
  }
  if (next.invitation && next.invitation !== prev.invitation) {
    return 'Customized 3D Royal Invitation';
  }
  if (next.music && next.music !== prev.music) {
    return 'Changed Music Score / Volume';
  }
  if (next.effects && next.effects !== prev.effects) {
    return 'Modified Cinematic FX / Color Grade';
  }
  if (next.voiceover && next.voiceover !== prev.voiceover) {
    return 'Updated Voiceover & Narration';
  }
  if (next.birthdayPerson && next.birthdayPerson !== prev.birthdayPerson) {
    return `Changed Recipient to ${next.birthdayPerson}`;
  }
  if (next.aspectRatio && next.aspectRatio !== prev.aspectRatio) {
    return `Changed Aspect Ratio to ${next.aspectRatio}`;
  }
  if (next.personalMessage && next.personalMessage !== prev.personalMessage) {
    return 'Updated Birthday Dedication';
  }
  return 'Updated Project Settings';
}

export function useProjectHistory(initialProject: BirthdayProject) {
  // Past stack of states
  const [past, setPast] = useState<HistoryItem[]>([]);
  // Current active project state
  const [present, setPresent] = useState<BirthdayProject>(() => initialProject);
  // Future stack of states (for Redo)
  const [future, setFuture] = useState<HistoryItem[]>([]);

  // Last feedback notification for undo/redo
  const [historyToast, setHistoryToast] = useState<{ message: string; type: 'undo' | 'redo' | 'save' } | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showToast = useCallback((message: string, type: 'undo' | 'redo' | 'save') => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setHistoryToast({ message, type });
    toastTimeoutRef.current = setTimeout(() => {
      setHistoryToast(null);
    }, 2400);
  }, []);

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;

  /**
   * Push a new state into the history stack and update present
   */
  const updateProject = useCallback((
    updates: Partial<BirthdayProject> | ((prev: BirthdayProject) => Partial<BirthdayProject>),
    customActionLabel?: string
  ) => {
    setPresent((currentPresent) => {
      const resolvedUpdates = typeof updates === 'function' ? updates(currentPresent) : updates;
      
      const actionLabel = customActionLabel || deriveActionDescription(currentPresent, resolvedUpdates);
      
      const newPresent: BirthdayProject = {
        ...currentPresent,
        ...resolvedUpdates,
        updatedAt: new Date().toISOString()
      };

      // Push current present to past history
      setPast((prevPast) => {
        const historyEntry: HistoryItem = {
          id: `hist-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          timestamp: Date.now(),
          description: actionLabel,
          project: deepClone(currentPresent)
        };
        const newPast = [...prevPast, historyEntry];
        if (newPast.length > MAX_HISTORY_LENGTH) {
          return newPast.slice(newPast.length - MAX_HISTORY_LENGTH);
        }
        return newPast;
      });

      // Clear future on new branch of actions
      setFuture([]);

      return newPresent;
    });
  }, []);

  /**
   * Undo to previous state
   */
  const undo = useCallback(() => {
    setPast((prevPast) => {
      if (prevPast.length === 0) return prevPast;

      const previousItem = prevPast[prevPast.length - 1];
      const newPast = prevPast.slice(0, prevPast.length - 1);

      setPresent((currentPresent) => {
        // Push current present into future
        setFuture((prevFuture) => [
          {
            id: `hist-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            timestamp: Date.now(),
            description: previousItem.description,
            project: deepClone(currentPresent)
          },
          ...prevFuture
        ]);

        showToast(`Undone: ${previousItem.description}`, 'undo');
        return deepClone(previousItem.project);
      });

      return newPast;
    });
  }, [showToast]);

  /**
   * Redo to future state
   */
  const redo = useCallback(() => {
    setFuture((prevFuture) => {
      if (prevFuture.length === 0) return prevFuture;

      const nextItem = prevFuture[0];
      const newFuture = prevFuture.slice(1);

      setPresent((currentPresent) => {
        // Push current present into past
        setPast((prevPast) => [
          ...prevPast,
          {
            id: `hist-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            timestamp: Date.now(),
            description: nextItem.description,
            project: deepClone(currentPresent)
          }
        ]);

        showToast(`Redone: ${nextItem.description}`, 'redo');
        return deepClone(nextItem.project);
      });

      return newFuture;
    });
  }, [showToast]);

  /**
   * Time travel / Jump to a specific snapshot in history
   */
  const jumpToHistoryItem = useCallback((targetItem: HistoryItem, targetIndexInPast: number) => {
    setPast((prevPast) => {
      const itemsToMoveToFuture = prevPast.slice(targetIndexInPast + 1);
      const newPast = prevPast.slice(0, targetIndexInPast);

      setPresent((currentPresent) => {
        const futureItems: HistoryItem[] = [
          ...itemsToMoveToFuture.reverse(),
          {
            id: `hist-${Date.now()}`,
            timestamp: Date.now(),
            description: 'Current State',
            project: deepClone(currentPresent)
          }
        ];
        setFuture(futureItems);
        showToast(`Jumped to: ${targetItem.description}`, 'undo');
        return deepClone(targetItem.project);
      });

      return newPast;
    });
  }, [showToast]);

  /**
   * Reset whole project history (e.g. when user switches projects)
   */
  const resetHistory = useCallback((newProject: BirthdayProject) => {
    setPast([]);
    setFuture([]);
    setPresent(deepClone(newProject));
    setHistoryToast(null);
  }, []);

  /**
   * Global Keyboard Shortcuts for Undo & Redo:
   * Ctrl+Z or Cmd+Z -> Undo
   * Ctrl+Shift+Z or Cmd+Shift+Z or Ctrl+Y or Cmd+Y -> Redo
   */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const isCmdOrCtrl = isMac ? e.metaKey : e.ctrlKey;

      if (!isCmdOrCtrl) return;

      const target = e.target as HTMLElement | null;
      // If user is actively typing inside an input/textarea/editable, don't hijack unless desired
      const isTextInput = target && (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      );

      // Check for Redo (Cmd/Ctrl + Shift + Z or Cmd/Ctrl + Y)
      if ((e.shiftKey && e.key.toLowerCase() === 'z') || e.key.toLowerCase() === 'y') {
        if (!isTextInput || e.key.toLowerCase() === 'y') {
          e.preventDefault();
          redo();
        }
      }
      // Check for Undo (Cmd/Ctrl + Z without Shift)
      else if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
        if (!isTextInput) {
          e.preventDefault();
          undo();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [undo, redo]);

  return {
    project: present,
    updateProject,
    undo,
    redo,
    canUndo,
    canRedo,
    past,
    future,
    jumpToHistoryItem,
    resetHistory,
    historyToast
  };
}
