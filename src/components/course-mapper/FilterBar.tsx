// Filter bar for filtering course mappings by type (direct, combined, new, discontinued)

import type { MappingType } from '../../types'
import { MAPPING_COLORS } from '../../constants'

interface FilterBarProps {
  activeFilter: MappingType | 'all'
  onChange: (filter: MappingType | 'all') => void
}

const FILTERS: Array<{ id: MappingType | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'direct', label: MAPPING_COLORS.direct.label },
  { id: 'combined', label: MAPPING_COLORS.combined.label },
  { id: 'new', label: MAPPING_COLORS.new.label },
  { id: 'discontinued', label: MAPPING_COLORS.discontinued.label },
]

export const FilterBar = ({ activeFilter, onChange }: FilterBarProps) => (
  <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by mapping type">
    {FILTERS.map(({ id, label }) => (
      <button
        key={id}
        onClick={() => onChange(id)}
        className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
          activeFilter === id
            ? 'bg-[#1E4D2B] text-white border-[#1E4D2B]'
            : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
        }`}
        aria-pressed={activeFilter === id}
      >
        {label}
      </button>
    ))}
  </div>
)
