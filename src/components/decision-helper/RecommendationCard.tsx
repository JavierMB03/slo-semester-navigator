// Recommendation card — final personalized recommendation with links and restart

import { Button } from '../ui/Button'

import type { Recommendation } from '../../types'

interface RecommendationCardProps {
  recommendation: Recommendation
  onReset: () => void
}

const TYPE_STYLES = {
  semester: { bg: 'bg-green-50', border: 'border-green-400', icon: '🎓', label: 'Semester Catalog' },
  quarter:  { bg: 'bg-amber-50', border: 'border-amber-400', icon: '📋', label: 'Quarter Catalog' },
  consult:  { bg: 'bg-blue-50',  border: 'border-blue-400',  icon: '💬', label: 'Talk to Your Advisor' },
} as const

export const RecommendationCard = ({ recommendation, onReset }: RecommendationCardProps) => {
  const style = TYPE_STYLES[recommendation.type]

  return (
    <div className={`step-slide rounded-xl border-l-4 p-5 ${style.bg} ${style.border}`}>
      {/* --- Header --- */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">{style.icon}</span>
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{style.label}</span>
      </div>

      <h2 className="text-lg font-bold text-gray-800 mb-2">{recommendation.title}</h2>
      <p className="text-sm text-gray-600 mb-4">{recommendation.description}</p>

      {/* --- Primary action --- */}
      {recommendation.actionUrl && (
        <a href={recommendation.actionUrl} target="_blank" rel="noopener noreferrer" className="inline-block mb-4">
          <Button variant="primary">{recommendation.action} ↗</Button>
        </a>
      )}

      {/* --- College advising links --- */}
      {recommendation.links && recommendation.links.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Helpful Links</p>
          <ul className="flex flex-col gap-1">
            {recommendation.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#1E4D2B] hover:underline"
                >
                  → {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* --- Restart --- */}
      <div className="pt-3 border-t border-black/10">
        <button
          onClick={onReset}
          className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
        >
          ↺ Start over
        </button>
      </div>
    </div>
  )
}
