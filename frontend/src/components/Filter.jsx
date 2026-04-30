// components/Filters.jsx

const TYPES = ["All", "Engineering", "Medical", "Management", "Liberal Arts", "Research"];
const STATES = ["All", "Maharashtra", "Delhi", "Gujarat", "Tamil Nadu", "Karnataka", "Rajasthan", "West Bengal"];
const SORT_OPTIONS = [
  { label: "Ranking (Best First)", value: "ranking_asc" },
  { label: "Fees (Low to High)",   value: "fees_asc"    },
  { label: "Fees (High to Low)",   value: "fees_desc"   },
  { label: "Rating (Best First)",  value: "rating_desc" },
  { label: "Name (A–Z)",           value: "name_asc"    },
];

export default function Filters({
  search,
  onSearchChange,
  typeFilter,
  onTypeChange,
  stateFilter,
  onStateChange,
  sortBy,
  onSortChange,
  totalCount,
  filteredCount,
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-4">

      {/* ── Search bar ─────────────────────────────────────────────── */}
      <div className="relative max-w-xl mb-5">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <circle cx={11} cy={11} r={8} />
          <path strokeLinecap="round" d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Search by name, city, or course…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/60 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
        />
        {search && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
          >
            ✕
          </button>
        )}
      </div>

      {/* ── Filter row ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-3 items-center">

        {/* Type pills */}
        <div className="flex items-center gap-2 flex-wrap">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => onTypeChange(t)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                typeFilter === t
                  ? "bg-indigo-600 border-indigo-500 text-white"
                  : "bg-slate-800/60 border-slate-700/50 text-slate-400 hover:border-indigo-500/50 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* State + Sort dropdowns */}
        <div className="ml-auto flex gap-2 flex-wrap">
          <select
            value={stateFilter}
            onChange={(e) => onStateChange(e.target.value)}
            className="bg-slate-800/70 border border-slate-700/60 text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
          >
            {STATES.map((s) => (
              <option key={s} value={s}>{s === "All" ? "All States" : s}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-slate-800/70 border border-slate-700/60 text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Results count ──────────────────────────────────────────── */}
      <p className="text-xs text-slate-500 mt-3">
        Showing {filteredCount} of {totalCount} colleges
        {search && (
          <span>
            {" "}for "<span className="text-indigo-400">{search}</span>"
          </span>
        )}
      </p>

    </section>
  );
}