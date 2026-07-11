import { PackageItem } from "./types";

export interface DistroOption {
  name: string;
  version: string;
  description: string;
  logo: string;
  manager: string;
  baseSize: string;
}

export const DISTRIBUTIONS: DistroOption[] = [
  {
    name: "KaliOS (Custom)",
    version: "2026.3 (Stable)",
    description: "Cybersecurity-centric base tailored for penetration testing, automated scripts, and forensic tools. Implements tight sandbox parameters.",
    logo: "Terminal",
    manager: "apt / custom",
    baseSize: "750 MB"
  },
  {
    name: "Debian GNU/Linux",
    version: "12 (Bookworm)",
    description: "The universal operating system. Renowned for rock-solid stability, meticulous dependency handling, and vast repository options.",
    logo: "Cpu",
    manager: "apt",
    baseSize: "600 MB"
  },
  {
    name: "Arch Linux",
    version: "Rolling Release",
    description: "A lightweight and flexible Linux distribution that adheres to the KISS (Keep It Simple, Stupid) principle. Ideal for advanced users.",
    logo: "Layers",
    manager: "pacman",
    baseSize: "400 MB"
  },
  {
    name: "Ubuntu Core",
    version: "24.04 LTS (Noble)",
    description: "Highly popular base with robust community libraries, standard hardware auto-detection, and optimal compatibility layers.",
    logo: "Globe",
    manager: "apt / snap",
    baseSize: "680 MB"
  },
  {
    name: "Fedora Linux",
    version: "42 (Workstation)",
    description: "Leading-edge, innovative platform showcasing the latest open-source standards, advanced file-systems, and developer workflows.",
    logo: "ShieldAlert",
    manager: "dnf",
    baseSize: "700 MB"
  },
  {
    name: "Alpine Linux",
    version: "3.20 (Minimal)",
    description: "Security-oriented, ultra-lightweight distribution based on musl libc and busybox. Perfect for specialized dockers or low-memory systems.",
    logo: "Zap",
    manager: "apk",
    baseSize: "120 MB"
  }
];

export interface KernelOption {
  name: string;
  version: string;
  description: string;
  tag: string;
  suitability: string;
}

export const KERNELS: KernelOption[] = [
  {
    name: "Linux Stable",
    version: "6.14.2",
    description: "The latest mainstream stable kernel release. Contains updated device drivers, filesystem speed improvements, and CPU schedule tweaks.",
    tag: "Recommended",
    suitability: "General workloads and modern desktop setups."
  },
  {
    name: "Linux LTS",
    version: "6.12.18-LTS",
    description: "Long Term Support kernel. Focused on absolute stability, security patches, and backward hardware compatibility without breaking changes.",
    tag: "Stability First",
    suitability: "Production servers, long-term workstations, and stable setups."
  },
  {
    name: "Linux Hardened",
    version: "6.14.2-hardened",
    description: "Security-focused kernel implementing PaX patches, grsecurity variables, memory protection, and proactive vulnerability mitigation.",
    tag: "High Security",
    suitability: "Cybersecurity, financial gateways, and highly vulnerable networks."
  },
  {
    name: "Linux Zen",
    version: "6.14.2-zen",
    description: "Collaborative result of kernel hackers providing fine-tuned scheduler adjustments for low-latency desktop gaming, multimedia, and fast execution.",
    tag: "Max Performance",
    suitability: "Desktop gaming, live streaming, sound design, and active compiling."
  }
];

export interface DeOption {
  name: string;
  version: string;
  description: string;
  resourceUse: string;
  ramFootprint: string;
}

export const DESKTOPS: DeOption[] = [
  {
    name: "GNOME Shell",
    version: "47.2",
    description: "Sleek, modern user interface featuring focused workflows, elegant visual gestures, standard system tray components, and full accessibility.",
    resourceUse: "Moderate-High",
    ramFootprint: "850 MB"
  },
  {
    name: "KDE Plasma",
    version: "6.2",
    description: "Highly customizable, feature-rich visual workspace. Offers beautiful widgets, powerful file browsing (Dolphin), and dynamic animations.",
    resourceUse: "Moderate",
    ramFootprint: "650 MB"
  },
  {
    name: "XFCE Desktop",
    version: "4.18",
    description: "Traditional, ultra-stable, and lightweight desktop environment. Binds very low CPU overhead, ensuring older hardware runs smoothly.",
    resourceUse: "Low",
    ramFootprint: "350 MB"
  },
  {
    name: "Cinnamon",
    version: "6.0",
    description: "Windows-like layout with classic bottom panels, clean menu navigation, modern visual effects, and easy setting widgets.",
    resourceUse: "Moderate",
    ramFootprint: "600 MB"
  },
  {
    name: "MATE Desktop",
    version: "1.28",
    description: "Continuation of the classic GNOME 2 interface. Simple, lightweight, efficient, and deeply trusted by old-school sysadmins.",
    resourceUse: "Low",
    ramFootprint: "380 MB"
  },
  {
    name: "LXQt Workspace",
    version: "2.0",
    description: "Advanced Qt-based lightweight desktop environment. Features very clean visuals, modular apps, and exceptionally low hardware requirements.",
    resourceUse: "Very Low",
    ramFootprint: "200 MB"
  },
  {
    name: "Minimal Terminal Only",
    version: "Console v1",
    description: "No GUI layer. Boots directly to virtual tty terminal with full system administration utilities. Maximizes computational performance.",
    resourceUse: "Barebones",
    ramFootprint: "40 MB"
  }
];

export const PACKAGES: PackageItem[] = [
  // Development
  {
    id: "vscode",
    name: "VS Code",
    description: "Popular code editor with built-in Git control, terminal simulation, syntax highlighting, and custom extension support.",
    version: "1.95.0",
    size: "285 MB",
    category: "Development",
    dependencies: ["electron", "nodejs", "libx11"]
  },
  {
    id: "git",
    name: "Git",
    description: "Fast, distributed version control system. Essential for tracking project modifications and sharing source code.",
    version: "2.47.0",
    size: "18 MB",
    category: "Development",
    dependencies: ["curl", "openssl", "expat"]
  },
  {
    id: "nodejs",
    name: "Node.js & NPM",
    description: "JavaScript runtime built on Chrome's V8 engine. Includes full package installation command utilities.",
    version: "22.11.0",
    size: "65 MB",
    category: "Development",
    dependencies: ["openssl", "zlib", "icu"]
  },
  {
    id: "python3",
    name: "Python 3 Stack",
    description: "Highly readable dynamic programming language including standard interpreter, pip manager, and standard libraries.",
    version: "3.13.0",
    size: "110 MB",
    category: "Development",
    dependencies: ["sqlite", "libffi", "readline"]
  },
  {
    id: "gpp",
    name: "GCC & G++ Compiler",
    description: "The GNU Compiler Collection containing reliable compiler frontends for C, C++, and build script managers (make).",
    version: "14.2.0",
    size: "145 MB",
    category: "Development",
    dependencies: ["binutils", "glibc", "gmp"]
  },

  // Cybersecurity
  {
    id: "nmap",
    name: "Nmap Network Scanner",
    description: "Command-line port scanning and utility toolkit for network discovery, packet analysis, and security auditing.",
    version: "7.95",
    size: "26 MB",
    category: "Cybersecurity",
    dependencies: ["libpcap", "openssl", "lua"]
  },
  {
    id: "wireshark-cli",
    name: "Wireshark CLI (Tshark)",
    description: "Powerful network traffic sniffer and packet analyzer. Inspects active network frames and saves data streams.",
    version: "4.4.1",
    size: "45 MB",
    category: "Cybersecurity",
    dependencies: ["libpcap", "glib2", "gnutls"]
  },
  {
    id: "metasploit-framework",
    name: "Metasploit Framework",
    description: "Vulnerability validation, security assessment, and exploit database sandbox suite for penetration testers.",
    version: "6.4.12",
    size: "420 MB",
    category: "Cybersecurity",
    dependencies: ["ruby", "postgresql", "sqlite3", "nmap"]
  },
  {
    id: "john",
    name: "John the Ripper",
    description: "High-speed multi-algorithm password cracker. Automatically detects password hashes and launches customized dictionaries.",
    version: "1.9.0-jumbo",
    size: "35 MB",
    category: "Cybersecurity",
    dependencies: ["openssl", "gmp", "zlib"]
  },
  {
    id: "aircrack-ng",
    name: "Aircrack-ng Suite",
    description: "Complete set of wireless network security assessment tools covering monitoring, attacking, and testing packet capture.",
    version: "1.7.0",
    size: "12 MB",
    category: "Cybersecurity",
    dependencies: ["libnl3", "openssl", "iw"]
  },

  // Office
  {
    id: "libreoffice",
    name: "LibreOffice Suite",
    description: "Comprehensive office suite containing rich word processor (Writer), spreadsheet (Calc), and slides (Impress).",
    version: "24.8.2",
    size: "340 MB",
    category: "Office",
    dependencies: ["java-common", "libxml2", "gtk3"]
  },
  {
    id: "evince",
    name: "Evince PDF Reader",
    description: "A fast, lightweight, and clean document viewer for PDF, PostScript, DjVu, TIFF, and DVI visual formats.",
    version: "46.3",
    size: "14 MB",
    category: "Office",
    dependencies: ["gtk3", "poppler-glib", "libxml2"]
  },

  // Multimedia
  {
    id: "vlc",
    name: "VLC Media Player",
    description: "Universal multi-format media player that streams and plays video files, audio tracks, and optical discs directly.",
    version: "3.0.21",
    size: "82 MB",
    category: "Multimedia",
    dependencies: ["ffmpeg", "libxcb", "qt5-base"]
  },
  {
    id: "ffmpeg",
    name: "FFmpeg Transcoder",
    description: "Complete, cross-platform command-line command tool to record, convert, and stream audio and video formats.",
    version: "7.0.2",
    size: "54 MB",
    category: "Multimedia",
    dependencies: ["libvpx", "libx264", "libmp3lame"]
  },
  {
    id: "gimp",
    name: "GIMP Image Editor",
    description: "The GNU Image Manipulation Program. Suitable for photo retouching, image composition, and custom graphics.",
    version: "2.10.38",
    size: "165 MB",
    category: "Multimedia",
    dependencies: ["glib2", "gtk2", "gegl", "libpng"]
  },

  // Networking
  {
    id: "firefox",
    name: "Firefox Web Browser",
    description: "Highly secure, open-source web browser featuring private tracking protection, tab controls, and developer inspection tools.",
    version: "132.0",
    size: "210 MB",
    category: "Networking",
    dependencies: ["libgtk-3", "nss", "dbus", "alsa-lib"]
  },
  {
    id: "curl",
    name: "cURL & Wget",
    description: "Command-line tools for transferring data with URLs. Supports HTTP, HTTPS, FTP, SFTP, and API requests.",
    version: "8.10.0",
    size: "3.5 MB",
    category: "Networking",
    dependencies: ["openssl", "zlib", "libssh2"]
  },
  {
    id: "openssh",
    name: "OpenSSH Client/Server",
    description: "Secure Shell command toolkit for encrypted remote logins, terminal controls, and system file copy protocols.",
    version: "9.9p1",
    size: "8.2 MB",
    category: "Networking",
    dependencies: ["openssl", "zlib", "libedit"]
  },

  // Gaming
  {
    id: "steam",
    name: "Steam Client",
    description: "Digital distribution engine for video games. Integrates Proton compatibility layer for running Windows titles.",
    version: "1.0.0.79",
    size: "180 MB",
    category: "Gaming",
    dependencies: ["glibc-32bit", "libx11-32bit", "vulkan-driver"]
  },
  {
    id: "lutris",
    name: "Lutris Game Manager",
    description: "Open source gaming platform. Installs and manages games from Steam, GOG, Wine, emulators, and local folders.",
    version: "0.5.17",
    size: "34 MB",
    category: "Gaming",
    dependencies: ["python3", "gtk3", "wine", "vulkan-tools"]
  },

  // Virtualization
  {
    id: "docker",
    name: "Docker Engine",
    description: "Industrial containerization manager. Automates development and execution of apps in isolated microservices.",
    version: "27.3.1",
    size: "125 MB",
    category: "Virtualization",
    dependencies: ["containerd", "iptables", "systemd"]
  },
  {
    id: "qemu-kvm",
    name: "QEMU & KVM Hypervisor",
    description: "Full-speed machine emulator and virtualization engine utilizing kernel acceleration blocks for max performance.",
    version: "9.1.1",
    size: "260 MB",
    category: "Virtualization",
    dependencies: ["libvirt", "pixman", "libpng", "sdl2"]
  },

  // Artificial Intelligence
  {
    id: "ollama",
    name: "Ollama LLM Runner",
    description: "Run large language models (like Llama 3, Mistral) locally on your GPU/CPU with a simple API interface.",
    version: "0.4.1",
    size: "380 MB",
    category: "Artificial Intelligence",
    dependencies: ["curl", "glibc", "g++"]
  },
  {
    id: "pytorch-cpu",
    name: "PyTorch (CPU/CUDA Libraries)",
    description: "Tensor computation and deep learning framework. Highly integrated with Python 3 for neural network research.",
    version: "2.5.0",
    size: "720 MB",
    category: "Artificial Intelligence",
    dependencies: ["python3", "blas", "openblas"]
  },

  // Cloud Tools
  {
    id: "kubernetes-cli",
    name: "Kubectl & Minikube",
    description: "Command-line tools to control Kubernetes container clusters and deploy local Kubernetes sandbox environments.",
    version: "1.31.2",
    size: "115 MB",
    category: "Cloud Tools",
    dependencies: ["docker", "conntrack"]
  },
  {
    id: "aws-cli",
    name: "AWS & Terraform CLI",
    description: "Cloud management command tools for deploying virtual machines, databases, and defining infrastructure-as-code.",
    version: "2.19.0",
    size: "95 MB",
    category: "Cloud Tools",
    dependencies: ["python3", "curl", "groff"]
  }
];

export const DRIVERS = [
  { id: "nvidia", name: "NVIDIA Proprietary Driver (v560.35)", description: "Official hardware driver giving max performance for GeForce RTX GPUs, CUDA acceleration, and ray-tracing graphics." },
  { id: "amd", name: "AMD GPU OpenSource (Mesa/Radeon)", description: "Deeply stable open-source drivers integrated with the kernel. Ideal for Vulkan gaming, encoding, and fluid desktop execution." },
  { id: "intel", name: "Intel HD/Xe Graphics Stack", description: "Standard graphics driver for embedded CPU graphics. Provides fast hardware media transcoding and low energy footprint." },
  { id: "wifi", name: "Intel/Broadcom WiFi Firmware", description: "Extended non-free firmware pack for full Wi-Fi support (Wi-Fi 6E/7, auto band-switching) avoiding connection drops." },
  { id: "bluetooth", name: "Bluetooth Core Stack (BlueZ)", description: "Full Bluetooth configuration protocols supporting audio streaming, BLE controllers, key controllers, and device trackers." },
  { id: "printer", name: "CUPS & HP Printer Drivers", description: "Common Unix Printing System combined with driver archives to auto-detect and configure local network and USB printers." },
  { id: "vbox", name: "VirtualBox Guest Additions", description: "Shared folder, clipboards, auto screen-resizing, and hardware 3D mouse acceleration overlays inside VirtualBox." },
  { id: "vmware", name: "VMware Open-VM-Tools", description: "Sleek services improving utility execution, drag-and-drop, and resolution synching when booting under VMware Workstation." }
];

export const THEMES = [
  "Cyberpunk Neon (Dark)", "Solarized Dark", "Slate Grey (Minimal)", "Matrix Green terminal", "Nordic Winter (Soft)", "Dracula Vampire"
];

export const WALLPAPERS = [
  "Neon Cyber Grid", "Dark Mountain Minimal", "Terminal Matrix Cascade", "KaliOS Glitch Red", "Deep Ocean Ripple", "Abstract Geometric Orange"
];

export const ICONS = [
  "Papirus Dark", "Nordic Soft", "Cyberpunk Glowing", "Yaru Canonical", "Flat Remix Neon", "Retro Command Lines"
];

export const FONTS = [
  "JetBrains Mono", "Inter Sans", "Fira Code", "Space Grotesk", "Outfit", "Playfair Display"
];

export const BOOT_SPLASHES = [
  "Glitch Logo", "Minimal Spinner", "Matrix Stream", "Classic Kernel Boot Console", "None (Fast Boot)"
];

export const TERMINAL_THEMES = [
  "Terminal Green", "Cyber Amber", "Classic White", "Dracula Violet", "Solarized Light"
];
