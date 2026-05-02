// Recommendation card — shows the final recommendation after the decision flow

import { Button } from '../ui/Button'

import type { Recommendation } from '../../types'

interface RecommendationCardProps {
  recommendation: Recommendation
  onReset: () => void
}

const TYPE_STYLES = {
  semester: { bg: 'bg-green-50', border: 'border-green-400', icon: '🎓', label: 'Semester Catalog' },
  quarter: { bg: 'bg-amber-50', border: 'border-amber-400', icon: '📋', label: 'Quarter Catalog' },
  consult: { bg: 'bg-blue-50', border: 'border-blue-400', icon: '💬', label: 'Consult Advisor' },
} as const

export const RecommendationCard = ({ recommendation, onReset }: RecommendationCardProps) => {
  const style = TYPE_STYLES[recommendation.type]

  return (
    <div className={`rounded-xl border-l-4 p-5 ${style.bg} ${style.border}`}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xl">{style.icon}</span>
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{style.label}</span>
      </div>
      <h2 className="text-lg font-bold text-gray-800 mb-2">{recommendation.title}</h2>
      <p className="text-sm text-gray-600 mb-4">{recommendation.description}</p>

      <div className="flex flex-col sm:flex-row gap-2">
        {recommendation.actionUrl && (
          <a
            href={recommendation.actionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Button variant="primary">{recommendation.action} ↗</Button>
          </a>
        )}
        <Button variant="ghost" onClick={onReset}>Start Over</Button>
      </div>
    </div>
  )
}
