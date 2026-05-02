// Course mapper — main view for browsing quarter→semester course equivalencies

import { useState } from 'react'

import { MajorSelector } from './MajorSelector'
import { FilterBar } from './FilterBar'
import { CourseCard } from './CourseCard'
import { MappingSummary } from './MappingSummary'
import { SearchInput } from '../ui/SearchInput'

import { useFilter } from '../../hooks/useFilter'

import type { CourseMapping } from '../../types'
import majors from '../../data/majors.json'
import csMappings from '../../data/csMappings.json'

// Only CS has real data; others show a placeholder
const getMappings = (majorId: string): CourseMapping[] =>
  majorId === 'cs' ? (csMappings as CourseMapping[]) : []

export const CourseMapper = () => {
  const [selectedMajor, setSelectedMajor] = useState('cs')

  const mappings = getMappings(selectedMajor)
  const { filtered, searchTerm, setSearchTerm, activeFilter, setActiveFilter } = useFilter(mappings)

  return (
    <div className="p-4 max-w-2xl mx-auto">
      {/* --- Major selector --- */}
      <div className="mb-4">
        <MajorSelector majors={majors} selectedId={selectedMajor} onChange={setSelectedMajor} />
      </div>

      {/* --- Search and filter --- */}
      <div className="mb-3">
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by course code or name..."
        />
      </div>
      <div className="mb-4">
        <FilterBar activeFilter={activeFilter} onChange={setActiveFilter} />
      </div>

      {/* --- Summary counts --- */}
      {selectedMajor === 'cs' && <MappingSummary mappings={mappings} />}

      {/* --- Results --- */}
      {selectedMajor !== 'cs' ? (
        <div className="text-center py-10 text-gray-400 text-sm">
          <p className="text-2xl mb-2">🚧</p>
          <p>Mappings for this major are coming soon.</p>
          <p className="mt-1">CS mappings are available as a demo.</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-10 text-gray-400 text-sm">No courses match your search.</div>
      ) : (
        <div className="grid gap-3">
          {filtered.map((m) => (
            <CourseCard key={m.id} mapping={m} />
          ))}
        </div>
      )}

      {/* --- Result count --- */}
      {selectedMajor === 'cs' && filtered.length > 0 && (
        <p className="text-xs text-gray-400 mt-3 text-right">
          Showing {filtered.length} of {mappings.length} mappings
        </p>
      )}
    </div>
  )
}
