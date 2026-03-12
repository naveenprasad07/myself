"use client";
import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-16">
          <span className="text-[#00e5ff] text-xs tracking-[0.3em] uppercase">01.</span>
          <span className="text-white text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>About Me</span>
          <div className="flex-1 h-px bg-[#1a1a2e] max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <p className="reveal text-[#6a8aaa] text-sm leading-8">
              I&apos;m a <span className="text-white">Full-Stack Developer</span> and{" "}
              <span className="text-[#00e5ff]">AI/ML Enthusiast</span> currently in my final year
              of B.Tech Computer Science at SRM Institute of Science and Technology, Tiruchirappalli.
            </p>
            <p className="reveal text-[#6a8aaa] text-sm leading-8">
              I&apos;ve architected <span className="text-[#00ff88]">4+ production-grade applications</span> using
              React, Next.js, Node.js, and integrated AI/ML capabilities. I&apos;m particularly passionate
              about building intelligent systems using <span className="text-[#ff6b35]">LLMs, RAG pipelines, and LangChain</span>.
            </p>
            <p className="reveal text-[#6a8aaa] text-sm leading-8">
              When I&apos;m not shipping features, I&apos;m grinding LeetCode (
              <span className="text-[#00e5ff]">600+ problems solved</span>) or exploring new DevOps
              patterns. I interned at <span className="text-white">Bevywise Networks</span> where I automated
              deployment workflows and cut server provisioning time by 40%.
            </p>

            <div className="reveal grid grid-cols-2 gap-3 pt-4">
              {[
                { label: "Location", val: "Tenkasi, Tamil Nadu" },
                { label: "Education", val: "B.Tech CSE, 2026" },
                { label: "CGPA", val: "8.99 / 10.0" },
                { label: "Status", val: "Open to Opportunities" },
              ].map(({ label, val }) => (
                <div key={label} className="border border-[#1a1a2e] rounded-lg p-3 bg-[#0e0e1a]">
                  <div className="text-[10px] text-[#3a4a6a] tracking-wider uppercase mb-1">{label}</div>
                  <div className="text-xs text-[#8a9ab0]">{val}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal">
            <div className="border border-[#1a1a2e] rounded-xl overflow-hidden bg-[#0a0a14]">
              <div className="px-4 py-2 border-b border-[#1a1a2e] flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                <span className="ml-2 text-[10px] text-[#2a3a4a]">about.py</span>
              </div>
              <pre className="p-5 text-[11px] leading-7 overflow-x-auto">
                <code>
                  <span className="text-[#3a4a6a]"># Professional Summary</span>{"\n"}
                  <span className="text-[#4a6080]">class </span>
                  <span className="text-[#00ff88]">NaveenPrasad</span>
                  <span className="text-[#4a6080]">:</span>{"\n\n"}
                  {"  "}<span className="text-[#4a6080]">def </span>
                  <span className="text-[#00e5ff]">__init__</span>
                  <span className="text-[#4a6080]">(self):</span>{"\n"}
                  {"    "}<span className="text-[#3a4a6a]">self.</span>
                  <span className="text-white">role</span>
                  <span className="text-[#4a6080]"> = </span>
                  <span className="text-[#ffd700]">&quot;Full-Stack + AI/ML Dev&quot;</span>{"\n"}
                  {"    "}<span className="text-[#3a4a6a]">self.</span>
                  <span className="text-white">passion</span>
                  <span className="text-[#4a6080]"> = </span>
                  <span className="text-[#ffd700]">&quot;Building intelligent systems&quot;</span>{"\n"}
                  {"    "}<span className="text-[#3a4a6a]">self.</span>
                  <span className="text-white">cgpa</span>
                  <span className="text-[#4a6080]"> = </span>
                  <span className="text-[#00ff88]">8.99</span>{"\n"}
                  {"    "}<span className="text-[#3a4a6a]">self.</span>
                  <span className="text-white">leetcode</span>
                  <span className="text-[#4a6080]"> = </span>
                  <span className="text-[#ff6b35]">600</span>{"\n\n"}
                  {"  "}<span className="text-[#4a6080]">def </span>
                  <span className="text-[#00e5ff]">get_skills</span>
                  <span className="text-[#4a6080]">(self) -&gt; list:</span>{"\n"}
                  {"    "}<span className="text-[#4a6080]">return </span>
                  <span className="text-[#4a6080]">[</span>{"\n"}
                  {"      "}<span className="text-[#ffd700]">&quot;React/Next.js&quot;</span><span className="text-[#4a6080]">,</span>{"\n"}
                  {"      "}<span className="text-[#ffd700]">&quot;Node.js/Python&quot;</span><span className="text-[#4a6080]">,</span>{"\n"}
                  {"      "}<span className="text-[#ffd700]">&quot;LangChain/RAG&quot;</span><span className="text-[#4a6080]">,</span>{"\n"}
                  {"      "}<span className="text-[#ffd700]">&quot;Docker/Kubernetes&quot;</span><span className="text-[#4a6080]">,</span>{"\n"}
                  {"      "}<span className="text-[#ffd700]">&quot;TensorFlow/PyTorch&quot;</span>{"\n"}
                  {"    "}<span className="text-[#4a6080]">]</span>{"\n\n"}
                  {"  "}<span className="text-[#4a6080]">def </span>
                  <span className="text-[#00e5ff]">hire_me</span>
                  <span className="text-[#4a6080]">(self):</span>{"\n"}
                  {"    "}<span className="text-[#4a6080]">return </span>
                  <span className="text-[#00ff88]">True</span>
                  <span className="text-[#3a4a6a]">  # Always!</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
