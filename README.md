# Naveen Prasad K — Portfolio

A dark, terminal-aesthetic portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# → Open http://localhost:3000

# Build for production
npm run build
npm start
```

## 📁 Project Structure

```
naveen-portfolio/
├── app/
│   ├── globals.css        # Global styles, custom cursor, animations
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Main page (composes all sections)
├── components/
│   ├── Cursor.tsx          # Custom animated cursor
│   ├── Navbar.tsx          # Sticky navbar with smooth scroll
│   ├── Hero.tsx            # Landing section with typewriter
│   ├── About.tsx           # About me + code block
│   ├── Skills.tsx          # Tech stack with filter + bars
│   ├── Projects.tsx        # 6 projects with filter tabs
│   ├── Experience.tsx      # Bevywise Networks internship
│   ├── Education.tsx       # Academic background
│   ├── Achievements.tsx    # Certs + competitive programming
│   ├── Contact.tsx         # Contact form + social links
│   └── Footer.tsx          # Footer
├── public/                 # Static assets (add your photo here)
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🎨 Design System

- **Font**: JetBrains Mono (body) + DM Serif Display (headings)
- **Colors**: `#080810` background, `#00e5ff` cyan accent, `#00ff88` green
- **Style**: Terminal-aesthetic, dark, monospace, grid pattern
- **Animations**: Custom cursor, typewriter, scroll-reveal, floating orbs

## 🛠️ Customization

1. **Update your data** — Edit content in each component file
2. **Add your photo** — Place `photo.jpg` in `/public/` and add `<Image>` to Hero
3. **Add GitHub links** — Replace `"https://github.com/naveenprasad07"` with real repo URLs
4. **Live demo links** — Replace `href: "#"` with actual deployed URLs

## 🌐 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect GitHub repo at vercel.com for auto-deploys
```

## ✅ Features

- [x] Custom animated cursor
- [x] Typewriter role animation
- [x] Scroll-reveal animations
- [x] Project filter by category
- [x] Copy email to clipboard
- [x] Fully responsive (mobile + desktop)
- [x] SEO metadata
- [x] Dark terminal aesthetic
