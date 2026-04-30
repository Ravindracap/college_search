// components/CollegeCard.jsx

function formatFees(fees) {
  if (fees >= 100000) return `₹${(fees / 100000).toFixed(1)}L/yr`;
  if (fees >= 1000) return `₹${(fees / 1000).toFixed(0)}K/yr`;
  return `₹${fees}/yr`;
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? "text-amber-400" : "text-slate-600"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-slate-400 ml-1">{rating}</span>
    </div>
  );
}

export default function CollegeCard({ college, onSelect, onCompare, compareList }) {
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
              <p className="text-xs text-slate-400 mt-0.5">
                {college.location}, {college.state}
              </p>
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
          <span className="text-xs font-semibold text-emerald-400">
            {formatFees(college.fees)}
          </span>
        </div>

        {/* Courses */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {college.courses.slice(0, 3).map((c) => (
            <span
              key={c}
              className="text-[10px] px-2 py-0.5 rounded-md bg-slate-700/60 text-slate-300 border border-slate-600/40"
            >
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