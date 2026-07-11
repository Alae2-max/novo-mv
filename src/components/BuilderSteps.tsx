import React, { useState } from "react";
import { 
  Cpu, Layers, Shield, Zap, Search, HelpCircle, 
  Terminal, Globe, BookOpen, Monitor, Play, Check, 
  Sliders, User, Key, KeyRound, Eye, EyeOff, Wrench, FileCode, CheckSquare, Square
} from "lucide-react";
import { DISTRIBUTIONS, KERNELS, DESKTOPS, PACKAGES, DRIVERS, THEMES, WALLPAPERS, ICONS, FONTS, BOOT_SPLASHES, TERMINAL_THEMES } from "../data";
import { DistroProject } from "../types";

interface BuilderStepsProps {
  config: DistroProject;
  updateConfig: (updater: (prev: DistroProject) => DistroProject) => void;
  activeStep: number;
  setActiveStep: (step: number) => void;
  onBuildTrigger: () => void;
}

export default function BuilderSteps({
  config,
  updateConfig,
  activeStep,
  setActiveStep,
  onBuildTrigger
}: BuilderStepsProps) {
  const [packageSearch, setPackageSearch] = useState("");
  const [packageCategory, setPackageCategory] = useState("All");
  const [showPassword, setShowPassword] = useState(false);

  const stepsList = [
    { title: "Base OS", desc: "Select Kernel Core Base" },
    { title: "Linux Kernel", desc: "Choose compiler optimizations" },
    { title: "Desktop Env", desc: "GUI shell or console only" },
    { title: "Software Packages", desc: "Add application clusters" },
    { id: 4, title: "Driver modules", desc: "NVIDIA, AMD, Bluetooth, WiFi" },
    { id: 5, title: "Theme & Look", desc: "Fonts, terminal color schemes" },
    { id: 6, title: "System config", desc: "Credentials, network options" },
    { id: 7, title: "Security & Scripts", desc: "Bash script execute hooks" }
  ];

  // Helper to calculate total size
  const getPackageSizeSum = () => {
    let baseSum = 0;
    const baseObj = DISTRIBUTIONS.find(d => d.name === config.base);
    if (baseObj) {
      const match = baseObj.baseSize.match(/(\d+)/);
      if (match) baseSum += parseInt(match[1]);
    }
    
    // Add selected packages
    config.packages.forEach(pkgId => {
      const pkg = PACKAGES.find(p => p.id === pkgId);
      if (pkg) {
        const match = pkg.size.match(/(\d+)/);
        if (match) baseSum += parseInt(match[1]);
      }
    });

    return baseSum > 1000 ? `${(baseSum / 1024).toFixed(2)} GB` : `${baseSum} MB`;
  };

  const togglePackage = (pkgId: string) => {
    updateConfig(prev => {
      const exists = prev.packages.includes(pkgId);
      return {
        ...prev,
        packages: exists 
          ? prev.packages.filter(p => p !== pkgId) 
          : [...prev.packages, pkgId]
      };
    });
  };

  const toggleDriver = (drvName: string) => {
    updateConfig(prev => {
      const exists = prev.drivers.includes(drvName);
      return {
        ...prev,
        drivers: exists 
          ? prev.drivers.filter(d => d !== drvName) 
          : [...prev.drivers, drvName]
      };
    });
  };

  const packageCategories = ["All", ...Array.from(new Set(PACKAGES.map(p => p.category)))];

  const filteredPackages = PACKAGES.filter(pkg => {
    const matchesSearch = pkg.name.toLowerCase().includes(packageSearch.toLowerCase()) || 
                          pkg.id.toLowerCase().includes(packageSearch.toLowerCase()) ||
                          pkg.description.toLowerCase().includes(packageSearch.toLowerCase());
    const matchesCategory = packageCategory === "All" || pkg.category === packageCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar Steps Guide */}
      <div className="lg:col-span-1 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 backdrop-blur">
        <h3 className="text-sm font-bold text-zinc-400 mb-4 tracking-wider uppercase flex items-center gap-2">
          <Sliders className="w-4 h-4 text-emerald-500" />
          Builder Matrix
        </h3>
        
        <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-3 lg:pb-0 scrollbar-none">
          {stepsList.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`flex-shrink-0 text-left w-60 lg:w-full px-4 py-3 rounded-xl transition-all duration-200 border flex items-center gap-3.5 ${
                activeStep === idx
                  ? "bg-emerald-500/10 border-emerald-500/50 text-white shadow-lg shadow-emerald-500/5"
                  : "bg-zinc-950/20 border-zinc-800/60 text-zinc-400 hover:bg-zinc-800 hover:border-zinc-700 hover:text-zinc-200"
              }`}
            >
              <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs ${
                activeStep === idx 
                  ? "bg-emerald-500 text-zinc-950" 
                  : "bg-zinc-800 text-zinc-400"
              }`}>
                {idx + 1}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-xs truncate leading-none mb-1">{step.title}</p>
                <p className="text-[10px] text-zinc-500 truncate">{step.desc}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Live System Spec Summary Block */}
        <div className="mt-6 pt-5 border-t border-zinc-800/80 hidden lg:block">
          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Live Distro Stats</h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-zinc-800/40">
              <span className="text-zinc-500">Base Base:</span>
              <span className="text-zinc-300 font-medium">{config.base}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-zinc-800/40">
              <span className="text-zinc-500">Kernel Type:</span>
              <span className="text-zinc-300 font-medium">{config.kernel}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-zinc-800/40">
              <span className="text-zinc-500">Interface:</span>
              <span className="text-zinc-300 font-medium truncate max-w-[120px]" title={config.desktop}>{config.desktop}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-zinc-800/40">
              <span className="text-zinc-500">App Clusters:</span>
              <span className="text-zinc-300 font-medium">{config.packages.length} selected</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-zinc-500 font-bold text-emerald-400">Total Est. Size:</span>
              <span className="text-emerald-400 font-bold">{getPackageSizeSum()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form Fields */}
      <div className="lg:col-span-3 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 backdrop-blur flex flex-col justify-between min-h-[520px]">
        
        {/* Step 1: Base OS */}
        {activeStep === 0 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-500" />
                Select Base Distribution
              </h2>
              <p className="text-xs text-zinc-500 mt-1">This defines the core software ecosystem, repository catalogs, and pack manager utility.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {DISTRIBUTIONS.map((distro, idx) => {
                const isSelected = config.base === distro.name;
                return (
                  <button
                    key={idx}
                    onClick={() => updateConfig(prev => ({ ...prev, base: distro.name }))}
                    className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                      isSelected 
                        ? "bg-emerald-500/5 border-emerald-500 shadow-md shadow-emerald-500/5" 
                        : "bg-zinc-950/20 border-zinc-800 hover:bg-zinc-800/50 hover:border-zinc-700"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          isSelected ? "bg-emerald-500/20 text-emerald-400" : "bg-zinc-800 text-zinc-400"
                        }`}>
                          {distro.version}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-mono">Size: {distro.baseSize}</span>
                      </div>
                      <h3 className="font-bold text-sm text-zinc-200 mt-2">{distro.name}</h3>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-normal h-12 overflow-hidden">{distro.description}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-[10px]">
                      <span className="text-zinc-500">PM: <strong className="text-zinc-400">{distro.manager}</strong></span>
                      {isSelected && (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> ACTIVE BASE
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Linux Kernel */}
        {activeStep === 1 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-emerald-500" />
                Select Kernel Compiler Target
              </h2>
              <p className="text-xs text-zinc-500 mt-1">Optimize kernel routines based on performance requirements, hardware limits, and secure protocols.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {KERNELS.map((kernel, idx) => {
                const isSelected = config.kernel === kernel.name;
                return (
                  <button
                    key={idx}
                    onClick={() => updateConfig(prev => ({ ...prev, kernel: kernel.name }))}
                    className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                      isSelected 
                        ? "bg-emerald-500/5 border-emerald-500 shadow-md shadow-emerald-500/5" 
                        : "bg-zinc-950/20 border-zinc-800 hover:bg-zinc-800/50 hover:border-zinc-700"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          isSelected ? "bg-emerald-500/20 text-emerald-400" : "bg-zinc-800 text-zinc-400"
                        }`}>
                          {kernel.version}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-semibold">{kernel.tag}</span>
                      </div>
                      <h3 className="font-bold text-sm text-zinc-200 mt-2">{kernel.name}</h3>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-normal h-12 overflow-hidden">{kernel.description}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-[10px]">
                      <span className="text-zinc-500 truncate max-w-[180px]">For: <strong className="text-zinc-400">{kernel.suitability}</strong></span>
                      {isSelected && (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> ACTIVE KERNEL
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Desktop Environment */}
        {activeStep === 2 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Monitor className="w-5 h-5 text-emerald-500" />
                Desktop Environment (DE)
              </h2>
              <p className="text-xs text-zinc-500 mt-1">This defines the visual layout, window handling workspace, and starting RAM usage footprint.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {DESKTOPS.map((de, idx) => {
                const isSelected = config.desktop === de.name;
                return (
                  <button
                    key={idx}
                    onClick={() => updateConfig(prev => ({ ...prev, desktop: de.name }))}
                    className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                      isSelected 
                        ? "bg-emerald-500/5 border-emerald-500 shadow-md shadow-emerald-500/5" 
                        : "bg-zinc-950/20 border-zinc-800 hover:bg-zinc-800/50 hover:border-zinc-700"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] text-zinc-500 font-semibold">{de.version}</span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          de.resourceUse === "Low" || de.resourceUse === "Very Low" || de.resourceUse === "Barebones" 
                            ? "bg-emerald-500/20 text-emerald-400" 
                            : "bg-yellow-500/20 text-yellow-400"
                        }`}>
                          RAM: {de.ramFootprint}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-zinc-200 mt-2">{de.name}</h3>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-normal h-12 overflow-hidden">{de.description}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-[10px]">
                      <span className="text-zinc-500">Resource Profile: <strong className="text-zinc-400">{de.resourceUse}</strong></span>
                      {isSelected && (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> SELECTED DE
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: Packages */}
        {activeStep === 3 && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-emerald-500" />
                  Software Packages & Clusters
                </h2>
                <p className="text-xs text-zinc-500 mt-1">Pre-compile your distro with utilities, frameworks, secure shells, or games.</p>
              </div>
              <div className="text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
                Selected: {config.packages.length} packages
              </div>
            </div>

            {/* Filters Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search package name, id, description..."
                  value={packageSearch}
                  onChange={(e) => setPackageSearch(e.target.value)}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 pl-9 pr-4 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <select
                  value={packageCategory}
                  onChange={(e) => setPackageCategory(e.target.value)}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-300 focus:outline-none focus:border-emerald-500"
                >
                  {packageCategories.map((cat, idx) => (
                    <option key={idx} value={cat} className="bg-zinc-900 text-zinc-300">{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Packages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-1">
              {filteredPackages.map((pkg, idx) => {
                const isSelected = config.packages.includes(pkg.id);
                return (
                  <button
                    key={idx}
                    onClick={() => togglePackage(pkg.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all duration-150 flex items-start gap-3 cursor-pointer ${
                      isSelected 
                        ? "bg-emerald-500/5 border-emerald-500" 
                        : "bg-zinc-950/10 border-zinc-800/80 hover:bg-zinc-800/30 hover:border-zinc-700"
                    }`}
                  >
                    <div className="mt-0.5">
                      {isSelected ? (
                        <CheckSquare className="w-4.5 h-4.5 text-emerald-500" />
                      ) : (
                        <Square className="w-4.5 h-4.5 text-zinc-600 hover:text-zinc-500" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-xs text-zinc-200 truncate">{pkg.name}</span>
                        <span className="text-[9px] font-mono text-zinc-500">{pkg.size}</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 mt-1 leading-normal line-clamp-2 h-7">{pkg.description}</p>
                      
                      <div className="flex items-center justify-between gap-2 mt-2 pt-1.5 border-t border-zinc-800/40 text-[9px]">
                        <span className="text-zinc-500 font-mono">v{pkg.version}</span>
                        <span className="text-emerald-500 bg-emerald-500/10 px-1.5 py-0.2 rounded font-semibold tracking-wider">
                          {pkg.category.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
              {filteredPackages.length === 0 && (
                <div className="col-span-2 text-center py-8 text-zinc-500 text-xs">
                  No packages match search term or filter parameters.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 5: Drivers */}
        {activeStep === 4 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Wrench className="w-5 h-5 text-emerald-500" />
                Hardware Drivers & Firmware modules
              </h2>
              <p className="text-xs text-zinc-500 mt-1">Pre-bundle microcodes for target platforms avoiding boot crashes or screen flickering issues.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
              {DRIVERS.map((drv, idx) => {
                const isSelected = config.drivers.includes(drv.name);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleDriver(drv.name)}
                    className={`text-left p-3.5 rounded-xl border transition-all duration-150 flex items-start gap-3 cursor-pointer ${
                      isSelected 
                        ? "bg-emerald-500/5 border-emerald-500" 
                        : "bg-zinc-950/10 border-zinc-800/80 hover:bg-zinc-800/30 hover:border-zinc-700"
                    }`}
                  >
                    <div className="mt-0.5">
                      {isSelected ? (
                        <CheckSquare className="w-4.5 h-4.5 text-emerald-500" />
                      ) : (
                        <Square className="w-4.5 h-4.5 text-zinc-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-xs text-zinc-200">{drv.name}</h3>
                      <p className="text-[10px] text-zinc-400 mt-1 leading-normal">{drv.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 6: Appearance */}
        {activeStep === 5 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-emerald-500" />
                Distro Theme & Styling Customization
              </h2>
              <p className="text-xs text-zinc-500 mt-1">Establish visual design limits, login screen setups, wallpaper grids, and monospace terminal fonts.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Aesthetic UI Theme</label>
                <select
                  value={config.appearance.theme}
                  onChange={(e) => updateConfig(prev => ({ 
                    ...prev, 
                    appearance: { ...prev.appearance, theme: e.target.value } 
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                >
                  {THEMES.map((theme, idx) => (
                    <option key={idx} value={theme} className="bg-zinc-900 text-zinc-200">{theme}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Wallpaper Background</label>
                <select
                  value={config.appearance.wallpaper}
                  onChange={(e) => updateConfig(prev => ({ 
                    ...prev, 
                    appearance: { ...prev.appearance, wallpaper: e.target.value } 
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                >
                  {WALLPAPERS.map((wp, idx) => (
                    <option key={idx} value={wp} className="bg-zinc-900 text-zinc-200">{wp}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Icon Theme Pack</label>
                <select
                  value={config.appearance.iconPack}
                  onChange={(e) => updateConfig(prev => ({ 
                    ...prev, 
                    appearance: { ...prev.appearance, iconPack: e.target.value } 
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                >
                  {ICONS.map((icon, idx) => (
                    <option key={idx} value={icon} className="bg-zinc-900 text-zinc-200">{icon}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Monospace / Sans Fonts</label>
                <select
                  value={config.appearance.font}
                  onChange={(e) => updateConfig(prev => ({ 
                    ...prev, 
                    appearance: { ...prev.appearance, font: e.target.value } 
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                >
                  {FONTS.map((font, idx) => (
                    <option key={idx} value={font} className="bg-zinc-900 text-zinc-200">{font}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Boot Splash Screen</label>
                <select
                  value={config.appearance.bootSplash}
                  onChange={(e) => updateConfig(prev => ({ 
                    ...prev, 
                    appearance: { ...prev.appearance, bootSplash: e.target.value } 
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                >
                  {BOOT_SPLASHES.map((splash, idx) => (
                    <option key={idx} value={splash} className="bg-zinc-900 text-zinc-200">{splash}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Terminal Theme Colors</label>
                <select
                  value={config.appearance.terminalTheme}
                  onChange={(e) => updateConfig(prev => ({ 
                    ...prev, 
                    appearance: { ...prev.appearance, terminalTheme: e.target.value } 
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                >
                  {TERMINAL_THEMES.map((theme, idx) => (
                    <option key={idx} value={theme} className="bg-zinc-900 text-zinc-200">{theme}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 7: System Config */}
        {activeStep === 6 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-500" />
                Credentials & Host Configurations
              </h2>
              <p className="text-xs text-zinc-500 mt-1">Configure root privileges, keyboard locales, timezone coordinates, and partition swap size.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">OS Hostname</label>
                <input
                  type="text"
                  placeholder="e.g. kalios-cyber"
                  value={config.systemConfig.hostname}
                  onChange={(e) => updateConfig(prev => ({
                    ...prev,
                    systemConfig: { ...prev.systemConfig, hostname: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") }
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Primary operator username</label>
                <input
                  type="text"
                  placeholder="e.g. administrator"
                  value={config.systemConfig.username}
                  onChange={(e) => updateConfig(prev => ({
                    ...prev,
                    systemConfig: { ...prev.systemConfig, username: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, "") }
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Timezone Coordinate</label>
                <select
                  value={config.systemConfig.timezone}
                  onChange={(e) => updateConfig(prev => ({
                    ...prev,
                    systemConfig: { ...prev.systemConfig, timezone: e.target.value }
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                >
                  <option value="UTC" className="bg-zinc-900 text-zinc-200">UTC (Universal Coordinated)</option>
                  <option value="Europe/London" className="bg-zinc-900 text-zinc-200">Europe/London</option>
                  <option value="America/New_York" className="bg-zinc-900 text-zinc-200">America/New_York (EST)</option>
                  <option value="America/Los_Angeles" className="bg-zinc-900 text-zinc-200">America/Los_Angeles (PST)</option>
                  <option value="Asia/Tokyo" className="bg-zinc-900 text-zinc-200">Asia/Tokyo</option>
                  <option value="Africa/Casablanca" className="bg-zinc-900 text-zinc-200">Africa/Casablanca</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Language Locale</label>
                <select
                  value={config.systemConfig.language}
                  onChange={(e) => updateConfig(prev => ({
                    ...prev,
                    systemConfig: { ...prev.systemConfig, language: e.target.value }
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                >
                  <option value="en_US.UTF-8" className="bg-zinc-900 text-zinc-200">English (en_US.UTF-8)</option>
                  <option value="fr_FR.UTF-8" className="bg-zinc-900 text-zinc-200">French (fr_FR.UTF-8)</option>
                  <option value="es_ES.UTF-8" className="bg-zinc-900 text-zinc-200">Spanish (es_ES.UTF-8)</option>
                  <option value="ar_MA.UTF-8" className="bg-zinc-900 text-zinc-200">Arabic (ar_MA.UTF-8)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Swap File Space Allocation</label>
                <select
                  value={config.systemConfig.swap}
                  onChange={(e) => updateConfig(prev => ({
                    ...prev,
                    systemConfig: { ...prev.systemConfig, swap: e.target.value }
                  }))}
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                >
                  <option value="No Swap" className="bg-zinc-900 text-zinc-200">No Swap</option>
                  <option value="2GB" className="bg-zinc-900 text-zinc-200">2 GB Swap</option>
                  <option value="4GB" className="bg-zinc-900 text-zinc-200">4 GB Swap (Standard)</option>
                  <option value="8GB" className="bg-zinc-900 text-zinc-200">8 GB Swap</option>
                  <option value="16GB" className="bg-zinc-900 text-zinc-200">16 GB Swap (Hibernations)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 8: Advanced Options / Custom Script */}
        {activeStep === 7 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <FileCode className="w-5 h-5 text-emerald-500" />
                Advanced Tools & First-Boot Scripts
              </h2>
              <p className="text-xs text-zinc-500 mt-1">Configure container runtimes, package environments, and bash instructions running on first boot.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button
                onClick={() => updateConfig(prev => ({
                  ...prev,
                  advanced: { ...prev.advanced, docker: !prev.advanced.docker }
                }))}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-150 ${
                  config.advanced.docker 
                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                    : "bg-zinc-950/20 border-zinc-800 text-zinc-400 hover:bg-zinc-800/30"
                }`}
              >
                <p className="font-bold text-xs">Docker Daemon</p>
                <p className="text-[9px] text-zinc-500 mt-1 leading-normal">System container core</p>
              </button>

              <button
                onClick={() => updateConfig(prev => ({
                  ...prev,
                  advanced: { ...prev.advanced, kubernetes: !prev.advanced.kubernetes }
                }))}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-150 ${
                  config.advanced.kubernetes 
                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                    : "bg-zinc-950/20 border-zinc-800 text-zinc-400 hover:bg-zinc-800/30"
                }`}
              >
                <p className="font-bold text-xs">Kubernetes</p>
                <p className="text-[9px] text-zinc-500 mt-1 leading-normal">Minikube environment</p>
              </button>

              <button
                onClick={() => updateConfig(prev => ({
                  ...prev,
                  advanced: { ...prev.advanced, flatpak: !prev.advanced.flatpak }
                }))}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-150 ${
                  config.advanced.flatpak 
                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                    : "bg-zinc-950/20 border-zinc-800 text-zinc-400 hover:bg-zinc-800/30"
                }`}
              >
                <p className="font-bold text-xs">Flatpak Core</p>
                <p className="text-[9px] text-zinc-500 mt-1 leading-normal">Sandbox applications</p>
              </button>

              <button
                onClick={() => updateConfig(prev => ({
                  ...prev,
                  advanced: { ...prev.advanced, snap: !prev.advanced.snap }
                }))}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-150 ${
                  config.advanced.snap 
                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                    : "bg-zinc-950/20 border-zinc-800 text-zinc-400 hover:bg-zinc-800/30"
                }`}
              >
                <p className="font-bold text-xs">Snap Service</p>
                <p className="text-[9px] text-zinc-500 mt-1 leading-normal">Canonical snapd daemon</p>
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-400">First-Boot Script (/etc/rc.local execution)</label>
              <textarea
                rows={5}
                value={config.advanced.bashScript}
                onChange={(e) => updateConfig(prev => ({
                  ...prev,
                  advanced: { ...prev.advanced, bashScript: e.target.value }
                }))}
                placeholder="#!/bin/bash&#10;# Custom boot setup routines...&#10;echo 'System launched!'"
                className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-xs font-mono text-emerald-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>
        )}

        {/* Bottom Navigation Buttons */}
        <div className="flex justify-between items-center pt-6 mt-6 border-t border-zinc-800/60">
          <button
            onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
            disabled={activeStep === 0}
            className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all ${
              activeStep === 0 
                ? "bg-zinc-950/20 border-zinc-800/60 text-zinc-600 cursor-not-allowed" 
                : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:bg-zinc-800 cursor-pointer"
            }`}
          >
            Previous
          </button>

          {activeStep < stepsList.length - 1 ? (
            <button
              onClick={() => setActiveStep(activeStep + 1)}
              className="px-5 py-2 text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl shadow-lg shadow-emerald-500/10 cursor-pointer"
            >
              Next Step
            </button>
          ) : (
            <button
              onClick={onBuildTrigger}
              className="px-6 py-2 text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 rounded-xl shadow-lg shadow-emerald-500/20 cursor-pointer flex items-center gap-2 animate-pulse hover:animate-none"
            >
              <Play className="w-4 h-4 fill-current" />
              BUILD CUSTOM ISO
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
