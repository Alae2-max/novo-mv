import React, { useState } from "react";
import { 
  Database, HardDrive, Download, Clock, Plus, Trash2, 
  Copy, Play, FileJson, Upload, ExternalLink, ShieldAlert, CheckCircle, Flame, Layers 
} from "lucide-react";
import { DistroProject, BuildRecord, DashboardStats } from "../types";

interface DashboardProps {
  stats: DashboardStats;
  savedProjects: DistroProject[];
  buildHistory: BuildRecord[];
  onLoadProject: (proj: DistroProject) => void;
  onCloneProject: (proj: DistroProject) => void;
  onDeleteProject: (id: string) => void;
  onImportConfig: (jsonStr: string) => void;
  onDownloadIso: (buildId: string) => void;
  activeBuilderTab: () => void;
}

export default function Dashboard({
  stats,
  savedProjects,
  buildHistory,
  onLoadProject,
  onCloneProject,
  onDeleteProject,
  onImportConfig,
  onDownloadIso,
  activeBuilderTab
}: DashboardProps) {
  const [importText, setImportText] = useState("");
  const [showImportArea, setShowImportArea] = useState(false);
  const [importError, setImportError] = useState("");
  const [importSuccess, setImportSuccess] = useState(false);

  const handleImport = () => {
    try {
      setImportError("");
      const parsed = JSON.parse(importText);
      if (!parsed.name || !parsed.base || !parsed.kernel || !parsed.desktop) {
        throw new Error("Missing required config attributes (name, base, kernel, desktop).");
      }
      onImportConfig(importText);
      setImportSuccess(true);
      setImportText("");
      setTimeout(() => {
        setImportSuccess(false);
        setShowImportArea(false);
      }, 2000);
    } catch (e: any) {
      setImportError(e.message || "Invalid JSON formatting. Please check syntax.");
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type === "application/json") {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setImportText(text);
        setShowImportArea(true);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Telemetry Bento Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-4 flex items-center gap-4 backdrop-blur">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/10">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Total Builds</p>
            <p className="text-xl font-bold text-zinc-200 mt-0.5">{stats.totalBuilds}</p>
          </div>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-4 flex items-center gap-4 backdrop-blur">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/10">
            <HardDrive className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Storage Used</p>
            <p className="text-xl font-bold text-zinc-200 mt-0.5">{stats.storageUsed}</p>
          </div>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-4 flex items-center gap-4 backdrop-blur">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/10">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Avg Duration</p>
            <p className="text-xl font-bold text-zinc-200 mt-0.5">{stats.avgDuration}</p>
          </div>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-4 flex items-center gap-4 backdrop-blur">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-400 border border-yellow-500/10">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Downloads</p>
            <p className="text-xl font-bold text-zinc-200 mt-0.5">{stats.totalDownloads}</p>
          </div>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-4 col-span-2 lg:col-span-1 flex items-center gap-4 backdrop-blur">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/10">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Saved Templates</p>
            <p className="text-xl font-bold text-zinc-200 mt-0.5">{stats.savedCount}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Saved Custom Projects */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-sm font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
                <Database className="w-4.5 h-4.5 text-emerald-500" />
                Custom Distro Templates
              </h2>
              <p className="text-[11px] text-zinc-500">Load or clone custom visual OS builds stored in the matrix directory.</p>
            </div>
            <button
              onClick={activeBuilderTab}
              className="px-3 py-1.5 text-[11px] bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-lg flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-500/5"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3px]" /> CREATE NEW OS
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedProjects.map((proj) => (
              <div 
                key={proj.id} 
                className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-4 hover:border-zinc-700/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-zinc-200 text-xs truncate max-w-[150px]">{proj.name}</h3>
                    <span className="text-[9px] font-mono text-zinc-500 bg-zinc-950/40 border border-zinc-800/60 px-1.5 py-0.5 rounded">
                      {proj.base}
                    </span>
                  </div>

                  <div className="space-y-1 text-[10px] text-zinc-400 mt-2.5">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Kernel:</span>
                      <span className="font-medium text-zinc-300">{proj.kernel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Desktop:</span>
                      <span className="font-medium text-zinc-300 truncate max-w-[120px]">{proj.desktop}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Apps:</span>
                      <span className="font-medium text-zinc-300">{proj.packages.length} apps</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center gap-2 mt-4 pt-3 border-t border-zinc-800/40">
                  <span className="text-[9px] text-zinc-600 font-mono">
                    {proj.createdAt ? new Date(proj.createdAt).toLocaleDateString() : "Custom"}
                  </span>
                  
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => onLoadProject(proj)}
                      title="Load configuration in builder"
                      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-emerald-500/10 hover:text-emerald-400 text-zinc-400 border border-zinc-800/80 hover:border-emerald-500/20 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </button>
                    <button
                      onClick={() => onCloneProject(proj)}
                      title="Clone template"
                      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 border border-zinc-800/80 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => proj.id && onDeleteProject(proj.id)}
                      title="Delete template"
                      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-red-500/10 hover:text-red-400 text-zinc-400 border border-zinc-800/80 hover:border-red-500/20 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Quick Import Configuration */}
        <div className="space-y-4">
          <div>
            <h2 className="text-sm font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
              <FileJson className="w-4.5 h-4.5 text-emerald-500" />
              Import Manifest Block
            </h2>
            <p className="text-[11px] text-zinc-500 font-normal">Drag-and-drop a custom `.json` config to import preset profiles directly.</p>
          </div>

          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border border-dashed border-zinc-800 hover:border-emerald-500/40 rounded-2xl p-5 bg-zinc-950/20 hover:bg-zinc-950/35 transition-all text-center flex flex-col items-center justify-center min-h-[140px] cursor-pointer"
          >
            <Upload className="w-6 h-6 text-zinc-500 mb-2 animate-bounce" />
            <p className="text-xs text-zinc-300 font-bold">Drop `.json` manifest here</p>
            <p className="text-[10px] text-zinc-500 mt-1">Or paste config data lines below</p>

            <button
              onClick={() => setShowImportArea(!showImportArea)}
              className="mt-3 text-[10px] text-emerald-400 hover:text-emerald-300 underline"
            >
              {showImportArea ? "Collapse manual text field" : "Expand text area config paste"}
            </button>
          </div>

          {showImportArea && (
            <div className="space-y-3 bg-zinc-900/20 border border-zinc-800 rounded-xl p-3">
              <textarea
                rows={4}
                placeholder='{"name": "My Custom OS", "base": "Arch Linux", "kernel": "Linux Stable", "desktop": "GNOME", "packages": [], "drivers": [], "appearance": {}, "systemConfig": {}, "advanced": {}}'
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                className="w-full bg-zinc-950/60 border border-zinc-800 rounded-lg p-2.5 text-[10px] font-mono text-emerald-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
              {importError && (
                <div className="flex items-center gap-1.5 text-[10px] text-red-400 bg-red-500/5 p-2 rounded-lg border border-red-500/10">
                  <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{importError}</span>
                </div>
              )}
              {importSuccess && (
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/10">
                  <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Configuration imported successfully!</span>
                </div>
              )}
              <div className="flex justify-end gap-2 text-[10px]">
                <button
                  onClick={() => setShowImportArea(false)}
                  className="px-2.5 py-1 text-zinc-400 hover:text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleImport}
                  disabled={!importText.trim()}
                  className="px-3 py-1 bg-emerald-500 text-zinc-950 font-bold rounded-md hover:bg-emerald-400 disabled:opacity-50"
                >
                  Import Data
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compiled ISO Images History Table */}
      <div className="bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-5 backdrop-blur">
        <div>
          <h2 className="text-sm font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2 mb-1">
            <Download className="w-4.5 h-4.5 text-emerald-500" />
            ISO Compiler Archives
          </h2>
          <p className="text-[11px] text-zinc-500 mb-4">Direct download links of compiled bootable ISO images with SHA256 integrity signatures.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 text-[10px] uppercase tracking-wider">
                <th className="py-2.5 font-bold">Project Name</th>
                <th className="py-2.5 font-bold">Base Distro</th>
                <th className="py-2.5 font-bold">Desktop</th>
                <th className="py-2.5 font-bold text-center">Status</th>
                <th className="py-2.5 font-bold text-center">Volume Size</th>
                <th className="py-2.5 font-bold text-center">Compile Time</th>
                <th className="py-2.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {buildHistory.map((build) => (
                <tr key={build.id} className="border-b border-zinc-800/40 hover:bg-zinc-800/10">
                  <td className="py-3 font-semibold text-zinc-200">
                    <div>
                      {build.projectName}
                      <span className="block text-[8px] font-mono text-zinc-500 uppercase mt-0.5" title={build.checksum}>
                        SHA256: {build.checksum.substring(0, 16)}...
                      </span>
                    </div>
                  </td>
                  <td className="py-3 text-zinc-400 font-medium">{build.base}</td>
                  <td className="py-3 text-zinc-400">{build.desktop}</td>
                  <td className="py-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-block ${
                      build.status === "Completed" 
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10"
                        : build.status === "Building"
                        ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/10 animate-pulse"
                        : "bg-red-500/10 text-red-400 border border-red-500/10"
                    }`}>
                      {build.status}
                    </span>
                  </td>
                  <td className="py-3 text-center text-zinc-300 font-semibold">{build.size}</td>
                  <td className="py-3 text-center text-zinc-400 font-mono">{build.duration}</td>
                  <td className="py-3 text-right">
                    {build.status === "Completed" ? (
                      <button
                        onClick={() => onDownloadIso(build.id)}
                        className="px-3 py-1.5 text-[10px] bg-zinc-800 hover:bg-emerald-500/10 text-emerald-400 border border-zinc-800 hover:border-emerald-500/20 rounded-lg flex items-center gap-1.5 font-bold ml-auto cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" /> Simulated ISO ({build.downloadCount || 0})
                      </button>
                    ) : (
                      <span className="text-[10px] text-zinc-600 font-mono">Building in chroot...</span>
                    )}
                  </td>
                </tr>
              ))}
              {buildHistory.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-6 text-zinc-500">
                    No compiled ISO images found. Trigger a build from the OS config screen.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
