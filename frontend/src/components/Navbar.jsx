// components/Navbar.jsx

export default function Navbar({ compareList = [], onOpenCompare }) {
  return (
    <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎓</span>
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
            CollegeCompass
          </span>
        </div>

        {/* Compare tray — only shows when colleges are selected */}
        {compareList.length > 0 && (
          <button
            onClick={() => onOpenCompare?.(compareList)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-sm font-medium transition-colors"
          >
            Compare ({compareList.length})
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

      </div>
    </header>
  );
}