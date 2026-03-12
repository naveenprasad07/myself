"use client";
import { useEffect, useRef, useState } from "react";

const EMAIL = process.env.NEXT_PUBLIC_EMAIL ?? "";
const GITHUB = process.env.NEXT_PUBLIC_GITHUB ?? "#";
const LINKEDIN = process.env.NEXT_PUBLIC_LINKEDIN ?? "#";
const LEETCODE = process.env.NEXT_PUBLIC_LEETCODE ?? "#";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const copyEmail = () => {
    if (!EMAIL) return;
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-16">
          <span className="text-[#00e5ff] text-xs tracking-[0.3em] uppercase">07.</span>
          <span className="text-white text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Get In Touch</span>
          <div className="flex-1 h-px bg-[#1a1a2e] max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="reveal text-3xl md:text-4xl text-white leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Let&apos;s build something{" "}
              <span className="text-[#00e5ff]">extraordinary</span> together.
            </h2>
            <p className="reveal text-sm text-[#4a6080] leading-8">
              I&apos;m currently seeking full-time opportunities in Full-Stack or AI/ML engineering.
              Whether you have a project, an opening, or just want to connect — my inbox is open.
            </p>

            <div className="reveal space-y-3">
              {[
                { label: "Email", val: EMAIL ? EMAIL.replace(/(.{3}).*(@.*)/, "$1***$2") : "—", href: EMAIL ? `mailto:${EMAIL}` : null, color: "#00e5ff" },
                { label: "Location", val: "Tenkasi, Tamil Nadu, India", href: null, color: "#ff6b35" },
              ].map(({ label, val, href, color }) => (
                <div key={label} className="flex items-center gap-4 border border-[#1a1a2e] rounded-lg p-3 bg-[#0e0e1a]">
                  <span className="text-[10px] tracking-wider uppercase w-16 flex-shrink-0" style={{ color }}>{label}</span>
                  {href ? (
                    <a href={href} className="text-xs text-[#6a8aaa] hover:text-[#00e5ff] transition-colors">{val}</a>
                  ) : (
                    <span className="text-xs text-[#4a6080]">{val}</span>
                  )}
                </div>
              ))}
            </div>

            {EMAIL && (
              <div className="reveal">
                <button onClick={copyEmail} className="flex items-center gap-2 text-xs border border-[#00e5ff]/30 text-[#00e5ff] px-5 py-2.5 rounded hover:bg-[#00e5ff]/10 transition-all">
                  {copied ? "✓ Copied!" : "Copy Email Address"}
                </button>
              </div>
            )}
          </div>

          <div className="reveal">
            <div className="border border-[#1a1a2e] rounded-xl p-6 bg-[#0e0e1a] space-y-4">
              <p className="text-[10px] text-[#3a4a6a] tracking-[0.2em] uppercase mb-6">Find me on</p>
              {[
                { name: "GitHub", handle: "naveenprasad07", href: GITHUB, desc: "Projects, contributions, open source", color: "#00ff88" },
                { name: "LinkedIn", handle: "naveenprasadk07", href: LINKEDIN, desc: "Professional network & updates", color: "#00e5ff" },
                { name: "LeetCode", handle: "naveenacad89", href: LEETCODE, desc: "600+ problems solved", color: "#ffd700" },
              ].map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-lg border border-[#1a1a2e] hover:border-[#1e2d3d] bg-[#0a0a14] group transition-all">
                  <div className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: `${s.color}15`, color: s.color }}>
                    {s.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-medium text-white">{s.name}</span>
                      <span style={{ color: s.color }} className="text-[10px]">@{s.handle}</span>
                    </div>
                    <span className="text-[10px] text-[#3a4a6a]">{s.desc}</span>
                  </div>
                  <span className="text-[#2a3a4a] group-hover:text-[#00e5ff] transition-colors text-sm">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
