// Hook for filtering course mappings by search term and type

import { useState, useMemo } from 'react'

import type { CourseMapping, MappingType } from '../types'
import { filterCourses } from '../utils/filterCourses'

export const useFilter = (courses: CourseMapping[]) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState<MappingType | 'all'>('all')

  const filtered = useMemo(
    () => filterCourses(courses, searchTerm, activeFilter),
    [courses, searchTerm, activeFilter]
  )

  return { filtered, searchTerm, setSearchTerm, activeFilter, setActiveFilter }
}
