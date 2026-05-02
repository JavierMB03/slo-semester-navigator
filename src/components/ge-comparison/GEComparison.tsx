// GE comparison — side-by-side view of quarter GE vs semester GE 2026

import { GEAreaCard } from './GEAreaCard'

import type { GEArea } from '../../types'
import { OFFICIAL_LINKS } from '../../constants'
import geAreas from '../../data/geAreas.json'

const areas = geAreas as GEArea[]

const totalQuarterUnits = areas.reduce((sum, a) => sum + a.quarterUnits, 0)
const totalSemesterUnits = areas.reduce((sum, a) => sum + (a.semesterUnits ?? 0), 0)

export const GEComparison = () => (
  <div className="p-4 max-w-2xl mx-auto">
    {/* --- Summary banner --- */}
    <div className="grid grid-cols-2 gap-3 mb-5">
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-center">
        <div className="text-2xl font-bold text-amber-700">{totalQuarterUnits}</div>
        <div className="text-xs text-amber-600 font-medium">Quarter GE Units</div>
      </div>
      <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
        <div className="text-2xl font-bold text-green-700">{totalSemesterUnits}</div>
        <div className="text-xs text-green-600 font-medium">Semester GE Units</div>
      </div>
    </div>

    {/* --- Info note --- */}
    <p className="text-xs text-gray-500 mb-4">
      GE 2026 reduces total units from {totalQuarterUnits} to {totalSemesterUnits}, removing some areas
      and adding new requirements. Always verify with{' '}
      <a href={OFFICIAL_LINKS.ge2026} target="_blank" rel="noopener noreferrer" className="text-[#1E4D2B] hover:underline">
        official GE 2026 requirements
      </a>.
    </p>

    {/* --- GE area cards --- */}
    <div className="grid gap-3">
      {areas.map((area) => (
        <GEAreaCard key={area.id} area={area} />
      ))}
    </div>
  </div>
)
