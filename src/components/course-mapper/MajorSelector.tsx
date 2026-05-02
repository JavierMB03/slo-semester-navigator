// Major selector dropdown for choosing which major's course mappings to view

import type { Major } from '../../types'

interface MajorSelectorProps {
  majors: Major[]
  selectedId: string
  onChange: (id: string) => void
}

export const MajorSelector = ({ majors, selectedId, onChange }: MajorSelectorProps) => (
  <div>
    <label htmlFor="major-select" className="block text-sm font-medium text-gray-700 mb-1">
      Select Your Major
    </label>
    <select
      id="major-select"
      value={selectedId}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E4D2B]"
    >
      {majors.map((m) => (
        <option key={m.id} value={m.id}>
          {m.name} — {m.college}
        </option>
      ))}
    </select>
  </div>
)
