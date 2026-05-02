// Pure function to filter course mappings by search term and mapping type

import type { CourseMapping, MappingType } from '../types'

export const filterCourses = (
  courses: CourseMapping[],
  searchTerm: string,
  activeFilter: MappingType | 'all'
): CourseMapping[] => {
  const lower = searchTerm.toLowerCase()
  return courses.filter((c) => {
    const matchesFilter = activeFilter === 'all' || c.mappingType === activeFilter
    if (!matchesFilter) return false
    if (!lower) return true
    return (
      c.semesterCourse?.code.toLowerCase().includes(lower) ||
      c.semesterCourse?.name.toLowerCase().includes(lower) ||
      c.quarterCourses.some(
        (qc) =>
          qc.code.toLowerCase().includes(lower) ||
          qc.name.toLowerCase().includes(lower)
      )
    )
  })
}
