import { Github } from "lucide-react";
import { THEMES } from "../data/themes.js";

export default function Footer() {
  return (
    <footer className="no-print border-t border-neutral-200 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div className="sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <img
              src="/logo.png"
              alt="Mavora Resume Logo"
              className="w-6 h-6 rounded-md object-contain"
            />
            <span className="text-sm font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Mavora Resume
            </span>
          </div>
          <p className="text-xs text-neutral-500 leading-relaxed max-w-[220px]">
            A frontend-only resume builder. Nothing you type ever leaves your browser.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-neutral-900 mb-3">Templates</p>
          <ul className="space-y-2 text-xs text-neutral-500">
            {THEMES.map((t) => (
              <li key={t.id}>{t.label}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold text-neutral-900 mb-3">Features</p>
          <ul className="space-y-2 text-xs text-neutral-500">
            <li>Live preview</li>
            <li>Print-to-PDF</li>
            <li>JSON import / export</li>
            <li>Completeness score</li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold text-neutral-900 mb-3">Privacy</p>
          <ul className="space-y-2 text-xs text-neutral-500">
            <li>No sign-up required</li>
            <li>No data leaves your device</li>
            <li>No tracking</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px] text-neutral-500">
            © {new Date().getFullYear()} Mavora Resume. Developed by{" "}
            <a
              href="https://muralisoftware.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-900 font-semibold hover:underline"
            >
              Murali Palanisamy
            </a>
          </p>
          <p className="text-[11px] text-neutral-400 flex items-center gap-1">
            <Github size={12} /> Runs entirely client-side
          </p>
        </div>
      </div>
    </footer>
  );
}
