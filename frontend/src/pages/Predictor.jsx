import { useState } from "react";

// ── Replace with your actual API endpoint ────────────────────────────────────
// Expected: GET /api/predict?exam=JEE_Advanced&rank=500&category=General
// Returns: [{ id, name, logo, location, type, ranking, fees, rating,
//             courses, chance: "High"|"Medium"|"Low", cutoffRank }]
const PREDICT_API = "/api/predict";

// ── Mock prediction logic (replace with real API call) ───────────────────────
const MOCK_COLLEGES = [
  { id: 1,  name: "IIT Bombay",        logo: "🏛️", location: "Mumbai, MH",        type: "Engineering", ranking: 1,  fees: 220000, rating: 4.8, courses: ["B.Tech", "M.Tech"], cutoffRank: 150  },
  { id: 6,  name: "IIT Madras",        logo: "🔬", location: "Chennai, TN",        type: "Engineering", ranking: 2,  fees: 210000, rating: 4.8, courses: ["B.Tech", "M.Tech"], cutoffRank: 250  },
  { id: 3,  name: "IIT Delhi",         logo: "🏙️", location: "New Delhi, DL",      type: "Engineering", ranking: 3,  fees: 215000, rating: 4.7, courses: ["B.Tech", "M.Tech"], cutoffRank: 200  },
  { id: 4,  name: "IIT Kharagpur",     logo: "🔩", location: "Kharagpur, WB",      type: "Engineering", ranking: 4,  fees: 200000, rating: 4.6, courses: ["B.Tech", "M.Tech"], cutoffRank: 400  },
  { id: 7,  name: "BITS Pilani",       logo: "💡", location: "Pilani, RJ",         type: "Engineering", ranking: 5,  fees: 500000, rating: 4.6, courses: ["B.E.", "M.E."],     cutoffRank: 800  },
  { id: 5,  name: "NIT Trichy",        logo: "⚙️", location: "Tiruchirappalli, TN",type: "Engineering", ranking: 8,  fees: 150000, rating: 4.5, courses: ["B.Tech", "M.Tech"], cutoffRank: 1200 },
  { id: 8,  name: "NIT Warangal",      logo: "🔧", location: "Warangal, TS",       type: "Engineering", ranking: 9,  fees: 145000, rating: 4.4, courses: ["B.Tech", "M.Tech"], cutoffRank: 1800 },
  { id: 10, name: "VIT Vellore",       logo: "⚡", location: "Vellore, TN",        type: "Engineering", ranking: 15, fees: 370000, rating: 4.3, courses: ["B.Tech", "M.Tech"], cutoffRank: 3500 },
  { id: 11, name: "Manipal University",logo: "🏫", location: "Manipal, KA",        type: "Engineering", ranking: 20, fees: 800000, rating: 4.2, courses: ["B.Tech", "MBA"],     cutoffRank: 8000 },
  { id: 12, name: "SRM Chennai",       logo: "🎓", location: "Chennai, TN",        type: "Engineering", ranking: 25, fees: 420000, rating: 4.0, courses: ["B.Tech", "M.Tech"], cutoffRank: 20000},
];

const MOCK_MEDICAL = [
  { id: 20, name: "AIIMS Delhi",       logo: "🏥", location: "New Delhi, DL",   type: "Medical", ranking: 1,  fees: 1500,   rating: 4.9, courses: ["MBBS", "MD"],   cutoffRank: 50   },
  { id: 21, name: "JIPMER Puducherry", logo: "💊", location: "Puducherry",      type: "Medical", ranking: 2,  fees: 5000,   rating: 4.7, courses: ["MBBS", "MD"],   cutoffRank: 200  },
  { id: 22, name: "Maulana Azad",      logo: "🩺", location: "New Delhi, DL",   type: "Medical", ranking: 3,  fees: 12000,  rating: 4.6, courses: ["MBBS"],         cutoffRank: 500  },
  { id: 23, name: "Grant Medical",     logo: "🏨", location: "Mumbai, MH",      type: "Medical", ranking: 10, fees: 35000,  rating: 4.4, courses: ["MBBS", "MD"],   cutoffRank: 2000 },
  { id: 24, name: "Kasturba Medical",  logo: "🌡️", location: "Manipal, KA",     type: "Medical", ranking: 15, fees: 1200000,rating: 4.3, courses: ["MBBS"],         cutoffRank: 5000 },
];

const MOCK_MANAGEMENT = [
  { id: 30, name: "IIM Ahmedabad",  logo: "📊", location: "Ahmedabad, GJ", type: "Management", ranking: 1,  fees: 2300000, rating: 4.7, courses: ["MBA", "PGP"],   cutoffRank: 99  },
  { id: 31, name: "IIM Bangalore",  logo: "💼", location: "Bengaluru, KA", type: "Management", ranking: 2,  fees: 2400000, rating: 4.7, courses: ["MBA", "PGPM"],  cutoffRank: 98  },
  { id: 32, name: "IIM Calcutta",   logo: "🏦", location: "Kolkata, WB",   type: "Management", ranking: 3,  fees: 2500000, rating: 4.6, courses: ["MBA"],          cutoffRank: 97  },
  { id: 33, name: "XLRI Jamshedpur",logo: "📈", location: "Jamshedpur, JH",type: "Management", ranking: 5,  fees: 2100000, rating: 4.5, courses: ["PGDM", "MBA"],  cutoffRank: 95  },
  { id: 34, name: "MDI Gurgaon",    logo: "🏢", location: "Gurgaon, HR",   type: "Management", ranking: 8,  fees: 1900000, rating: 4.3, courses: ["PGPM"],         cutoffRank: 90  },
];

// ── Exam configs ─────────────────────────────────────────────────────────────
const EXAMS = [
  {
    id: "JEE_Advanced",
    label: "JEE Advanced",
    icon: "⚙️",
    subtitle: "IITs & Top Engineering",
    rankLabel: "JEE Advanced Rank",
    rankMin: 1, rankMax: 10000,
    placeholder: "e.g. 500",
    colleges: MOCK_COLLEGES.filter(c => c.cutoffRank <= 5000),
  },
  {
    id: "JEE_Mains",
    label: "JEE Mains",
    icon: "🔬",
    subtitle: "NITs, IIITs & GFTIs",
    rankLabel: "JEE Mains Percentile",
    rankMin: 1, rankMax: 100,
    placeholder: "e.g. 95.5",
    percentile: true,
    colleges: MOCK_COLLEGES,
  },
  {
    id: "NEET",
    label: "NEET",
    icon: "🏥",
    subtitle: "Medical Colleges",
    rankLabel: "NEET Rank",
    rankMin: 1, rankMax: 100000,
    placeholder: "e.g. 1200",
    colleges: MOCK_MEDICAL,
  },
  {
    id: "CAT",
    label: "CAT",
    icon: "📊",
    subtitle: "IIMs & B-Schools",
    rankLabel: "CAT Percentile",
    rankMin: 1, rankMax: 100,
    placeholder: "e.g. 98.5",
    percentile: true,
    colleges: MOCK_MANAGEMENT,
  },
  {
    id: "GATE",
    label: "GATE",
    icon: "🎓",
    subtitle: "M.Tech Admissions",
    rankLabel: "GATE Rank",
    rankMin: 1, rankMax: 50000,
    placeholder: "e.g. 300",
    colleges: MOCK_COLLEGES,
  },
  {
    id: "BITSAT",
    label: "BITSAT",
    icon: "💡",
    subtitle: "BITS Campuses",
    rankLabel: "BITSAT Score",
    rankMin: 1, rankMax: 450,
    placeholder: "e.g. 340",
    score: true,
    colleges: MOCK_COLLEGES.filter(c => ["BITS Pilani", "VIT Vellore"].includes(c.name)),
  },
];

const CATEGORIES = ["General", "OBC-NCL", "SC", "ST", "EWS"];
const CATEGORY_BOOST = { "General": 1, "OBC-NCL": 1.3, "SC": 2.0, "ST": 2.5, "EWS": 1.2 };

const CHANCE_CONFIG = {
  High:   { color: "text-emerald-400", bg: "bg-emerald-900/30 border-emerald-700/40", bar: "bg-emerald-500", pct: 85, label: "High Chance" },
  Medium: { color: "text-amber-400",   bg: "bg-amber-900/30 border-amber-700/40",     bar: "bg-amber-500",   pct: 50, label: "Moderate Chance" },
  Low:    { color: "text-red-400",     bg: "bg-red-900/30 border-red-700/40",          bar: "bg-red-500",     pct: 20, label: "Low Chance" },
};

function formatFees(fees) {
  if (fees >= 100000) return `₹${(fees / 100000).toFixed(1)}L/yr`;
  if (fees >= 1000)   return `₹${(fees / 1000).toFixed(0)}K/yr`;
  return `₹${fees}/yr`;
}

// ── Prediction engine ─────────────────────────────────────────────────────────
function predictChance(college, rank, exam, category) {
  const boost = CATEGORY_BOOST[category] || 1;
  const effectiveRank = exam.percentile
    ? (100 - rank) * 100          // convert percentile → approximate rank
    : exam.score
    ? (450 - rank) * 10           // convert score → approximate rank
    : rank;
  const adjustedCutoff = college.cutoffRank * boost;

  if (effectiveRank <= adjustedCutoff * 0.7)  return "High";
  if (effectiveRank <= adjustedCutoff * 1.1)  return "Medium";
  return "Low";
}

function ResultCard({ college, chance, onView, onCompare }) {
  const cfg = CHANCE_CONFIG[chance];
  return (
    <div className={`group relative rounded-2xl border ${cfg.bg} overflow-hidden hover:scale-[1.01] transition-all duration-200`}>
      <div className={`h-0.5 w-full ${cfg.bar}`} />
      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800/60 flex items-center justify-center text-2xl flex-shrink-0">
              {college.logo}
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm leading-snug">{college.name}</h3>
              <p className="text-xs text-slate-400">{college.location}</p>
            </div>
          </div>
          <div className={`flex flex-col items-end gap-1`}>
            <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.color}`}>
              {cfg.label}
            </span>
            <span className="text-[10px] text-slate-500">#{college.ranking} India</span>
          </div>
        </div>

        {/* Chance bar */}
        <div className="mb-3">
          <div className="flex justify-between text-[10px] text-slate-500 mb-1">
            <span>Admission Probability</span>
            <span className={cfg.color}>{cfg.pct}%+</span>
          </div>
          <div className="h-1.5 bg-slate-700/60 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${cfg.bar} transition-all`} style={{ width: `${cfg.pct}%` }} />
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-700/50 text-slate-300 border border-slate-600/30">
            {college.type}
          </span>
          <span className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-900/30 text-emerald-400 border border-emerald-700/30">
            {formatFees(college.fees)}
          </span>
          {college.courses.slice(0, 2).map(c => (
            <span key={c} className="text-[11px] px-2 py-0.5 rounded-md bg-slate-700/40 text-slate-400 border border-slate-600/20">{c}</span>
          ))}
        </div>

        <div className="flex gap-2 pt-3 border-t border-slate-700/30">
          <button
            onClick={() => onView?.(college)}
            className="flex-1 text-xs py-1.5 rounded-lg bg-slate-700/50 hover:bg-indigo-600/40 border border-slate-600/40 hover:border-indigo-500/50 text-slate-300 hover:text-white transition-all"
          >
            View Details
          </button>
          <button
            onClick={() => onCompare?.(college.id)}
            className="px-3 py-1.5 rounded-lg text-xs border border-slate-600/40 hover:border-fuchsia-500/50 text-slate-400 hover:text-fuchsia-300 transition-all"
          >
            + Compare
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Predictor({ onBack, onViewCollege, onOpenCompare }) {
  const [selectedExam, setSelectedExam] = useState(null);
  const [rank, setRank] = useState("");
  const [category, setCategory] = useState("General");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filterChance, setFilterChance] = useState("All");
  const [compareList, setCompareList] = useState([]);

  const exam = EXAMS.find(e => e.id === selectedExam);

  const handlePredict = async () => {
    if (!selectedExam) { setError("Please select an exam."); return; }
    const val = parseFloat(rank);
    if (!rank || isNaN(val)) { setError("Please enter a valid rank or score."); return; }
    if (exam && (val < exam.rankMin || val > exam.rankMax)) {
      setError(`Please enter a value between ${exam.rankMin} and ${exam.rankMax}.`);
      return;
    }
    setError("");
    setLoading(true);
    setResults(null);

    try {
      const res = await fetch(`${PREDICT_API}?exam=${selectedExam}&rank=${val}&category=${category}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setResults(data);
    } catch {
      // Mock prediction
      await new Promise(r => setTimeout(r, 900));
      const predictions = (exam?.colleges || []).map(college => ({
        ...college,
        chance: predictChance(college, val, exam, category),
      }));
      // Sort: High → Medium → Low → by ranking
      const order = { High: 0, Medium: 1, Low: 2 };
      predictions.sort((a, b) => order[a.chance] - order[b.chance] || a.ranking - b.ranking);
      setResults(predictions);
    }
    setLoading(false);
  };

  const toggleCompare = (id) => {
    setCompareList(prev => prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 3 ? [...prev, id] : prev);
  };

  const filtered = results
    ? filterChance === "All" ? results : results.filter(r => r.chance === filterChance)
    : [];

  const counts = results ? {
    High:   results.filter(r => r.chance === "High").length,
    Medium: results.filter(r => r.chance === "Medium").length,
    Low:    results.filter(r => r.chance === "Low").length,
  } : null;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* ── HEADER ──────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-white hover:border-indigo-500/50 transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-base font-bold text-white">Admission Predictor</h1>
            <p className="text-xs text-slate-500">Enter your exam score to find matching colleges</p>
          </div>
          {compareList.length > 0 && (
            <button
              onClick={() => onOpenCompare?.(compareList)}
              className="ml-auto px-4 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs font-medium transition-colors"
            >
              Compare ({compareList.length})
            </button>
          )}
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* ── INPUT PANEL ─────────────────────────────────────────── */}
        <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 mb-8">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.07),transparent_60%)] pointer-events-none rounded-2xl" />

          <h2 className="text-sm font-semibold text-white mb-5 flex items-center gap-2">
            <span className="w-1 h-5 rounded-full bg-gradient-to-b from-indigo-400 to-fuchsia-500 inline-block" />
            Step 1 — Select Your Exam
          </h2>

          {/* Exam cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            {EXAMS.map(e => (
              <button
                key={e.id}
                onClick={() => { setSelectedExam(e.id); setResults(null); setError(""); }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${
                  selectedExam === e.id
                    ? "bg-indigo-600/20 border-indigo-500/60 text-white"
                    : "bg-slate-800/60 border-slate-700/40 text-slate-400 hover:border-indigo-500/30 hover:text-white"
                }`}
              >
                <span className="text-2xl">{e.icon}</span>
                <div>
                  <p className="text-xs font-semibold">{e.label}</p>
                  <p className="text-[10px] opacity-60 leading-tight">{e.subtitle}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Rank + Category inputs */}
          <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-5 rounded-full bg-gradient-to-b from-indigo-400 to-fuchsia-500 inline-block" />
            Step 2 — Enter Your Score & Category
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="flex-1">
              <label className="block text-xs text-slate-400 mb-1.5">
                {exam?.rankLabel || "Rank / Percentile / Score"}
              </label>
              <input
                type="number"
                value={rank}
                onChange={e => { setRank(e.target.value); setError(""); }}
                placeholder={exam?.placeholder || "Enter your rank"}
                disabled={!selectedExam}
                className="w-full px-4 py-3 rounded-xl bg-slate-800/70 border border-slate-700/60 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm disabled:opacity-40 disabled:cursor-not-allowed"
              />
              {exam && (
                <p className="text-[11px] text-slate-600 mt-1">
                  Range: {exam.rankMin} – {exam.rankMax}
                </p>
              )}
            </div>

            <div className="sm:w-48">
              <label className="block text-xs text-slate-400 mb-1.5">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-800/70 border border-slate-700/60 text-slate-300 focus:outline-none focus:border-indigo-500 transition-all text-sm"
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-400 mb-3 flex items-center gap-1.5">
              <span>⚠️</span>{error}
            </p>
          )}

          <button
            onClick={handlePredict}
            disabled={loading || !selectedExam || !rank}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-indigo-900/30"
          >
            {loading ? (
              <span className="flex items-center gap-2 justify-center">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Predicting…
              </span>
            ) : "🎯 Predict My Colleges"}
          </button>
        </div>

        {/* ── RESULTS ─────────────────────────────────────────────── */}
        {results && (
          <div>
            {/* Summary bar */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="flex-1">
                <h2 className="text-base font-bold text-white">
                  {results.length} Colleges Found
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Based on {exam?.label} {exam?.percentile ? "percentile" : exam?.score ? "score" : "rank"} {rank}
                  {" "}· {category} category
                </p>
              </div>

              {/* Chance filter pills */}
              <div className="flex gap-2 flex-wrap">
                {[
                  { val: "All", label: `All (${results.length})`, color: "border-slate-600 text-slate-400" },
                  { val: "High", label: `✅ High (${counts.High})`, color: "border-emerald-700/50 text-emerald-400" },
                  { val: "Medium", label: `⚡ Medium (${counts.Medium})`, color: "border-amber-700/50 text-amber-400" },
                  { val: "Low", label: `⚠️ Low (${counts.Low})`, color: "border-red-700/50 text-red-400" },
                ].map(f => (
                  <button
                    key={f.val}
                    onClick={() => setFilterChance(f.val)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      filterChance === f.val
                        ? `${f.color} bg-slate-800/60`
                        : "border-slate-700/40 text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chance summary cards */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { label: "High Chance", key: "High", emoji: "✅", color: "text-emerald-400", bg: "bg-emerald-900/20 border-emerald-700/30" },
                { label: "Moderate Chance", key: "Medium", emoji: "⚡", color: "text-amber-400", bg: "bg-amber-900/20 border-amber-700/30" },
                { label: "Low Chance", key: "Low", emoji: "⚠️", color: "text-red-400", bg: "bg-red-900/20 border-red-700/30" },
              ].map(s => (
                <div key={s.key} className={`rounded-xl border ${s.bg} p-3 text-center cursor-pointer hover:opacity-90`} onClick={() => setFilterChance(s.key)}>
                  <p className="text-2xl mb-0.5">{s.emoji}</p>
                  <p className={`text-xl font-extrabold ${s.color}`}>{counts[s.key]}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Results grid */}
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-slate-500">
                <p className="text-4xl mb-3">🔍</p>
                <p className="text-sm">No colleges in this category.</p>
                <button onClick={() => setFilterChance("All")} className="mt-3 text-xs text-indigo-400 hover:underline">Show all results</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map(college => (
                  <ResultCard
                    key={college.id}
                    college={college}
                    chance={college.chance}
                    onView={onViewCollege}
                    onCompare={toggleCompare}
                  />
                ))}
              </div>
            )}

            {/* Reset */}
            <div className="text-center mt-8">
              <button
                onClick={() => { setResults(null); setRank(""); setSelectedExam(null); setFilterChance("All"); }}
                className="px-6 py-2.5 rounded-xl border border-slate-700/50 text-slate-400 hover:text-white hover:border-indigo-500/50 text-xs transition-all"
              >
                ↺ Start Over
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}