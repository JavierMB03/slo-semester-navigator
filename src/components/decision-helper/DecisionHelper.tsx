// Decision helper — personalized advising flow for quarter vs semester catalog

import { StepCard } from './StepCard'
import { RecommendationCard } from './RecommendationCard'

import { useDecisionFlow } from '../../hooks/useDecisionFlow'

import type { DecisionStep, Recommendation } from '../../types'
import flowData from '../../data/decisionFlow.json'

const data = flowData as { steps: DecisionStep[]; recommendations: Recommendation[] }

export const DecisionHelper = () => {
  const { currentStep, recommendation, canGoBack, handleOption, handleBack, handleReset } =
    useDecisionFlow(data)

  // Key drives the slide animation — changes on every step/recommendation transition
  const animKey = recommendation?.id ?? currentStep?.id ?? 'done'

  return (
    <div className="p-4 max-w-lg mx-auto">
      {/* --- Header --- */}
      <div className="mb-5">
        <h2 className="text-base font-semibold text-gray-800">Which catalog should I follow?</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Answer a few questions to get a personalized recommendation.
        </p>
      </div>

      {/* --- Progress / back nav --- */}
      {canGoBack && (
        <button
          onClick={handleBack}
          className="mb-3 text-xs text-[#1E4D2B] hover:underline flex items-center gap-1"
        >
          ← Back
        </button>
      )}

      {/* --- Animated content --- */}
      <div key={animKey} className="step-slide">
        {currentStep && <StepCard step={currentStep} onSelect={handleOption} />}
        {recommendation && <RecommendationCard recommendation={recommendation} onReset={handleReset} />}
      </div>
    </div>
  )
}
