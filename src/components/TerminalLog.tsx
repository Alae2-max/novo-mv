import React, { useEffect, useRef, useState } from "react";
import { Terminal, Shield, Cpu, Flame, CheckCircle, AlertTriangle, Play, RefreshCw, Layers } from "lucide-react";

interface TerminalLogProps {
  base: string;
  kernel: string;
  desktop: string;
  packages: string[];
  drivers: string[];
  systemConfig: {
    hostname: string;
    username: string;
  };
  isActive: boolean;
  onComplete: () => void;
}

export default function TerminalLog({
  base,
  kernel,
  desktop,
  packages,
  drivers,
  systemConfig,
  isActive,
  onComplete
}: TerminalLogProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [percent, setPercent] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const steps = [
    { name: "Initializing builder container...", weight: 5 },
    { name: `Preparing environment for ${base}...`, weight: 8 },
    { name: "Resolving packages and verifying package dependencies...", weight: 12 },
    { name: "Downloading system packages...", weight: 18 },
    { name: `Compiling Linux Kernel: [${kernel}]...`, weight: 15 },
    { name: `Configuring Desktop Interface: [${desktop}]...`, weight: 12 },
    { name: "Mounting driver files and hardware microcodes...", weight: 10 },
    { name: "Assembling target filesystem (squashfs compression)...", weight: 8 },
    { name: "Generating custom initramfs headers...", weight: 5 },
    { name: "Installing and mapping GRUB/EFI bootloader config...", weight: 4 },
    { name: "Generating bootable hybrid ISO image...", weight: 2 },
    { name: "Hashing checksum metadata and validating image integrity...", weight: 1 }
  ];

  // Auto-scroll terminal to bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  useEffect(() => {
    if (!isActive) {
      setLogs([]);
      setPercent(0);
      setCurrentStep(0);
      return;
    }

    setLogs(["[SYSTEM] :: Booting KaliOS ISO Builder Engine v3.8.1-alpha", `[SYSTEM] :: Initializing Custom Build for ${systemConfig.hostname}`, `[SYSTEM] :: Selected base distro: ${base}`, `[SYSTEM] :: Kernel target: ${kernel}`, `[SYSTEM] :: Desktop Interface: ${desktop}`]);
    setPercent(0);
    setCurrentStep(0);

    let progress = 0;
    let stepIndex = 0;

    const interval = setInterval(() => {
      if (progress >= 100) {
        clearInterval(interval);
        setLogs(prev => [
          ...prev,
          "----------------------------------------------------------------",
          "[SUCCESS] :: Base filesystem compiled successfully.",
          "[SUCCESS] :: Kernel modules signed & loaded.",
          "[SUCCESS] :: Initramfs mapped safely.",
          "[SUCCESS] :: GRUB configured for Secure Boot compatibility.",
          `[SUCCESS] :: ISO build finalized: kalios-${base.toLowerCase().replace(/[^a-z0-9]/g, "-")}.iso completed.`,
          "----------------------------------------------------------------",
          "==> ISO INTEGRITY VERIFIED (OK) <==",
          "READY FOR DEPLOYMENT."
        ]);
        setPercent(100);
        onComplete();
        return;
      }

      // Increment progress
      progress += Math.floor(Math.random() * 3) + 1;
      if (progress > 100) progress = 100;
      setPercent(progress);

      // Determine corresponding step index based on progress ratio
      const calculatedStep = Math.min(
        Math.floor((progress / 100) * steps.length),
        steps.length - 1
      );

      if (calculatedStep !== stepIndex) {
        stepIndex = calculatedStep;
        setCurrentStep(stepIndex);
        
        // Add custom terminal entries for the new step
        const stepName = steps[stepIndex].name;
        setLogs(prev => [
          ...prev,
          `[STAGE ${stepIndex + 1}/${steps.length}] : ${stepName}`,
          ...generateRandomBuildDetails(stepIndex, packages, drivers, systemConfig)
        ]);
      } else {
        // Add generic logs occasionally to look like real output
        if (Math.random() > 0.6) {
          setLogs(prev => [
            ...prev,
            `  └─ [TASK] ${generateGenericLogDetail(stepIndex)}`
          ]);
        }
      }
    }, 400);

    return () => clearInterval(interval);
  }, [isActive]);

  const generateRandomBuildDetails = (step: number, pkgs: string[], drvs: string[], sys: any): string[] => {
    switch(step) {
      case 0:
        return [
          "  ├─ Loading base Docker overlayfs driver...",
          "  ├─ Allocating sandbox memory segment (4096MB limit)...",
          "  └─ Environment verified. Core tools debootstrap/live-build active."
        ];
      case 1:
        return [
          `  ├─ Accessing remote mirror sites for ${base}...`,
          "  ├─ Handshaking package registry keys...",
          "  └─ Base mirrors responsive. Latency 24ms."
        ];
      case 2:
        return [
          `  ├─ Parsing list of requested packages: [${pkgs.slice(0, 4).join(", ")}${pkgs.length > 4 ? "..." : ""}]`,
          `  ├─ Checking dependencies for ${pkgs.length} selected packages...`,
          `  └─ Resolving dependencies. Successfully queued ${pkgs.length + Math.floor(pkgs.length * 1.5)} nested libraries.`
        ];
      case 3:
        return [
          "  ├─ [fetch] libssl-dev_3.0.12 (1.4 MB) - 100% finished",
          "  ├─ [fetch] xorg-server_21.1.13 (2.8 MB) - 100% finished",
          `  ├─ [fetch] ${pkgs[0] || "kernel-source"} (45 MB) - downloading...`,
          "  └─ Parallel downloader threads completed."
        ];
      case 4:
        return [
          `  ├─ Extracting kernel archive to /usr/src/linux-${kernel.replace(/\s+/g, "-").toLowerCase()}...`,
          "  ├─ Customizing kernel .config parameters based on CPU architectures...",
          "  ├─ Running: make -j$(nproc) bzImage modules...",
          "  └─ Kernel compilation completed safely. GCC exit status: 0."
        ];
      case 5:
        return [
          `  ├─ Injecting ${desktop} package arrays into target chroot...`,
          "  ├─ Constructing desktop configuration profiles and default terminal settings...",
          "  └─ Syncing display manager configurations."
        ];
      case 6:
        return [
          `  ├─ Unpacking hardware drivers: [${drvs.join(", ") || "Generic OpenSource"}]...`,
          "  ├─ Loading firmware modules (iwlwifi, nvidia, ath10k)...",
          "  └─ Initializing hardware detection hooks."
        ];
      case 7:
        return [
          "  ├─ Compacting system chroot directory: /tmp/kalios-chroot",
          "  ├─ Running: mksquashfs with lz4 hardware compression...",
          "  └─ Squashfs output: original size 5.2GB -> compressed 1.4GB."
        ];
      case 8:
        return [
          "  ├─ Running: dracut --hostonly --force /boot/initramfs...",
          "  ├─ Mounting virtual filesystems (/proc, /sys, /dev)...",
          "  └─ Initramfs compiled with custom network modules."
        ];
      case 9:
        return [
          `  ├─ Writing configuration to /boot/grub/grub.cfg...`,
          `  ├─ Creating grub boot menu entries. Host OS set to [${sys.hostname}]`,
          "  └─ GRUB EFI image generated."
        ];
      case 10:
        return [
          "  ├─ Executing: xorriso -as mkisofs -R -r -J -b boot/grub/stage2_eltorito...",
          "  └─ Packaging ISO filesystem structures. Ready for burning."
        ];
      case 11:
        return [
          "  ├─ Executing sha256sum validation on KaliOS.iso...",
          "  └─ Integrity verified. SHA256 matches build manifest signatures."
        ];
      default:
        return [];
    }
  };

  const generateGenericLogDetail = (step: number): string => {
    const logs = [
      "sysctl: setting security boundaries...",
      "chroot: executing triggers in guest environment...",
      "dpkg: unpacking architecture libraries...",
      "systemd: mapping default system runlevels...",
      "modprobe: scanning hardware buses...",
      "network-manager: auto-generating default profiles...",
      "compressing kernel headers...",
      "signing cryptographic packages with KaliOS Studio keys...",
      "syncing caches to disk arrays..."
    ];
    return logs[Math.floor(Math.random() * logs.length)];
  };

  return (
    <div className="w-full flex flex-col bg-zinc-950 border border-emerald-500/30 rounded-xl overflow-hidden shadow-2xl shadow-emerald-950/10 font-mono text-xs">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900 border-b border-emerald-500/20">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <span className="text-zinc-400 text-[10px] ml-2 select-none">SYSTEM@KALIOS-STUDIO-ENGINE : ~/build</span>
        </div>
        <div className="flex items-center gap-3 text-[10px]">
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-emerald-400 animate-ping rounded-full inline-block"></span>
            COMPILER ACTIVE
          </span>
          <Terminal className="w-3.5 h-3.5 text-zinc-500" />
        </div>
      </div>

      {/* Progress & Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-emerald-500/20 bg-zinc-950/80 backdrop-blur">
        <div className="p-4 border-r border-b md:border-b-0 border-emerald-500/20">
          <div className="text-zinc-500 text-[10px] uppercase tracking-wider mb-1">BUILD PROGRESS</div>
          <div className="flex items-end gap-3">
            <div className="text-3xl font-bold text-emerald-400">{percent}%</div>
            <div className="w-full bg-zinc-900 h-2.5 rounded-full border border-emerald-500/10 overflow-hidden mb-1.5">
              <div 
                className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-300 shadow-[0_0_10px_rgba(52,211,153,0.3)]"
                style={{ width: `${percent}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="p-4 border-r border-b md:border-b-0 border-emerald-500/20">
          <div className="text-zinc-500 text-[10px] uppercase tracking-wider mb-1">CURRENT COMPILE STEP</div>
          <div className="text-zinc-300 font-semibold truncate flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-500 animate-spin" />
            <span className="text-emerald-400">Step {currentStep + 1}/{steps.length}:</span>
            <span>{steps[currentStep]?.name || "Finalizing..."}</span>
          </div>
        </div>

        <div className="p-4">
          <div className="text-zinc-500 text-[10px] uppercase tracking-wider mb-1">COMPILING OUTPUT</div>
          <div className="text-zinc-400 flex items-center gap-1.5 truncate">
            <Layers className="w-4 h-4 text-emerald-500" />
            <span>{base} • {kernel} • {desktop}</span>
          </div>
        </div>
      </div>

      {/* Logging Viewport */}
      <div className="h-80 overflow-y-auto p-4 bg-zinc-950/90 text-emerald-500/90 leading-relaxed scrollbar-thin scrollbar-thumb-emerald-500/20 scrollbar-track-zinc-950">
        {logs.map((log, index) => {
          let lineClass = "";
          if (log.includes("[SUCCESS]")) lineClass = "text-emerald-400 font-bold shadow-[0_0_8px_rgba(52,211,153,0.1)]";
          else if (log.includes("[STAGE")) lineClass = "text-emerald-300 font-semibold mt-2";
          else if (log.includes("[SYSTEM]")) lineClass = "text-zinc-400";
          else if (log.includes("[ERROR]")) lineClass = "text-red-400 font-bold";
          else if (log.startsWith("  ├") || log.startsWith("  └")) lineClass = "text-emerald-600/90";
          
          return (
            <div key={index} className={`${lineClass} select-text`}>
              {log}
            </div>
          );
        })}
        {isActive && percent < 100 && (
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold mt-1">
            <span>[COMPILING] :: Packaging layers...</span>
            <span className="w-1.5 h-3 bg-emerald-400 animate-pulse"></span>
          </div>
        )}
        <div ref={terminalEndRef} />
      </div>

      {/* Status Footer */}
      <div className="px-4 py-2 bg-zinc-900 border-t border-emerald-500/20 text-[10px] text-zinc-500 flex justify-between">
        <span>LOGS CAPTURE: BUFFERED OK</span>
        <span>SHA256: {percent === 100 ? "SIGNATURE COMPLETED" : "GENERATING ON FLIGHT..."}</span>
      </div>
    </div>
  );
}
