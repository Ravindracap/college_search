import { useState, useEffect } from "react";

// ── Replace with your actual API endpoint ────────────────────────────────────
// Expected: GET /api/colleges/:id → { id, name, location, state, type, ranking,
//   fees, rating, courses, logo, image, established, affiliation, accreditation,
//   description, facilities, placements: { avgPackage, highestPackage, topRecruiters },
//   cutoffs: [{ exam, category, rank }], contact: { phone, email, website } }
const API_BASE = "/api/colleges";

// ── Mock detail data (swap out once API is ready) ────────────────────────────
const MOCK_DETAIL = {
  id: 1,
  name: "IIT Bombay",
  location: "Powai, Mumbai",
  state: "Maharashtra",
  type: "Engineering",
  ranking: 1,
  fees: 220000,
  rating: 4.8,
  established: 1958,
  affiliation: "Autonomous (Institute of National Importance)",
  accreditation: "NAAC A++",
  logo: "🏛️",
  description:
    "IIT Bombay is one of India's premier engineering institutions, consistently ranked among the top universities globally. Known for cutting-edge research, world-class faculty, and an vibrant campus culture, it attracts the brightest minds across the country.",
  courses: [
    { name: "B.Tech", duration: "4 years", seats: 880 },
    { name: "M.Tech", duration: "2 years", seats: 650 },
    { name: "MBA", duration: "2 years", seats: 120 },
    { name: "PhD", duration: "3–5 years", seats: 400 },
    { name: "M.Sc", duration: "2 years", seats: 200 },
  ],
  facilities: [
    { icon: "🏠", label: "Hostel" },
    { icon: "📚", label: "Central Library" },
    { icon: "🔬", label: "Research Labs" },
    { icon: "🏥", label: "Medical Centre" },
    { icon: "🏊", label: "Sports Complex" },
    { icon: "🍽️", label: "Mess & Cafeteria" },
    { icon: "💻", label: "Computing Centre" },
    { icon: "🚌", label: "Transport" },
  ],
  placements: {
    avgPackage: 2100000,
    highestPackage: 25000000,
    placementRate: 95,
    topRecruiters: ["Google", "Microsoft", "Goldman Sachs", "McKinsey", "Amazon", "Tower Research"],
  },
  cutoffs: [
    { exam: "JEE Advanced", category: "General", rank: "1–150" },
    { exam: "JEE Advanced", category: "OBC-NCL", rank: "1–80" },
    { exam: "JEE Advanced", category: "SC", rank: "1–40" },
    { exam: "JEE Advanced", category: "ST", rank: "1–20" },
    { exam: "GATE", category: "M.Tech", rank: "Top 500" },
  ],
  contact: {
    phone: "+91-22-2572-2545",
    email: "admissions@iitb.ac.in",
    website: "https://www.iitb.ac.in",
  },
};

function formatFees(fees) {
  if (fees >= 100000) return `₹${(fees / 100000).toFixed(1)}L / year`;
  if (fees >= 1000) return `₹${(fees / 1000).toFixed(0)}K / year`;
  return `₹${fees} / year`;
}

function formatPackage(pkg) {
  if (pkg >= 10000000) return `₹${(pkg / 10000000).toFixed(1)} Cr`;
  if (pkg >= 100000) return `₹${(pkg / 100000).toFixed(1)} LPA`;
  return `₹${pkg}`;
}

function StatPill({ label, value, accent }) {
  const accents = {
    indigo: "bg-indigo-900/40 border-indigo-700/40 text-indigo-300",
    violet: "bg-violet-900/40 border-violet-700/40 text-violet-300",
    emerald: "bg-emerald-900/40 border-emerald-700/40 text-emerald-300",
    amber: "bg-amber-900/40 border-amber-700/40 text-amber-300",
    fuchsia: "bg-fuchsia-900/40 border-fuchsia-700/40 text-fuchsia-300",
  };
  return (
    <div className={`flex flex-col items-center px-5 py-3 rounded-xl border ${accents[accent] || accents.indigo}`}>
      <span className="text-lg font-bold">{value}</span>
      <span className="text-[11px] opacity-70 mt-0.5">{label}</span>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
      <span className="w-1 h-5 rounded-full bg-gradient-to-b from-indigo-400 to-fuchsia-500 inline-block" />
      {children}
    </h2>
  );
}

export default function CollegeDetail({ collegeId, college: propCollege, onBack, onCompare }) {
  const [college, setCollege] = useState(propCollege || null);
  const [loading, setLoading] = useState(!propCollege);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (propCollege) { setCollege(propCollege); setLoading(false); return; }
    if (!collegeId) return;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/${collegeId}`);
        if (!res.ok) throw new Error("API error");
        setCollege(await res.json());
      } catch {
        setCollege(MOCK_DETAIL);
      } finally {
        setLoading(false);
      }
    })();
  }, [collegeId, propCollege]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="space-y-4 w-full max-w-3xl px-6">
          {[120, 60, 200, 160].map((h, i) => (
            <div key={i} className={`h-${h} rounded-2xl bg-slate-800/40 animate-pulse`} style={{ height: h }} />
          ))}
        </div>
      </div>
    );
  }

  if (!college) return null;

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "courses", label: "Courses" },
    { id: "placements", label: "Placements" },
    { id: "cutoffs", label: "Cut-offs" },
    { id: "contact", label: "Contact" },
  ];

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
          <span className="text-sm text-slate-400">
            <span className="text-indigo-400 cursor-pointer hover:underline" onClick={onBack}>Home</span>
            {" / "}
            <span className="text-white">{college.name}</span>
          </span>
          <button
            onClick={() => onCompare?.(college.id)}
            className="ml-auto px-4 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs font-medium transition-colors"
          >
            + Add to Compare
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* ── HERO CARD ────────────────────────────────────────────── */}
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 mb-6">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.12),transparent_60%)] pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />

          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start gap-5">
              {/* Logo */}
              <div className="w-20 h-20 rounded-2xl bg-slate-700/60 flex items-center justify-center text-5xl shadow-xl flex-shrink-0">
                {college.logo}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-900/60 text-indigo-300 border border-indigo-700/40">
                    Rank #{college.ranking}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-violet-900/40 text-violet-300 border border-violet-700/30">
                    {college.type}
                  </span>
                  {college.accreditation && (
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-900/40 text-emerald-300 border border-emerald-700/30">
                      {college.accreditation}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-1">
                  {college.name}
                </h1>
                <p className="text-slate-400 text-sm">
                  📍 {college.location}, {college.state}
                  {college.established && (
                    <span className="ml-3 text-slate-500">• Est. {college.established}</span>
                  )}
                </p>
                {college.affiliation && (
                  <p className="text-slate-500 text-xs mt-1">{college.affiliation}</p>
                )}
              </div>

              {/* Rating */}
              <div className="flex flex-col items-center justify-center w-20 h-20 rounded-2xl bg-amber-900/20 border border-amber-700/30 flex-shrink-0">
                <span className="text-2xl font-bold text-amber-400">{college.rating}</span>
                <span className="text-[10px] text-amber-500 mt-0.5">Rating</span>
                <div className="flex gap-0.5 mt-1">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} className={`w-2.5 h-2.5 ${s <= Math.round(college.rating) ? "text-amber-400" : "text-slate-600"}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-3 mt-6">
              <StatPill label="Annual Fees" value={formatFees(college.fees)} accent="emerald" />
              <StatPill label="Ranking" value={`#${college.ranking} India`} accent="indigo" />
              {college.placements?.placementRate && (
                <StatPill label="Placement Rate" value={`${college.placements.placementRate}%`} accent="violet" />
              )}
              {college.placements?.avgPackage && (
                <StatPill label="Avg Package" value={formatPackage(college.placements.avgPackage)} accent="amber" />
              )}
              {college.courses?.length && (
                <StatPill label="Programs" value={college.courses.length} accent="fuchsia" />
              )}
            </div>
          </div>
        </div>

        {/* ── TABS ─────────────────────────────────────────────────── */}
        <div className="flex gap-1 mb-6 bg-slate-800/40 border border-slate-700/40 rounded-xl p-1 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex-1 min-w-max px-4 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                activeTab === t.id
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ── TAB CONTENT ──────────────────────────────────────────── */}

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6">
              <SectionTitle>About</SectionTitle>
              <p className="text-slate-300 text-sm leading-relaxed">{college.description}</p>
            </div>

            {college.facilities?.length > 0 && (
              <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6">
                <SectionTitle>Campus Facilities</SectionTitle>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {college.facilities.map((f) => (
                    <div key={f.label} className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <span className="text-xl">{f.icon}</span>
                      <span className="text-xs text-slate-300">{f.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* COURSES */}
        {activeTab === "courses" && (
          <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl overflow-hidden">
            <SectionTitle><span className="px-6 pt-6 block">Available Programs</span></SectionTitle>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700/50">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Program</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Duration</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Seats</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Fees/Year</th>
                  </tr>
                </thead>
                <tbody>
                  {college.courses.map((c, i) => (
                    <tr key={i} className="border-b border-slate-700/30 last:border-0 hover:bg-slate-700/20 transition-colors">
                      <td className="px-6 py-4 font-medium text-white">{c.name}</td>
                      <td className="px-6 py-4 text-slate-400">{c.duration}</td>
                      <td className="px-6 py-4 text-slate-400">{c.seats ?? "—"}</td>
                      <td className="px-6 py-4 text-emerald-400 font-medium">{formatFees(college.fees)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PLACEMENTS */}
        {activeTab === "placements" && college.placements && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "Average Package", value: formatPackage(college.placements.avgPackage), color: "text-amber-400", bg: "bg-amber-900/20 border-amber-700/30" },
                { label: "Highest Package", value: formatPackage(college.placements.highestPackage), color: "text-emerald-400", bg: "bg-emerald-900/20 border-emerald-700/30" },
                { label: "Placement Rate", value: `${college.placements.placementRate}%`, color: "text-indigo-400", bg: "bg-indigo-900/20 border-indigo-700/30" },
              ].map((s) => (
                <div key={s.label} className={`rounded-2xl border p-5 text-center ${s.bg}`}>
                  <p className={`text-2xl font-extrabold ${s.color}`}>{s.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6">
              <SectionTitle>Top Recruiters</SectionTitle>
              <div className="flex flex-wrap gap-2">
                {college.placements.topRecruiters.map((r) => (
                  <span key={r} className="px-3.5 py-1.5 rounded-full bg-slate-700/60 border border-slate-600/40 text-slate-300 text-xs font-medium">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CUT-OFFS */}
        {activeTab === "cutoffs" && college.cutoffs && (
          <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl overflow-hidden">
            <div className="px-6 pt-6 pb-0">
              <SectionTitle>Admission Cut-offs</SectionTitle>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700/50">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Exam</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Rank / Score</th>
                  </tr>
                </thead>
                <tbody>
                  {college.cutoffs.map((c, i) => (
                    <tr key={i} className="border-b border-slate-700/30 last:border-0 hover:bg-slate-700/20 transition-colors">
                      <td className="px-6 py-4 font-medium text-indigo-300">{c.exam}</td>
                      <td className="px-6 py-4 text-slate-300">{c.category}</td>
                      <td className="px-6 py-4 text-emerald-400 font-semibold">{c.rank}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CONTACT */}
        {activeTab === "contact" && college.contact && (
          <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 space-y-4">
            <SectionTitle>Contact & Links</SectionTitle>
            {[
              { icon: "📞", label: "Phone", value: college.contact.phone },
              { icon: "✉️", label: "Email", value: college.contact.email },
              { icon: "🌐", label: "Website", value: college.contact.website, link: true },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl bg-slate-700/30 border border-slate-600/30">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-xs text-slate-500">{item.label}</p>
                  {item.link ? (
                    <a href={item.value} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline text-sm">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white text-sm">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}