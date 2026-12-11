import React, { useEffect, useRef } from 'react'
import { X, Printer, ExternalLink, Mail, MapPin } from 'lucide-react'
import { GithubIcon } from './GithubIcon'
import { PERSONAL_INFO, NIYOSENSE_DETAILS } from '../data/portfolioData'

interface ResumeModalProps {
  isOpen: boolean
  onClose: () => void
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedOutsideRef = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }

    dialog.addEventListener('close', handleClose)

    // Progressive enhancement fallback for light-dismiss when closedby="any" is unsupported
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect()
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        )
      }
      const handlePointerDown = (e: PointerEvent) => {
        pressedOutsideRef.current = isOutside(e)
      }
      const handlePointerUp = (e: PointerEvent) => {
        if (pressedOutsideRef.current && isOutside(e)) {
          dialog.close()
        }
        pressedOutsideRef.current = false
      }
      dialog.addEventListener('pointerdown', handlePointerDown)
      dialog.addEventListener('pointerup', handlePointerUp)
      return () => {
        dialog.removeEventListener('close', handleClose)
        dialog.removeEventListener('pointerdown', handlePointerDown)
        dialog.removeEventListener('pointerup', handlePointerUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
    }
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-full max-w-4xl bg-white text-ink border border-hairline rounded-2xl shadow-2xl p-0 m-auto max-h-[92vh] overflow-hidden open:flex open:flex-col"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3.5 border-b border-hairline bg-alabaster print:hidden">
        <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
          Resume Preview
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-plum hover:bg-plum-hover text-white text-xs font-medium transition-colors"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Print / PDF</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-ink-muted hover:text-plum hover:bg-plum-soft transition-colors"
            aria-label="Close resume preview"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Document Body */}
      <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-ink-muted text-sm font-sans bg-white">
        <div className="text-center pb-5 border-b border-hairline space-y-2">
          <h1 id="resume-dialog-title" className="text-2xl sm:text-3xl font-bold font-heading text-ink tracking-tight">
            {PERSONAL_INFO.name}
          </h1>
          <p className="text-xs sm:text-sm font-medium text-plum">
            BSIT Web &amp; Mobile Developer &bull; Edge Machine Learning Engineer
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-ink-subtle pt-1">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3 h-3" aria-hidden="true" />
              {PERSONAL_INFO.email}
            </span>
            <a
              href={NIYOSENSE_DETAILS.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-ink hover:text-plum underline underline-offset-2"
            >
              <GithubIcon className="w-3 h-3" />
              <span>niyosense-capstone</span>
            </a>
            <a
              href={NIYOSENSE_DETAILS.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-plum hover:text-plum-hover underline underline-offset-2"
            >
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
              <span>niyosense.me</span>
            </a>
          </div>
        </div>

        {/* Summary */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-plum mb-2 border-b border-hairline pb-1">
            Summary
          </h2>
          <p className="text-xs text-ink-muted leading-relaxed">
            BSIT Web &amp; Mobile student at MSEUF and Lead ML Engineer on NiyoSense—combining on-device INT8 YOLOv8 vision and acoustic inference with offline-first Flutter apps and Django REST backends.
          </p>
        </div>

        {/* Education */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-plum mb-2 border-b border-hairline pb-1">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row justify-between text-xs gap-1">
            <div>
              <strong className="text-ink font-semibold">{PERSONAL_INFO.institution}</strong>
              <div className="text-ink-muted">
                {PERSONAL_INFO.degree} &mdash; {PERSONAL_INFO.specialization}
              </div>
            </div>
            <div className="text-ink-subtle sm:text-right font-mono">
              {PERSONAL_INFO.graduation}
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-plum mb-2 border-b border-hairline pb-1">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-alabaster rounded-xl border border-hairline space-y-1">
              <span className="font-semibold text-ink block">Edge AI &amp; ML</span>
              <p className="text-ink-muted text-[11px] leading-relaxed">
                YOLOv8, TensorFlow Lite (INT8), STFT &amp; Mel-Spectrogram DSP, Python, OpenCV, Late Fusion.
              </p>
            </div>
            <div className="p-3 bg-alabaster rounded-xl border border-hairline space-y-1">
              <span className="font-semibold text-ink block">Mobile Engineering</span>
              <p className="text-ink-muted text-[11px] leading-relaxed">
                Flutter 3, Dart, SQLite 3 (ACID Offline), tflite_flutter, Camera &amp; Audio Streams.
              </p>
            </div>
            <div className="p-3 bg-alabaster rounded-xl border border-hairline space-y-1">
              <span className="font-semibold text-ink block">Web &amp; Backend</span>
              <p className="text-ink-muted text-[11px] leading-relaxed">
                Python, Django 6.1, Django REST Framework, SimpleJWT, React, TypeScript, Tailwind CSS.
              </p>
            </div>
            <div className="p-3 bg-alabaster rounded-xl border border-hairline space-y-1">
              <span className="font-semibold text-ink block">Cloud &amp; Data</span>
              <p className="text-ink-muted text-[11px] leading-relaxed">
                PostgreSQL 16, SQLite 3, Git, GitHub Actions, Render, Cloudflare Edge, Cloudinary.
              </p>
            </div>
          </div>
        </div>

        {/* Experience */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-plum mb-2 border-b border-hairline pb-1">
            Capstone Project Experience
          </h2>
          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row justify-between text-xs gap-1">
              <div>
                <strong className="text-ink font-semibold">
                  NiyoSense &mdash; Coconut Maturity Profiling Platform
                </strong>
                <div className="text-ink-subtle text-[11px]">
                  {NIYOSENSE_DETAILS.role}
                </div>
              </div>
              <div className="text-xs font-mono text-sage font-medium sm:text-right">
                {NIYOSENSE_DETAILS.status}
              </div>
            </div>

            <ul className="list-disc pl-5 space-y-1.5 text-xs text-ink-muted leading-relaxed">
              {NIYOSENSE_DETAILS.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-3.5 border-t border-hairline bg-alabaster flex items-center justify-between text-xs text-ink-subtle print:hidden">
        <span>{PERSONAL_INFO.name} &bull; MSEUF BSIT</span>
        <button
          type="button"
          onClick={onClose}
          className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-plum-soft text-plum font-medium transition-colors border border-plum-border"
        >
          Close
        </button>
      </div>
    </dialog>
  )
}
