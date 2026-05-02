// Course mapping card — displays one quarter→semester mapping with color coding

import { Badge } from '../ui/Badge'

import type { CourseMapping } from '../../types'
import { MAPPING_COLORS } from '../../constants'
import { formatUnits } from '../../utils/formatUnits'

interface CourseCardProps {
  mapping: CourseMapping
}

export const CourseCard = ({ mapping }: CourseCardProps) => {
  const colors = MAPPING_COLORS[mapping.mappingType]

  return (
    <div className={`rounded-lg border-l-4 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${colors.bg} ${colors.border}`}>
      {/* --- Header row --- */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <Badge className={colors.badge}>{colors.label}</Badge>
      </div>

      {/* --- Quarter courses --- */}
      {mapping.quarterCourses.length > 0 ? (
        <div className="mb-2">
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Quarter</div>
          {mapping.quarterCourses.map((qc) => (
            <div key={qc.code} className="text-sm">
              <span className="font-semibold">{qc.code}</span>{' '}
              <span className="text-gray-700">{qc.name}</span>{' '}
              <span className="text-gray-400 text-xs">({formatUnits(qc.units)})</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="mb-2 text-xs text-gray-400 italic">No quarter equivalent</div>
      )}

      {/* --- Arrow --- */}
      <div className="text-gray-400 text-sm my-1">↓</div>

      {/* --- Semester course --- */}
      {mapping.semesterCourse ? (
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Semester</div>
          <div className="text-sm">
            <span className="font-semibold">{mapping.semesterCourse.code}</span>{' '}
            <span className="text-gray-700">{mapping.semesterCourse.name}</span>{' '}
            <span className="text-gray-400 text-xs">({formatUnits(mapping.semesterCourse.units)})</span>
          </div>
        </div>
      ) : (
        <div className="text-xs text-red-500 italic">Discontinued — no semester equivalent</div>
      )}

      {/* --- Notes --- */}
      {mapping.notes && (
        <p className="mt-2 text-xs text-gray-500 italic">{mapping.notes}</p>
      )}
    </div>
  )
}
