import React from 'react'
import { ArrowRight, FileText, Mail } from 'lucide-react'
import { GithubIcon } from './GithubIcon'
import { PERSONAL_INFO } from '../data/portfolioData'

interface HeroProps {
  onOpenResume: () => void
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section id="about" className="pt-32 pb-20 md:pt-40 md:pb-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-soft border border-sage-border text-sage text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true" />
          <span>{PERSONAL_INFO.status}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold font-heading text-ink tracking-tight leading-[1.1]">
          {PERSONAL_INFO.headline}
        </h1>

        <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
          Hi, I&apos;m <span className="text-ink font-semibold">{PERSONAL_INFO.name}</span>—a{' '}
          {PERSONAL_INFO.intro}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#niyosense"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-plum hover:bg-plum-hover text-white font-medium text-sm transition-colors group shadow-sm"
          >
            <span>Explore NiyoSense</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-plum-soft text-plum font-medium text-sm border border-plum-border transition-colors"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>View Resume</span>
          </button>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-ink-muted hover:text-plum hover:bg-alabaster font-medium text-sm transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 text-ink-muted hover:text-plum text-sm font-medium transition-colors sm:ml-auto"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Contact</span>
          </a>
        </div>
      </div>
    </section>
  )
}
