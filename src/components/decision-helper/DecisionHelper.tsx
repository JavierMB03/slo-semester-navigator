// Decision helper — interactive flow to recommend quarter vs semester catalog

import { StepCard } from './StepCard'
import { RecommendationCard } from './RecommendationCard'
import { Button } from '../ui/Button'

import { useDecisionFlow } from '../../hooks/useDecisionFlow'

import type { DecisionStep, Recommendation } from '../../types'
import flowData from '../../data/decisionFlow.json'

const data = flowData as { steps: DecisionStep[]; recommendations: Recommendation[] }

export const DecisionHelper = () => {
  const { currentStep, recommendation, canGoBack, handleOption, handleBack, handleReset } =
    useDecisionFlow(data)

  return (
    <div className="p-4 max-w-lg mx-auto">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-gray-800">Which catalog should I follow?</h2>
        <p className="text-xs text-gray-500 mt-0.5">Answer a few questions to get a personalized recommendation.</p>
      </div>

      {/* --- Back button --- */}
      {canGoBack && (
        <div className="mb-3">
          <Button variant="ghost" onClick={handleBack} className="text-xs px-3 py-1">
            ← Back
          </Button>
        </div>
      )}

      {/* --- Step or recommendation --- */}
      {currentStep && (
        <StepCard step={currentStep} onSelect={handleOption} />
      )}
      {recommendation && (
        <RecommendationCard recommendation={recommendation} onReset={handleReset} />
      )}
    </div>
  )
}
