// Mapping summary — colored count badges showing breakdown by mapping type

import type { CourseMapping, MappingType } from '../../types'
import { MAPPING_COLORS } from '../../constants'

interface MappingSummaryProps {
  mappings: CourseMapping[]
}

const TYPES: MappingType[] = ['direct', 'combined', 'new', 'discontinued']

export const MappingSummary = ({ mappings }: MappingSummaryProps) => (
  <div className="grid grid-cols-4 gap-2 mb-4">
    {TYPES.map((type) => {
      const count = mappings.filter((m) => m.mappingType === type).length
      const colors = MAPPING_COLORS[type]
      return (
        <div key={type} className={`rounded-lg border p-2 text-center ${colors.bg} ${colors.border}`}>
          <div className="text-lg font-bold text-gray-800">{count}</div>
          <div className={`text-xs font-medium mt-0.5 px-1 py-0.5 rounded ${colors.badge}`}>
            {colors.label}
          </div>
        </div>
      )
    })}
  </div>
)
