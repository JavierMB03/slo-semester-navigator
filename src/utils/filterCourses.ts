// Pure function to filter course mappings by search term and mapping type
// Uses substring match first, then per-word fuzzy (Levenshtein) as fallback

import type { CourseMapping, MappingType } from '../types'

/** Levenshtein distance between two strings (case-insensitive inputs expected). */
const levenshtein = (a: string, b: string): number => {
  const m = a.length
  const n = b.length
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = 1; i <= m; i++) {
    let prev = dp[0]
    dp[0] = i
    for (let j = 1; j <= n; j++) {
      const temp = dp[j]
      dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1])
      prev = temp
    }
  }
  return dp[n]
}

/**
 * Returns true if `query` fuzzy-matches `text`.
 * Strategy: exact substring first; then check each query word against each
 * text word using Levenshtein with a threshold of floor(word.length / 4) + 1,
 * so short words require closer matches than long ones.
 */
const fuzzyMatch = (text: string, query: string): boolean => {
  if (text.includes(query)) return true
  const queryWords = query.split(/\s+/).filter(Boolean)
  const textWords = text.split(/\s+/).filter(Boolean)
  return queryWords.every((qw) =>
    textWords.some((tw) => {
      const threshold = Math.floor(Math.max(qw.length, tw.length) / 4) + 1
      return levenshtein(qw, tw) <= threshold
    })
  )
}

const matchesCourse = (text: string, lower: string): boolean =>
  fuzzyMatch(text.toLowerCase(), lower)

export const filterCourses = (
  courses: CourseMapping[],
  searchTerm: string,
  activeFilter: MappingType | 'all'
): CourseMapping[] => {
  const lower = searchTerm.toLowerCase().trim()
  return courses.filter((c) => {
    const matchesFilter = activeFilter === 'all' || c.mappingType === activeFilter
    if (!matchesFilter) return false
    if (!lower) return true
    return (
      matchesCourse(c.semesterCourse?.code ?? '', lower) ||
      matchesCourse(c.semesterCourse?.name ?? '', lower) ||
      c.quarterCourses.some(
        (qc) => matchesCourse(qc.code, lower) || matchesCourse(qc.name, lower)
      )
    )
  })
}
