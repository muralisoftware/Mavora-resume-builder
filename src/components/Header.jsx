import { Printer, ArrowRight, Home, Edit3 } from "lucide-react";

export default function Header({ view, setView, onPrint, score }) {
  return (
    <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-neutral-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button onClick={() => setView("home")} className="flex items-center gap-2.5 group">
          <img
            src="/logo.png"
            alt="Mavora Resume Logo"
            className="w-8 h-8 rounded-md object-contain"
          />
          <span className="text-[15px] font-semibold tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Mavora Resume
          </span>
        </button>

        <nav className="flex items-center gap-1 text-xs sm:text-sm">
          <button
            onClick={() => setView("home")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${
              view === "home" ? "text-neutral-900 bg-neutral-100" : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            <Home size={14} className="sm:hidden" />
            <span>Home</span>
          </button>
          <button
            onClick={() => setView("builder")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${
              view === "builder" ? "text-neutral-900 bg-neutral-100" : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            <Edit3 size={14} className="sm:hidden" />
            <span>Builder</span>
          </button>
          <button
            onClick={() => setView("about")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${
              view === "about" ? "text-neutral-900 bg-neutral-100" : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            <span>About</span>
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {view === "builder" && (
            <>
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full bg-neutral-200 overflow-hidden">
                  <div className="h-full bg-neutral-900 transition-all duration-300" style={{ width: `${score}%` }} />
                </div>
                <span className="text-xs text-neutral-500 tabular-nums w-8">{score}%</span>
              </div>
              <button
                onClick={onPrint}
                className="flex items-center gap-1.5 sm:gap-2 rounded-md bg-neutral-900 text-white text-xs sm:text-sm font-medium px-3 sm:px-3.5 py-1.5 hover:bg-neutral-700 transition-colors"
              >
                <Printer size={15} /> <span>Print / PDF</span>
              </button>
            </>
          )}
          {view === "home" && (
            <button
              onClick={() => setView("builder")}
              className="flex items-center gap-1.5 rounded-md bg-neutral-900 text-white text-xs sm:text-sm font-medium px-3 sm:px-3.5 py-1.5 hover:bg-neutral-700 transition-colors"
            >
              <span>Start building</span> <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
