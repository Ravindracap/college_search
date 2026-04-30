import { useState, useEffect, useMemo } from "react";

// ── Replace this URL with your actual API endpoint ──────────────────────────
const API_URL = "/api/colleges"; // expected: GET → [{ id, name, location, state, type, ranking, fees, rating, courses, logo, image }]

// ── Mock data used when the API hasn't been wired yet ────────────────────────
const MOCK_COLLEGES = [
  { id: 1, name: "IIT Bombay", location: "Mumbai", state: "Maharashtra", type: "Engineering", ranking: 1, fees: 220000, rating: 4.8, courses: ["B.Tech", "M.Tech", "MBA"], logo: "🏛️" },
  { id: 2, name: "AIIMS Delhi", location: "New Delhi", state: "Delhi", type: "Medical", ranking: 1, fees: 1500, rating: 4.9, courses: ["MBBS", "MD", "MS"], logo: "🏥" },
  { id: 3, name: "IIM Ahmedabad", location: "Ahmedabad", state: "Gujarat", type: "Management", ranking: 1, fees: 2300000, rating: 4.7, courses: ["MBA", "PGP", "PGPX"], logo: "📊" },
  { id: 4, name: "NIT Trichy", location: "Tiruchirappalli", state: "Tamil Nadu", type: "Engineering", ranking: 8, fees: 150000, rating: 4.5, courses: ["B.Tech", "M.Tech", "MCA"], logo: "⚙️" },
  { id: 5, name: "Delhi University", location: "New Delhi", state: "Delhi", type: "Liberal Arts", ranking: 3, fees: 20000, rating: 4.3, courses: ["BA", "B.Com", "B.Sc"], logo: "📚" },
  { id: 6, name: "IIT Madras", location: "Chennai", state: "Tamil Nadu", type: "Engineering", ranking: 2, fees: 210000, rating: 4.8, courses: ["B.Tech", "M.Tech", "PhD"], logo: "🔬" },
  { id: 7, name: "BITS Pilani", location: "Pilani", state: "Rajasthan", type: "Engineering", ranking: 5, fees: 500000, rating: 4.6, courses: ["B.E.", "M.E.", "MBA"], logo: "💡" },
  { id: 8, name: "Jadavpur University", location: "Kolkata", state: "West Bengal", type: "Engineering", ranking: 10, fees: 35000, rating: 4.4, courses: ["B.Tech", "M.Tech", "B.Sc"], logo: "🎓" },
  { id: 9, name: "IISc Bangalore", location: "Bengaluru", state: "Karnataka", type: "Research", ranking: 1, fees: 40000, rating: 4.9, courses: ["M.Tech", "PhD", "M.Sc"], logo: "🔭" },
  { id: 10, name: "Manipal University", location: "Manipal", state: "Karnataka", type: "Engineering", ranking: 20, fees: 800000, rating: 4.2, courses: ["B.Tech", "MBBS", "MBA"], logo: "🏫" },
  { id: 11, name: "VIT Vellore", location: "Vellore", state: "Tamil Nadu", type: "Engineering", ranking: 15, fees: 370000, rating: 4.3, courses: ["B.Tech", "M.Tech", "MBA"], logo: "⚡" },
  { id: 12, name: "St. Xavier's College", location: "Mumbai", state: "Maharashtra", type: "Liberal Arts", ranking: 5, fees: 25000, rating: 4.5, courses: ["BA", "B.Sc", "B.Com"], logo: "✨" },
];

const TYPES = ["All", "Engineering", "Medical", "Management", "Liberal Arts", "Research"];
const STATES = ["All", "Maharashtra", "Delhi", "Gujarat", "Tamil Nadu", "Karnataka", "Rajasthan", "West Bengal"];
const SORT_OPTIONS = [
  { label: "Ranking (Best First)", value: "ranking_asc" },
  { label: "Fees (Low to High)", value: "fees_asc" },
  { label: "Fees (High to Low)", value: "fees_desc" },
  { label: "Rating (Best First)", value: "rating_desc" },
  { label: "Name (A–Z)", value: "name_asc" },
];
const PAGE_SIZE = 6;

function formatFees(fees) {
  if (fees >= 100000) return `₹${(fees / 100000).toFixed(1)}L/yr`;
  if (fees >= 1000) return `₹${(fees / 1000).toFixed(0)}K/yr`;
  return `₹${fees}/yr`;
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? "text-amber-400" : "text-slate-600"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-slate-400 ml-1">{rating}</span>
    </div>
  );
}

function CollegeCard({ college, onSelect, onCompare, compareList }) {
  const inCompare = compareList.includes(college.id);
  return (
    <div
      className="group relative bg-slate-800/60 border border-slate-700/50 rounded-2xl overflow-hidden hover:border-indigo-500/60 hover:shadow-xl hover:shadow-indigo-900/20 transition-all duration-300 cursor-pointer"
      onClick={() => onSelect(college)}
    >
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-slate-700/80 flex items-center justify-center text-2xl shadow-inner">
              {college.logo}
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm leading-snug group-hover:text-indigo-300 transition-colors">
                {college.name}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">{college.location}, {college.state}</p>
            </div>
          </div>
          <span className="text-xs font-bold text-indigo-400 bg-indigo-900/40 border border-indigo-700/40 px-2 py-0.5 rounded-full whitespace-nowrap">
            #{college.ranking}
          </span>
        </div>

        {/* Type badge */}
        <span className="inline-block text-xs px-2.5 py-0.5 rounded-full bg-violet-900/40 text-violet-300 border border-violet-700/30 mb-3">
          {college.type}
        </span>

        {/* Stats row */}
        <div className="flex items-center justify-between mb-3">
          <StarRating rating={college.rating} />
          <span className="text-xs font-semibold text-emerald-400">{formatFees(college.fees)}</span>
        </div>

        {/* Courses */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {college.courses.slice(0, 3).map((c) => (
            <span key={c} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-700/60 text-slate-300 border border-slate-600/40">
              {c}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-3 border-t border-slate-700/50">
          <button
            className="flex-1 text-xs font-medium py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); onSelect(college); }}
          >
            View Details
          </button>
          <button
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              inCompare
                ? "bg-fuchsia-600/30 border-fuchsia-500/60 text-fuchsia-300"
                : "border-slate-600 text-slate-400 hover:border-fuchsia-500/60 hover:text-fuchsia-300"
            }`}
            onClick={(e) => { e.stopPropagation(); onCompare(college.id); }}
          >
            {inCompare ? "✓ Compare" : "+ Compare"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home({ onSelectCollege, onOpenCompare }) {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [stateFilter, setStateFilter] = useState("All");
  const [sortBy, setSortBy] = useState("ranking_asc");
  const [page, setPage] = useState(1);
  const [compareList, setCompareList] = useState([]);

  // Fetch colleges from API; fall back to mock data
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("API error");
        const data = await res.json();
        setColleges(data);
      } catch {
        setColleges(MOCK_COLLEGES); // ← swap out once your API is ready
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Filter + sort pipeline
  const filtered = useMemo(() => {
    let list = colleges.filter((c) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.courses.some((x) => x.toLowerCase().includes(q));
      const matchType = typeFilter === "All" || c.type === typeFilter;
      const matchState = stateFilter === "All" || c.state === stateFilter;
      return matchSearch && matchType && matchState;
    });

    const [key, dir] = sortBy.split("_");
    list = [...list].sort((a, b) => {
      if (key === "name") return dir === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      return dir === "asc" ? a[key] - b[key] : b[key] - a[key];
    });

    return list;
  }, [colleges, search, typeFilter, stateFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Reset to page 1 when filters change
  useEffect(() => { setPage(1); }, [search, typeFilter, stateFilter, sortBy]);

  const toggleCompare = (id) => {
    setCompareList((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 3
        ? [...prev, id]
        : prev
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-[system-ui]">
      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎓</span>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
              CollegeCompass
            </span>
          </div>

          {/* Compare tray */}
          {compareList.length > 0 && (
            <button
              onClick={() => onOpenCompare?.(compareList)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-sm font-medium transition-colors"
            >
              Compare ({compareList.length})
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </header>

      {/* ── HERO ───────────────────────────────────────────────────── */}
      <section className="relative py-16 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(99,102,241,0.15),transparent_70%)] pointer-events-none" />
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
          Find Your{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            Perfect College
          </span>
        </h1>
        <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto mb-8">
          Explore {colleges.length}+ colleges across India. Filter, compare, and predict your admission chances.
        </p>

        {/* Search bar */}
        <div className="relative max-w-xl mx-auto">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <circle cx={11} cy={11} r={8} /><path strokeLinecap="round" d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search by name, city, or course…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/60 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">✕</button>
          )}
        </div>
      </section>

      {/* ── FILTERS ────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-4">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Type filter */}
          <div className="flex items-center gap-2 flex-wrap">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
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

          <div className="ml-auto flex gap-2 flex-wrap">
            {/* State dropdown */}
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="bg-slate-800/70 border border-slate-700/60 text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
            >
              {STATES.map((s) => <option key={s} value={s}>{s === "All" ? "All States" : s}</option>)}
            </select>

            {/* Sort dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-800/70 border border-slate-700/60 text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
            >
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="text-xs text-slate-500 mt-3">
          Showing {paginated.length} of {filtered.length} colleges
          {search && <span> for "<span className="text-indigo-400">{search}</span>"</span>}
        </p>
      </section>

      {/* ── GRID ───────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-64 rounded-2xl bg-slate-800/40 animate-pulse border border-slate-700/30" />
            ))}
          </div>
        ) : paginated.length === 0 ? (
          <div className="text-center py-24 text-slate-500">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg font-medium text-slate-400">No colleges found</p>
            <p className="text-sm mt-1">Try adjusting your filters or search term.</p>
            <button
              onClick={() => { setSearch(""); setTypeFilter("All"); setStateFilter("All"); }}
              className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-2">
            {paginated.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
                onSelect={onSelectCollege}
                onCompare={toggleCompare}
                compareList={compareList}
              />
            ))}
          </div>
        )}

        {/* ── PAGINATION ─────────────────────────────────────────── */}
        {!loading && totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-10">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-2 rounded-xl text-sm bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-white hover:border-indigo-500/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              ← Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .reduce((acc, p, idx, arr) => {
                if (idx > 0 && p - arr[idx - 1] > 1) acc.push("...");
                acc.push(p);
                return acc;
              }, [])
              .map((p, i) =>
                p === "..." ? (
                  <span key={`ellipsis-${i}`} className="px-2 text-slate-600">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${
                      page === p
                        ? "bg-indigo-600 text-white border border-indigo-500"
                        : "bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-white hover:border-indigo-500/50"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-2 rounded-xl text-sm bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-white hover:border-indigo-500/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              Next →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}