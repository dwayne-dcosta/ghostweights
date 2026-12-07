import React, { useState } from 'react';
import {
  Terminal, ShieldCheck, Cpu, HardDrive, Play, Square,
  Copy, Check, Heart, Layers, Container, Zap, Sun, Moon
} from 'lucide-react';

export default function App() {
  const [copied, setCopied] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("gw-theme") !== "light");
  const toggleTheme = () => setDarkMode((d) => { const next = !d; localStorage.setItem("gw-theme", next ? "dark" : "light"); return next; });
  const [activeTab, setActiveTab] = useState('cli');
  const SIM_MODELS = [
    { id: "gemma3", label: "Gemma-3-1B", file: "gemma-3-1b.gw", orig: "2.00 GB", packed: "1.42 GB", saved: "28.96%" },
    { id: "llama3", label: "Llama-3.2-1B", file: "llama-3.2-1b.gw", orig: "2.47 GB", packed: "1.75 GB", saved: "29.02%" },
    { id: "qwen25", label: "Qwen2.5-1.5B", file: "qwen2.5-1.5b.gw", orig: "3.09 GB", packed: "2.19 GB", saved: "28.92%" },
    { id: "smollm2", label: "SmolLM2-360M", file: "smollm2-360m.gw", orig: "724 MB", packed: "514 MB", saved: "29.04%" },
  ];
  const [selectedModel, setSelectedModel] = useState(SIM_MODELS[0]);
  const [simState, setSimState] = useState("idle");

  const installCmd = 'go install github.com/dwayne-dcosta/ghostweights/cli@v1.1.0';

  const handleCopy = () => {
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`min-h-screen bg-[#05080f] text-slate-200 selection:bg-cyan-500/30 transition-colors duration-200 ${darkMode ? "" : "light-theme"}`}>
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#05080f]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img src="/ghostweights.png" alt="GhostWeights Logo" className="h-9 w-9 shrink-0 rounded-lg object-cover shadow-[0_0_15px_rgba(34,211,238,0.25)]" />
            <span className="text-lg font-bold tracking-tight text-white">
              Ghost<span className="text-cyan-400">Weights</span>
            </span>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
              v1.1.0
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 p-2 text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
            </button>
          <a
            href="https://github.com/dwayne-dcosta/ghostweights"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
            <span>GitHub</span>
          </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden px-6 pt-20 pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
            <Zap className="h-3.5 w-3.5" />
            <span>GW02 Engine • Lossless BF16 Byte-Plane Splitting • macOS / Linux / Windows</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Run Multi-Gigabyte LLMs With{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
              Zero NVMe Disk Footprint
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            Compress Hugging Face weights up to <strong className="text-slate-200">29% smaller</strong> with lossless BF16 byte-plane indexing, stream 4MB blocks directly in volatile RAM, and execute an automated <strong className="text-cyan-300">Ghost Wipe</strong> on exit.
          </p>
          <div className="mx-auto mt-10 flex max-w-xl items-center justify-between rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 font-mono text-sm">
            <div className="flex items-center gap-3 overflow-x-auto text-slate-300">
              <span className="text-cyan-400">$</span>
              <code className="whitespace-nowrap">{installCmd}</code>
            </div>
            <button
              onClick={handleCopy}
              className="ml-3 flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-sans font-medium text-slate-200 transition hover:border-cyan-500/50 hover:text-cyan-300"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </section>
      <section id="simulator" className="border-y border-slate-800/80 bg-slate-950/50 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-white">Interactive Ghost Wipe Simulator</h2>
            <p className="mt-2 text-slate-400">
              Test how GhostWeights streams tensor blocks in ~64MB volatile RAM and leaves zero residual disk bytes on exit.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#090d16] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  {SIM_MODELS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => { setSelectedModel(m); setSimState("idle"); }}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                        selectedModel.id === m.id
                          ? "border-cyan-500/60 bg-cyan-500/15 text-cyan-300"
                          : "border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <Terminal className="h-5 w-5 text-cyan-400" />
                  <span className="font-mono text-sm text-slate-300">
                    ghostweights container {selectedModel.file} inference-worker
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSimState('running')}
                  className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  <Play className="h-4 w-4" />
                  <span>Mount &amp; Stream</span>
                </button>
                <button
                  onClick={() => setSimState('wiped')}
                  disabled={simState !== 'running'}
                  className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/20 disabled:opacity-40"
                >
                  <Square className="h-4 w-4" />
                  <span>Send SIGINT (Ghost Wipe)</span>
                </button>
              </div>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
                <div className="flex items-center justify-between text-xs font-medium uppercase text-slate-400">
                  <span>1. Packed Archive (.gw)</span>
                  <HardDrive className="h-4 w-4 text-cyan-400" />
                </div>
                <div className="mt-3 text-2xl font-bold text-white">{selectedModel.packed}</div>
                <p className="mt-1 text-xs text-emerald-400">{selectedModel.saved} smaller than {selectedModel.orig} BF16 source</p>
              </div>
              <div className={`rounded-xl border p-5 transition-all ${simState === 'running' ? 'border-cyan-500/60 bg-cyan-950/20' : 'border-slate-800 bg-slate-900/60'}`}>
                <div className="flex items-center justify-between text-xs font-medium uppercase text-slate-400">
                  <span>2. Active Volatile RAM LRU</span>
                  <Layers className="h-4 w-4 text-cyan-400" />
                </div>
                <div className="mt-3 text-2xl font-bold text-white">
                  {simState === 'running' ? '64.0 MB (16 Blocks)' : '0.0 MB'}
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {simState === 'running' ? 'Streaming HTTP Range slices...' : simState === 'wiped' ? 'Memory buffers zeroed on SIGINT' : 'Waiting for mount command'}
                </p>
              </div>
              <div className={`rounded-xl border p-5 transition-all ${simState === 'wiped' ? 'border-emerald-500/60 bg-emerald-950/20' : 'border-slate-800 bg-slate-900/60'}`}>
                <div className="flex items-center justify-between text-xs font-medium uppercase text-slate-400">
                  <span>3. Unpacked NVMe Footprint</span>
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="mt-3 text-2xl font-bold text-emerald-400">0 Bytes</div>
                <p className="mt-1 text-xs text-slate-400">
                  {simState === 'wiped' ? 'Ghost Wipe verified: mount & socket destroyed' : 'Zero temporary extraction on SSD'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="benchmarks" className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-white">Verified Hugging Face Benchmarks</h2>
          <p className="mt-2 mb-8 text-slate-400">Measured on Apple Silicon across distinct LLM architectures.</p>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-6 py-4">Model</th>
                  <th className="px-6 py-4">Format</th>
                  <th className="px-6 py-4">Original</th>
                  <th className="px-6 py-4">Packed .gw</th>
                  <th className="px-6 py-4">Saved</th>
                  <th className="px-6 py-4">Post-Exit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                <tr>
                  <td className="px-6 py-4 font-medium text-white">Gemma-3-1B-IT</td>
                  <td className="px-6 py-4 font-mono text-cyan-300">BF16 .safetensors</td>
                  <td className="px-6 py-4">2.00 GB</td>
                  <td className="px-6 py-4">1.42 GB</td>
                  <td className="px-6 py-4 font-semibold text-emerald-400">28.96% (579.2 MB)</td>
                  <td className="px-6 py-4 font-mono text-emerald-400">0 Bytes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-white">Gemma-3-1B-IT</td>
                  <td className="px-6 py-4 font-mono text-slate-300">Q4_K_M .gguf</td>
                  <td className="px-6 py-4">806 MB</td>
                  <td className="px-6 py-4">801 MB</td>
                  <td className="px-6 py-4 text-slate-300">0.66% (5.30 MB)</td>
                  <td className="px-6 py-4 font-mono text-emerald-400">0 Bytes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-white">Llama-3.2-1B-Instruct</td>
                  <td className="px-6 py-4 font-mono text-cyan-300">BF16 .safetensors</td>
                  <td className="px-6 py-4">2.47 GB</td>
                  <td className="px-6 py-4">1.75 GB</td>
                  <td className="px-6 py-4 font-semibold text-emerald-400">29.02% (717.3 MB)</td>
                  <td className="px-6 py-4 font-mono text-emerald-400">0 Bytes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-white">Llama-3.2-1B-Instruct</td>
                  <td className="px-6 py-4 font-mono text-slate-300">Q4_K_M .gguf</td>
                  <td className="px-6 py-4">808 MB</td>
                  <td className="px-6 py-4">803 MB</td>
                  <td className="px-6 py-4 text-slate-300">0.62% (5.02 MB)</td>
                  <td className="px-6 py-4 font-mono text-emerald-400">0 Bytes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-white">Qwen2.5-1.5B-Instruct</td>
                  <td className="px-6 py-4 font-mono text-cyan-300">BF16 .safetensors</td>
                  <td className="px-6 py-4">3.09 GB</td>
                  <td className="px-6 py-4">2.19 GB</td>
                  <td className="px-6 py-4 font-semibold text-emerald-400">28.92% (892.9 MB)</td>
                  <td className="px-6 py-4 font-mono text-emerald-400">0 Bytes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-white">Qwen2.5-1.5B-Instruct</td>
                  <td className="px-6 py-4 font-mono text-slate-300">Q4_K_M .gguf</td>
                  <td className="px-6 py-4">1.12 GB</td>
                  <td className="px-6 py-4">1.11 GB</td>
                  <td className="px-6 py-4 text-slate-300">0.40% (4.43 MB)</td>
                  <td className="px-6 py-4 font-mono text-emerald-400">0 Bytes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-white">SmolLM2-360M-Instruct</td>
                  <td className="px-6 py-4 font-mono text-cyan-300">BF16 .safetensors</td>
                  <td className="px-6 py-4">724 MB</td>
                  <td className="px-6 py-4">514 MB</td>
                  <td className="px-6 py-4 font-semibold text-emerald-400">29.04% (210.1 MB)</td>
                  <td className="px-6 py-4 font-mono text-emerald-400">0 Bytes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-white">SmolLM2-360M-Instruct</td>
                  <td className="px-6 py-4 font-mono text-slate-300">Q4_K_M .gguf</td>
                  <td className="px-6 py-4">271 MB</td>
                  <td className="px-6 py-4">270 MB</td>
                  <td className="px-6 py-4 text-slate-300">0.40% (1.08 MB)</td>
                  <td className="px-6 py-4 font-mono text-emerald-400">0 Bytes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="quickstart" className="border-t border-slate-800/80 bg-slate-950/50 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-white">Drop-In CLI &amp; Python SDK</h2>
              <p className="mt-1 text-slate-400">Native binaries for macOS, Linux, and Windows.</p>
            </div>
            <div className="flex rounded-lg border border-slate-800 bg-slate-900 p-1">
              <button onClick={() => setActiveTab('cli')} className={`rounded-md px-4 py-1.5 text-sm font-medium ${activeTab === 'cli' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}`}>Go CLI</button>
              <button onClick={() => setActiveTab('python')} className={`rounded-md px-4 py-1.5 text-sm font-medium ${activeTab === 'python' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}`}>Python SDK</button>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#090d16] p-6 font-mono text-sm text-slate-300 overflow-x-auto">
            {activeTab === 'cli' ? (
              <pre>{`ghostweights shrink model.safetensors model.gw
ghostweights container model.gw python:3.11-slim -- python3 infer.py
ghostweights inspect model.gw`}</pre>
            ) : (
              <pre>{`from sdk.python import load, pack
pack("model.safetensors", "model.gw")
with load("model.gw") as model:
    header = model.read_range(0, 4095)`}</pre>
            )}
          </div>
        </div>
      </section>

      <section id="enterprise" className="border-t border-slate-800/80 px-6 py-20">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#090d16] p-8">
            <Container className="h-6 w-6 text-cyan-400" />
            <h3 className="mt-4 text-xl font-bold text-white">Enterprise &amp; Sovereign AI</h3>
            <p className="mt-2 text-sm text-slate-400">Partner with us for AES-GCM block encryption, Kubernetes CSI drivers, and direct VRAM streaming.</p>
            <a href="https://github.com/dwayne-dcosta/ghostweights" target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300">Request Design Partnership</a>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#090d16] p-8">
            <Heart className="h-6 w-6 text-rose-400" />
            <h3 className="mt-4 text-xl font-bold text-white">Sponsor Open-Source</h3>
            <p className="mt-2 text-sm text-slate-400">MIT-licensed and free for developers. Support ongoing development on GitHub Sponsors.</p>
            <a href="https://github.com/dwayne-dcosta/ghostweights" target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200">Sponsor on GitHub</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800/80 px-6 py-10 text-xs text-slate-400">
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="font-medium text-slate-300">
              &copy; {new Date().getFullYear()} Dwayne D&apos;Costa &bull; Released under the{" "}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-slate-600 hover:text-cyan-300"
              >
                MIT License
              </a>
            </p>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-cyan-300">Source Code</a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-cyan-300">Sponsor</a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-cyan-300">Security &amp; Issues</a>
            </div>
          </div>
          <div className="grid gap-3 border-t border-slate-800/60 pt-4 text-[11px] leading-relaxed text-slate-500 md:grid-cols-2">
            <p>
              <strong className="text-slate-400">Disclaimer:</strong> GhostWeights is provided &ldquo;as is&rdquo; without warranty of any kind. Always verify model SHA-256 checksums and maintain backups before running destructive <code className="font-mono text-slate-400">shrink</code> operations on source checkpoints.
            </p>
            <p>
              <strong className="text-slate-400">Privacy Policy:</strong> This site collects zero personal data, uses zero third-party analytics or tracking cookies, and stores theme preferences strictly in your browser&apos;s local storage.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
