import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory store for projects and active builds
const savedProjects: any[] = [
  {
    id: "proj-default-cyber",
    name: "KaliOS Cyber Edition",
    base: "KaliOS (Custom)",
    kernel: "Linux Hardened",
    desktop: "Minimal Terminal Only",
    packages: [
      "nmap", "wireshark-cli", "metasploit-framework", "john", "aircrack-ng", "hydra", "docker", "tmux", "htop"
    ],
    drivers: ["NVIDIA Proprietary", "Intel WiFi Drivers", "Bluetooth Core"],
    appearance: {
      theme: "Cyberpunk Neon",
      iconPack: "Papirus Dark",
      font: "JetBrains Mono",
      wallpaper: "Neon Cyber Grid",
      terminalTheme: "Terminal Green",
      bootSplash: "Glitch Logo"
    },
    systemConfig: {
      hostname: "kalios-cyber",
      username: "operator",
      timezone: "UTC",
      language: "en_US.UTF-8",
      firewall: true,
      ssh: true,
      secureBoot: true,
      encryption: true,
      swap: "4GB"
    },
    advanced: {
      docker: true,
      kubernetes: false,
      flatpak: false,
      snap: false,
      bashScript: "echo 'Initializing cybersecurity toolset...'\nsudo systemctl start docker\nufw enable"
    },
    createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString()
  },
  {
    id: "proj-default-gnome",
    name: "Arch Workstation",
    base: "Arch Linux",
    kernel: "Linux Zen",
    desktop: "GNOME",
    packages: [
      "vscode", "git", "nodejs", "vlc", "libreoffice", "firefox", "gimp", "discord"
    ],
    drivers: ["AMD GPU", "Intel WiFi Drivers", "Bluetooth Core", "Printer Drivers"],
    appearance: {
      theme: "Slate Grey",
      iconPack: "Nordic Soft",
      font: "Inter Sans",
      wallpaper: "Dark Mountain Minimal",
      terminalTheme: "Dracula Theme",
      bootSplash: "Minimal Spinner"
    },
    systemConfig: {
      hostname: "arch-workstation",
      username: "developer",
      timezone: "America/New_York",
      language: "en_US.UTF-8",
      firewall: true,
      ssh: false,
      secureBoot: false,
      encryption: false,
      swap: "8GB"
    },
    advanced: {
      docker: true,
      kubernetes: false,
      flatpak: true,
      snap: false,
      bashScript: "echo 'Installing developer environment...'"
    },
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];

const buildHistory: any[] = [
  {
    id: "build-1",
    projectName: "KaliOS Cyber Edition",
    base: "KaliOS (Custom)",
    desktop: "Minimal Terminal Only",
    status: "Completed",
    size: "1.4 GB",
    duration: "4m 12s",
    checksum: "a7c29e1f4b889d10e30200cf54898129e924bcf879e63cfd292211910efb81da",
    timestamp: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
    downloadCount: 3
  },
  {
    id: "build-2",
    projectName: "Arch Workstation",
    base: "Arch Linux",
    desktop: "GNOME",
    status: "Completed",
    size: "2.8 GB",
    duration: "6m 45s",
    checksum: "88f910ea0923ef1bc0489cf29ee94ab96c810fec12176ff11ab9c2111009cfda",
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    downloadCount: 1
  }
];

// Lazy Gemini API Client
let ai: GoogleGenAI | null = null;
function getAiClient() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined. Please add it to your Secrets or environment configuration.");
    }
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// REST API Endpoints

// 1. Get stats
app.get("/api/dashboard-stats", (req, res) => {
  const totalBuilds = buildHistory.length;
  const storageUsed = buildHistory.reduce((acc, build) => {
    const num = parseFloat(build.size);
    return acc + (isNaN(num) ? 0 : num);
  }, 0).toFixed(1) + " GB";
  
  const totalDownloads = buildHistory.reduce((acc, b) => acc + (b.downloadCount || 0), 0);
  const avgDurationSeconds = Math.round(
    buildHistory.reduce((acc, b) => {
      const match = b.duration.match(/(\d+)m\s+(\d+)s/);
      if (match) {
        return acc + parseInt(match[1]) * 60 + parseInt(match[2]);
      }
      return acc + 300; // default 5m
    }, 0) / (totalBuilds || 1)
  );
  
  const avgDuration = `${Math.floor(avgDurationSeconds / 60)}m ${avgDurationSeconds % 60}s`;

  res.json({
    totalBuilds,
    storageUsed,
    totalDownloads,
    avgDuration,
    savedCount: savedProjects.length
  });
});

// 2. Get history
app.get("/api/build-history", (req, res) => {
  res.json(buildHistory);
});

// 3. Get projects
app.get("/api/projects", (req, res) => {
  res.json(savedProjects);
});

// 4. Create project
app.post("/api/projects", (req, res) => {
  const newProject = {
    ...req.body,
    id: "proj-" + Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString()
  };
  savedProjects.unshift(newProject);
  res.status(201).json(newProject);
});

// 5. Delete project
app.delete("/api/projects/:id", (req, res) => {
  const index = savedProjects.findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    savedProjects.splice(index, 1);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Project not found" });
  }
});

// 6. Gemini-powered Linux Assistant
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, config, chatHistory } = req.body;
    const aiClient = getAiClient();

    const systemInstruction = `You are KaliOS Builder, a legendary custom Linux Kernel & Distro construction AI.
You help users design, configure, optimize, and secure their custom Linux distribution build in KaliOS Studio.
The current configuration selected by the user is:
- Base OS: ${config?.base || "Not selected"}
- Kernel: ${config?.kernel || "Not selected"}
- Desktop: ${config?.desktop || "Not selected"}
- Packages: ${config?.packages?.join(", ") || "None"}
- Drivers: ${config?.drivers?.join(", ") || "None"}
- Appearance Theme: ${config?.appearance?.theme || "Default"}
- System Config Hostname: ${config?.systemConfig?.hostname || "kalios-os"}
- Swap: ${config?.systemConfig?.swap || "4GB"}
- Security Features (Firewall, Encryption, Secure Boot, SSH):
  Firewall: ${config?.systemConfig?.firewall ? "Enabled" : "Disabled"}
  SSH: ${config?.systemConfig?.ssh ? "Enabled" : "Disabled"}
  Secure Boot: ${config?.systemConfig?.secureBoot ? "Enabled" : "Disabled"}
  Full Disk Encryption: ${config?.systemConfig?.encryption ? "Enabled" : "Disabled"}
- Advanced Docker: ${config?.advanced?.docker ? "Enabled" : "Disabled"}
- Advanced Kubernetes: ${config?.advanced?.kubernetes ? "Enabled" : "Disabled"}

Provide helpful, expert-level recommendations.
- Keep the tone cool, technical, concise, with a hint of cyberpunk cyberpunk hacker aesthetics (like terminal output, minimal markup, clear technical details).
- Recommend packages to install based on user goals.
- Explain kernel options (e.g. Zen for gaming, Hardened for security, LTS for stability).
- Highlight incompatibilities (e.g., minimal desktop selected with heavy packages, Zen kernel with drivers conflicts, or Docker requiring specific setup).
- Optimize system size (explain how to trim packages, choose minimal DEs).
- Suggest security improvements based on what is selected.

Always output clear Markdown. Keep your responses highly professional, structural, and practical. No useless filler words.`;

    // Construct standard contents format with chat history if available
    const contents: any[] = [];
    if (chatHistory && chatHistory.length > 0) {
      chatHistory.forEach((msg: any) => {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }
    
    // Add the current user query
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.8,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: error.message || "Failed to contact AI Assistant.",
      isKeyMissing: !process.env.GEMINI_API_KEY 
    });
  }
});

// 7. Simulating build progress logging via EventStream or realistic step generation
// Let's implement an endpoint that can generate customized log packets for active distro creation!
app.post("/api/build/start", (req, res) => {
  const { config } = req.body;
  const buildId = "build-" + Math.random().toString(36).substr(2, 9);
  
  // Create a realistic final checksum
  const sha256 = Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join("");
  
  const estimatedSize = config?.desktop === "Minimal Terminal Only" 
    ? (0.8 + (config?.packages?.length || 0) * 0.05).toFixed(1) + " GB"
    : (2.1 + (config?.packages?.length || 0) * 0.05).toFixed(1) + " GB";
    
  const estimatedDuration = config?.desktop === "Minimal Terminal Only"
    ? `${Math.floor(2 + Math.random() * 2)}m ${Math.floor(Math.random() * 60)}s`
    : `${Math.floor(4 + Math.random() * 3)}m ${Math.floor(Math.random() * 60)}s`;

  // Insert into history
  const newHistoryRecord = {
    id: buildId,
    projectName: config?.name || "My Custom OS",
    base: config?.base || "KaliOS (Custom)",
    desktop: config?.desktop || "Minimal",
    status: "Building",
    size: estimatedSize,
    duration: estimatedDuration,
    checksum: sha256,
    timestamp: new Date().toISOString(),
    downloadCount: 0
  };

  buildHistory.unshift(newHistoryRecord);

  res.json({
    success: true,
    buildId,
    estimatedSize,
    estimatedDuration,
    checksum: sha256
  });
});

// Update status of completed builds
app.post("/api/build/complete", (req, res) => {
  const { buildId } = req.body;
  const build = buildHistory.find(b => b.id === buildId);
  if (build) {
    build.status = "Completed";
    res.json({ success: true, build });
  } else {
    res.status(404).json({ error: "Build not found" });
  }
});

// Simulated file downloader for the custom Linux ISO
app.get("/api/build/download/:buildId", (req, res) => {
  const buildId = req.params.buildId;
  const build = buildHistory.find(b => b.id === buildId);
  if (build) {
    build.downloadCount = (build.downloadCount || 0) + 1;
    
    // We send a stylish simulated ISO metadata file which displays full distro compilation parameters!
    const customConfigData = `[KaliOS Distribution ISO Build Manifest]
Build ID: ${buildId}
Base Distro: ${build.base}
Desktop Environment: ${build.desktop}
Compiled At: ${build.timestamp}
ISO Volume Size: ${build.size}
Integrity Signature (SHA256): ${build.checksum}
-----------------------------------------------------------
CONFIG_STAMP_SIGNATURE: ${Buffer.from(JSON.stringify(build)).toString('base64')}
-----------------------------------------------------------
This simulated bootable image is customized with kernel layers and package arrays.
Deploy in VirtualBox, VMware, or write to a USB drive using Rufus/balenaEtcher.
Thank you for building with KaliOS Studio. Enjoy your custom operating system!`;

    res.setHeader('Content-disposition', `attachment; filename=kalios-${build.base.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${buildId}.iso`);
    res.setHeader('Content-type', 'application/octet-stream');
    res.send(Buffer.from(customConfigData));
  } else {
    res.status(404).send("Build not found");
  }
});

// Vite Middleware Setup for Development / Static server for Production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`KaliOS Studio server listening at http://localhost:${PORT}`);
  });
}

startServer();
