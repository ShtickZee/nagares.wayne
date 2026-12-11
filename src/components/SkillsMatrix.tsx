import React from 'react'
import { Brain, Smartphone, Server, Cloud } from 'lucide-react'
import { SKILLS_CATEGORIES } from '../data/portfolioData'

const ICON_MAP = {
  Brain,
  Smartphone,
  Server,
  Cloud,
}

export const SkillsMatrix: React.FC = () => {
  return (
    <section id="skills" className="py-20 border-t border-hairline bg-alabaster">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-ochre block mb-2">
            Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-ink tracking-tight">
            Core Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS_CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon]
            return (
              <div
                key={cat.title}
                className="bg-white rounded-2xl p-6 border border-hairline hover:border-plum-border transition-colors"
              >
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-hairline">
                  <div className="w-9 h-9 rounded-lg bg-plum-soft border border-plum-border flex items-center justify-center text-plum shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold font-heading text-ink">{cat.title}</h3>
                </div>

                <ul className="space-y-2.5 text-sm text-ink-muted">
                  {cat.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-plum/70 mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
