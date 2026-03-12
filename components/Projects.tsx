"use client";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    id: 1,
    title: "AI-Powered Document Assistant",
    subtitle: "RAG Architecture",
    description:
      "Intelligent document Q&A system using Retrieval-Augmented Generation. Semantic search across 1000+ documents with 90% accuracy improvement over base LLM.",
    stack: ["Python", "LangChain", "OpenAI GPT-4", "Pinecone", "FastAPI", "React"],
    highlights: [
      "Vector embeddings with OpenAI + Pinecone for semantic search",
      "LangChain pipelines for context-aware responses",
      "90% accuracy improvement over base LLM",
      "RESTful API with FastAPI + React frontend",
    ],
    color: "#a855f7",
    tag: "AI/ML",
    github: "https://github.com/naveenprasad07",
    live: null,
  },
  {
    id: 2,
    title: "ML Price Prediction System",
    subtitle: "End-to-End ML Pipeline",
    description:
      "E-commerce price prediction with 85% accuracy using ensemble methods. Trained on 50K+ product records with Random Forest and XGBoost.",
    stack: ["Python", "TensorFlow", "Scikit-learn", "Pandas", "Flask", "NumPy"],
    highlights: [
      "85% prediction accuracy using ensemble methods",
      "Feature engineering on 50K+ product records",
      "Random Forest + XGBoost with RMSE of 0.12",
      "Flask API with A/B testing for model monitoring",
    ],
    color: "#ff6b35",
    tag: "ML",
    github: "https://github.com/naveenprasad07",
    live: null,
  },
  {
    id: 3,
    title: "Docs Clone — Collaborative Editor",
    subtitle: "Real-Time Collaboration",
    description:
      "Google Docs clone with real-time collaborative editing supporting 100+ concurrent users using CRDT-based conflict resolution.",
    stack: ["Next.js", "TypeScript", "Liveblocks", "Convex", "Clerk", "TipTap"],
    highlights: [
      "CRDT-based conflict resolution via Liveblocks",
      "100+ concurrent users supported",
      "OAuth + RBAC with Clerk",
      "Sub-100ms latency on WebSocket updates",
    ],
    color: "#00e5ff",
    tag: "Full-Stack",
    github: "https://github.com/naveenprasad07",
    live: "#",
  },
  {
    id: 4,
    title: "VogueNest — E-Commerce Platform",
    subtitle: "Full-Stack MERN",
    description:
      "End-to-end e-commerce platform with secure payment processing, handling 1000+ monthly transactions with JWT auth and PayPal integration.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Redux Toolkit", "PayPal API"],
    highlights: [
      "1000+ monthly transactions processed",
      "JWT auth + input validation + rate limiting",
      "Redux Toolkit — 35% cart performance boost",
      "Admin dashboard with analytics & inventory mgmt",
    ],
    color: "#00ff88",
    tag: "Full-Stack",
    github: "https://github.com/naveenprasad07",
    live: "#",
  },
  {
    id: 5,
    title: "Wild Oasis — Booking System",
    subtitle: "Reservation Management",
    description:
      "Full-featured cabin reservation system with real-time availability, dynamic pricing engine, and analytics dashboard.",
    stack: ["React", "Supabase", "React Query", "Recharts", "Styled Components"],
    highlights: [
      "Real-time availability + dynamic pricing engine",
      "30% DB query latency reduction via indexing",
      "Server-side pagination with React Query caching",
      "Admin dashboard with Recharts visualizations",
    ],
    color: "#ffd700",
    tag: "Full-Stack",
    github: "https://github.com/naveenprasad07",
    live: "#",
  },
  {
    id: 6,
    title: "DevOps Infrastructure Automation",
    subtitle: "IaC + Kubernetes",
    description:
      "Automated AWS infrastructure provisioning with Terraform, containerized microservices with Docker + Kubernetes, CI/CD with Jenkins & GitHub Actions.",
    stack: ["AWS", "Docker", "Terraform", "Jenkins", "GitHub Actions", "Kubernetes"],
    highlights: [
      "70% reduction in deployment time via Terraform IaC",
      "Kubernetes orchestration for microservices scalability",
      "CI/CD with automated testing + deployment",
      "Load balancers, auto-scaling + CloudWatch monitoring",
    ],
    color: "#00e5ff",
    tag: "DevOps",
    github: "https://github.com/naveenprasad07",
    live: null,
  },
];

const TAGS = ["All", "Full-Stack", "AI/ML", "ML", "DevOps"];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("All");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.05 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filtered = active === "All" ? projects : projects.filter((p) => p.tag === active);

  return (
    <section id="projects" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal flex items-center gap-4 mb-8">
          <span className="text-[#00e5ff] text-xs tracking-[0.3em] uppercase">03.</span>
          <span className="text-white text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            Projects
          </span>
          <div className="flex-1 h-px bg-[#1a1a2e] max-w-xs" />
        </div>

        {/* Filter tabs */}
        <div className="reveal flex gap-2 mb-12 flex-wrap">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`text-xs px-4 py-1.5 rounded border transition-all tracking-wider ${
                active === t
                  ? "border-[#00e5ff] bg-[#00e5ff]/10 text-[#00e5ff]"
                  : "border-[#1a1a2e] text-[#3a4a6a] hover:border-[#1e2d3d] hover:text-[#6a8aaa]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className="reveal project-card border border-[#1a1a2e] rounded-xl p-6 bg-[#0e0e1a] flex flex-col"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Top */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span
                    className="text-[10px] px-2 py-0.5 rounded border tracking-wider"
                    style={{
                      color: p.color,
                      borderColor: `${p.color}33`,
                      background: `${p.color}0a`,
                    }}
                  >
                    {p.tag}
                  </span>
                </div>
                <div className="flex gap-3">
                  {p.live && (
                    <a
                      href={p.live}
                      className="text-[#3a4a6a] hover:text-[#00e5ff] transition-colors text-xs"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ↗ Live
                    </a>
                  )}
                  <a
                    href={p.github}
                    className="text-[#3a4a6a] hover:text-[#00e5ff] transition-colors text-xs"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GH
                  </a>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-sm font-bold text-white mb-1">{p.title}</h3>
              <p className="text-[10px] text-[#3a4a6a] mb-3 tracking-wider">{p.subtitle}</p>

              {/* Description */}
              <p className="text-xs text-[#4a6080] leading-6 mb-4">{p.description}</p>

              {/* Highlights */}
              <ul className="space-y-1.5 mb-5 flex-1">
                {p.highlights.map((h, hi) => (
                  <li key={hi} className="flex gap-2 text-[11px] text-[#3a4a6a]">
                    <span style={{ color: p.color }} className="mt-0.5 flex-shrink-0">▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#1a1a2e]">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[9px] px-2 py-0.5 rounded bg-[#0a0a14] border border-[#1a1a2e] text-[#3a4a6a]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="reveal mt-12 text-center">
          <a
            href="https://github.com/naveenprasad07"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs text-[#4a6080] border border-[#1a1a2e] px-6 py-3 rounded hover:border-[#00e5ff]/30 hover:text-[#00e5ff] transition-all"
          >
            View All on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
