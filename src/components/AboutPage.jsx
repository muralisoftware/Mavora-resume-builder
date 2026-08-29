import { ShieldCheck, Sparkles, Code2, Globe, Cpu, Palette, Heart, ExternalLink, ArrowRight, Layers } from "lucide-react";

export default function AboutPage({ setView }) {
  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8822E] bg-[#C59340]/10 border border-[#C59340]/30 rounded-full px-3.5 py-1.5 mb-5">
          <Sparkles size={13} />
          About Mavora Resume
        </span>
        <h1
          className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0A192F] mb-6 leading-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          A privacy-focused resume studio designed for{" "}
          <span className="bg-gradient-to-r from-[#B8822E] via-[#C59340] to-[#E2A440] bg-clip-text text-transparent">
            career growth.
          </span>
        </h1>
        <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
          Mavora Resume is an open, client-side resume builder engineered to produce clean, ATS-optimized, and typographically refined resumes in seconds — without accounts, subscriptions, or server tracking.
        </p>
      </div>

      {/* Creator / Identity Spotlight */}
      <div className="bg-gradient-to-br from-[#0A192F] to-[#122A4E] text-white rounded-2xl p-6 sm:p-10 mb-16 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#C59340]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white/10 p-2 border-2 border-[#C59340]/50 shadow-lg mb-4 flex items-center justify-center">
              <img
                src="/logo.png"
                alt="Mavora Resume Logo"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mb-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Murali Palanisamy
            </h2>
            <p className="text-sm font-medium text-[#F3BA4F] mb-4">
              Software Engineer & Full Stack Developer
            </p>
            <a
              href="https://muralisoftware.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold bg-[#C59340] text-[#0A192F] hover:bg-[#d6a54f] px-4 py-2 rounded-lg transition-all shadow active:scale-95"
            >
              <Globe size={14} />
              <span>Visit Developer Website</span>
              <ExternalLink size={12} />
            </a>
          </div>

          <div className="lg:col-span-8 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-10 space-y-4 text-neutral-300 text-sm sm:text-base leading-relaxed">
            <p>
              Hi! I’m <strong className="text-white">Murali Palanisamy</strong>, a Software Engineer and Full Stack Developer specializing in building modern web applications, mobile apps, and scalable digital tools.
            </p>
            <p>
              I built <strong className="text-white">Mavora Resume</strong> to solve a common frustration: most online resume makers require intrusive sign-ups, store personal data on remote servers, or put print-to-PDF behind expensive paywalls.
            </p>
            <p>
              Mavora Resume is 100% frontend-only. Your career details, personal data, and uploaded photos never leave your device.
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              {["React", "Next.js", "Vite", "Tailwind CSS", "Flutter", "Python", "PHP", "Laravel", "Odoo", "PostgreSQL"].map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 rounded-md bg-white/10 text-neutral-200 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Core Principles Grid */}
      <div className="mb-16">
        <h2
          className="text-2xl sm:text-3xl font-bold text-center text-[#0A192F] mb-10"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Why Choose Mavora Resume?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <ShieldCheck size={22} />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              100% Client-Side Privacy
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Nothing is stored on remote servers. All resume content lives solely in your local browser session and JSON backup files.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <Palette size={22} />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              10 Designer Templates
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              From the signature Navy & Gold theme to Minimalist, Nordic Split, and ATS-optimized single columns — curated for all industries.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <Cpu size={22} />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Calibrated A4 PDF Engine
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Native browser print-to-PDF formatting preserves exact page margins, font hierarchy, and color palettes without unexpected page cuts.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 sm:p-12 text-center">
        <h3
          className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Ready to Build Your Resume?
        </h3>
        <p className="text-neutral-600 text-sm sm:text-base max-w-lg mx-auto mb-6">
          Start with our preloaded developer sample or clear all fields to build from scratch.
        </p>
        <button
          onClick={() => setView("builder")}
          className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 text-white text-sm font-semibold px-6 py-3 hover:bg-neutral-700 transition-all shadow"
        >
          <span>Open Resume Builder</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </main>
  );
}
