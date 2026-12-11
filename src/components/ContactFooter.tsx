import React, { useState } from 'react'
import { Copy, Check, MapPin } from 'lucide-react'
import { GithubIcon } from './GithubIcon'
import { PERSONAL_INFO } from '../data/portfolioData'

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <footer id="contact" className="py-20 border-t border-hairline bg-alabaster">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-ochre block">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-ink tracking-tight">
              Let&apos;s work together.
            </h2>
            <p className="text-sm sm:text-base text-ink-muted max-w-lg leading-relaxed">
              Reach out for 2026 internship opportunities, junior engineering roles, or technical collaborations.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-hairline space-y-3.5 shadow-sm">
            <div className="flex items-center justify-between p-3 rounded-xl bg-alabaster border border-hairline font-mono text-xs text-ink">
              <span className="truncate mr-2">{PERSONAL_INFO.email}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white hover:bg-plum-soft text-plum transition-colors shrink-0 border border-plum-border text-xs font-sans font-medium"
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Opportunity%20Inquiry%20-%20Wayne%20Nagares`}
                className="flex-1 py-2.5 px-4 rounded-lg bg-plum hover:bg-plum-hover text-white font-medium text-xs text-center transition-colors"
              >
                Send Email
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white hover:bg-alabaster text-ink font-medium text-xs border border-hairline hover:border-plum-border transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-subtle">
          <div>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}</div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
            <span aria-hidden="true">&bull;</span>
            <span>MSEUF</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
