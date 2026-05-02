// All TypeScript interfaces and types for the SLO Semester Navigator

export type MappingType = 'direct' | 'combined' | 'new' | 'discontinued'

export interface Course {
  code: string
  name: string
  units: number
}

export interface CourseMapping {
  id: string
  mappingType: MappingType
  quarterCourses: Course[]
  semesterCourse: Course | null
  notes?: string
}

export interface Major {
  id: string
  name: string
  college: string
}

export type TabId = 'course-mapper' | 'ge-comparison' | 'decision-helper'

export interface GEArea {
  id: string
  name: string
  quarterUnits: number
  semesterUnits: number | null
  quarterDescription: string
  semesterDescription: string
  isNew?: boolean
  isRemoved?: boolean
}

export type StudentType = 'freshman' | 'continuing' | 'transfer'

export interface DecisionStep {
  id: string
  question: string
  options: DecisionOption[]
}

export interface DecisionOption {
  label: string
  nextStepId: string | null
  recommendationId: string | null
}

export interface RecommendationLink {
  label: string
  url: string
}

export interface Recommendation {
  id: string
  title: string
  description: string
  action: string
  actionUrl?: string
  links?: RecommendationLink[]
  type: 'quarter' | 'semester' | 'consult'
}
