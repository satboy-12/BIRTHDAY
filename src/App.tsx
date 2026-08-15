/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BirthdayProject, StudioTabId } from './types/studio';
import { projectService, syncTimelineClipsWithScenes } from './services/projectService';
import { useProjectHistory } from './hooks/useProjectHistory';
import { Navbar } from './components/studio/Navbar';
import { Sidebar } from './components/studio/Sidebar';
import { LandingPage } from './components/studio/LandingPage';
import { ProjectDetailsEditor } from './components/studio/ProjectDetailsEditor';
import { MediaManagerEditor } from './components/studio/MediaManagerEditor';
import { InvitationEditor } from './components/studio/InvitationEditor';
import { AIStoryEditor } from './components/studio/AIStoryEditor';
import { TimelineEditor } from './components/studio/TimelineEditor';
import { MusicStudioEditor } from './components/studio/MusicStudioEditor';
import { TextTypographyEditor } from './components/studio/TextTypographyEditor';
import { EffectsStudioEditor } from './components/studio/EffectsStudioEditor';
import { VoiceoverStudioEditor } from './components/studio/VoiceoverStudioEditor';
import { FullPreviewPlayer } from './components/studio/FullPreviewPlayer';
import { ExportModal } from './components/studio/ExportModal';
import { ProjectsView } from './components/studio/ProjectsView';
import { SettingsView } from './components/studio/SettingsView';
import { HistoryDrawer } from './components/studio/HistoryDrawer';
import { Undo2, Redo2, Sparkles, Check } from 'lucide-react';

export default function App() {
  const initialProject = projectService.getActiveProject();

  const {
    project,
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
  } = useProjectHistory(initialProject);

  const [activeTab, setActiveTab] = useState<StudioTabId>('overview');
  const [isLandingOpen, setIsLandingOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isProjectsModalOpen, setIsProjectsModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState<boolean>(false);

  // Auto-save project whenever it changes
  useEffect(() => {
    if (project) {
      projectService.saveProject(project);
    }
  }, [project]);

  const handleUpdateProject = (updates: Partial<BirthdayProject>, customActionLabel?: string) => {
    updateProject(updates, customActionLabel);
  };

  const handleSelectProject = (newProj: BirthdayProject) => {
    projectService.setActiveProjectId(newProj.id);
    resetHistory(newProj);
  };

  const handleCreateNewProject = () => {
    const created = projectService.createNewProject('Birthday Tribute');
    resetHistory(created);
    setIsProjectsModalOpen(false);
    setActiveTab('overview');
  };

  // Stepper navigation helpers
  const tabsOrder: StudioTabId[] = [
    'overview',
    'media',
    'invitation',
    'storyboard',
    'timeline',
    'music',
    'typography',
    'effects',
    'voiceover',
    'preview'
  ];

  const handleNextTab = () => {
    const currentIndex = tabsOrder.indexOf(activeTab);
    if (currentIndex < tabsOrder.length - 1) {
      setActiveTab(tabsOrder[currentIndex + 1]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevTab = () => {
    const currentIndex = tabsOrder.indexOf(activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabsOrder[currentIndex - 1]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#08080C] text-white flex flex-col selection:bg-[#D4AF37]/30 selection:text-[#F4D58D]">
      
      {/* Top Studio Navbar */}
      <Navbar
        currentProject={project}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onUpdateAspectRatio={(aspectRatio) => handleUpdateProject({ aspectRatio }, `Set Aspect Ratio to ${aspectRatio}`)}
        onOpenExport={() => setIsExportModalOpen(true)}
        onOpenProjects={() => setIsProjectsModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        onOpenLanding={() => setIsLandingOpen(true)}
        onOpenAIStory={() => setActiveTab('storyboard')}
        onOpenFullscreen={() => setActiveTab('preview')}
        onUndo={undo}
        onRedo={redo}
        canUndo={canUndo}
        canRedo={canRedo}
        undoCount={past.length}
        redoCount={future.length}
        onOpenHistory={() => setIsHistoryDrawerOpen(true)}
      />

      {/* Main Studio Body (Sidebar + Active Editor Canvas) */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Studio Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          mediaCount={project.media?.length || 0}
          sceneCount={project.scenes?.length || 0}
          onOpenProjects={() => setIsProjectsModalOpen(true)}
          onOpenSettings={() => setIsSettingsModalOpen(true)}
        />

        {/* Center Workspace */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-[#08080C] via-[#0D0D14] to-[#08080C] p-3 sm:p-6 flex flex-col items-center">
          
          {/* STEP 1: Overview & Details */}
          {activeTab === 'overview' && (
            <ProjectDetailsEditor
              project={project}
              onUpdateProject={(updates) => handleUpdateProject(updates, 'Edited Recipient Details')}
              onNext={handleNextTab}
            />
          )}

          {/* STEP 2: Media Management & Photos */}
          {activeTab === 'media' && (
            <MediaManagerEditor
              mediaList={project.media}
              onUpdateMediaList={(media) => handleUpdateProject({ media }, 'Updated Media Photos & Captions')}
              onNext={handleNextTab}
              onPrev={handlePrevTab}
            />
          )}

          {/* STEP 3: 3D Royal Invitation */}
          {activeTab === 'invitation' && (
            <InvitationEditor
              project={project}
              onUpdateInvitation={(inv) => handleUpdateProject({ invitation: { ...project.invitation, ...inv } }, 'Edited 3D Royal Invitation')}
              onNext={handleNextTab}
              onPrev={handlePrevTab}
            />
          )}

          {/* STEP 4: AI Storyboard & Scenes */}
          {activeTab === 'storyboard' && (
            <AIStoryEditor
              project={project}
              onUpdateScenes={(scenes) => handleUpdateProject({
                scenes,
                timelineClips: syncTimelineClipsWithScenes(scenes, project.timelineClips)
              }, 'Updated Story Scenes & Transitions')}
              onNext={handleNextTab}
              onPrev={handlePrevTab}
            />
          )}

          {/* STEP 5: Multi-Track Timeline */}
          {activeTab === 'timeline' && (
            <TimelineEditor
              project={project}
              onUpdateTimeline={(timelineClips) => handleUpdateProject({ timelineClips }, 'Adjusted Timeline Tracks & Durations')}
              onNext={handleNextTab}
              onPrev={handlePrevTab}
            />
          )}

          {/* STEP 6: Music & Orchestral Soundtrack */}
          {activeTab === 'music' && (
            <MusicStudioEditor
              project={project}
              onUpdateMusic={(music) => handleUpdateProject({ music }, 'Changed Soundtrack & Score Settings')}
              onNext={handleNextTab}
              onPrev={handlePrevTab}
            />
          )}

          {/* STEP 7: Typography & Text FX */}
          {activeTab === 'typography' && (
            <TextTypographyEditor
              project={project}
              onUpdateProject={(updates) => handleUpdateProject(updates, 'Updated Typography & Text Styles')}
              onNext={handleNextTab}
              onPrev={handlePrevTab}
            />
          )}

          {/* STEP 8: Cinematic Effects & Color Grading */}
          {activeTab === 'effects' && (
            <EffectsStudioEditor
              project={project}
              onUpdateEffects={(effects) => handleUpdateProject({ effects: { ...project.effects, ...effects } }, 'Adjusted Cinematic FX & Particles')}
              onNext={handleNextTab}
              onPrev={handlePrevTab}
            />
          )}

          {/* STEP 9: AI Voiceover & Narration */}
          {activeTab === 'voiceover' && (
            <VoiceoverStudioEditor
              project={project}
              onUpdateVoiceover={(voiceover) => handleUpdateProject({ voiceover: { ...project.voiceover, ...voiceover } }, 'Updated Voiceover & Narration')}
              onNext={handleNextTab}
              onPrev={handlePrevTab}
            />
          )}

          {/* STEP 10: Full Preview Player */}
          {activeTab === 'preview' && (
            <FullPreviewPlayer
              project={project}
              onOpenExportModal={() => setIsExportModalOpen(true)}
            />
          )}

        </main>
      </div>

      {/* Floating Undo/Redo Action Toast */}
      {historyToast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce-in select-none">
          <div className="px-4 py-2.5 rounded-2xl bg-[#171720]/95 border border-[#D4AF37]/50 shadow-2xl backdrop-blur-xl flex items-center gap-2.5 text-xs font-montserrat text-white">
            {historyToast.type === 'undo' ? (
              <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                <Undo2 className="w-3.5 h-3.5" />
              </div>
            ) : historyToast.type === 'redo' ? (
              <div className="w-6 h-6 rounded-lg bg-[#4361EE]/20 flex items-center justify-center text-[#4361EE]">
                <Redo2 className="w-3.5 h-3.5" />
              </div>
            ) : (
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Check className="w-3.5 h-3.5" />
              </div>
            )}
            <span className="font-medium text-[#F4D58D]">{historyToast.message}</span>
          </div>
        </div>
      )}

      {/* Landing Page Showcase Modal */}
      {isLandingOpen && (
        <LandingPage
          project={project}
          onStartCreating={() => {
            setIsLandingOpen(false);
            setActiveTab('overview');
          }}
          onWatchPreview={() => {
            setIsLandingOpen(false);
            setActiveTab('preview');
          }}
          onClose={() => setIsLandingOpen(false)}
        />
      )}

      {/* Version & History Drawer */}
      <HistoryDrawer
        isOpen={isHistoryDrawerOpen}
        onClose={() => setIsHistoryDrawerOpen(false)}
        past={past}
        future={future}
        currentProjectName={project.name || `${project.birthdayPerson}'s Birthday Film`}
        onUndo={undo}
        onRedo={redo}
        onJumpToItem={jumpToHistoryItem}
      />

      {/* Export Modal */}
      <ExportModal
        project={project}
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />

      {/* Projects List Dialog */}
      {isProjectsModalOpen && (
        <ProjectsView
          currentProject={project}
          onSelectProject={handleSelectProject}
          onNewProject={handleCreateNewProject}
          onClose={() => setIsProjectsModalOpen(false)}
        />
      )}

      {/* Settings Dialog */}
      <SettingsView
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
      />

    </div>
  );
}
