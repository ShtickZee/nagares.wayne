import React, { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from './GithubIcon'
import { SUPPORTING_PROJECTS, Project } from '../data/portfolioData'

const FILTERS = ['All', 'Mobile', 'Web', 'AI/ML'] as const

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')

  const filteredProjects =
    filter === 'All'
      ? SUPPORTING_PROJECTS
      : SUPPORTING_PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-20 border-t border-hairline bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-ochre block mb-2">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-ink tracking-tight">
              Systems &amp; Lab Projects
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 bg-alabaster p-1 rounded-lg border border-hairline self-start"
          >
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={filter === cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  filter === cat
                    ? 'bg-plum text-white shadow-sm'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project: Project) => (
            <article
              key={project.id}
              className="bg-white rounded-2xl p-6 border border-hairline hover:border-plum-border transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-plum-soft text-plum border border-plum-border/60">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-ink-subtle">{project.role}</span>
                </div>

                <h3 className="text-lg font-semibold font-heading text-ink mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-ink-muted leading-relaxed mb-4">
                  {project.summary}
                </p>

                <div className="grid grid-cols-2 gap-2.5 p-3 bg-alabaster rounded-xl border border-hairline">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-[11px] text-ink-subtle">{m.label}</div>
                      <div className="text-xs font-semibold text-ink font-mono mt-0.5">{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-5 border-t border-hairline flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-alabaster border border-hairline text-[11px] font-medium text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {(project.githubUrl || project.liveUrl) && (
                  <div className="flex items-center gap-3 shrink-0 text-xs">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="text-ink-muted hover:text-plum transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="text-plum hover:text-plum-hover transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
