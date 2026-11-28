// Generator kode HTML mandiri untuk 10 Template Website Profesional FERNOVA

export interface TemplateData {
  id: string;
  slug: string;
  name: string;
  category: string;
  tag: string;
  badge: string;
  description: string;
  image: string;
  techStack: string[];
  highlights: string[];
  builderPreset: string;
  price: string;
  demoUrl: string;
}

export function generateTemplateHtml(template: TemplateData): string {
  const brandName = template.name.split("—")[0].trim();
  const subTitle = template.name.split("—")[1]?.trim() || template.tag;

  return `<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${template.name} — Powered by FERNOVA Template Pack</title>
  <meta name="description" content="${template.description}">
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts: Inter & Plus Jakarta Sans -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            brand: {
              50: '#eff6ff',
              500: '#3b82f6',
              600: '#2563eb',
              700: '#1d4ed8',
              orange: '#ff8a3d',
              dark: '#070b14'
            }
          },
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'sans-serif'],
            display: ['"Space Grotesk"', 'sans-serif']
          }
        }
      }
    }
  </script>
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; background: #070b14; color: #f1f5f9; }
    .glass-card { background: rgba(15, 23, 42, 0.7); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.08); }
    .gradient-text { background: linear-gradient(135deg, #ffffff 20%, #93c5fd 60%, #ff8a3d 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  </style>
</head>
<body class="min-h-screen selection:bg-blue-600 selection:text-white">

  <!-- Top Announcement Bar -->
  <div class="bg-gradient-to-r from-blue-950 via-slate-900 to-amber-950/70 border-b border-white/10 px-4 py-2 text-center text-xs text-slate-300 flex items-center justify-center gap-2">
    <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
    <span>FERNOVA TEMPLATE PACK // <b>${template.badge.toUpperCase()}</b> • 100% RESPONSIVE & PRODUCTION-READY</span>
  </div>

  <!-- Navbar -->
  <header class="sticky top-0 z-40 glass-card border-b border-white/10 px-6 py-4">
    <div class="max-w-6xl mx-auto flex items-center justify-between">
      <a href="#home" class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-amber-500 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
          ${brandName[0]}
        </div>
        <div>
          <span class="font-display font-bold text-lg tracking-tight text-white">${brandName}</span>
          <span class="block text-[10px] text-blue-400 tracking-wider uppercase font-semibold">${subTitle}</span>
        </div>
      </a>

      <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
        <a href="#features" class="hover:text-white transition">Key Features</a>
        <a href="#highlights" class="hover:text-white transition">Specifications</a>
        <a href="#about" class="hover:text-white transition">About</a>
        <a href="#contact" class="hover:text-white transition">Contact</a>
      </nav>

      <div class="flex items-center gap-3">
        <a href="#contact" class="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white text-xs font-bold tracking-wide shadow-lg shadow-blue-500/25 transition transform hover:-translate-y-0.5">
          Purchase Template License →
        </a>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <section id="home" class="relative pt-20 pb-28 px-6 overflow-hidden">
    <div class="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.18)_0%,transparent_60%)]"></div>
    <div class="max-w-5xl mx-auto text-center relative z-10">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
        ✦ ${template.category} • ${template.badge}
      </div>

      <h1 class="font-display text-4xl sm:text-6xl font-bold tracking-tight mb-6 leading-tight">
        Welcome to <br><span class="gradient-text">${brandName}</span>
      </h1>

      <p class="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg mb-10 leading-relaxed">
        ${template.description}
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
        <a href="#contact" class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-amber-500 text-white font-bold text-sm tracking-wide shadow-xl shadow-blue-600/25 hover:opacity-95 transition transform hover:-translate-y-0.5">
          Get Started Today
        </a>
        <a href="#features" class="w-full sm:w-auto px-8 py-3.5 rounded-xl glass-card hover:bg-slate-800 text-slate-200 font-semibold text-sm transition">
          Explore Template Features ↓
        </a>
      </div>

      <!-- Hero Visual Showcase -->
      <div class="relative mx-auto rounded-2xl overflow-hidden glass-card p-2 border border-white/10 shadow-2xl">
        <img src="${template.image}" alt="${template.name}" class="w-full h-72 sm:h-96 object-cover rounded-xl" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        <div class="absolute bottom-6 left-6 right-6 flex items-center justify-between text-left">
          <div>
            <span class="text-xs uppercase tracking-wider text-amber-400 font-bold">${template.tag}</span>
            <h3 class="text-xl font-bold text-white">${template.name}</h3>
          </div>
          <span class="px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md text-xs font-mono text-emerald-400 border border-emerald-500/30">
            PRO TEMPLATE
          </span>
        </div>
      </div>
    </div>
  </section>

  <!-- Features Grid -->
  <section id="features" class="py-20 px-6 border-t border-white/5 bg-slate-950/60">
    <div class="max-w-6xl mx-auto">
      <div class="text-center max-w-2xl mx-auto mb-16">
        <span class="text-xs font-bold uppercase tracking-widest text-blue-400">FEATURES &amp; ADVANTAGES</span>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-white mt-2">Crafted with International Quality Standards</h2>
        <p class="text-slate-400 text-sm mt-3">Tailored specifically for modern business ecosystems with lightning-fast load times and refined visual aesthetics.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${template.highlights.map((item, idx) => `
          <div class="glass-card p-6 rounded-2xl hover:border-blue-500/40 transition">
            <div class="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 font-bold flex items-center justify-center mb-4">
              0${idx + 1}
            </div>
            <h3 class="text-lg font-bold text-white mb-2">${item}</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Modular component architecture engineered for seamless customization matching your brand visual identity and exact specifications.
            </p>
          </div>
        `).join("")}
      </div>
    </div>
  </section>

  <!-- Tech Specs Pill Row -->
  <section id="highlights" class="py-16 px-6 border-t border-white/5">
    <div class="max-w-4xl mx-auto text-center">
      <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6">Technologies Embedded in This Template</h3>
      <div class="flex flex-wrap items-center justify-center gap-3">
        ${template.techStack.map(t => `
          <span class="px-4 py-2 rounded-xl glass-card text-xs font-mono text-slate-300 border border-white/10">
            ⚡ ${t}
          </span>
        `).join("")}
        <span class="px-4 py-2 rounded-xl bg-amber-500/10 text-amber-400 text-xs font-mono border border-amber-500/30">
          ✦ FERNOVA Verified
        </span>
      </div>
    </div>
  </section>

  <!-- CTA Box -->
  <section id="contact" class="py-20 px-6">
    <div class="max-w-4xl mx-auto glass-card p-8 sm:p-14 rounded-3xl text-center border border-blue-500/30 relative overflow-hidden shadow-2xl">
      <div class="absolute -right-20 -top-20 w-60 h-60 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -left-20 -bottom-20 w-60 h-60 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>
      
      <span class="text-xs uppercase font-bold tracking-widest text-blue-400">READY TO DEPLOY THIS TEMPLATE?</span>
      <h2 class="font-display text-3xl sm:text-5xl font-bold text-white mt-3 mb-6">
        Bring Your Website Vision to Life Today
      </h2>
      <p class="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
        Deploy this template out-of-the-box or collaborate directly with the FERNOVA Studio team for bespoke tailored customizations.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href="https://wa.me/6281234567890?text=Hello%20FERNOVA%20Studio,%20I%20am%20interested%20in%20deploying%20the%20${encodeURIComponent(template.name)}%20template." target="_blank" class="px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-amber-500 text-white font-bold text-sm tracking-wide shadow-xl shadow-blue-500/30 hover:opacity-95 transition">
          Inquire via WhatsApp →
        </a>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="py-10 px-6 border-t border-white/10 text-center text-xs text-slate-500">
    <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <p>© 2026 ${brandName}. Powered by <b>FERNOVA Website Template Pack</b>.</p>
      <div class="flex gap-6 text-slate-400">
        <a href="#home" class="hover:text-white transition">Back to Top ↑</a>
      </div>
    </div>
  </footer>

</body>
</html>`;
}
