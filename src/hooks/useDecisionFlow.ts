// Hook for managing the decision helper flow state

import { useState } from 'react'

import type { DecisionStep, Recommendation } from '../types'

interface DecisionFlowData {
  steps: DecisionStep[]
  recommendations: Recommendation[]
}

export const useDecisionFlow = (data: DecisionFlowData) => {
  const [currentStepId, setCurrentStepId] = useState<string>('start')
  const [history, setHistory] = useState<string[]>([])
  const [recommendationId, setRecommendationId] = useState<string | null>(null)

  const currentStep = data.steps.find((s) => s.id === currentStepId) ?? null
  const recommendation = recommendationId
    ? data.recommendations.find((r) => r.id === recommendationId) ?? null
    : null

  const handleOption = (nextStepId: string | null, recId: string | null) => {
    setHistory((h) => [...h, currentStepId])
    if (recId) {
      setRecommendationId(recId)
      setCurrentStepId('')
    } else if (nextStepId) {
      setCurrentStepId(nextStepId)
    }
  }

  const handleBack = () => {
    const prev = history[history.length - 1]
    if (!prev) return
    setHistory((h) => h.slice(0, -1))
    setCurrentStepId(prev)
    setRecommendationId(null)
  }

  const handleReset = () => {
    setCurrentStepId('start')
    setHistory([])
    setRecommendationId(null)
  }

  return {
    currentStep,
    recommendation,
    canGoBack: history.length > 0,
    handleOption,
    handleBack,
    handleReset,
  }
}
