// Site header with Cal Poly branding and navigation link

import { OFFICIAL_LINKS } from '../../constants'

export const Header = () => (
  <header className="bg-[#1E4D2B] text-white px-4 py-3 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-[#C8B560] flex items-center justify-center font-bold text-[#1E4D2B] text-sm">
        CP
      </div>
      <div>
        <div className="font-bold text-sm leading-tight">SLO Semester Navigator</div>
        <div className="text-xs text-green-200 leading-tight">Cal Poly San Luis Obispo</div>
      </div>
    </div>
    <a
      href={OFFICIAL_LINKS.semesterConversion}
      target="_blank"
      rel="noopener noreferrer"
      className="text-xs text-[#C8B560] hover:underline hidden sm:block"
    >
      Official Info ↗
    </a>
  </header>
)
