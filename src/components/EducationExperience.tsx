import React from 'react'
import { GraduationCap, Briefcase, Calendar, MapPin } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'

const KEY_COURSEWORK = [
  'Mobile App Programming',
  'Web Systems & Tech',
  'Database Management',
  'Data Structures & Algo',
  'Information Security',
  'Software Engineering',
]

export const EducationExperience: React.FC = () => {
  return (
    <section id="education" className="py-20 border-t border-hairline bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-ochre block mb-2">
            Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-ink tracking-tight">
            Education &amp; Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Education Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-hairline flex flex-col justify-between space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-hairline">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum mb-1.5">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>Class of 2026</span>
                </div>
                <h3 className="text-xl font-bold font-heading text-ink">
                  {PERSONAL_INFO.degree}
                </h3>
                <p className="text-sm text-ink-muted mt-0.5">
                  {PERSONAL_INFO.specialization} &bull; {PERSONAL_INFO.institution}
                </p>
              </div>

              <div className="text-xs text-ink-subtle sm:text-right shrink-0 font-mono space-y-1">
                <div className="flex items-center gap-1.5 sm:justify-end text-ink-muted">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{PERSONAL_INFO.graduation}</span>
                </div>
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lucena City, PH</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-3">
                Core Coursework
              </h4>
              <div className="flex flex-wrap gap-2">
                {KEY_COURSEWORK.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1.5 rounded-lg bg-alabaster border border-hairline text-xs font-medium text-ink-muted"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Capstone Leadership Card */}
          <div className="lg:col-span-5 bg-alabaster rounded-2xl p-6 sm:p-8 border border-hairline flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-ochre">
                <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Capstone Lead</span>
              </div>
              <h3 className="text-xl font-bold font-heading text-ink">
                Lead Machine Learning Engineer
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                Owned model training, INT8 quantization, and multimodal fusion design for NiyoSense while supporting backend sync and mobile integration.
              </p>
            </div>

            <div className="pt-4 border-t border-hairline">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle block mb-2">
                Target Roles
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['Web Developer', 'Flutter Mobile', 'Full-Stack Junior', 'Applied Edge ML'].map(
                  (role) => (
                    <span
                      key={role}
                      className="px-2.5 py-1 rounded-md bg-white border border-plum-border text-xs font-medium text-plum"
                    >
                      {role}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
