const GITHUB = process.env.NEXT_PUBLIC_GITHUB ?? "#";
const LINKEDIN = process.env.NEXT_PUBLIC_LINKEDIN ?? "#";
const EMAIL = process.env.NEXT_PUBLIC_EMAIL ?? "";

export default function Footer() {
  return (
    <footer className="border-t border-[#1a1a2e] py-8 px-6 bg-[#0a0a12]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 border border-[#00e5ff]/30 rounded flex items-center justify-center">
            <span className="text-[#00e5ff] text-[9px] font-bold">NP</span>
          </div>
          <span className="text-[10px] text-[#2a3a4a]">Naveen Prasad K — Built with Next.js + Tailwind CSS + Three.js</span>
        </div>
        <div className="flex items-center gap-6">
          {[
            { label: "GitHub", href: GITHUB },
            { label: "LinkedIn", href: LINKEDIN },
            ...(EMAIL ? [{ label: "Email", href: `mailto:${EMAIL}` }] : []),
          ].map((l) => (
            <a key={l.label} href={l.href} className="text-[10px] text-[#2a3a4a] hover:text-[#00e5ff] transition-colors tracking-wider" target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
        </div>
        <div className="text-[10px] text-[#1e2d3d]">© {new Date().getFullYear()} Naveen Prasad K</div>
      </div>
    </footer>
  );
}
