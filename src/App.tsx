import React, { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { NiyoSenseShowcase } from './components/NiyoSenseShowcase'
import { Projects } from './components/Projects'
import { SkillsMatrix } from './components/SkillsMatrix'
import { EducationExperience } from './components/EducationExperience'
import { ContactFooter } from './components/ContactFooter'
import { ResumeModal } from './components/ResumeModal'

export const App: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-ink font-sans selection:bg-plum/15 selection:text-plum">
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      <main>
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <NiyoSenseShowcase />
        <Projects />
        <SkillsMatrix />
        <EducationExperience />
      </main>

      <ContactFooter />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  )
}

export default App
