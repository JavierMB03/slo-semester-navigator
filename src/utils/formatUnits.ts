// Utility to format unit counts as readable strings

export const formatUnits = (units: number): string =>
  `${units} unit${units !== 1 ? 's' : ''}`

export const formatUnitDiff = (quarter: number, semester: number | null): string => {
  if (semester === null) return 'Removed'
  const diff = semester - quarter
  if (diff === 0) return 'Same'
  return diff > 0 ? `+${diff}` : `${diff}`
}
