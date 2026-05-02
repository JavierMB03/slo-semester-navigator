// Root component — imports and layout only, no business logic

import { Header } from './components/layout/Header'
import { TabNavigation } from './components/layout/TabNavigation'
import { Hero } from './components/layout/Hero'
import { Footer } from './components/layout/Footer'
import { CourseMapper } from './components/course-mapper/CourseMapper'
import { GEComparison } from './components/ge-comparison/GEComparison'
import { DecisionHelper } from './components/decision-helper/DecisionHelper'

import { useTabNavigation } from './hooks/useTabNavigation'

function App() {
  const { activeTab, setActiveTab } = useTabNavigation()

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <Hero />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-y-auto">
        <div key={activeTab} className="tab-fade">
          {activeTab === 'course-mapper' && <CourseMapper />}
          {activeTab === 'ge-comparison' && <GEComparison />}
          {activeTab === 'decision-helper' && <DecisionHelper />}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
