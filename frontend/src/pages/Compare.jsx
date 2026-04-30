import { useState, useEffect } from "react";

// ── Replace with your actual API endpoint ────────────────────────────────────
const API_BASE = "/api/colleges";

// ── Mock data fallback ────────────────────────────────────────────────────────
const MOCK_COLLEGES = [
  {
    id: 1, name: "IIT Bombay", location: "Mumbai, Maharashtra", type: "Engineering",
    ranking: 1, fees: 220000, rating: 4.8, established: 1958,
    accreditation: "NAAC A++", logo: "🏛️",
    courses: ["B.Tech", "M.Tech", "MBA", "PhD"],
    facilities: ["Hostel", "Library", "Research Labs", "Sports Complex", "Medical Centre"],
    placements: { avgPackage: 2100000, highestPackage: 25000000, placementRate: 95 },
    cutoffs: [{ exam: "JEE Advanced", rank: "1–150" }],
    examAccepted: ["JEE Advanced", "GATE"],
    contact: { website: "https://www.iitb.ac.in" },
  },
  {
    id: 6, name: "IIT Madras", location: "Chennai, Tamil Nadu", type: "Engineering",
    ranking: 2, fees: 210000, rating: 4.8, established: 1959,
    accreditation: "NAAC A++", logo: "🔬",
    courses: ["B.Tech", "M.Tech", "PhD", "M.Sc"],
    facilities: ["Hostel", "Library", "Research Labs", "Sports Complex", "Transport"],
    placements: { avgPackage: 1900000, highestPackage: 22000000, placementRate: 93 },
    cutoffs: [{ exam: "JEE Advanced", rank: "50–250" }],
    examAccepted: ["JEE Advanced", "GATE"],
    contact: { website: "https://www.iitm.ac.in" },
  },
  {
    id: 7, name: "BITS Pilani", location: "Pilani, Rajasthan", type: "Engineering",
    ranking: 5, fees: 500000, rating: 4.6, established: 1964,
    accreditation: "NAAC A", logo: "💡",
    courses: ["B.E.", "M.E.", "MBA", "M.Sc"],
    facilities: ["Hostel", "Library", "Labs", "Sports Complex", "Cafeteria"],
    placements: { avgPackage: 1600000, highestPackage: 18000000, placementRate: 90 },
    cutoffs: [{ exam: "BITSAT", rank: "Top 1000" }],
    examAccepted: ["BITSAT"],
    contact: { website: "https://www.bits-pilani.ac.in" },
  },
];

// ── All colleges list for the "add college" picker ───────────────────────────
const ALL_COLLEGES_MOCK = [
  { id: 1, name: "IIT Bombay", logo: "🏛️" },
  { id: 6, name: "IIT Madras", logo: "🔬" },
  { id: 7, name: "BITS Pilani", logo: "💡" },
  { id: 4, name: "NIT Trichy", logo: "⚙️" },
  { id: 11, name: "VIT Vellore", logo: "⚡" },
  { id: 9, name: "IISc Bangalore", logo: "🔭" },
];

function formatFees(fees) {
  if (fees >= 100000) return `₹${(fees / 100000).toFixed(1)}L / yr`;
  if (fees >= 1000) return `₹${(fees / 1000).toFixed(0)}K / yr`;
  return `₹${fees} / yr`;
}
function formatPkg(pkg) {
  if (pkg >= 10000000) return `₹${(pkg / 10000000).toFixed(1)} Cr`;
  if (pkg >= 100000) return `₹${(pkg / 100000).toFixed(1)} LPA`;
  return `₹${pkg}`;
}

// Determine which college "wins" a numeric field (lower or higher)
function getBest(colleges, key, mode = "lower") {
  const vals = colleges.map((c) => getNestedValue(c, key));
  const valid = vals.filter((v) => v != null && !isNaN(v));
  if (!valid.length) return null;
  return mode === "lower" ? Math.min(...valid) : Math.max(...valid);
}

function getNestedValue(obj, path) {
  return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
}

// ── Row definitions ───────────────────────────────────────────────────────────
const ROW_SECTIONS = [
  {
    title: "General",
    rows: [
      { label: "Type", key: "type", type: "text" },
      { label: "Location", key: "location", type: "text" },
      { label: "Established", key: "established", type: "text" },
      { label: "Accreditation", key: "accreditation", type: "badge" },
      { label: "National Ranking", key: "ranking", type: "rank", best: "lower" },
      { label: "Rating", key: "rating", type: "rating", best: "higher" },
    ],
  },
  {
    title: "Academics",
    rows: [
      { label: "Annual Fees", key: "fees", type: "fees", best: "lower" },
      { label: "Programs Offered", key: "courses", type: "list" },
      { label: "Exams Accepted", key: "examAccepted", type: "list" },
    ],
  },
  {
    title: "Placements",
    rows: [
      { label: "Avg Package", key: "placements.avgPackage", type: "package", best: "higher" },
      { label: "Highest Package", key: "placements.highestPackage", type: "package", best: "higher" },
      { label: "Placement Rate", key: "placements.placementRate", type: "percent", best: "higher" },
    ],
  },
  {
    title: "Campus",
    rows: [
      { label: "Facilities", key: "facilities", type: "list" },
      { label: "Website", key: "contact.website", type: "link" },
    ],
  },
];

function CellValue({ college, row, isBest }) {
  const val = getNestedValue(college, row.key);

  const base = isBest
    ? "text-emerald-400 font-semibold"
    : "text-slate-300";

  if (val == null || val === undefined) {
    return <span className="text-slate-600 text-xs">N/A</span>;
  }

  switch (row.type) {
    case "rank":
      return (
        <div className={`flex items-center gap-1 ${isBest ? "text-emerald-400" : "text-indigo-300"}`}>
          <span className="font-bold text-base">#{val}</span>
          {isBest && <span className="text-[10px] bg-emerald-900/40 border border-emerald-700/40 text-emerald-400 px-1.5 py-0.5 rounded-full">Best</span>}
        </div>
      );
    case "rating":
      return (
        <div className="flex items-center gap-1.5">
          <span className={`font-bold ${isBest ? "text-emerald-400" : "text-amber-400"}`}>{val}</span>
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(s => (
              <svg key={s} className={`w-3 h-3 ${s <= Math.round(val) ? "text-amber-400" : "text-slate-600"}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            ))}
          </div>
          {isBest && <span className="text-[10px] bg-emerald-900/40 border border-emerald-700/40 text-emerald-400 px-1.5 py-0.5 rounded-full">Best</span>}
        </div>
      );
    case "fees":
      return (
        <span className={`font-semibold ${isBest ? "text-emerald-400" : "text-slate-300"}`}>
          {formatFees(val)}
          {isBest && <span className="ml-1.5 text-[10px] bg-emerald-900/40 border border-emerald-700/40 text-emerald-400 px-1.5 py-0.5 rounded-full">Lowest</span>}
        </span>
      );
    case "package":
      return (
        <span className={`font-semibold ${isBest ? "text-emerald-400" : "text-slate-300"}`}>
          {formatPkg(val)}
          {isBest && <span className="ml-1.5 text-[10px] bg-emerald-900/40 border border-emerald-700/40 text-emerald-400 px-1.5 py-0.5 rounded-full">Highest</span>}
        </span>
      );
    case "percent":
      return (
        <div className="space-y-1">
          <span className={`font-semibold text-sm ${isBest ? "text-emerald-400" : "text-slate-300"}`}>{val}%</span>
          <div className="w-full h-1.5 bg-slate-700/60 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${isBest ? "bg-emerald-500" : "bg-indigo-500"}`}
              style={{ width: `${val}%` }}
            />
          </div>
          {isBest && <span className="text-[10px] text-emerald-400">Best</span>}
        </div>
      );
    case "badge":
      return (
        <span className="text-xs px-2 py-0.5 rounded-full bg-violet-900/40 text-violet-300 border border-violet-700/30">
          {val}
        </span>
      );
    case "list":
      return (
        <div className="flex flex-wrap gap-1">
          {(Array.isArray(val) ? val : [val]).slice(0, 4).map((item) => (
            <span key={item} className="text-[11px] px-2 py-0.5 rounded-md bg-slate-700/50 text-slate-300 border border-slate-600/30">
              {item}
            </span>
          ))}
          {val.length > 4 && (
            <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-700/30 text-slate-500">
              +{val.length - 4}
            </span>
          )}
        </div>
      );
    case "link":
      return (
        <a href={val} target="_blank" rel="noopener noreferrer"
          className="text-indigo-400 hover:underline text-xs truncate block max-w-[160px]"
          onClick={e => e.stopPropagation()}
        >
          {val.replace("https://", "")}
        </a>
      );
    default:
      return <span className={`text-sm ${base}`}>{val}</span>;
  }
}

export default function Compare({ initialIds = [], onBack, onViewCollege }) {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPicker, setShowPicker] = useState(false);
  const [allColleges, setAllColleges] = useState([]);
  const [highlight, setHighlight] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        // Fetch each college by ID
        const results = await Promise.all(
          (initialIds.length ? initialIds : [1, 6, 7]).map(async (id) => {
            const res = await fetch(`${API_BASE}/${id}`);
            if (!res.ok) throw new Error();
            return res.json();
          })
        );
        setColleges(results);
        // Fetch all colleges for picker
        const allRes = await fetch(API_BASE);
        if (!allRes.ok) throw new Error();
        setAllColleges(await allRes.json());
      } catch {
        // Fallback to mock
        const ids = initialIds.length ? initialIds : [1, 6, 7];
        setColleges(MOCK_COLLEGES.filter((c) => ids.includes(c.id)));
        setAllColleges(ALL_COLLEGES_MOCK);
      } finally {
        setLoading(false);
      }
    })();
  }, [initialIds]);

  const removeCollege = (id) => setColleges((prev) => prev.filter((c) => c.id !== id));

 const addCollege = async (id) => {
  if (colleges.find((c) => c.id === id) || colleges.length >= 3) return;

  try {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) throw new Error();

    const data = await res.json();   // ✅ await here

    setColleges((prev) => [...prev, data]); // ✅ no await inside
  } catch {
    const mock =
      MOCK_COLLEGES.find((c) => c.id === id) ||
      ALL_COLLEGES_MOCK.find((c) => c.id === id);

    if (mock) {
      setColleges((prev) => [...prev, mock]);
    }
  }

  setShowPicker(false);
};

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="space-y-3 w-full max-w-4xl px-6">
          {[60, 80, 60, 80, 60].map((h, i) => (
            <div key={i} className="rounded-xl bg-slate-800/40 animate-pulse" style={{ height: h }} />
          ))}
        </div>
      </div>
    );
  }

  // Col width helper
 

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* ── HEADER ──────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-white hover:border-indigo-500/50 transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-base font-bold text-white">Compare Colleges</h1>
            <p className="text-xs text-slate-500">{colleges.length} colleges selected</p>
          </div>

          {/* Highlight toggle */}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-slate-400">Highlight Best</span>
            <button
              onClick={() => setHighlight((h) => !h)}
              className={`relative w-10 h-5 rounded-full transition-colors ${highlight ? "bg-indigo-600" : "bg-slate-700"}`}
            >
              <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${highlight ? "left-5" : "left-0.5"}`} />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* ── COLLEGE HEADER CARDS ─────────────────────────────────── */}
        <div className="grid mb-1" style={{ gridTemplateColumns: `180px repeat(${colleges.length}, 1fr)` }}>
          {/* Empty label column */}
          <div />
          {colleges.map((college) => (
            <div key={college.id} className="px-3 pb-4">
              <div className="relative bg-gradient-to-b from-slate-800/80 to-slate-800/40 border border-slate-700/50 rounded-2xl p-4 text-center group hover:border-indigo-500/40 transition-all">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Remove button */}
                {colleges.length > 2 && (
                  <button
                    onClick={() => removeCollege(college.id)}
                    className="absolute top-2 right-2 w-5 h-5 rounded-full bg-slate-700/80 text-slate-400 hover:bg-red-900/60 hover:text-red-400 transition-all text-xs flex items-center justify-center"
                  >✕</button>
                )}

                <div className="w-12 h-12 mx-auto rounded-xl bg-slate-700/60 flex items-center justify-center text-3xl mb-2">
                  {college.logo}
                </div>
                <h3 className="font-semibold text-white text-sm leading-snug mb-0.5">{college.name}</h3>
                <p className="text-xs text-slate-500 mb-2">{college.location}</p>
                <span className="text-xs font-bold text-indigo-400 bg-indigo-900/40 border border-indigo-700/40 px-2 py-0.5 rounded-full">
                  #{college.ranking} India
                </span>

                <button
                  onClick={() => onViewCollege?.(college)}
                  className="mt-3 w-full py-1.5 rounded-lg bg-slate-700/50 hover:bg-indigo-600/40 border border-slate-600/40 hover:border-indigo-500/50 text-xs text-slate-300 hover:text-white transition-all"
                >
                  View Details →
                </button>
              </div>
            </div>
          ))}

          {/* Add college slot */}
          {colleges.length < 3 && (
            <div className="px-3 pb-4">
              <button
                onClick={() => setShowPicker(true)}
                className="w-full h-full min-h-[180px] rounded-2xl border-2 border-dashed border-slate-700/60 hover:border-indigo-500/50 text-slate-500 hover:text-indigo-400 transition-all flex flex-col items-center justify-center gap-2 group"
              >
                <div className="w-10 h-10 rounded-full bg-slate-800/60 group-hover:bg-indigo-900/30 flex items-center justify-center text-xl transition-all">+</div>
                <span className="text-xs font-medium">Add College</span>
              </button>
            </div>
          )}
        </div>

        {/* ── COMPARISON TABLE ─────────────────────────────────────── */}
        <div className="space-y-4">
          {ROW_SECTIONS.map((section) => (
            <div key={section.title} className="bg-slate-800/30 border border-slate-700/40 rounded-2xl overflow-hidden">
              {/* Section header */}
              <div className="px-5 py-3 bg-slate-800/60 border-b border-slate-700/40">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{section.title}</h3>
              </div>

              {section.rows.map((row, rowIdx) => {
                const bestVal = row.best ? getBest(colleges, row.key, row.best) : null;

                return (
                  <div
                    key={row.label}
                    className={`grid items-start ${rowIdx % 2 === 1 ? "bg-slate-800/20" : ""}`}
                    style={{ gridTemplateColumns: `180px repeat(${colleges.length}, 1fr)` }}
                  >
                    {/* Row label */}
                    <div className="px-5 py-4 text-xs font-medium text-slate-500 border-r border-slate-700/30 flex items-start pt-4">
                      {row.label}
                    </div>

                    {/* Values */}
                    {colleges.map((college) => {
                      const val = getNestedValue(college, row.key);
                      const numVal = typeof val === "number" ? val : null;
                      const isBest = highlight && bestVal != null && numVal === bestVal;

                      return (
                        <div
                          key={college.id}
                          className={`px-4 py-4 border-r border-slate-700/20 last:border-0 transition-colors ${
                            isBest ? "bg-emerald-900/10" : ""
                          }`}
                        >
                          <CellValue college={college} row={row} isBest={isBest} />
                        </div>
                      );
                    })}

                    {/* Empty add column placeholder */}
                    {colleges.length < 3 && <div className="px-4 py-4" />}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* ── WINNER SUMMARY ───────────────────────────────────────── */}
        {colleges.length >= 2 && (
          <div className="mt-6 bg-gradient-to-br from-indigo-900/30 to-violet-900/20 border border-indigo-700/30 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <span>🏆</span> Quick Verdict
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "Best Ranking", key: "ranking", best: "lower", emoji: "🥇" },
                { label: "Best Placement", key: "placements.avgPackage", best: "higher", emoji: "💼" },
                { label: "Most Affordable", key: "fees", best: "lower", emoji: "💰" },
              ].map(({ label, key, best, emoji }) => {
                const bestVal = getBest(colleges, key, best);
                const winner = colleges.find((c) => getNestedValue(c, key) === bestVal);
                return (
                  <div key={label} className="flex items-center gap-3 bg-slate-800/40 rounded-xl p-3 border border-slate-700/30">
                    <span className="text-2xl">{emoji}</span>
                    <div>
                      <p className="text-[11px] text-slate-500">{label}</p>
                      <p className="text-sm font-semibold text-white">{winner?.name ?? "—"}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ── COLLEGE PICKER MODAL ─────────────────────────────────────── */}
      {showPicker && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4"
          onClick={() => setShowPicker(false)}
        >
          <div
            className="bg-slate-900 border border-slate-700/60 rounded-2xl p-6 w-full max-w-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white text-sm">Add a College</h3>
              <button onClick={() => setShowPicker(false)} className="text-slate-500 hover:text-white text-lg">✕</button>
            </div>
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {allColleges
                .filter((c) => !colleges.find((x) => x.id === c.id))
                .map((c) => (
                  <button
                    key={c.id}
                    onClick={() => addCollege(c.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-800/60 hover:bg-indigo-900/30 border border-slate-700/40 hover:border-indigo-500/50 transition-all text-left"
                  >
                    <span className="text-xl">{c.logo}</span>
                    <span className="text-sm text-white">{c.name}</span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}