import React, { useState, Suspense, lazy } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { NiyoSenseShowcase } from './components/NiyoSenseShowcase'
import { Projects } from './components/Projects'
import { SkillsMatrix } from './components/SkillsMatrix'
import { EducationExperience } from './components/EducationExperience'
import { ContactFooter } from './components/ContactFooter'
import { IntroLoader } from './components/IntroLoader'
import { ResumeModalSkeleton } from './components/Skeletons'

const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
)

export const App: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const [hasLoadedResume, setHasLoadedResume] = useState(false)

  const handleOpenResume = () => {
    setHasLoadedResume(true)
    setIsResumeOpen(true)
  }

  return (
    <div className="min-h-screen bg-white text-ink font-sans selection:bg-plum/15 selection:text-plum">
      <IntroLoader />
      <Navbar onOpenResume={handleOpenResume} />

      <main>
        <Hero onOpenResume={handleOpenResume} />
        <NiyoSenseShowcase />
        <Projects />
        <SkillsMatrix />
        <EducationExperience />
      </main>

      <ContactFooter />

      {hasLoadedResume && (
        <Suspense fallback={<ResumeModalSkeleton />}>
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        </Suspense>
      )}
    </div>
  )
}

export default App
