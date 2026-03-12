"use client";
import { useEffect, useRef } from "react";

const experiences = [
  {
    role: "Systems Engineering Intern",
    company: "Bevywise Networks",
    period: "June 2023 – July 2023",
    type: "Onsite",
    color: "#00e5ff",
    points: [
      "Engineered automated deployment workflows using Bash scripting, reducing server provisioning time by 40%",
      "Administered Linux-based production servers, configuring Nginx and optimizing system performance",
      "Collaborated with DevOps team to implement monitoring solutions and troubleshoot production incidents",
      "Documented technical procedures and contributed to knowledge base for infrastructure management",
    ],
    tech: ["Linux", "Bash", "Nginx", "DevOps", "Monitoring"],
  },
];

export default function Experience() {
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
    <section id="experience" ref={ref} className="py-24 px-6 bg-[#0a0a12]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span className="text-[#00e5ff] text-xs tracking-[0.3em] uppercase">04.</span>
          <span className="text-white text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            Experience
          </span>
          <div className="flex-1 h-px bg-[#1a1a2e] max-w-xs" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[7px] top-3 bottom-0 w-px bg-[#1a1a2e]" />

          {experiences.map((exp, i) => (
            <div key={i} className="reveal relative pl-12 pb-12">
              {/* Dot */}
              <div
                className="absolute left-0 top-3 w-3.5 h-3.5 rounded-full border-2 border-[#080810]"
                style={{ background: exp.color }}
              />

              <div className="border border-[#1a1a2e] rounded-xl p-6 bg-[#0e0e1a]">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">{exp.role}</h3>
                    <div className="flex items-center gap-3">
                      <span style={{ color: exp.color }} className="text-sm">
                        {exp.company}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded border border-[#1a1a2e] text-[#3a4a6a]">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-[#3a4a6a] border border-[#1a1a2e] px-3 py-1.5 rounded bg-[#0a0a14]">
                    {exp.period}
                  </div>
                </div>

                {/* Points */}
                <ul className="space-y-3 mb-5">
                  {exp.points.map((pt, pi) => (
                    <li key={pi} className="flex gap-3 text-xs text-[#4a6080] leading-6">
                      <span style={{ color: exp.color }} className="mt-0.5 flex-shrink-0">▸</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech used */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1a1a2e]">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] px-2 py-0.5 rounded border border-[#1a1a2e] bg-[#0a0a14] text-[#3a4a6a]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Future placeholder */}
          <div className="reveal relative pl-12">
            <div className="absolute left-0 top-3 w-3.5 h-3.5 rounded-full border-2 border-[#1a1a2e] bg-[#080810]">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] m-[1px] animate-pulse" />
            </div>
            <div className="border border-dashed border-[#1a1a2e] rounded-xl p-5 bg-[#0e0e1a]/50">
              <p className="text-xs text-[#2a3a4a]">
                <span className="text-[#00ff88]">Next opportunity</span> — Open to full-time
                Software Engineering roles (Full-Stack / AI-ML), graduating 2026.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
