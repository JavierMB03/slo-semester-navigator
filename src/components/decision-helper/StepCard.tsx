// Step card — shows a decision question with clickable options

import { Button } from '../ui/Button'

import type { DecisionStep } from '../../types'

interface StepCardProps {
  step: DecisionStep
  onSelect: (nextStepId: string | null, recommendationId: string | null) => void
}

export const StepCard = ({ step, onSelect }: StepCardProps) => (
  <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
    <h2 className="text-base font-semibold text-gray-800 mb-4">{step.question}</h2>
    <div className="flex flex-col gap-2">
      {step.options.map((opt) => (
        <Button
          key={opt.label}
          variant="ghost"
          className="w-full text-left justify-start"
          onClick={() => onSelect(opt.nextStepId, opt.recommendationId)}
        >
          {opt.label}
        </Button>
      ))}
    </div>
  </div>
)
