// App-wide constants — colors, links, labels, tab config

export const BRAND_COLORS = {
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

export const TAB_IDS = ['course-mapper', 'ge-comparison', 'decision-helper'] as const

export const STUDENT_TYPE_LABELS = {
  freshman: 'Incoming Freshman',
  continuing: 'Continuing Student',
  transfer: 'Transfer Student',
} as const
