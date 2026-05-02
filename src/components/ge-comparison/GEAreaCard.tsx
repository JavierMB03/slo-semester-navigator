// GE area card — shows one GE area with quarter vs semester comparison

import { Badge } from '../ui/Badge'

import type { GEArea } from '../../types'
import { formatUnits } from '../../utils/formatUnits'

interface GEAreaCardProps {
  area: GEArea
}

export const GEAreaCard = ({ area }: GEAreaCardProps) => {
  const isRemoved = area.isRemoved
  const isNew = area.isNew

  return (
    <div className={`rounded-lg border p-3 ${isRemoved ? 'bg-red-50 border-red-200' : isNew ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200'}`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold text-gray-800 leading-tight">{area.name}</h3>
        {isRemoved && <Badge className="bg-red-100 text-red-700 shrink-0">Removed</Badge>}
        {isNew && <Badge className="bg-blue-100 text-blue-700 shrink-0">New</Badge>}
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        {/* --- Quarter column --- */}
        <div className={isRemoved ? '' : ''}>
          <div className="text-gray-400 uppercase tracking-wide mb-0.5">Quarter</div>
          <div className="font-medium text-gray-700">{formatUnits(area.quarterUnits)}</div>
          <div className="text-gray-500 mt-0.5">{area.quarterDescription}</div>
        </div>

        {/* --- Semester column --- */}
        <div>
          <div className="text-gray-400 uppercase tracking-wide mb-0.5">Semester</div>
          {isRemoved ? (
            <div className="font-medium text-red-500">Removed</div>
          ) : (
            <>
              <div className="font-medium text-gray-700">
                {area.semesterUnits !== null ? formatUnits(area.semesterUnits) : '—'}
              </div>
              <div className="text-gray-500 mt-0.5">{area.semesterDescription}</div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
