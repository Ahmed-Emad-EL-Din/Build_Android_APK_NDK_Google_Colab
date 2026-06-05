import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Terminal,
  Check,
  Copy,
  Download,
  Search,
  Sparkles,
  Cpu,
  ExternalLink,
  Code,
  Eye,
  BookOpen,
  AlertCircle,
  CheckCircle2,
  Share2,
  Wrench,
  Settings,
  Key,
  RefreshCw,
  FileCode,
  ArrowRight,
  Info
} from "lucide-react";

export default function App() {
  // Input parameters state
  const [username, setUsername] = useState("your-github-username");
  const [repository, setRepository] = useState("android-ndk-colab-compiler");
  const [branch, setBranch] = useState("main");
  const [filename, setFilename] = useState("Build_Android_APK_NDK_Google_Colab.ipynb");
  
  // Versions Config
  const [agpVersion, setAgpVersion] = useState("9.x");
  const [kotlinVersion, setKotlinVersion] = useState("2.x");
  const [cmakeVersion, setCmakeVersion] = useState("3.22+");
  const [ndkVersion, setNdkVersion] = useState("r28+");
  const [targetUseCase, setTargetUseCase] = useState(
    "Compiling high-performance mixed-signal EDA simulation tools (AE Spice Studio, Ngspice, XSPICE) and raw native C/C++ source code straight into production-ready .apk or .aab (Android App Bundle) packages."
  );

  // Self-healing toggles
  const [includeJvmBypass, setIncludeJvmBypass] = useState(true);
  const [includeSandboxedWrapper, setIncludeSandboxedWrapper] = useState(true);
  const [includeCryptForge, setIncludeCryptForge] = useState(true);

  // Completed SEO action steps check
  const [step1Checked, setStep1Checked] = useState(false);
  const [step2Checked, setStep2Checked] = useState(false);
  const [step3Checked, setStep3Checked] = useState(false);

  // Active view tab
  const [activeTab, setActiveTab] = useState<"preview" | "colab" | "readme" | "seo">("preview");

  // Copy-status alert states
  const [copiedColab, setCopiedColab] = useState(false);
  const [copiedReadme, setCopiedReadme] = useState(false);

  // Custom tooltips & alerts
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Helper trigger triggers a toast
  const triggerNotification = (message: string) => {
    setShowNotification(message);
    setTimeout(() => {
      setShowNotification(null);
    }, 3000);
  };

  // Generate the updated Markdown content for the Colab Cell
  const colabMarkdown = useMemo(() => {
    return `# 📱 Universal Android App & Native NDK Cloud Compiler Engine
### ⚡ The Self-Healing Master Pipeline for Kotlin, C++, CMake, & High-Performance Compilation Matrices

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/${username || "YOUR_USERNAME"}/${repository || "YOUR_REPOSITORY"}/blob/${branch || "main"}/${filename || "Universal_Android_NDK_Builder.ipynb"})

---

> ### 🔍 Developer Toolchain Overview & Cloud SEO Metadata
> * **Primary Frameworks:** Android Gradle Plugin (AGP) ${agpVersion}, Kotlin ${kotlinVersion}, CMake ${cmakeVersion}, Android NDK ${ndkVersion}
> * **Target Use Case:** ${targetUseCase}
> * **Cloud Architecture Compatibility:** Bypasses secure container cgroup limits via explicit JVM parameters to prevent terminal process deadlocks.

---

## 🛠️ Automated Self-Healing Mechanisms Built-In

This cloud platform acts as an automated, completely independent Continuous Integration (CI) environment designed to eliminate standard compilation breakages:

${includeJvmBypass ? `* **⚡ JVM Container Log Suppression Layer:** Automatically overrides container state flags (\`-XX:-UseContainerSupport\`) to permanently fix the infamous \`jmod finished with non-zero exit value 2\` compilation crash caused by Google Colab container warnings.` : ""}
${includeSandboxedWrapper ? `* **📦 Sandboxed Wrapper Provisioning Engine:** Automatically builds crisp, out-of-band Gradle 9.x toolchains within isolated sandboxes. This prevents complex multi-module configuration scripts from running before layout dependencies exist—saving your \`libs.versions.toml\` from destruction.` : ""}
${includeCryptForge ? `* **🔐 Independent Cryptographic Key Forge:** Dynamically validates digital signature requirements on the fly. If your binary development certificates are missing from source control, this system instantly decodes standard Base64 text fallbacks or uses the OpenJDK \`keytool\` utility to dynamically forge a authentic \`debug.keystore\` to pass validation blocks seamlessly.` : ""}

## 🎯 How to Launch the Cloud Compiler

1. Fill in your target public or private **GitHub Repository URL** and branch in **Section 1**.
2. Select your desired output package option (\`assembleDebug\` for test APKs, or \`bundleRelease\` for official Google Play App Bundles) in **Section 2**.
3. Press **Run Cell (Ctrl + F9)**. The engine will auto-provision the entire environment setup, evaluate your architecture constraints, and trigger an automated download of your completed artifact directly to your web browser.`;
  }, [
    username,
    repository,
    branch,
    filename,
    agpVersion,
    kotlinVersion,
    cmakeVersion,
    ndkVersion,
    targetUseCase,
    includeJvmBypass,
    includeSandboxedWrapper,
    includeCryptForge
  ]);

  // Generate full repo README.md
  const readmeMarkdown = useMemo(() => {
    return `${colabMarkdown}

## 🚀 3 Critical Steps to Make It Appear on Google Search
Just having the text isn't enough; Google needs a direct path to crawl it. Follow these steps to unlock indexing:

1. **Commit to a Public GitHub Repository:** Save this notebook (.ipynb extension) inside a clean, public GitHub repository. Google crawls GitHub constantly.
2. **Include the Colab Badge Link:** In the markdown code above, replace \`YOUR_USERNAME/YOUR_REPOSITORY\` with your actual GitHub username and repository name. This connects the public file structure directly to Google's container indexing API.
3. **Keep the File Name Keyword-Rich:** Instead of naming your notebook \`Untitled.ipynb\`, name it something highly relevant to search engines, such as \`${filename}\`.

Once your notebook is committed publicly to GitHub with this description block, Google should index it within a few days to a week whenever developers search for NDK cloud compilers or your specific self-healing fixes!`;
  }, [colabMarkdown, filename]);

  // Calculate real-time SEO scoring & analytics
  const seoAnalytics = useMemo(() => {
    const checks = [
      {
        id: "badge",
        title: "Colab Badge Configured",
        description: "Checking if credentials replacement is set up",
        status: username !== "your-github-username" && repository !== "android-ndk-colab-compiler",
        tip: "Change username 'your-github-username' and repository name to your actual public target.",
        scoreVal: 20
      },
      {
        id: "filename-length",
        title: "Notebook Name High Reachability",
        description: "Whether notebook has targeted title metrics",
        status: filename.length > 15 && filename !== "Untitled.ipynb",
        tip: "Avoid default file names. Use words that developers search when stuck.",
        scoreVal: 15
      },
      {
        id: "ndk-keyword",
        title: "Search Term: 'NDK'",
        description: "Checks if filename targets Android NDK developers",
        status: filename.toLowerCase().includes("ndk"),
        tip: "Incorporate 'NDK' directly within the filename for maximum indexing.",
        scoreVal: 15
      },
      {
        id: "colab-keyword",
        title: "Search Term: 'Colab' or 'Google_Colab'",
        description: "Targeting Colab developer queries directly",
        status: filename.toLowerCase().includes("colab"),
        tip: "Add 'Colab' or 'Google_Colab' to target developers specifically looking for cloud compilation.",
        scoreVal: 15
      },
      {
        id: "apk-keyword",
        title: "Search Term: 'APK' or 'Build'",
        description: "Helps match questions matching compiler outcomes",
        status: filename.toLowerCase().includes("apk") || filename.toLowerCase().includes("build"),
        tip: "Add 'apk' or 'build' keyword to capture search intent for finished target artifacts.",
        scoreVal: 15
      },
      {
        id: "self-healing-density",
        title: "Automated Self-Healing Metrics Count",
        description: "Ensures rich keyword density in container error fixes",
        status: [includeJvmBypass, includeSandboxedWrapper, includeCryptForge].filter(Boolean).length >= 2,
        tip: "Keep at least two self-healing bullet descriptors to feed keyword-rich errors like jmod exit code 2.",
        scoreVal: 20
      }
    ];

    const finalScore = checks.reduce((acc, c) => acc + (c.status ? c.scoreVal : 0), 0);
    
    let grade = "C";
    let color = "text-amber-500 bg-amber-500/10 border-amber-500/30";
    if (finalScore >= 90) {
      grade = "A+ Elite";
      color = "text-emerald-400 bg-emerald-500/10 border-emerald-500/30";
    } else if (finalScore >= 80) {
      grade = "A Excellent";
      color = "text-emerald-500 bg-emerald-500/5 border-emerald-500/20";
    } else if (finalScore >= 60) {
      grade = "B Optimal";
      color = "text-sky-400 bg-sky-500/10 border-sky-500/20";
    }

    return {
      checks,
      finalScore,
      grade,
      color
    };
  }, [username, repository, filename, includeJvmBypass, includeSandboxedWrapper, includeCryptForge]);

  const handleCopyColab = () => {
    navigator.clipboard.writeText(colabMarkdown);
    setCopiedColab(true);
    triggerNotification("Colab cell copy initialized!");
    setTimeout(() => {
      setCopiedColab(false);
    }, 2000);
  };

  const handleCopyReadme = () => {
    navigator.clipboard.writeText(readmeMarkdown);
    setCopiedReadme(true);
    triggerNotification("README.md file code copied!");
    setTimeout(() => {
      setCopiedReadme(false);
    }, 2000);
  };

  // Triggers markdown file download
  const downloadReadmeFile = () => {
    const element = document.createElement("a");
    const file = new Blob([readmeMarkdown], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "README.md";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    triggerNotification("README.md started downloading successfully!");
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans antialiased selection:bg-[#2188ff]/30 selection:text-white">
      {/* Toast Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-[#1f2937] border border-[#374151] rounded-xl px-4 py-3 shadow-2xl text-sm text-[#58a6ff] font-medium"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>{showNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Structural Navbar */}
      <header className="border-b border-[#21262d] bg-[#161b22] px-6 py-4 sticky top-0 z-40 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#21262d] rounded-xl border border-[#30363d] shadow-sm text-[#58a6ff]">
              <Cpu className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-display tracking-tight text-[#f0f6fc] flex items-center gap-2">
                Android NDK Colab SEO Engine
              </h1>
              <p className="text-xs text-[#8b949e]">
                Dynamic SEO-Optimized Markdown cell & README Pipeline generator for public Colab notebooks
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            {/* Real-time SEO Grade Display Button */}
            <div className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg border text-xs font-semibold uppercase ${seoAnalytics.color}`}>
              <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
              <span>SEO Score: {seoAnalytics.finalScore} ({seoAnalytics.grade})</span>
            </div>

            <button
              onClick={downloadReadmeFile}
              className="flex items-center gap-2 text-xs bg-[#24292e] text-[#c9d1d9] border border-[#30363d] px-3.5 py-2 rounded-lg hover:bg-[#30363d] hover:text-[#f0f6fc] transition-all cursor-pointer font-medium active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export File</span>
            </button>
          </div>
        </div>
      </header>

      {/* Primary Workspace */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: PARAMETERS CUSTOMIZER */}
          <section className="lg:col-span-5 space-y-6">
            
            {/* SECTION 1: GIT & FILENAME CODES */}
            <div className="bg-[#161b22] border border-[#21262d] rounded-xl shadow-lg p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#21262d]">
                <Settings className="w-4 h-4 text-[#58a6ff]" />
                <h2 className="text-sm font-semibold text-[#f0f6fc] uppercase tracking-wider">
                  Target Destination Layout
                </h2>
              </div>

              {/* GitHub username */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#8b949e] flex items-center justify-between">
                  <span>GitHub Username</span>
                  <span className="text-[10px] text-[#58a6ff] hover:underline cursor-pointer" onClick={() => setUsername("ahmedconan1115")}>
                    Use user email handle
                  </span>
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#0d1117] border border-[#30363d] focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] rounded-lg px-3 py-2 text-sm text-[#f0f6fc] outline-none transition-all placeholder:text-[#484f58]"
                  placeholder="e.g. USERNAME"
                />
              </div>

              {/* GitHub Repository */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#8b949e]">GitHub Repository Name</label>
                <input
                  type="text"
                  value={repository}
                  onChange={(e) => setRepository(e.target.value)}
                  className="w-full bg-[#0d1117] border border-[#30363d] focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] rounded-lg px-3 py-2 text-sm text-[#f0f6fc] outline-none transition-all placeholder:text-[#484f58]"
                  placeholder="e.g. android-builder"
                />
              </div>

              {/* Grid elements for branch & filename */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#8b949e]">Branch</label>
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full bg-[#0d1117] border border-[#30363d] focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] rounded-lg px-3 py-1.5 text-xs text-[#f0f6fc] outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#8b949e] flex items-center justify-between">
                    <span>Target Badge Prefix</span>
                    <span className="text-[10px] text-[#8b949e]">SVG</span>
                  </label>
                  <select
                    disabled
                    className="w-full bg-[#1c2128] border border-[#30363d] text-xs text-[#8b949e] rounded-lg px-2 py-1.5 outline-none cursor-not-allowed opacity-80"
                  >
                    <option>Colab Assets SVG</option>
                  </select>
                </div>
              </div>

              {/* Target Notebook Filename */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-[#8b949e] flex items-center gap-1">
                    <span>Notebook Filename (.ipynb)</span>
                    <Info className="w-3 h-3 text-[#58a6ff] cursor-help" onClick={() => triggerNotification("Ensuring this contains key terms like 'Android' and 'Colab' raises Google index status.")} />
                  </label>
                  <button
                    onClick={() => setFilename("Build_Android_APK_NDK_Google_Colab.ipynb")}
                    className="text-[10px] text-[#58a6ff] hover:underline"
                  >
                    Reset SEO optimum
                  </button>
                </div>
                <input
                  type="text"
                  value={filename}
                  onChange={(e) => setFilename(e.target.value)}
                  className="w-full bg-[#0d1117] border border-[#30363d] focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] rounded-lg px-3 py-2 text-sm text-[#f0f6fc] outline-none transition-all"
                  placeholder="name.ipynb"
                />
              </div>

            </div>

            {/* SECTION 2: ARCHITECTURE & PRIMARY USE CASES */}
            <div className="bg-[#161b22] border border-[#21262d] rounded-xl shadow-lg p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#21262d]">
                <Wrench className="w-4 h-4 text-[#e1b33e]" />
                <h2 className="text-sm font-semibold text-[#f0f6fc] uppercase tracking-wider">
                  Developer Compilation Matrix
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#8b949e]">AGP Version</label>
                  <input
                    type="text"
                    value={agpVersion}
                    onChange={(e) => setAgpVersion(e.target.value)}
                    className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-2.5 py-1.5 text-xs text-[#f0f6fc]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#8b949e]">Kotlin Version</label>
                  <input
                    type="text"
                    value={kotlinVersion}
                    onChange={(e) => setKotlinVersion(e.target.value)}
                    className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-2.5 py-1.5 text-xs text-[#f0f6fc]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#8b949e]">CMake Version</label>
                  <input
                    type="text"
                    value={cmakeVersion}
                    onChange={(e) => setCmakeVersion(e.target.value)}
                    className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-2.5 py-1.5 text-xs text-[#f0f6fc]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#8b949e]">Android NDK</label>
                  <input
                    type="text"
                    value={ndkVersion}
                    onChange={(e) => setNdkVersion(e.target.value)}
                    className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-2.5 py-1.5 text-xs text-[#f0f6fc]"
                  />
                </div>
              </div>

              {/* Custom target use case */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#8b949e]">Target Use Case Description</label>
                <textarea
                  value={targetUseCase}
                  onChange={(e) => setTargetUseCase(e.target.value)}
                  rows={2}
                  className="w-full bg-[#0d1117] border border-[#30363d] focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] rounded-lg px-3 py-2 text-xs text-[#f0f6fc] outline-none transition-all leading-normal resize-none"
                  placeholder="Define target projects (e.g. EDA tools, raw C sources...)"
                />
              </div>
            </div>

            {/* SECTION 3: AUTOMATED SELF-HEALING OPT-IN */}
            <div className="bg-[#161b22] border border-[#21262d] rounded-xl shadow-lg p-5 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#21262d]">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <h2 className="text-sm font-semibold text-[#f0f6fc] uppercase tracking-wider">
                    Self-Healing Dispatched Layer
                  </h2>
                </div>
                <span className="text-[10px] text-emerald-400 bg-emerald-400/5 px-2 py-0.5 rounded border border-emerald-400/10">Active</span>
              </div>

              <p className="text-xs text-[#8b949e] leading-relaxed">
                Include highly strategic keywords to target compiler warning requests by toggling active components:
              </p>

              <div className="space-y-3 pt-1">
                {/* Switch 1: JVM container override */}
                <label className="flex items-start gap-3 cursor-pointer select-none group">
                  <input
                    type="checkbox"
                    checked={includeJvmBypass}
                    onChange={(e) => setIncludeJvmBypass(e.target.checked)}
                    className="mt-1 accent-[#58a6ff]"
                  />
                  <div>
                    <span className="text-xs font-semibold text-[#f0f6fc] group-hover:text-[#58a6ff] transition-all">
                      ⚡ JVM Container Log Suppression Layer
                    </span>
                    <p className="text-[10px] text-[#8b949e]">Includes use-container-support & exit value 2 metadata tags for SEO crawler indexing.</p>
                  </div>
                </label>

                {/* Switch 2: Sandboxed Wrappers */}
                <label className="flex items-start gap-3 cursor-pointer select-none group">
                  <input
                    type="checkbox"
                    checked={includeSandboxedWrapper}
                    onChange={(e) => setIncludeSandboxedWrapper(e.target.checked)}
                    className="mt-1 accent-[#58a6ff]"
                  />
                  <div>
                    <span className="text-xs font-semibold text-[#f0f6fc] group-hover:text-[#58a6ff] transition-all">
                      📦 Sandboxed Wrapper Provisioning Engine
                    </span>
                    <p className="text-[10px] text-[#8b949e]">Outs out-of-band Gradle 9 config scripts and versions.toml survival vectors.</p>
                  </div>
                </label>

                {/* Switch 3: Crypt Key Forge */}
                <label className="flex items-start gap-3 cursor-pointer select-none group">
                  <input
                    type="checkbox"
                    checked={includeCryptForge}
                    onChange={(e) => setIncludeCryptForge(e.target.checked)}
                    className="mt-1 accent-[#58a6ff]"
                  />
                  <div>
                    <span className="text-xs font-semibold text-[#f0f6fc] group-hover:text-[#58a6ff] transition-all">
                      🔐 Independent Cryptographic Key Forge
                    </span>
                    <p className="text-[10px] text-[#8b949e]">Validates debug.keystore signatures, base64 text strings, and automated certificates.</p>
                  </div>
                </label>
              </div>
            </div>

            {/* SECTION 4: PROGRESS TRACKER (Interactive check steps) */}
            <div className="bg-[#161b22] border border-[#21262d] rounded-xl shadow-lg p-5 space-y-4">
              <div className="flex items-center gap-2 pb-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <h2 className="text-xs font-semibold text-[#f0f6fc] uppercase tracking-wider">
                  Indexing Launch Check-List
                </h2>
              </div>

              <div className="space-y-2 text-xs">
                {/* Check 1 */}
                <div onClick={() => setStep1Checked(!step1Checked)} className="flex items-center gap-2.5 p-2 bg-[#0d1117] rounded-lg border border-[#30363d] cursor-pointer hover:border-[#58a6ff] transition-all">
                  <span className={`w-4 h-4 flex items-center justify-center rounded border ${step1Checked ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-[#30363d]'}`}>
                    {step1Checked && <Check className="w-3 h-3" />}
                  </span>
                  <span className={step1Checked ? "line-through text-[#8b949e]" : "text-[#c9d1d9]"}>
                    Notebook committed in <strong>Public</strong> Repo
                  </span>
                </div>

                {/* Check 2 */}
                <div onClick={() => setStep2Checked(!step2Checked)} className="flex items-center gap-2.5 p-2 bg-[#0d1117] rounded-lg border border-[#30363d] cursor-pointer hover:border-[#58a6ff] transition-all">
                  <span className={`w-4 h-4 flex items-center justify-center rounded border ${step2Checked ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-[#30363d]'}`}>
                    {step2Checked && <Check className="w-3 h-3" />}
                  </span>
                  <span className={step2Checked ? "line-through text-[#8b949e]" : "text-[#c9d1d9]"}>
                    Colab Badge replaced with real URL
                  </span>
                </div>

                {/* Check 3 */}
                <div onClick={() => setStep3Checked(!step3Checked)} className="flex items-center gap-2.5 p-2 bg-[#0d1117] rounded-lg border border-[#30363d] cursor-pointer hover:border-[#58a6ff] transition-all">
                  <span className={`w-4 h-4 flex items-center justify-center rounded border ${step3Checked ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-[#30363d]'}`}>
                    {step3Checked && <Check className="w-3 h-3" />}
                  </span>
                  <span className={step3Checked ? "line-through text-[#8b949e]" : "text-[#c9d1d9]"}>
                    Filename has SEO meta keywords
                  </span>
                </div>
              </div>
            </div>

          </section>

          {/* RIGHT COLUMN: WORKSPACE TABS & PREVIEWS */}
          <section className="lg:col-span-7 space-y-6">
            
            {/* TABS SELECTOR */}
            <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-1.5 flex gap-1">
              <button
                onClick={() => setActiveTab("preview")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  activeTab === "preview"
                    ? "bg-[#21262d] text-[#f0f6fc] shadow border border-[#30363d]"
                    : "text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#1f242c]"
                }`}
              >
                <Eye className="w-4 h-4 text-[#58a6ff]" />
                <span>Rich Preview</span>
              </button>

              <button
                onClick={() => setActiveTab("colab")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  activeTab === "colab"
                    ? "bg-[#21262d] text-[#f0f6fc] shadow border border-[#30363d]"
                    : "text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#1f242c]"
                }`}
              >
                <Terminal className="w-4 h-4 text-[#e1b33e]" />
                <span>Colab Cell Code</span>
              </button>

              <button
                onClick={() => setActiveTab("readme")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  activeTab === "readme"
                    ? "bg-[#21262d] text-[#f0f6fc] shadow border border-[#30363d]"
                    : "text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#1f242c]"
                }`}
              >
                <FileCode className="w-4 h-4 text-emerald-400" />
                <span>README.md Code</span>
              </button>

              <button
                onClick={() => setActiveTab("seo")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  activeTab === "seo"
                    ? "bg-[#21262d] text-[#f0f6fc] shadow border border-[#30363d]"
                    : "text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#1f242c]"
                }`}
              >
                <Search className="w-4 h-4 text-[#bc8cff]" />
                <span>SEO Keyword Audit</span>
              </button>
            </div>

            {/* ACTIVE VALUE TAB COMPONENT */}
            <div className="bg-[#161b22] border border-[#21262d] rounded-xl shadow-lg min-h-[500px] overflow-hidden flex flex-col">
              
              {/* Preview Tab View */}
              {activeTab === "preview" && (
                <div className="p-6 md:p-8 space-y-6 flex-1 overflow-y-auto">
                  
                  {/* Title & Badge */}
                  <div className="space-y-4">
                    <h1 className="text-2xl font-bold font-display text-[#f0f6fc] tracking-tight pb-2 border-b border-[#21262d]">
                      📱 Universal Android App & Native NDK Cloud Compiler Engine
                    </h1>
                    
                    <h3 className="text-sm font-medium text-[#c9d1d9] leading-relaxed">
                      ⚡ The Self-Healing Master Pipeline for Kotlin, C++, CMake, & High-Performance Compilation Matrices
                    </h3>

                    {/* Google Colab Badge Link mockup */}
                    <div className="py-2">
                      <a
                        href={`https://colab.research.google.com/github/${username || "YOUR_USERNAME"}/${repository || "YOUR_REPOSITORY"}/blob/${branch || "main"}/${filename || "Universal_Android_NDK_Builder.ipynb"}`}
                        target="_blank"
                        rel="referrer"
                        className="inline-block hover:scale-105 transition-all focus:outline-none"
                      >
                        <img
                          src="https://colab.research.google.com/assets/colab-badge.svg"
                          alt="Open In Colab"
                          referrerPolicy="no-referrer"
                          className="h-8 shadow-md"
                        />
                      </a>
                    </div>
                  </div>

                  {/* Dev Toolchain Block */}
                  <div className="bg-[#0d1117] border-l-4 border-[#58a6ff] p-4 rounded-r-lg space-y-2">
                    <span className="text-xs font-bold text-[#58a6ff] uppercase tracking-wider flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      Developer Toolchain Overview & Cloud SEO Metadata
                    </span>
                    <ul className="text-xs text-[#8b949e] space-y-1 pl-1">
                      <li>• <strong className="text-[#c9d1d9]">Primary Frameworks:</strong> AGP {agpVersion}, Kotlin {kotlinVersion}, CMake {cmakeVersion}, NDK {ndkVersion}</li>
                      <li>• <strong className="text-[#c9d1d9]">Target Use Case:</strong> {targetUseCase}</li>
                      <li>• <strong className="text-[#c9d1d9]">Cloud Architecture Compatibility:</strong> Bypasses secure container cgroup limits via explicit JVM parameters block to prevent deadlocks.</li>
                    </ul>
                  </div>

                  {/* Automated Self-Healing Mechanism */}
                  <div className="space-y-3">
                    <h2 className="text-lg font-bold text-[#f0f6fc] flex items-center gap-2">
                      <Wrench className="text-emerald-400 w-5 h-5" />
                      🛠️ Automated Self-Healing Mechanisms Built-In
                    </h2>
                    <p className="text-xs text-[#8b949e]">
                      This cloud platform acts as an automated, completely independent Continuous Integration (CI) environment designed to eliminate standard compilation breakages:
                    </p>

                    <div className="space-y-2 pl-1.5">
                      {includeJvmBypass && (
                        <div className="text-xs text-[#c9d1d9] bg-[#0d1117] p-3 rounded-lg border border-[#21262d] space-y-1">
                          <span className="font-semibold text-[#f0f6fc] flex items-center gap-2">
                            <span>⚡</span> JVM Container Log Suppression Layer
                          </span>
                          <p className="text-[#8b949e] text-[11px] leading-relaxed">
                            Automatically overrides container state flags (<code className="bg-[#1c2128] text-[#58a6ff] px-1 py-0.5 rounded text-[10px] font-mono">-XX:-UseContainerSupport</code>) to permanently fix the infamous compilation crash: <code className="bg-[#1c2128] text-amber-500 px-1 py-0.5 rounded text-[10px] font-mono">jmod finished with non-zero exit value 2</code> generated by container limitations.
                          </p>
                        </div>
                      )}

                      {includeSandboxedWrapper && (
                        <div className="text-xs text-[#c9d1d9] bg-[#0d1117] p-3 rounded-lg border border-[#21262d] space-y-1">
                          <span className="font-semibold text-[#f0f6fc] flex items-center gap-2">
                            <span>📦</span> Sandboxed Wrapper Provisioning Engine
                          </span>
                          <p className="text-[#8b949e] text-[11px] leading-relaxed">
                            Automatically builds crisp, out-of-band Gradle 9.x toolchains within isolated sandboxes. This prevents complex scripts from failing before catalog file layouts exist, securing your version catalogs.
                          </p>
                        </div>
                      )}

                      {includeCryptForge && (
                        <div className="text-xs text-[#c9d1d9] bg-[#0d1117] p-3 rounded-lg border border-[#21262d] space-y-1">
                          <span className="font-semibold text-[#f0f6fc] flex items-center gap-2">
                            <span>🔐</span> Independent Cryptographic Key Forge
                          </span>
                          <p className="text-[#8b949e] text-[11px] leading-relaxed">
                            Dynamically validates sign parameters on the fly. Instantly decodes developer credentials fallback base64 code or initiates the OpenJDK <code className="text-[#58a6ff] font-mono">keytool</code> utility to forge a compliant local signature on demand.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Launch Guide */}
                  <div className="space-y-3 pt-2">
                    <h2 className="text-lg font-bold text-[#f0f6fc] flex items-center gap-2">
                      <Terminal className="text-sky-400 w-5 h-5" />
                      🎯 How to Launch the Cloud Compiler
                    </h2>
                    
                    <ol className="text-xs space-y-2.5 pl-4 list-decimal text-[#8b949e]">
                      <li>
                        Fill in your target public or private <strong className="text-[#c9d1d9]">GitHub Repository URL</strong> and branch in **Section 1**.
                      </li>
                      <li>
                        Select your desired output package option (<code className="text-amber-400 font-mono">assembleDebug</code> or <code className="text-amber-400 font-mono">bundleRelease</code>) in **Section 2**.
                      </li>
                      <li>
                        Press <strong className="text-[#c9d1d9]">Run Cell (Ctrl + F9)</strong>. The cloud engine auto-provisions, compiles components, and outputs the finished android bundle files to download.
                      </li>
                    </ol>
                  </div>

                  {/* Indexing alert */}
                  <div className="bg-[#1f1625] border border-[#ff7b72]/25 p-4 rounded-xl flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[#ff7b72] flex-shrink-0 mt-0.5" />
                    <div className="space-y-1.5 text-xs text-[#ff9e96]">
                      <span className="font-semibold block text-[#ff7b72]">Crawling Notice Matrix</span>
                      <p className="text-[11px] text-[#ffb4ae] leading-relaxed">
                        To activate SEO rankings, your markdown notebook must be saved with name <strong className="font-mono text-white underline">{filename}</strong> within your public repository to trigger automatic Google Workspace and search web crawler integrations.
                      </p>
                    </div>
                  </div>

                </div>
              )}

              {/* Colab Cell Tab View */}
              {activeTab === "colab" && (
                <div className="flex-1 flex flex-col">
                  <div className="bg-[#1c2128] border-b border-[#21262d] px-5 py-3 flex items-center justify-between">
                    <span className="text-xs text-[#8b949e] font-mono flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#e1b33e]" />
                      Colab Markdown Cell Text
                    </span>
                    <button
                      onClick={handleCopyColab}
                      className="flex items-center gap-1.5 bg-[#21262d] text-xs font-semibold px-3 py-1.5 rounded-lg text-[#58a6ff] border border-[#30363d] hover:bg-[#30363d] cursor-pointer"
                    >
                      {copiedColab ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Cell Code</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-4 flex-1 bg-[#0d1117] font-mono text-[11px] text-[#c9d1d9] overflow-auto select-all selection:bg-[#58a6ff]/30 leading-normal max-h-[500px]">
                    <pre className="whitespace-pre-wrap">{colabMarkdown}</pre>
                  </div>
                </div>
              )}

              {/* Readme Source Tab View */}
              {activeTab === "readme" && (
                <div className="flex-1 flex flex-col">
                  <div className="bg-[#1c2128] border-b border-[#21262d] px-5 py-3 flex items-center justify-between">
                    <span className="text-xs text-[#8b949e] font-mono flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Full README.md Source File
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleCopyReadme}
                        className="flex items-center gap-1.5 bg-[#21262d] text-xs font-semibold px-3 py-1.5 rounded-lg text-[#58a6ff] border border-[#30363d] hover:bg-[#30363d] cursor-pointer"
                      >
                        {copiedReadme ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy File</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={downloadReadmeFile}
                        className="flex items-center gap-1.5 bg-[#2188ff] text-xs font-semibold px-3 py-1.5 rounded-lg text-white hover:bg-[#1f75cb] cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download file</span>
                      </button>
                    </div>
                  </div>
                  <div className="p-4 flex-1 bg-[#0d1117] font-mono text-[11px] text-[#c9d1d9] overflow-auto select-all selection:bg-[#58a6ff]/30 leading-normal max-h-[500px]">
                    <pre className="whitespace-pre-wrap">{readmeMarkdown}</pre>
                  </div>
                </div>
              )}

              {/* SEO Audit view */}
              {activeTab === "seo" && (
                <div className="p-6 md:p-8 space-y-6 flex-1 overflow-y-auto">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#21262d]">
                    <div>
                      <h3 className="text-lg font-bold text-[#f0f6fc] flex items-center gap-2">
                        <Search className="w-5 h-5 text-[#bc8cff]" />
                        Search Keywords & Indexing Auditor
                      </h3>
                      <p className="text-xs text-[#8b949e]">
                        Ensures your cloud assets trigger crawlers for highly targeted developer errors
                      </p>
                    </div>
                    
                    <div className="text-right">
                      <span className="text-[10px] font-bold text-[#8b949e] uppercase tracking-wider block">SEO Score Card</span>
                      <span className="text-3xl font-extrabold text-[#f0f6fc] font-display">{seoAnalytics.finalScore}<span className="text-sm text-[#8b949e] font-normal">/100</span></span>
                    </div>
                  </div>

                  {/* Core checklist criteria */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-[#f0f6fc] uppercase tracking-wider">Scoring Criteria Diagnostics</h4>
                    
                    <div className="space-y-2.5">
                      {seoAnalytics.checks.map((check) => (
                        <div key={check.id} className="p-3.5 bg-[#0d1117] border border-[#21262d] rounded-xl flex items-start gap-3">
                          {check.status ? (
                            <div className="p-1 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20 mt-0.5">
                              <Check className="w-4 h-4" />
                            </div>
                          ) : (
                            <div className="p-1 bg-amber-500/10 text-amber-500 rounded-lg border border-amber-500/25 mt-0.5 animate-pulse">
                              <AlertCircle className="w-4 h-4" />
                            </div>
                          )}

                          <div className="space-y-1 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#f0f6fc]">{check.title}</span>
                              <span className="text-[10px] font-mono text-[#8b949e]">+{check.scoreVal} pts</span>
                            </div>
                            <p className="text-[11px] text-[#8b949e]">{check.description}</p>
                            {!check.status && (
                              <p className="text-[11px] text-amber-400 bg-amber-400/5 p-2 rounded-lg border border-amber-400/10 mt-1.5">
                                💡 <strong>Aesthetic Recalibration:</strong> {check.tip}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* High intent queries */}
                  <div className="bg-[#1c2128] border border-[#21262d] rounded-xl p-5 space-y-3">
                    <span className="text-xs font-bold text-[#58a6ff] uppercase tracking-wider block">High-Intent Search Phrase Captures</span>
                    <p className="text-xs text-[#8b949e]">Your customized assets targets developers seeking solutions for these specific stuck issues:</p>
                    
                    <div className="flex flex-wrap gap-2 text-xs pt-1">
                      <span className="bg-[#24292e] text-[#c9d1d9] border border-[#30363d] px-2.5 py-1 rounded-md font-mono">Build Android APK in Colab</span>
                      <span className="bg-[#24292e] text-[#c9d1d9] border border-[#30363d] px-2.5 py-1 rounded-md font-mono">NDK C++ cloud compiler</span>
                      <span className="bg-[#24292e] text-[#c9d1d9] border border-[#30363d] px-2.5 py-1 rounded-md font-mono">jmod exit value 2 UseContainerSupport</span>
                      <span className="bg-[#24292e] text-[#c9d1d9] border border-[#30363d] px-2.5 py-1 rounded-md font-mono">Colab Gradle 9.x sandbox</span>
                      <span className="bg-[#24292e] text-[#c9d1d9] border border-[#30363d] px-2.5 py-1 rounded-md font-mono">keytool debug.keystore bypass</span>
                    </div>
                  </div>

                </div>
              )}

            </div>

          </section>

        </div>

        {/* GUIDES AND CRITICAL CRAWL STEPS EXPLAINED */}
        <div className="mt-12 bg-[#161b22] border border-[#21262d] rounded-2xl p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#58a6ff]/10 text-[#58a6ff] rounded-xl border border-[#58a6ff]/20">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#f0f6fc] font-display">Unlocking Google Search Crawler Indexing APIs</h3>
              <p className="text-xs text-[#8b949e]">How Google's search algorithms treat public `.ipynb` notebooks and markdown parameters</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="space-y-2 bg-[#0d1117] border border-[#21262d] p-5 rounded-xl">
              <div className="text-2xl font-bold font-display text-emerald-400">01</div>
              <span className="text-xs font-semibold text-[#f0f6fc] block">Public GitHub Hosting</span>
              <p className="text-[11px] text-[#8b949e] leading-relaxed">
                Google crawlers monitor public GitHub files constantly. Placing your final customized <code className="text-emerald-400 font-mono">ipynb</code> file in a public repo opens a crawler vector. Private repos cannot be crawls-indexed.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-2 bg-[#0d1117] border border-[#21262d] p-5 rounded-xl">
              <div className="text-2xl font-bold font-display text-[#58a6ff]">02</div>
              <span className="text-xs font-semibold text-[#f0f6fc] block">Badge-to-Path Connectivity</span>
              <p className="text-[11px] text-[#8b949e] leading-relaxed">
                Always ensure your Open In Colab SVG badge link points directly back to your GitHub repository username, repository name, branch, and filename. This establishes structural authenticity signals.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-2 bg-[#0d1117] border border-[#21262d] p-5 rounded-xl">
              <div className="text-2xl font-bold font-display text-[#bc8cff]">03</div>
              <span className="text-xs font-semibold text-[#f0f6fc] block">High-Intent Naming Matrices</span>
              <p className="text-[11px] text-[#8b949e] leading-relaxed">
                Avoid placeholder names like <code className="text-[#ff7b72] font-mono">Untitled.ipynb</code>. File naming is a high-ranking factor in Colab search metrics. Use underscores or hyphens with target developer keywords.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#1f242c] p-3 rounded-xl border border-[#30363d] text-xs text-[#c9d1d9] leading-relaxed justify-center">
            <span className="text-[#58a6ff]">⭐ <strong>Active SEO Engine Pro-Tip:</strong></span>
            <span>Once committed, you can test index eligibility by searching the console using Google's <code className="bg-[#1c2128] px-1 py-0.5 rounded font-mono text-[11px]">site:github.com/your-username</code> filter.</span>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-[#21262d] bg-[#161b22] py-8 px-6 text-center text-xs text-[#8b949e] mt-16">
        <div className="max-w-7xl mx-auto space-y-2">
          <p>© 2026 Google AI Studio Cloud Builder - Native NDK Compiler Engine SEO Optimisation Toolkit.</p>
          <div className="flex justify-center gap-4 text-[#58a6ff]">
            <span className="hover:underline cursor-pointer" onClick={() => triggerNotification("Built with pure React & Tailwind CSS")}>Framework Metadata</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer" onClick={downloadReadmeFile}>Download Offline Guide</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
