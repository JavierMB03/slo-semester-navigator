// Hook for managing active tab state

import { useState } from 'react'

import type { TabId } from '../types'
import { TAB_IDS } from '../constants'

export const useTabNavigation = () => {
  const [activeTab, setActiveTab] = useState<TabId>(TAB_IDS[0])
  return { activeTab, setActiveTab }
}
