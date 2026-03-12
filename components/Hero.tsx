"use client";
import { useEffect, useState, lazy, Suspense } from "react";

const ThreeBackground = lazy(() => import("./ThreeBackground"));

const ROLES = [
  "Full-Stack Developer",
  "AI/ML Engineer",
  "LangChain Builder",
  "DevOps Practitioner",
  "Open Source Enthusiast",
];

const GITHUB = process.env.NEXT_PUBLIC_GITHUB ?? "#";
const LINKEDIN = process.env.NEXT_PUBLIC_LINKEDIN ?? "#";
const LEETCODE = process.env.NEXT_PUBLIC_LEETCODE ?? "#";
const EMAIL = process.env.NEXT_PUBLIC_EMAIL ?? "";

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const role = ROLES[roleIdx];
    let i = 0;
    let timeout: ReturnType<typeof setTimeout>;
    if (typing) {
      const type = () => {
        if (i <= role.length) { setDisplayed(role.slice(0, i)); i++; timeout = setTimeout(type, 60); }
        else { timeout = setTimeout(() => setTyping(false), 1800); }
      };
      type();
    } else {
      const erase = () => {
        if (i >= 0) { setDisplayed(role.slice(0, i)); i--; timeout = setTimeout(erase, 30); }
        else { setRoleIdx((prev) => (prev + 1) % ROLES.length); setTyping(true); }
      };
      i = role.length;
      erase();
    }
    return () => clearTimeout(timeout);
  }, [roleIdx, typing]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Three.js 3D Background */}
      {mounted && (
        <Suspense fallback={null}>
          <ThreeBackground />
        </Suspense>
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(8,8,16,0.55) 0%, rgba(8,8,16,0.85) 100%)", zIndex: 1 }} />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(0,229,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px", zIndex: 2 }} />

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-12 w-full grid md:grid-cols-2 gap-12 items-center" style={{ position: "relative", zIndex: 3 }}>
        {/* Left: Text */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 border border-[#00ff88]/30 bg-[#00ff88]/5 rounded-full px-4 py-1.5">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            <span className="text-[#00ff88] text-xs tracking-wider">Open to Full-Time Opportunities</span>
          </div>

          <div>
            <p className="text-[#3a4a6a] text-sm tracking-[0.2em] uppercase mb-2">Hello, I&apos;m</p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              <span className="text-white">Naveen</span><br />
              <span className="text-[#00e5ff] glow">Prasad K</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 h-8">
            <span className="text-[#3a4a6a] text-sm">&gt;</span>
            <span className="text-[#00e5ff] text-lg font-mono">{displayed}</span>
            <span className="w-0.5 h-5 bg-[#00e5ff] blink" />
          </div>

          <p className="text-[#4a6080] text-sm leading-relaxed max-w-md">
            Building scalable web apps and AI-powered solutions. Currently completing B.Tech CSE with{" "}
            <span className="text-[#00ff88]">8.99 CGPA</span>.<br />
            Solved <span className="text-[#ff6b35]">600+ LeetCode problems</span>.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="group flex items-center gap-2 bg-[#00e5ff] text-[#080810] px-6 py-3 rounded text-sm font-bold tracking-wider hover:bg-[#00e5ff]/90 transition-all">
              View Projects<span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
            {EMAIL && (
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 border border-[#1a1a2e] text-[#8a9ab0] px-6 py-3 rounded text-sm tracking-wider hover:border-[#00e5ff]/40 hover:text-[#00e5ff] transition-all">
                Get In Touch
              </a>
            )}
          </div>

          <div className="flex gap-6 pt-2">
            {[
              { label: "GitHub", href: GITHUB, icon: "GH" },
              { label: "LinkedIn", href: LINKEDIN, icon: "LI" },
              { label: "LeetCode", href: LEETCODE, icon: "LC" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-xs text-[#3a4a6a] hover:text-[#00e5ff] transition-colors tracking-wider flex items-center gap-1.5">
                <span className="border border-[#1a1a2e] w-6 h-6 flex items-center justify-center rounded text-[9px] hover:border-[#00e5ff]/30">{s.icon}</span>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Terminal card */}
        <div className="hidden md:block">
          <div className="border border-[#1a1a2e] rounded-xl overflow-hidden bg-[#0e0e1a]/80 shadow-2xl backdrop-blur-sm">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a1a2e] bg-[#0a0a14]">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
              <span className="ml-3 text-[10px] text-[#2a3a4a] tracking-wider">naveen@portfolio ~ zsh</span>
            </div>
            <div className="p-6 font-mono text-xs leading-7 space-y-1">
              <div className="text-[#2a3a4a]"># naveen_prasad_k.json</div>
              <div className="text-[#4a6080]"><span className="text-[#00e5ff]">const</span> <span className="text-[#00ff88]">developer</span> = {"{"}</div>
              {[
                { key: "name", val: '"Naveen Prasad K"', color: "#ffd700" },
                { key: "role", val: '"Full-Stack + AI/ML"', color: "#ffd700" },
                { key: "location", val: '"Tenkasi, India"', color: "#ffd700" },
                { key: "cgpa", val: "8.99", color: "#00ff88" },
                { key: "leetcode", val: "600", color: "#ff6b35" },
                { key: "experience", val: '"Bevywise Networks"', color: "#ffd700" },
                { key: "stack", val: '["React","Next","Node","LangChain"]', color: "#00e5ff" },
                { key: "available", val: "true", color: "#00ff88" },
              ].map(({ key, val, color }) => (
                <div key={key} className="pl-4">
                  <span className="text-[#4a6080]">{key}</span>
                  <span className="text-[#2a3a4a]">: </span>
                  <span style={{ color }}>{val}</span>
                  <span className="text-[#2a3a4a]">,</span>
                </div>
              ))}
              <div className="text-[#4a6080]">{"}"}</div>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-[#00ff88]">❯</span>
                <span className="text-[#4a6080]">npm run hire-naveen</span>
                <span className="w-2 h-4 bg-[#00e5ff] blink ml-1" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              { val: "4+", label: "Projects" },
              { val: "600+", label: "LC Solved" },
              { val: "8.99", label: "CGPA" },
            ].map((s) => (
              <div key={s.label} className="border border-[#1a1a2e] rounded-lg p-3 text-center bg-[#0e0e1a]/80 hover:border-[#00e5ff]/20 transition-colors backdrop-blur-sm">
                <div className="text-xl font-bold text-[#00e5ff]">{s.val}</div>
                <div className="text-[10px] text-[#3a4a6a] mt-1 tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ zIndex: 3 }}>
        <span className="text-[10px] text-[#2a3a4a] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#00e5ff]/30 to-transparent" />
      </div>
    </section>
  );
}
