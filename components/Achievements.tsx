"use client";
import { useEffect, useRef } from "react";

const certifications = [
  {
    title: "Machine Learning Specialization",
    subtitle: "Supervised Learning, Neural Networks, Deep Learning",
    year: "2024",
    color: "#a855f7",
  },
  {
    title: "Advanced React Development",
    subtitle: "Next.js, Server Components, State Management",
    year: "2024",
    color: "#00e5ff",
  },
  {
    title: "Backend Development with Node.js",
    subtitle: "REST APIs, Microservices, Authentication",
    year: "2023",
    color: "#00ff88",
  },
  {
    title: "DevOps Essentials",
    subtitle: "Docker, Terraform, Kubernetes",
    year: "2024",
    color: "#ff6b35",
  },
];

const competitive = [
  {
    platform: "LeetCode",
    stat: "600+",
    detail: "Problems across algorithms, DP, graphs, system design",
    color: "#ffd700",
    href: "https://leetcode.com/u/naveenacad89",
  },
  {
    platform: "GeeksforGeeks",
    stat: "210+",
    detail: "DSA problems with focus on competitive programming",
    color: "#00ff88",
    href: "#",
  },
  {
    platform: "Coding Contests",
    stat: "Active",
    detail: "Weekly contests with consistent performance improvement",
    color: "#00e5ff",
    href: "#",
  },
];

export default function Achievements() {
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
    <section id="achievements" ref={ref} className="py-24 px-6 bg-[#0a0a12]">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-16">
          <span className="text-[#00e5ff] text-xs tracking-[0.3em] uppercase">06.</span>
          <span className="text-white text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            Achievements & Certifications
          </span>
          <div className="flex-1 h-px bg-[#1a1a2e] max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Certifications */}
          <div>
            <h3 className="reveal text-xs text-[#3a4a6a] tracking-[0.2em] uppercase mb-6">
              Certifications
            </h3>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <div
                  key={i}
                  className="reveal flex gap-4 items-start border border-[#1a1a2e] rounded-lg p-4 bg-[#0e0e1a] hover:border-[#1e2d3d] transition-colors"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div
                    className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0 text-sm"
                    style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}33` }}
                  >
                    ✦
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-white">{cert.title}</p>
                      <span
                        className="text-[9px] flex-shrink-0 px-1.5 py-0.5 rounded border"
                        style={{ color: cert.color, borderColor: `${cert.color}33` }}
                      >
                        {cert.year}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#3a4a6a] mt-0.5">{cert.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Competitive Programming */}
          <div>
            <h3 className="reveal text-xs text-[#3a4a6a] tracking-[0.2em] uppercase mb-6">
              Competitive Programming
            </h3>
            <div className="space-y-3">
              {competitive.map((cp, i) => (
                <a
                  key={i}
                  href={cp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal flex gap-4 items-center border border-[#1a1a2e] rounded-lg p-4 bg-[#0e0e1a] hover:border-[#1e2d3d] transition-all group"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div
                    className="text-2xl font-bold w-16 text-center flex-shrink-0"
                    style={{ color: cp.color, fontFamily: "var(--font-display)" }}
                  >
                    {cp.stat}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-white group-hover:text-[#00e5ff] transition-colors">
                      {cp.platform}
                    </p>
                    <p className="text-[11px] text-[#3a4a6a]">{cp.detail}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Quote */}
            <div className="reveal mt-6 border-l-2 border-[#00e5ff]/30 pl-4">
              <p className="text-xs text-[#3a4a6a] leading-6 italic">
                &quot;Consistent competitive programming builds the algorithmic thinking needed
                to architect scalable systems.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
