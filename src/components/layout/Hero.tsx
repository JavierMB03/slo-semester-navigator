// Hero banner — gradient background with pulsing Fall 2026 indicator

export const Hero = () => (
  <div className="bg-gradient-to-br from-[#1E4D2B] via-[#1a4226] to-[#0f2518] text-white px-4 py-7 text-center">
    <h1 className="text-2xl font-bold mb-2 tracking-tight">Quarter → Semester Conversion</h1>
    <p className="text-sm text-green-100 max-w-md mx-auto mb-3">
      Find your course equivalencies, compare GE requirements, and decide which catalog to follow.
    </p>
    <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs font-medium text-green-100">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8B560] opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C8B560]" />
      </span>
      Fall 2026 transition upcoming
    </div>
  </div>
)
