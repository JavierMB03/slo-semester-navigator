inclusion: always
name: code-standards
description: Strict code organization rules. Apply to ALL code generation.
Code Organization Standards — MANDATORY
These rules are NON-NEGOTIABLE. Every file Kiro creates or edits MUST follow them.
This is a hackathon project being built by a solo developer who needs to quickly
understand, debug, and extend any file at a glance.
Rule 1: One Component Per File — NO EXCEPTIONS

Every React component gets its own .tsx file in src/components/
NEVER define multiple components in the same file
NEVER inline a sub-component inside another component
If a component needs a helper component, create a separate file for it
File name MUST match the component name exactly: CourseCard.tsx exports CourseCard

BAD (never do this):
tsx// CourseMapper.tsx
const CourseCard = () => { ... } // NO! This belongs in its own file
const FilterBar = () => { ... } // NO! Separate file
export const CourseMapper = () => { ... }
GOOD (always do this):
tsx// CourseCard.tsx
export const CourseCard = () => { ... }

// FilterBar.tsx 
export const FilterBar = () => { ... }

// CourseMapper.tsx
import { CourseCard } from './CourseCard'
import { FilterBar } from './FilterBar'
export const CourseMapper = () => { ... }
Rule 2: Strict Folder Structure
src/
├── components/ # All React components
│ ├── layout/ # Header, Footer, TabNavigation, Hero
│ ├── course-mapper/ # CourseMapper, CourseCard, MajorSelector, FilterBar
│ ├── ge-comparison/ # GEComparison, GEAreaCard
│ ├── decision-helper/ # DecisionHelper, StepCard, RecommendationCard
│ └── ui/ # Reusable UI: Button, Card, Badge, SearchInput, Tag
├── data/ # Static JSON data files only
├── types/ # TypeScript interfaces and type definitions only
├── hooks/ # Custom React hooks (useFilter, useTabNavigation, etc.)
├── utils/ # Pure utility functions (formatUnits, filterCourses, etc.)
├── constants/ # App-wide constants (colors, links, labels)
├── App.tsx # Root component — ONLY imports and layout, no logic
├── main.tsx # Entry point — DO NOT EDIT
└── index.css # Tailwind import — DO NOT EDIT
When creating a new file, ALWAYS place it in the correct subfolder.
NEVER dump everything flat into src/components/.
Rule 3: File Size Limits

No single file may exceed 150 lines of code
If a file approaches 150 lines, refactor by extracting logic into:

A custom hook in src/hooks/
A utility function in src/utils/
A sub-component in the same feature folder


App.tsx must stay under 50 lines — it is ONLY imports + layout

Rule 4: Component Structure Template
Every component file MUST follow this exact order:
tsx// 1. Imports — grouped and ordered
import { useState } from 'react' // React imports first
import { CourseCard } from './CourseCard' // Local component imports second
import { useFilter } from '../../hooks/useFilter' // Hook imports third
import { CourseMapping } from '../../types' // Type imports fourth
import { BRAND_COLORS } from '../../constants' // Constant imports fifth
import mappings from '../../data/csMappings.json' // Data imports last

// 2. Types/Interfaces specific to THIS component (if any)
interface CourseMapperProps {
 selectedMajor: string
}

// 3. Component definition — named export, arrow function
export const CourseMapper = ({ selectedMajor }: CourseMapperProps) => {
 // 3a. State declarations
 const [searchTerm, setSearchTerm] = useState('')

 // 3b. Custom hooks
 const filteredCourses = useFilter(mappings, searchTerm)

 // 3c. Event handlers (named as handleXxx)
 const handleSearch = (term: string) => {
 setSearchTerm(term)
 }

 // 3d. Derived/computed values
 const directCount = filteredCourses.filter(c => c.mappingType === 'direct').length

 // 3e. Return JSX
 return (
 <div>
 {/* JSX here */}
 </div>
 )
}
NEVER deviate from this order. NEVER use default exports. ALWAYS use named exports.
Rule 5: Extract ALL Logic Into Hooks and Utils
Components should contain ONLY:

State declarations
Hook calls
Simple event handler wrappers
JSX return

Components should NEVER contain:

Data transformation logic (move to src/utils/)
Complex filtering/sorting (move to src/hooks/useFilter.ts)
API calls or data loading (move to src/hooks/)
Constants, magic numbers, or hardcoded strings (move to src/constants/)

Example — filtering logic goes in a hook:
tsx// src/hooks/useFilter.ts
import { useState, useMemo } from 'react'
import { CourseMapping } from '../types'

export const useFilter = (courses: CourseMapping[], searchTerm: string) => {
 return useMemo(() => {
 if (!searchTerm) return courses
 const lower = searchTerm.toLowerCase()
 return courses.filter(c =>
 c.semesterCourse.code.toLowerCase().includes(lower) ||
 c.semesterCourse.name.toLowerCase().includes(lower) ||
 c.quarterCourses.some(qc =>
 qc.code.toLowerCase().includes(lower) ||
 qc.name.toLowerCase().includes(lower)
 )
 )
 }, [courses, searchTerm])
}
Rule 6: Constants File for All Hardcoded Values
Create src/constants/index.ts with ALL app-wide values:
tsxexport const BRAND_COLORS = {
 primaryGreen: '#1E4D2B',
 gold: '#C8B560',
 dark: '#1a1a2e',
 light: '#f8f9fa',
} as const

export const MAPPING_COLORS = {
 direct: { bg: 'bg-green-50', border: 'border-green-400', badge: 'bg-green-100 text-green-800', label: 'Direct' },
 combined: { bg: 'bg-amber-50', border: 'border-amber-400', badge: 'bg-amber-100 text-amber-800', label: 'Combined' },
 new: { bg: 'bg-blue-50', border: 'border-blue-400', badge: 'bg-blue-100 text-blue-800', label: 'New' },
 discontinued: { bg: 'bg-red-50', border: 'border-red-400', badge: 'bg-red-100 text-red-800', label: 'Discontinued' },
} as const

export const OFFICIAL_LINKS = {
 semesterConversion: 'https://semesters.calpoly.edu/',
 faq: 'https://semesters.calpoly.edu/frequently-asked-questions',
 engineering: 'https://eadvise.calpoly.edu/semester-conversion-ceng-transition',
 liberalArts: 'https://cla.calpoly.edu/navigating-semester-conversion',
 baileyCSM: 'https://csmadvising.calpoly.edu/semester-conversion-update',
 ge2026: 'https://registrar.calpoly.edu/GE_2026',
 catalog: 'https://catalog.calpoly.edu/',
} as const

export const TAB_LABELS = ['Course Mapper', 'GE Comparison', 'What Should I Do?'] as const
NEVER hardcode colors, URLs, or label strings inside components. Import from constants.
Rule 7: Naming Conventions
ThingConventionExampleComponent filesPascalCase.tsxCourseCard.tsxComponent namesPascalCaseexport const CourseCardHook filescamelCase.ts starting with "use"useFilter.tsHook namescamelCase starting with "use"export const useFilterUtil filescamelCase.tsformatUnits.tsUtil functionscamelCaseexport const formatUnitsType filescamelCase.tsindex.tsData filescamelCase.jsoncsMappings.jsonConstantsSCREAMING_SNAKE_CASEBRAND_COLORSEvent handlershandleXxxhandleSearch, handleTabChangeBoolean stateisXxx or hasXxxisLoading, hasDataFolderskebab-casecourse-mapper/, decision-helper/
Rule 8: Import Organization
All imports must be grouped in this order with a blank line between groups:
tsx// Group 1: React and third-party libraries
import { useState, useMemo } from 'react'

// Group 2: Local components
import { CourseCard } from './CourseCard'
import { FilterBar } from './FilterBar'

// Group 3: Hooks
import { useFilter } from '../../hooks/useFilter'

// Group 4: Types
import type { CourseMapping, Major } from '../../types'

// Group 5: Constants and utils
import { MAPPING_COLORS } from '../../constants'
import { formatUnits } from '../../utils/formatUnits'

// Group 6: Data (always last)
import csMappings from '../../data/csMappings.json'
Rule 9: Comment Standards

Add a ONE-LINE comment at the top of every file describing its purpose:

tsx // Course mapping card — displays one quarter→semester mapping with color coding

Add section comments inside complex components:

tsx {/* --- Search and Filter Controls --- */}
 {/* --- Results Grid --- */}
 {/* --- Empty State --- */}

Do NOT over-comment obvious code
Do NOT add TODO comments — just implement it or skip it

Rule 10: Before Creating Any New File
Before writing any code, Kiro MUST:

Confirm which folder the file belongs in per the structure above
Check if a similar file already exists (do not create duplicates)
Check if the functionality belongs in a hook, util, or component
Ensure the file will be under 150 lines
Use a named export matching the filename

Summary Checklist for Every File

 One component/hook/util per file
 File is in the correct subfolder
 Under 150 lines
 Follows the component structure template (imports → types → component)
 Named export matching filename
 No hardcoded colors, URLs, or strings (use constants)
 No logic that should be in a hook or util
 Imports are grouped correctly
 Top-of-file comment describing purpose
