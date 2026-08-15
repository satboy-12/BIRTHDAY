import React, { useRef, useState } from 'react';
import {
  FolderOpen,
  Plus,
  Copy,
  Trash2,
  Calendar,
  Sparkles,
  ArrowRight,
  Crown,
  Heart,
  Download,
  Upload,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { BirthdayProject } from '../../types/studio';
import { projectService } from '../../services/projectService';

interface ProjectsViewProps {
  currentProject: BirthdayProject;
  onSelectProject: (proj: BirthdayProject) => void;
  onNewProject: () => void;
  onClose: () => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  currentProject,
  onSelectProject,
  onNewProject,
  onClose
}) => {
  const [projectsList, setProjectsList] = useState<BirthdayProject[]>(() => {
    return projectService.getAllProjects();
  });
  const [notification, setNotification] = useState<{ message: string; isError?: boolean } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showNotice = (message: string, isError = false) => {
    setNotification({ message, isError });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDuplicate = (proj: BirthdayProject) => {
    const duplicated = projectService.duplicateProject(proj.id);
    if (duplicated) {
      setProjectsList(projectService.getAllProjects());
      showNotice(`Duplicated "${proj.birthdayPerson}" project.`);
    }
  };

  const handleDelete = (id: string) => {
    if (projectsList.length <= 1) return;
    const remaining = projectService.deleteProject(id);
    setProjectsList(remaining);
    if (currentProject.id === id && remaining[0]) {
      onSelectProject(remaining[0]);
    }
    showNotice('Project deleted successfully.');
  };

  const handleExportJSON = (proj: BirthdayProject, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const jsonStr = projectService.exportProjectAsJSON(proj);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${(proj.birthdayPerson || 'Birthday').toLowerCase()}_tribute_project.json`;
      a.click();
      URL.revokeObjectURL(url);
      showNotice(`Exported "${proj.birthdayPerson}" project as JSON.`);
    } catch (err) {
      showNotice('Failed to export project.', true);
    }
  };

  const handleImportJSONClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const imported = projectService.importProjectFromJSON(text);
        const updatedList = projectService.getAllProjects();
        setProjectsList(updatedList);
        onSelectProject(imported);
        showNotice(`Imported project for "${imported.birthdayPerson}"!`);
      } catch (err) {
        showNotice('Invalid project JSON file format.', true);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 select-none animate-fade-in">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".json,application/json"
        className="hidden"
      />

      <div className="bg-[#171720] border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 max-w-3xl w-full space-y-6 shadow-2xl relative text-left">
        
        {/* Toast */}
        {notification && (
          <div className={`absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl text-xs font-montserrat flex items-center gap-2 shadow-xl z-20 ${
            notification.isError
              ? 'bg-red-950/90 border border-red-500/50 text-red-200'
              : 'bg-[#111118] border border-[#D4AF37] text-[#F4D58D]'
          }`}>
            {notification.isError ? <AlertCircle className="w-4 h-4 text-red-400" /> : <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />}
            <span>{notification.message}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-cinzel font-bold tracking-widest uppercase">
              <FolderOpen className="w-4 h-4" />
              <span>Project Manager</span>
            </div>
            <h2 className="font-cinzel text-2xl font-black text-white">
              Birthday Tribute Projects ({projectsList.length})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleImportJSONClick}
              className="px-3.5 py-2 rounded-xl bg-[#111118] hover:bg-[#D4AF37]/20 border border-neutral-700 text-[#A8A8B3] hover:text-white font-montserrat text-xs flex items-center gap-1.5 transition"
              title="Import a previously saved project JSON file"
            >
              <Upload className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Import JSON</span>
            </button>

            <button
              onClick={onNewProject}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4D58D] text-[#08080C] font-cinzel font-bold text-xs shadow-md shadow-[#D4AF37]/20 flex items-center gap-1.5 hover:brightness-110 transition"
            >
              <Plus className="w-4 h-4" />
              <span>New Project</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-neutral-800 text-neutral-400 hover:text-white transition"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[460px] overflow-y-auto pr-1">
          {projectsList.map(proj => {
            const isCurrent = proj.id === currentProject.id;
            return (
              <div
                key={proj.id}
                onClick={() => { onSelectProject(proj); onClose(); }}
                className={`p-4 rounded-2xl border cursor-pointer transition space-y-3 relative group ${
                  isCurrent
                    ? 'bg-[#111118] border-[#D4AF37] ring-1 ring-[#D4AF37] shadow-lg shadow-[#D4AF37]/15'
                    : 'bg-[#111118]/60 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-[#D4AF37]" />
                    <span className="font-cinzel text-xs font-bold text-white uppercase tracking-wider truncate max-w-[160px]">
                      {proj.birthdayPerson || 'Birthday Project'}
                    </span>
                  </div>

                  {isCurrent && (
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#F4D58D] border border-[#D4AF37]/40">
                      CURRENT
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#A8A8B3] font-montserrat truncate">
                  {proj.name || 'Cinematic Tribute Film'}
                </p>

                <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono border-t border-neutral-800/80 pt-2">
                  <span>{proj.media.length} Photos • {proj.scenes.length} Scenes</span>
                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition">
                    <button
                      onClick={(e) => handleExportJSON(proj, e)}
                      className="p-1 rounded hover:bg-neutral-800 text-neutral-300 hover:text-[#D4AF37]"
                      title="Export Project JSON"
                    >
                      <Download className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDuplicate(proj); }}
                      className="p-1 rounded hover:bg-neutral-800 text-neutral-300 hover:text-white"
                      title="Duplicate"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    {projectsList.length > 1 && (
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDelete(proj.id); }}
                        className="p-1 rounded hover:bg-red-950/80 text-red-400"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
