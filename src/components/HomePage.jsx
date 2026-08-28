import { Eye, Palette, Printer, FileDown, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import { THEMES } from "../data/themes.js";

const FEATURES = [
  { icon: Eye, title: "Live preview", desc: "Every keystroke updates the formatted resume instantly, side by side with the form." },
  { icon: Palette, title: "10 typographic templates", desc: "Mavora Signature, Executive Elite, Minimalist Clean, Nordic Split, Creative Studio, Editorial, Swiss Grid, Technical, Classic, and Professional ATS." },
  { icon: Printer, title: "Print-to-PDF", desc: "One click opens a clean, page-accurate print dialog. Save as PDF straight from your browser." },
  { icon: FileDown, title: "Import / export JSON", desc: "Back up your resume data as a JSON file, or load it back in on any device." },
  { icon: ShieldCheck, title: "ATS-friendly option", desc: "Clean semantic markup structured to parse cleanly through applicant tracking systems." },
  { icon: Sparkles, title: "No sign-up", desc: "Nothing is sent to a server. Your data lives only in this browser tab." },
];

export default function HomePage({ setView, setThemeId }) {
  return (
    <main>
      {/* Hero */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <span className="inline-block text-xs font-medium text-neutral-500 border border-neutral-300 rounded-full px-3 py-1 mb-5">
            Frontend-only · Runs in your browser
          </span>
          <h1 className="text-4xl sm:text-5xl leading-[1.1] sm:leading-[1.08] font-bold tracking-tight mb-5 text-[#0A192F]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Build a resume that{" "}
            <span className="bg-gradient-to-r from-[#B8822E] via-[#C59340] to-[#E2A440] bg-clip-text text-transparent underline decoration-[#C59340]/40 decoration-wavy decoration-1 underline-offset-4">
              reads like you.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-8 max-w-md">
            Fill in one form, preview 10 distinct typographic layout styles instantly, and export a
            print-ready PDF — no account, no server, no waiting.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => setView("builder")}
              className="flex items-center justify-center gap-2 rounded-md bg-neutral-900 text-white text-sm font-medium px-5 py-3 hover:bg-neutral-700 transition-colors"
            >
              Start building <ArrowRight size={16} />
            </button>
            <span className="text-xs text-neutral-400 text-center sm:text-left">Takes about 5 minutes</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setThemeId(t.id);
                setView("builder");
              }}
              className="text-left rounded-lg border border-neutral-200 p-4 hover:border-neutral-400 hover:shadow-sm transition-all bg-white"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: t.accent }} />
                <span className="text-[10px] text-neutral-400">Aa</span>
              </div>
              <p className="text-lg mb-0.5 font-medium" style={{ fontFamily: t.display, color: t.ink }}>
                {t.label}
              </p>
              <p className="text-[11px] text-neutral-500 leading-snug">{t.blurb}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-8">What's built in</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {FEATURES.map((f, i) => (
              <div key={i} className="bg-white border border-neutral-200 rounded-lg p-5">
                <f.icon size={18} className="text-neutral-900 mb-3" />
                <h3 className="text-sm font-semibold mb-1.5">{f.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Ready to put it together?
        </h2>
        <p className="text-sm text-neutral-500 mb-6">Start from a sample resume, or a blank one — your choice.</p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setView("builder")}
            className="rounded-md bg-neutral-900 text-white text-sm font-medium px-5 py-2.5 hover:bg-neutral-700 transition-colors"
          >
            Start building
          </button>
        </div>
      </section>
    </main>
  );
}
