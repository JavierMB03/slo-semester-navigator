// Step card — shows a decision question with clickable options, animates on each new step

import type { DecisionStep } from '../../types'

interface StepCardProps {
  step: DecisionStep
  onSelect: (nextStepId: string | null, recommendationId: string | null) => void
}

export const StepCard = ({ step, onSelect }: StepCardProps) => (
  <div key={step.id} className="step-slide bg-white rounded-xl border border-gray-200 shadow-sm p-5">
    <p className="text-xs font-medium text-[#1E4D2B] uppercase tracking-wide mb-1">Personalized Advising</p>
    <h2 className="text-base font-semibold text-gray-800 mb-4">{step.question}</h2>
    <div className="flex flex-col gap-2">
      {step.options.map((opt) => (
        <button
          key={opt.label}
          onClick={() => onSelect(opt.nextStepId, opt.recommendationId)}
          className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 text-sm text-gray-700 bg-white hover:border-[#1E4D2B] hover:bg-green-50 hover:text-[#1E4D2B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1E4D2B]"
        >
          {opt.label}
        </button>
      ))}
    </div>
  </div>
)
