// Tab navigation bar for switching between the three main sections

import type { TabId } from '../../types'
import { TAB_LABELS, TAB_IDS } from '../../constants'

interface TabNavigationProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
}

export const TabNavigation = ({ activeTab, onTabChange }: TabNavigationProps) => (
  <nav className="bg-white border-b border-gray-200 px-2" aria-label="Main navigation">
    <div className="flex overflow-x-auto">
      {TAB_IDS.map((id, i) => (
        <button
          key={id}
          onClick={() => onTabChange(id)}
          className={`flex-shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === id
              ? 'border-[#1E4D2B] text-[#1E4D2B]'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
          aria-current={activeTab === id ? 'page' : undefined}
        >
          {TAB_LABELS[i]}
        </button>
      ))}
    </div>
  </nav>
)
