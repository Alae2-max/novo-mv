import React, { useState, useEffect } from "react";
import { 
  Terminal, Shield, Cpu, Layers, HelpCircle, 
  Settings, Bot, Sliders, Database, History, 
  ExternalLink, Download, Sparkles, CheckCircle, Info, Menu, X, Play 
} from "lucide-react";
import Dashboard from "./components/Dashboard";
import BuilderSteps from "./components/BuilderSteps";
import TerminalLog from "./components/TerminalLog";
import AiAssistant from "./components/AiAssistant";
import { DistroProject, BuildRecord, DashboardStats } from "./types";

const defaultProject: DistroProject = {
  name: "My Custom OS",
  base: "KaliOS (Custom)",
  kernel: "Linux Stable",
  desktop: "GNOME Shell",
  packages: ["vscode", "git", "nodejs"],
  drivers: ["Intel HD/Xe Graphics Stack", "Intel/Broadcom WiFi Firmware", "Bluetooth Core Stack (BlueZ)"],
  appearance: {
    theme: "Cyberpunk Neon (Dark)",
    iconPack: "Papirus Dark",
    font: "Inter Sans",
    wallpaper: "Neon Cyber Grid",
    terminalTheme: "Terminal Green",
    bootSplash: "Glitch Logo"
  },
  systemConfig: {
    hostname: "kalios-box",
    username: "operator",
    timezone: "UTC",
    language: "en_US.UTF-8",
    firewall: true,
    ssh: true,
    secureBoot: true,
    encryption: false,
    swap: "4GB"
  },
  advanced: {
    docker: true,
    kubernetes: false,
    flatpak: true,
    snap: false,
    bashScript: "#!/bin/bash\necho 'Configuring system modules...'"
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "builder" | "compiling">("dashboard");
  const [activeStep, setActiveStep] = useState<number>(0);
  const [config, setConfig] = useState<DistroProject>(defaultProject);
  
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>({
    totalBuilds: 2,
    storageUsed: "4.2 GB",
    totalDownloads: 4,
    avgDuration: "5m 28s",
    savedCount: 2
  });
  
  const [savedProjects, setSavedProjects] = useState<DistroProject[]>([]);
  const [buildHistory, setBuildHistory] = useState<BuildRecord[]>([]);
  const [isCompiling, setIsCompiling] = useState(false);
  const [activeBuildId, setActiveBuildId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<{ id: string; text: string; type: "success" | "info" }[]>([]);

  // Synchronize dashboard, template lists, and previous ISO builds on load
  const loadBackendData = async () => {
    try {
      const [statsRes, historyRes, projectsRes] = await Promise.all([
        fetch("/api/dashboard-stats").then(r => r.json()),
        fetch("/api/build-history").then(r => r.json()),
        fetch("/api/projects").then(r => r.json())
      ]);
      setDashboardStats(statsRes);
      setBuildHistory(historyRes);
      setSavedProjects(projectsRes);
    } catch (e) {
      console.warn("Failed to sync backend data on launch, operating in offline localStorage chroot mode:", e);
      
      // Load or initialize local templates
      const localProjectsRaw = localStorage.getItem("kalios_saved_projects");
      let localProjects: DistroProject[] = [];
      if (localProjectsRaw) {
        localProjects = JSON.parse(localProjectsRaw);
      } else {
        localProjects = [
          {
            id: "preset-1",
            name: "KaliOS Cybersec Workspace",
            base: "KaliOS (Custom)",
            kernel: "Linux Hardened",
            desktop: "GNOME Shell",
            packages: ["nmap", "wireshark-cli", "metasploit-framework", "john", "aircrack-ng", "git"],
            drivers: ["nvidia", "wifi", "bluetooth"],
            appearance: {
              theme: "Dracula Vampire",
              iconPack: "Papirus Dark",
              font: "JetBrains Mono",
              wallpaper: "Terminal Matrix Cascade",
              terminalTheme: "Terminal Green",
              bootSplash: "Classic Kernel Boot Console"
            },
            systemConfig: {
              hostname: "cybersec-beast",
              username: "root",
              timezone: "UTC",
              language: "en_US.UTF-8",
              firewall: true,
              ssh: true,
              secureBoot: true,
              encryption: true,
              swap: "8GB"
            },
            advanced: {
              docker: true,
              kubernetes: false,
              flatpak: true,
              snap: false,
              bashScript: "#!/bin/bash\necho 'Configuring penetration testing modules...'"
            },
            createdAt: new Date().toISOString()
          },
          {
            id: "preset-2",
            name: "Developer Workstation Pro",
            base: "Ubuntu Core",
            kernel: "Linux Stable",
            desktop: "KDE Plasma",
            packages: ["vscode", "git", "nodejs", "python3", "docker"],
            drivers: ["intel", "wifi", "bluetooth"],
            appearance: {
              theme: "Nordic Winter (Soft)",
              iconPack: "Nordic Soft",
              font: "Inter Sans",
              wallpaper: "Dark Mountain Minimal",
              terminalTheme: "Classic White",
              bootSplash: "Minimal Spinner"
            },
            systemConfig: {
              hostname: "dev-box",
              username: "coder",
              timezone: "UTC",
              language: "en_US.UTF-8",
              firewall: true,
              ssh: true,
              secureBoot: true,
              encryption: false,
              swap: "4GB"
            },
            advanced: {
              docker: true,
              kubernetes: true,
              flatpak: true,
              snap: true,
              bashScript: "#!/bin/bash\necho 'Configuring visual developer runtime modules...'"
            },
            createdAt: new Date().toISOString()
          }
        ];
        localStorage.setItem("kalios_saved_projects", JSON.stringify(localProjects));
      }

      // Load or initialize local build history archives
      const localHistoryRaw = localStorage.getItem("kalios_build_history");
      let localHistory: BuildRecord[] = [];
      if (localHistoryRaw) {
        localHistory = JSON.parse(localHistoryRaw);
      } else {
        localHistory = [
          {
            id: "build-preset-1",
            projectName: "KaliOS Cybersec Workspace",
            base: "KaliOS (Custom)",
            desktop: "GNOME Shell",
            status: "Completed",
            size: "2.1 GB",
            duration: "4m 12s",
            checksum: "a4f89d3c2b10f543e8c7b6d5e4a3f2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5",
            downloadCount: 3,
            timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
          },
          {
            id: "build-preset-2",
            projectName: "Developer Workstation Pro",
            base: "Ubuntu Core",
            desktop: "KDE Plasma",
            status: "Completed",
            size: "2.8 GB",
            duration: "5m 45s",
            checksum: "7e6f5d4c3b2a1a0b9c8d7e6f5a4f89d3c2b10f543e8c7b6d5e4a3f2b1c0d9e8f",
            downloadCount: 1,
            timestamp: new Date(Date.now() - 3600000 * 24).toISOString()
          }
        ];
        localStorage.setItem("kalios_build_history", JSON.stringify(localHistory));
      }

      setSavedProjects(localProjects);
      setBuildHistory(localHistory);

      // Dynamically calculate and sync stats
      setDashboardStats({
        totalBuilds: localHistory.length,
        storageUsed: `${localHistory.reduce((acc, curr) => acc + (parseFloat(curr.size) || 0), 0).toFixed(1)} GB`,
        totalDownloads: localHistory.reduce((acc, curr) => acc + (curr.downloadCount || 0), 0),
        avgDuration: "5m 12s",
        savedCount: localProjects.length
      });
    }
  };

  useEffect(() => {
    loadBackendData();
  }, []);

  const addNotification = (text: string, type: "success" | "info" = "success") => {
    const id = Math.random().toString();
    setNotifications(prev => [...prev, { id, text, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  // Saved Project operations
  const handleLoadProject = (proj: DistroProject) => {
    setConfig({ ...proj });
    setActiveTab("builder");
    setActiveStep(0);
    addNotification(`Loaded configuration: ${proj.name}`, "success");
  };

  const handleCloneProject = async (proj: DistroProject) => {
    const cloned: DistroProject = {
      ...proj,
      id: "proj-" + Math.random().toString(36).substring(2, 9),
      name: `${proj.name} (Copy)`,
      createdAt: new Date().toISOString()
    };

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cloned)
      });
      if (res.ok) {
        loadBackendData();
        addNotification(`Cloned project: ${proj.name}`, "success");
      } else {
        throw new Error();
      }
    } catch (e) {
      // Offline fallback
      const localProjectsRaw = localStorage.getItem("kalios_saved_projects") || "[]";
      const localProjects: DistroProject[] = JSON.parse(localProjectsRaw);
      localProjects.push(cloned);
      localStorage.setItem("kalios_saved_projects", JSON.stringify(localProjects));
      loadBackendData();
      addNotification(`Cloned template offline: ${proj.name}`, "success");
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        loadBackendData();
        addNotification("Project deleted from registry", "info");
      } else {
        throw new Error();
      }
    } catch (e) {
      // Offline fallback
      const localProjectsRaw = localStorage.getItem("kalios_saved_projects") || "[]";
      let localProjects: DistroProject[] = JSON.parse(localProjectsRaw);
      localProjects = localProjects.filter(p => p.id !== id);
      localStorage.setItem("kalios_saved_projects", JSON.stringify(localProjects));
      loadBackendData();
      addNotification("Template deleted offline", "info");
    }
  };

  const handleImportConfig = async (jsonStr: string) => {
    try {
      const parsed = JSON.parse(jsonStr);
      const withId = {
        ...parsed,
        id: parsed.id || "proj-" + Math.random().toString(36).substring(2, 9),
        createdAt: parsed.createdAt || new Date().toISOString()
      };

      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(withId)
      });
      if (res.ok) {
        loadBackendData();
        addNotification("Successfully imported and saved preset configuration!", "success");
      } else {
        throw new Error();
      }
    } catch (e) {
      // Offline fallback
      try {
        const parsed = JSON.parse(jsonStr);
        const withId = {
          ...parsed,
          id: parsed.id || "proj-" + Math.random().toString(36).substring(2, 9),
          createdAt: parsed.createdAt || new Date().toISOString()
        };
        const localProjectsRaw = localStorage.getItem("kalios_saved_projects") || "[]";
        const localProjects = JSON.parse(localProjectsRaw);
        localProjects.push(withId);
        localStorage.setItem("kalios_saved_projects", JSON.stringify(localProjects));
        loadBackendData();
        addNotification("Imported and saved template preset offline!", "success");
      } catch (err) {
        addNotification("Invalid configuration content. Check JSON parameters.", "info");
      }
    }
  };

  const handleSaveActiveProject = async () => {
    const projectTitle = prompt("Enter a descriptive name for this Linux template configuration:", config.name);
    if (!projectTitle) return;

    const payload: DistroProject = {
      ...config,
      name: projectTitle,
      id: config.id || "proj-" + Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString()
    };

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        loadBackendData();
        addNotification("Distribution configuration saved successfully!", "success");
      } else {
        throw new Error();
      }
    } catch (e) {
      // Offline fallback
      const localProjectsRaw = localStorage.getItem("kalios_saved_projects") || "[]";
      const localProjects: DistroProject[] = JSON.parse(localProjectsRaw);
      const existingIdx = localProjects.findIndex(p => p.id === payload.id || p.name === payload.name);
      if (existingIdx >= 0) {
        localProjects[existingIdx] = payload;
      } else {
        localProjects.push(payload);
      }
      localStorage.setItem("kalios_saved_projects", JSON.stringify(localProjects));
      loadBackendData();
      setConfig(payload);
      addNotification("Saved template configuration offline!", "success");
    }
  };

  const handleBuildTrigger = async () => {
    try {
      addNotification("Contacting compiler daemon and initializing chroot...", "info");
      const res = await fetch("/api/build/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ config })
      });
      if (!res.ok) throw new Error("Build engine failed to start.");
      
      const data = await res.json();
      setActiveBuildId(data.buildId);
      setIsCompiling(true);
      setActiveTab("compiling");
    } catch (e: any) {
      console.warn("Build backend start failed, activating local offline simulation builder:", e);
      // Offline fallback
      const buildId = "local-build-" + Math.random().toString(36).substring(2, 10);
      setActiveBuildId(buildId);
      setIsCompiling(true);
      setActiveTab("compiling");
      addNotification("Chroot initialized offline. Compiling local simulated environment.", "info");
    }
  };

  const handleBuildComplete = async () => {
    if (!activeBuildId) return;
    try {
      const res = await fetch("/api/build/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ buildId: activeBuildId })
      });
      if (res.ok) {
        setIsCompiling(false);
        loadBackendData();
        addNotification("Build finished. Your bootable ISO is ready for download!", "success");
      } else {
        throw new Error();
      }
    } catch (e) {
      // Offline fallback
      setIsCompiling(false);
      
      // Add local build history record
      const localHistoryRaw = localStorage.getItem("kalios_build_history") || "[]";
      const localHistory: BuildRecord[] = JSON.parse(localHistoryRaw);
      
      // Calculate size based on packages select array
      const calculatedSize = `${(1.2 + config.packages.length * 0.15 + (config.desktop === "GNOME Shell" ? 0.8 : 0.4)).toFixed(1)} GB`;

      const newRecord: BuildRecord = {
        id: activeBuildId,
        projectName: config.name,
        base: config.base,
        desktop: config.desktop,
        status: "Completed",
        size: calculatedSize,
        duration: "5m 12s",
        checksum: Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(""),
        downloadCount: 0,
        timestamp: new Date().toISOString()
      };
      
      localHistory.unshift(newRecord);
      localStorage.setItem("kalios_build_history", JSON.stringify(localHistory));
      loadBackendData();
      addNotification("Offline compile finished. Simulated ISO ready!", "success");
    }
  };

  const handleDownloadIso = (buildId: string) => {
    if (buildId.startsWith("local-build") || buildId.startsWith("build-preset")) {
      // Offline download simulator: generate a configuration text file download
      // pretending to be an ISO, or a custom text file containing the OS spec manifest!
      const element = document.createElement("a");
      const configStr = JSON.stringify(config, null, 2);
      const file = new Blob([
        `# =========================================================
# KALIOS STUDIO OPERATING SYSTEM COMPILER MANIFEST RECEIPT
# =========================================================
# Build Hash Identifier: ${buildId}
# OS Template Config:   ${config.name}
# Chroot Architecture:  ${config.base}
# Kernel Revision:      ${config.kernel}
# Desktop Environment:  ${config.desktop}
# Hostname:             ${config.systemConfig.hostname}
# Operator Account:     ${config.systemConfig.username}
# =========================================================

# SELECTED BUNDLED APPLICATIONS:
${config.packages.map(p => ` - [PKG] :: ${p}`).join("\n")}

# INTEGRATED SYSTEM DRIVERS:
${config.drivers.map(d => ` - [DRV] :: ${d}`).join("\n")}

# SYSTEM PRESETS:
 - Theme: ${config.appearance.theme}
 - Icon Pack: ${config.appearance.iconPack}
 - Interface Font: ${config.appearance.font}
 - Terminal Accent: ${config.appearance.terminalTheme}
 - Bootsplash Style: ${config.appearance.bootSplash}

# ADVANCED SYSTEM FLAGS:
 - Docker daemon active: ${config.advanced.docker ? "YES" : "NO"}
 - Kubernetes minikube active: ${config.advanced.kubernetes ? "YES" : "NO"}
 - Flatpak sandboxes active: ${config.advanced.flatpak ? "YES" : "NO"}
 - Snap package active: ${config.advanced.snap ? "YES" : "NO"}

# CUSTOM OPERATOR SH RUNTIME CONSOLE INJECTION SCRIPT:
${config.advanced.bashScript}

# =========================================================
# FULL EXPORTED MANIFEST PARAMS:
# =========================================================
${configStr}
`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `${config.name.toLowerCase().replace(/\s+/g, "_")}_distro.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      
      // Increment download counter offline
      const localHistoryRaw = localStorage.getItem("kalios_build_history") || "[]";
      const localHistory: BuildRecord[] = JSON.parse(localHistoryRaw);
      const record = localHistory.find(h => h.id === buildId);
      if (record) {
        record.downloadCount = (record.downloadCount || 0) + 1;
        localStorage.setItem("kalios_build_history", JSON.stringify(localHistory));
      }
      loadBackendData();
      addNotification("Downloaded compiled custom Linux specification receipt!", "success");
    } else {
      window.open(`/api/build/download/${buildId}`);
      addNotification("Downloading custom KaliOS ISO packaging...", "success");
      setTimeout(() => {
        loadBackendData(); // refresh download counts
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-emerald-500/30 selection:text-emerald-300 font-sans antialiased overflow-x-hidden">
      
      {/* Background Neon Glow Accent lines */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header Navigation Panel */}
      <header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur border-b border-zinc-900 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-black shadow-[0_0_15px_rgba(52,211,153,0.15)]">
              <Terminal className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-black tracking-widest text-white uppercase font-mono">KaliOS Studio</h1>
                <span className="text-[9px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.2 rounded">
                  v3.8
                </span>
              </div>
              <p className="text-[10px] text-zinc-500 font-semibold tracking-wide">Custom Linux Distribution Visual ISO Builder</p>
            </div>
          </div>

          {/* Central Menu Tabs */}
          <nav className="hidden md:flex bg-zinc-900/60 p-1 rounded-xl border border-zinc-800/80">
            <button
              onClick={() => {
                if (isCompiling) {
                  addNotification("Distro is currently compiling! Stay on the terminal to verify process.", "info");
                  return;
                }
                setActiveTab("dashboard");
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === "dashboard"
                  ? "bg-zinc-800 text-white shadow-md"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => {
                if (isCompiling) {
                  addNotification("Distro is currently compiling! Stay on the terminal to verify process.", "info");
                  return;
                }
                setActiveTab("builder");
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === "builder"
                  ? "bg-zinc-800 text-white shadow-md"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              OS Customizer
            </button>
            {isCompiling && (
              <button
                onClick={() => setActiveTab("compiling")}
                className="px-4 py-1.5 rounded-lg text-xs font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 animate-pulse cursor-pointer"
              >
                Compiler active...
              </button>
            )}
          </nav>

          {/* AI Advisor Trigger & Saved State indicator */}
          <div className="flex items-center gap-3">
            {activeTab === "builder" && (
              <button
                onClick={handleSaveActiveProject}
                className="hidden sm:flex px-3 py-1.5 text-xs font-bold bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 rounded-xl items-center gap-1.5 cursor-pointer"
              >
                <Database className="w-3.5 h-3.5" /> Save Template
              </button>
            )}

            <button
              onClick={() => setIsAiOpen(!isAiOpen)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer transition-all duration-300 ${
                isAiOpen 
                  ? "bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/15 font-black" 
                  : "bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-emerald-400 hover:bg-zinc-800"
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>AI COMPILER ASSISTANT</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Core Screen Router */}
        {activeTab === "dashboard" && (
          <Dashboard
            stats={dashboardStats}
            savedProjects={savedProjects}
            buildHistory={buildHistory}
            onLoadProject={handleLoadProject}
            onCloneProject={handleCloneProject}
            onDeleteProject={handleDeleteProject}
            onImportConfig={handleImportConfig}
            onDownloadIso={handleDownloadIso}
            activeBuilderTab={() => {
              setActiveTab("builder");
              setActiveStep(0);
            }}
          />
        )}

        {activeTab === "builder" && (
          <div className="space-y-6">
            {/* Header Description info bar */}
            <div className="p-4 bg-zinc-900/40 border border-zinc-900 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <Sliders className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-white uppercase tracking-wider">Custom Operating System Designer</h2>
                  <p className="text-[10px] text-zinc-500 mt-0.5 font-semibold">Select and compile custom modules into a final bootable ISO environment.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setConfig(defaultProject)}
                  className="px-3 py-1.5 text-[10px] text-zinc-400 hover:text-zinc-200 underline cursor-pointer"
                >
                  Reset parameters to default
                </button>
              </div>
            </div>

            <BuilderSteps
              config={config}
              updateConfig={setConfig}
              activeStep={activeStep}
              setActiveStep={setActiveStep}
              onBuildTrigger={handleBuildTrigger}
            />
          </div>
        )}

        {activeTab === "compiling" && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="text-center space-y-2">
              <h2 className="text-lg font-bold text-white tracking-widest uppercase">Active Linux Kernel Compiling Console</h2>
              <p className="text-xs text-zinc-500 max-w-md mx-auto leading-normal">
                KaliOS Studio visual builder has triggered your custom chroot system compilation overlay. Keep this browser terminal window active to inspect build flags.
              </p>
            </div>

            <TerminalLog
              base={config.base}
              kernel={config.kernel}
              desktop={config.desktop}
              packages={config.packages}
              drivers={config.drivers}
              systemConfig={{
                hostname: config.systemConfig.hostname,
                username: config.systemConfig.username
              }}
              isActive={isCompiling}
              onComplete={handleBuildComplete}
            />

            {!isCompiling && (
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className="px-5 py-2 text-xs font-bold bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 rounded-xl cursor-pointer"
                >
                  Return to Dashboard
                </button>
                {activeBuildId && (
                  <button
                    onClick={() => handleDownloadIso(activeBuildId)}
                    className="px-5 py-2 text-xs font-black bg-gradient-to-r from-emerald-500 to-emerald-400 text-zinc-950 rounded-xl shadow-lg shadow-emerald-500/20 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> DOWNLOAD SIMULATED ISO (.ISO)
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating sliding Sidebar for the Gemini AI Advisor */}
      <AiAssistant
        config={config}
        updateConfig={setConfig}
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
      />

      {/* Floating Notifications toast stream */}
      <div className="fixed bottom-5 left-5 z-50 space-y-2.5 max-w-sm pointer-events-none">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`p-3 rounded-xl shadow-xl border flex items-center gap-3 transition-all duration-300 animate-slide-in pointer-events-auto ${
              n.type === "success"
                ? "bg-emerald-950/90 border-emerald-500/30 text-emerald-200"
                : "bg-zinc-900/90 border-zinc-800 text-zinc-300"
            }`}
          >
            {n.type === "success" ? (
              <CheckCircle className="w-4.5 h-4.5 text-emerald-400 flex-shrink-0" />
            ) : (
              <Info className="w-4.5 h-4.5 text-cyan-400 flex-shrink-0" />
            )}
            <span className="text-xs font-semibold leading-snug">{n.text}</span>
          </div>
        ))}
      </div>

      {/* Visual footer details */}
      <footer className="mt-auto py-6 border-t border-zinc-900 bg-zinc-950/60 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 text-center text-[10px] text-zinc-600 space-y-1 select-none font-mono">
          <p>© 2026 KALIOS STUDIO INTEL ENGINE. ALL RIGHTS RESERVED.</p>
          <p>AUTHORIZED INGRESS ONLY • CHROOT CONTAINERS DEPLOYED OVER HYPERVISOR VECTORS</p>
        </div>
      </footer>
    </div>
  );
}
