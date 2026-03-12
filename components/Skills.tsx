"use client";
import { useEffect, useRef } from "react";

const skillGroups = [
  {
    category: "Languages",
    color: "#00e5ff",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C++", "C", "SQL", "HTML/CSS"],
  },
  {
    category: "Frontend",
    color: "#00ff88",
    items: ["React.js", "Next.js", "Redux Toolkit", "Tailwind CSS", "SPA", "SSR", "GraphQL"],
  },
  {
    category: "Backend",
    color: "#ff6b35",
    items: ["Node.js", "Express.js", "Django", "Flask", "REST APIs", "WebSockets", "Microservices"],
  },
  {
    category: "AI / ML",
    color: "#a855f7",
    items: ["TensorFlow", "PyTorch", "Scikit-learn", "LangChain", "OpenAI API", "RAG", "NLP", "Prompt Engineering"],
  },
  {
    category: "Databases",
    color: "#ffd700",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Supabase", "Pinecone", "Chroma", "Vector DBs", "Redis"],
  },
  {
    category: "DevOps & Cloud",
    color: "#00e5ff",
    items: ["Docker", "Kubernetes", "Terraform", "AWS EC2/S3/Lambda", "Jenkins", "GitHub Actions", "CI/CD", "Nginx"],
  },
  {
    category: "Tools",
    color: "#00ff88",
    items: ["Git", "Linux", "Jupyter", "Pandas", "NumPy", "System Design", "Agile/Scrum", "TDD"],
  },
];

export default function Skills() {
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
    <section id="skills" ref={ref} className="py-24 px-6 bg-[#0a0a12]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span className="text-[#00e5ff] text-xs tracking-[0.3em] uppercase">02.</span>
          <span
            className="text-white text-2xl font-bold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Technical Skills
          </span>
          <div className="flex-1 h-px bg-[#1a1a2e] max-w-xs" />
        </div>

        <div className="space-y-10">
          {skillGroups.map((group, gi) => (
            <div
              key={group.category}
              className="reveal"
              style={{ transitionDelay: `${gi * 80}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: group.color }}
                />
                <span
                  className="text-xs tracking-[0.2em] uppercase font-medium"
                  style={{ color: group.color }}
                >
                  {group.category}
                </span>
                <div className="flex-1 h-px bg-[#1a1a2e]" />
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="skill-tag text-xs px-3 py-1.5 rounded border border-[#1a1a2e] bg-[#0e0e1a] text-[#4a6080] cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency bars */}
        <div className="reveal mt-16 grid md:grid-cols-2 gap-6">
          {[
            { label: "Frontend (React/Next.js)", pct: 90, color: "#00ff88" },
            { label: "Backend (Node/Python)", pct: 85, color: "#00e5ff" },
            { label: "AI/ML & LangChain", pct: 70, color: "#a855f7" },
            { label: "DevOps & Cloud", pct: 80, color: "#ff6b35" },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between mb-2">
                <span className="text-xs text-[#4a6080]">{item.label}</span>
                <span className="text-xs" style={{ color: item.color }}>
                  {item.pct}%
                </span>
              </div>
              <div className="h-1 bg-[#1a1a2e] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${item.pct}%`,
                    background: `linear-gradient(90deg, ${item.color}88, ${item.color})`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
