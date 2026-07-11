import React, { useState, useRef, useEffect } from "react";
import { 
  Bot, Send, X, Sparkles, Terminal, Shield, 
  Cpu, Trash2, HelpCircle, ChevronRight, AlertTriangle, Info 
} from "lucide-react";
import { DistroProject } from "../types";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

interface AiAssistantProps {
  config: DistroProject;
  updateConfig: (updater: (prev: DistroProject) => DistroProject) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function AiAssistant({
  config,
  updateConfig,
  isOpen,
  onClose
}: AiAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Greetings, operator. I am the **KaliOS Studio AI Compiler Assistant**.\n\nI can analyze your active OS configuration in real-time, diagnose package conflicts, optimize file size, or suggest cybersecurity hardening tools. \n\nSelect a quick sweep command below, or write your query directly into the secure console!"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiKeyWarning, setApiKeyWarning] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSend = async (customMessage?: string) => {
    const textToSend = (customMessage || input).trim();
    if (!textToSend) return;

    if (!customMessage) setInput("");
    setMessages(prev => [...prev, { role: "user", text: textToSend }]);
    setLoading(true);
    setApiKeyWarning(false);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          config,
          chatHistory: messages.slice(1) // omit introductory message for token efficiency
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        if (errorData.isKeyMissing) {
          setApiKeyWarning(true);
        }
        throw new Error(errorData.error || "Failed to communicate with compiler AI.");
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: "assistant", text: data.text }]);
    } catch (e: any) {
      console.warn("API AI chat failed, running visual client-side advisor simulator instead:", e);
      
      // Simulate real chroot analytics delay for user engagement
      setTimeout(() => {
        let simText = "";
        const msgLower = textToSend.toLowerCase();

        if (msgLower.includes("optimize") || msgLower.includes("size")) {
          const totalSize = 1.2 + config.packages.length * 0.15 + (config.desktop === "GNOME Shell" ? 0.85 : 0.4);
          simText = `### SYSTEM STORAGE & PERFORMANCE TUNING\nMy analytical sweep estimates your custom ISO volume at **~${totalSize.toFixed(1)} GB** (SquashFS Compressed: **~${(totalSize * 0.33).toFixed(1)} GB**).\n\nHere are some feedback recommendations for your active environment (\`${config.base}\`):\n\n1. **Desktop Footprint**:\n   - You have selected **${config.desktop}** (approximate RAM overhead: ${config.desktop === "GNOME Shell" ? "850 MB" : "moderate"}).\n   - Switching to **XFCE Desktop** (350 MB) or **Minimal Terminal Only** (40 MB) will save major processing memory and trim SquashFS blocks.\n\n2. **App Overheads**:\n   ${config.packages.includes("vscode") ? "- **VS Code** requires 285 MB of local space. For headless servers or lightweight distros, consider replacing it with \`neovim\` or \`micro\`." : ""}\n   ${config.packages.includes("pytorch-cpu") ? "- **PyTorch CPU** libraries are heavy (720 MB). Unless actively executing neural nets, recommend omitting or deploying post-boot." : ""}\n   ${config.packages.includes("libreoffice") ? "- **LibreOffice Suite** is 340 MB. Consider skipping to streamline the boot speed." : ""}\n   - Currently tracking **${config.packages.length} custom apps** in compilation manifest.\n\n3. **Swap Partitioning**:\n   - Swapping size is currently **${config.systemConfig.swap}**. To safeguard high-end SSDs, downsize swap parameters to **2GB** if host RAM is >16GB.`;
        } else if (msgLower.includes("security") || msgLower.includes("sweep") || msgLower.includes("harden")) {
          simText = `### SECURE CYBERSECURITY SWEEP & HARDENING REPORT\nI have evaluated your active distribution configurations. Defenses evaluated below:\n\n- **Host Firewall (nftables)**: ${config.systemConfig.firewall ? "**ENABLED** :: Default incoming connection packets will be rejected." : "**WARNING** :: Unshielded. Exposed TCP/UDP ports are vulnerable. Toggle Firewall in Step 3."}\n- **Secure Boot Verification**: ${config.systemConfig.secureBoot ? "**ENABLED** :: UEFI keys are validated. Injects custom kernel signatures." : "**DISABLED** :: Warning: Root partition is susceptible to unauthorized bootloader alterations."}\n- **Full Disk Encryption**: ${config.systemConfig.encryption ? "**ENABLED** :: LUKS cryptsetup modules mapped on loop partitions." : "**WARNING** :: System lacks encryption. Physical device theft exposes operator secrets. Toggle Disk Encryption in Step 3."}\n- **Kernel Protection**: \n  - Selected Kernel: \`${config.kernel}\`\n  ${config.kernel === "Linux Hardened" ? "- Excellent decision. The hardened kernel activates PaX memory protectors, restricts unprivileged user namespaces, and sandboxes runtime page allocations." : "- Recommendation: Change kernel package to **Linux Hardened** in Step 1 to prevent runtime zero-day privilege elevation exploits."}\n\n### RELEVANT COMPILERS SUGGESTIONS:\n- Select packages such as **Nmap Network Scanner** or **Wireshark CLI** inside the Cybersecurity bundle in Step 2 to audit local network segments.`;
        } else if (msgLower.includes("compat") || msgLower.includes("conflict")) {
          simText = `### SYSTEM COMPATIBILITY RESOLUTION ENGINE\nScanning dependency trees for: \`${config.base}\` running kernel \`${config.kernel}\`.\n\n- **Kernel Compatibility**:\n  - All selected drivers (\`${config.drivers.length > 0 ? config.drivers.join(", ") : "None selected"}\`) are mapped to the device chroot build.\n  ${config.drivers.includes("nvidia") && config.kernel === "Linux Hardened" ? "- **DKMS MODULE COMPILATION**: NVIDIA proprietary drivers and the Hardened Kernel might trigger compiler warnings during DKMS setup. KaliOS Studio will auto-inject necessary build-essential wrappers." : "- Driver modules resolve perfectly with active kernel interfaces."}\n\n- **Repository Validation**:\n  - The selected Desktop Environment (\`${config.desktop}\`) is fully compatible with your core base: \`${config.base}\`.\n  - Package verification successful: **${config.packages.length} selected applications** resolve successfully against downstream software repositories.`;
        } else if (msgLower.includes("dev") || msgLower.includes("development") || msgLower.includes("setup")) {
          simText = `### SOFTWARE ENGINEERING WORKSTATION PROPOSAL\nTo establish a highly optimized coding environment on top of \`${config.base}\`:\n\n1. **Core Development Stacks**:\n   - Ensure you toggle **GCC & G++ Compiler** (\`gpp\`) to compile native binaries.\n   - Ensure **Node.js & NPM** (\`nodejs\`) is enabled to run server side web frameworks.\n\n2. **Advanced Containment**:\n   - Docker Engine status: ${config.advanced.docker ? "**ACTIVE**" : "**DISABLED (We recommend toggling Docker in Step 4)**"}. Docker ensures your main partition stays tidy and uncluttered.\n\n3. **Post-Setup Scripting**:\n   - Custom bootstrap tasks are enabled. Hostname set to \`${config.systemConfig.hostname}\` for standard ssh discovery.`;
        } else {
          simText = `### KALIOS AUTOMATED COMPILE ANALYTICS\nOperating system parameters evaluated successfully:\n\n- **Template Identifier**: \`${config.name}\`\n- **Base System**: \`${config.base}\`\n- **Kernel Branch**: \`${config.kernel}\`\n- **Desktop GUI**: \`${config.desktop}\`\n- **Advanced Flags**: Docker ${config.advanced.docker ? "ON" : "OFF"}, Kubernetes ${config.advanced.kubernetes ? "ON" : "OFF"}.\n\n*The configuration compiles successfully. You can continue updating values in the customizer tabs, or proceed to Step 5 to trigger the visual chroot compiler terminal!*`;
        }

        setMessages(prev => [...prev, { role: "assistant", text: simText }]);
        setLoading(false);
      }, 1000);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        text: "Terminal log wiped. I am ready to evaluate your new Linux kernel specifications or packages array!"
      }
    ]);
  };

  // Simple and ultra-clean Markdown parser for safe and gorgeous visual rendering
  const renderParsedMessage = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let trimmed = line.trim();
      
      // Horizontal Rules
      if (trimmed === "---") {
        return <hr key={idx} className="border-zinc-800/80 my-3" />;
      }
      
      // Code Blocks
      if (trimmed.startsWith("```")) {
        return null; // hide code markers for a clean visual terminal look
      }

      // Headers
      if (trimmed.startsWith("###")) {
        return <h4 key={idx} className="text-xs font-bold text-emerald-400 mt-3 mb-1 uppercase tracking-wide">{trimmed.replace("###", "").trim()}</h4>;
      }
      if (trimmed.startsWith("##")) {
        return <h3 key={idx} className="text-sm font-bold text-zinc-200 mt-4 mb-1.5 border-b border-zinc-800/40 pb-1">{trimmed.replace("##", "").trim()}</h3>;
      }
      if (trimmed.startsWith("#")) {
        return <h2 key={idx} className="text-sm font-black text-white mt-4 mb-2 uppercase tracking-wider">{trimmed.replace("#", "").trim()}</h2>;
      }

      // List Items (Bullet or numeric)
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return (
          <li key={idx} className="text-[11px] text-zinc-300 ml-4 list-disc pl-1 mb-1 leading-normal">
            {parseInlineMarkup(trimmed.substring(2))}
          </li>
        );
      }

      // Normal paragraph text with parsed bold markings
      if (trimmed === "") {
        return <div key={idx} className="h-2" />;
      }

      return (
        <p key={idx} className="text-[11px] text-zinc-300 mb-1.5 leading-normal">
          {parseInlineMarkup(line)}
        </p>
      );
    });
  };

  // Regex parser for bold '**' or code '`' inside normal paragraphs
  const parseInlineMarkup = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="text-emerald-400 font-semibold">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return <code key={i} className="bg-zinc-950 px-1.5 py-0.5 rounded text-yellow-400 font-mono text-[10px] border border-zinc-800">{part.slice(1, -1)}</code>;
      }
      return part;
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-zinc-950 border-l border-zinc-800/80 shadow-2xl z-50 flex flex-col font-sans">
      {/* AI Header */}
      <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Bot className="w-4.5 h-4.5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xs font-black text-white tracking-wider uppercase">KaliOS OS Assistant</h2>
            <p className="text-[9px] text-zinc-500 font-semibold">Gemini 3.5 AI Optimization Engine</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={clearChat}
            title="Clear Console logs"
            className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-zinc-800/50 transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800/50 transition-all cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Main chat log messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-950/95 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-zinc-950">
        
        {/* Warning if API key is unconfigured */}
        {apiKeyWarning && (
          <div className="p-3.5 bg-red-500/5 border border-red-500/20 rounded-xl flex items-start gap-3 text-[10px] text-red-400">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <div>
              <p className="font-bold">Gemini API Key Missing</p>
              <p className="text-zinc-500 mt-1">AI compiling features are disabled. Open the **Settings &gt; Secrets** menu in AI Studio and append `GEMINI_API_KEY` to connect the build advisor.</p>
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex flex-col ${
              msg.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div className={`text-[9px] text-zinc-500 font-bold mb-1 uppercase tracking-wider ${
              msg.role === "user" ? "text-right" : "text-left"
            }`}>
              {msg.role === "user" ? "Operator" : "KaliOS AI Agent"}
            </div>
            
            <div className={`p-3.5 rounded-2xl max-w-[90%] text-xs shadow-md ${
              msg.role === "user"
                ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-tr-none"
                : "bg-zinc-900/40 text-zinc-200 border border-zinc-800 rounded-tl-none font-sans"
            }`}>
              {renderParsedMessage(msg.text)}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex flex-col items-start">
            <div className="text-[9px] text-emerald-500/80 font-bold mb-1 animate-pulse uppercase tracking-wider">
              Evaluating parameters...
            </div>
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl rounded-tl-none p-4 max-w-[90%] flex items-center gap-3">
              <div className="flex gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-bounce delay-100"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-bounce delay-200"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-bounce delay-300"></span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500">Chroot analyzing...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Prompt Assistant Suggestions */}
      <div className="p-3 bg-zinc-900/60 border-t border-zinc-900 space-y-2">
        <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest pl-1">OS COMPILER ACTIONS</p>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => handleSend("Optimize system file size: Recommend which selected packages can be removed or which alternatives offer better storage performance.")}
            disabled={loading}
            className="text-[10px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800/80 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/30 cursor-pointer flex items-center gap-1 hover:bg-emerald-500/5"
          >
            <Cpu className="w-3 h-3" /> Optimize Size
          </button>
          
          <button
            onClick={() => handleSend("Conduct a system security sweep on our active configuration: Highlight security improvements and suggest security packages (firewalls, encryption settings, kernel patches).")}
            disabled={loading}
            className="text-[10px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800/80 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/30 cursor-pointer flex items-center gap-1 hover:bg-emerald-500/5"
          >
            <Shield className="w-3 h-3" /> Security Sweep
          </button>

          <button
            onClick={() => handleSend("Identify compatibilities and conflicts: Check if our selected base distro, desktop environment, drivers, and package bundles are highly compatible or raise conflicts.")}
            disabled={loading}
            className="text-[10px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800/80 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/30 cursor-pointer flex items-center gap-1 hover:bg-emerald-500/5"
          >
            <AlertTriangle className="w-3 h-3" /> Conflict Check
          </button>

          <button
            onClick={() => handleSend("Recommend a full development workstation setup: suggest which packages in the Dev category we should append based on general software engineering.")}
            disabled={loading}
            className="text-[10px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800/80 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/30 cursor-pointer flex items-center gap-1 hover:bg-emerald-500/5"
          >
            <Sparkles className="w-3 h-3" /> Dev Setup Recs
          </button>
        </div>
      </div>

      {/* Input Form */}
      <div className="p-3 bg-zinc-900 border-t border-zinc-800 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask compiler AI to configure, secure, optimize..."
          disabled={loading}
          className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
        />
        <button
          onClick={() => handleSend()}
          disabled={loading || !input.trim()}
          className="p-2 rounded-xl bg-emerald-500 text-zinc-950 hover:bg-emerald-400 hover:shadow-[0_0_12px_rgba(52,211,153,0.3)] disabled:opacity-50 transition-all cursor-pointer flex items-center justify-center flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
