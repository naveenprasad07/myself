"use client";
import { useEffect, useRef } from "react";

const education = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering",
    institution: "SRM Institute of Science and Technology",
    location: "Tiruchirappalli, India",
    period: "2022 – 2026",
    grade: "CGPA: 8.99 / 10.0",
    color: "#00e5ff",
    courses: [
      "Machine Learning",
      "Deep Learning",
      "Data Structures & Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "OOP",
      "Software Engineering",
      "Cloud Computing",
    ],
  },
];

export default function Education() {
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
    <section id="education" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-16">
          <span className="text-[#00e5ff] text-xs tracking-[0.3em] uppercase">05.</span>
          <span className="text-white text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            Education
          </span>
          <div className="flex-1 h-px bg-[#1a1a2e] max-w-xs" />
        </div>

        <div className="space-y-5">
          {education.map((edu, i) => (
            <div
              key={i}
              className="reveal border border-[#1a1a2e] rounded-xl p-6 bg-[#0e0e1a] hover:border-[#1e2d3d] transition-colors"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: edu.color }} />
                    <h3 className="text-sm font-bold text-white">
                      {edu.degree}
                      {edu.field && <span className="text-[#4a6080] font-normal"> — {edu.field}</span>}
                    </h3>
                  </div>
                  <p style={{ color: edu.color }} className="text-xs mb-1 pl-5">{edu.institution}</p>
                  <p className="text-[10px] text-[#3a4a6a] pl-5">{edu.location}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs border border-[#1a1a2e] bg-[#0a0a14] px-3 py-1 rounded text-[#4a6080] mb-1">{edu.period}</div>
                  <div className="text-xs font-bold" style={{ color: edu.color }}>{edu.grade}</div>
                </div>
              </div>

              {edu.courses.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[#1a1a2e]">
                  <p className="text-[10px] text-[#2a3a4a] tracking-wider uppercase mb-2">Relevant Coursework</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map((c) => (
                      <span key={c} className="text-[9px] px-2 py-0.5 rounded border border-[#1a1a2e] bg-[#0a0a14] text-[#3a4a6a]">{c}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
