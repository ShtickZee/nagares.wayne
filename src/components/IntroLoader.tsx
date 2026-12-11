import React, { useEffect, useState, useCallback } from 'react'

type IntroStage = 'loading' | 'greeting' | 'fading' | 'done'

const WELCOME_CHARS = 'Welcome'.split('')
const NAME_CHARS = 'Wayne'.split('')

const SMOKE_PUFFS = [
  { size: 'w-2.5 h-2.5', delay: '0s', dy: '-4px' },
  { size: 'w-3 h-3', delay: '0.14s', dy: '4px' },
  { size: 'w-2 h-2', delay: '0.28s', dy: '-2px' },
  { size: 'w-3.5 h-3.5', delay: '0.42s', dy: '5px' },
  { size: 'w-2.5 h-2.5', delay: '0.56s', dy: '0px' },
  { size: 'w-2 h-2', delay: '0.70s', dy: '-5px' },
]

export const IntroLoader: React.FC = () => {
  const [stage, setStage] = useState<IntroStage>('loading')
  const [progress, setProgress] = useState<number>(0)

  const handleSkip = useCallback(() => {
    setStage((current) => (current === 'done' ? 'done' : 'fading'))
  }, [])

  // Allow Esc key to skip the intro cleanly
  useEffect(() => {
    if (stage === 'done') return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleSkip()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [stage, handleSkip])

  // Stage 1: Rocket progress animation synced with fonts ready (~2.2s)
  useEffect(() => {
    if (stage !== 'loading') return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = prefersReducedMotion ? 700 : 2200
    const start = performance.now()
    let rafId = 0
    let fontsReady = false
    let cancelled = false

    const fontsPromise =
      'fonts' in document ? document.fonts.ready.catch(() => undefined) : Promise.resolve()

    fontsPromise.then(() => {
      fontsReady = true
    })

    const tick = (now: number) => {
      if (cancelled) return
      const elapsed = now - start
      const t = Math.min(elapsed / duration, 1)
      // Smooth ease-in-out curve for the rocket flight
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      const nextProgress = Math.round(eased * 100)
      setProgress(nextProgress)

      if (t < 1 || !fontsReady) {
        rafId = requestAnimationFrame(tick)
      } else {
        setProgress(100)
        setStage('greeting')
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [stage])

  // Stage 2: Spring-up "Welcome" + bold "Wayne" (~1.75s), then Stage 3 fade
  useEffect(() => {
    if (stage !== 'greeting') return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => {
      setStage('fading')
    }, prefersReducedMotion ? 700 : 1750)

    return () => window.clearTimeout(timer)
  }, [stage])

  // Stage 3: Slow dissolve into the live website (~1.05s), then unmount
  useEffect(() => {
    if (stage !== 'fading') return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => {
      setStage('done')
    }, prefersReducedMotion ? 300 : 1050)

    return () => window.clearTimeout(timer)
  }, [stage])

  if (stage === 'done') return null

  return (
    <div
      aria-label="Portfolio intro"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-white via-white to-alabaster px-6 transition-opacity duration-[1000ms] ease-out ${
        stage === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Stage 1: Rocket Progress Bar */}
      {stage === 'loading' && (
        <div className="w-full max-w-xs sm:max-w-sm space-y-3 text-center">
          <div className="relative h-8 flex items-center">
            {/* Native semantic progress bar */}
            <progress
              max={100}
              value={progress}
              aria-label="Loading portfolio"
              className="intro-progress w-full h-2 block"
            />

            {/* Rocket + trailing exhaust smoke riding the leading edge */}
            <div
              aria-hidden="true"
              style={{ left: `${progress}%` }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none flex items-center"
            >
              {/* Smoke puffs behind the rocket */}
              <div className="relative flex items-center mr-0.5">
                {SMOKE_PUFFS.map((puff, i) => (
                  <span
                    key={i}
                    style={
                      {
                        animationDelay: puff.delay,
                        '--smoke-dy': puff.dy,
                      } as React.CSSProperties
                    }
                    className={`smoke-puff absolute right-0 rounded-full bg-plum-border/90 ${puff.size}`}
                  />
                ))}
              </div>

              {/* Horizontal Rocket SVG */}
              <div className="rocket-bob relative flex items-center">
                <svg
                  width="36"
                  height="22"
                  viewBox="0 0 36 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="drop-shadow-sm"
                >
                  {/* Thruster flame */}
                  <path
                    d="M8 8.5L1.5 11L8 13.5Z"
                    fill="#E5A93B"
                    className="thruster-flicker"
                  />
                  <path
                    d="M8.5 9.6L4.5 11L8.5 12.4Z"
                    fill="#FEF3C7"
                    className="thruster-flicker"
                  />
                  {/* Upper & lower fins */}
                  <path d="M12 6.5L8 2.5H13.5L16.5 6.5H12Z" fill="#945206" />
                  <path d="M12 15.5L8 19.5H13.5L16.5 15.5H12Z" fill="#945206" />
                  {/* Rocket fuselage */}
                  <path
                    d="M9 7.2C9 6.54 9.54 6 10.2 6H23.5C28.2 6 32.8 8.2 34.8 11C32.8 13.8 28.2 16 23.5 16H10.2C9.54 16 9 15.46 9 14.8V7.2Z"
                    fill="#3B185F"
                  />
                  {/* Nose accent */}
                  <path
                    d="M27.5 6.75C30.6 7.6 33.2 9.2 34.8 11C33.2 12.8 30.6 14.4 27.5 15.25V6.75Z"
                    fill="#290F44"
                  />
                  {/* Porthole window */}
                  <circle cx="21.5" cy="11" r="2.6" fill="#F2ECF9" stroke="#D8CBEB" strokeWidth="1" />
                </svg>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-ink-subtle px-0.5">
            <span>Launching portfolio</span>
            <span className="text-plum font-semibold tabular-nums">{progress}%</span>
          </div>
        </div>
      )}

      {/* Stage 2 & 3: Staggered Spring "Welcome" -> Bold "Wayne" */}
      {(stage === 'greeting' || stage === 'fading') && (
        <div className="text-center select-none">
          <h1
            aria-label="Welcome, Wayne"
            className="flex flex-col items-center justify-center gap-1.5"
          >
            <span
              aria-hidden="true"
              className="font-heading text-2xl sm:text-3xl font-medium text-ink-muted tracking-wide overflow-hidden py-1"
            >
              {WELCOME_CHARS.map((char, idx) => (
                <span
                  key={`welcome-${idx}`}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className="intro-letter"
                >
                  {char}
                </span>
              ))}
            </span>

            <span
              aria-hidden="true"
              className="font-heading text-5xl sm:text-6xl font-bold text-plum tracking-tight overflow-hidden py-1"
            >
              {NAME_CHARS.map((char, idx) => (
                <span
                  key={`wayne-${idx}`}
                  style={{ animationDelay: `${420 + idx * 75}ms` }}
                  className="intro-letter"
                >
                  {char}
                </span>
              ))}
            </span>
          </h1>
        </div>
      )}

      {/* Subtle Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed bottom-6 right-6 px-3 py-1.5 rounded-lg bg-white/90 hover:bg-plum-soft text-ink-subtle hover:text-plum border border-hairline hover:border-plum-border text-xs font-medium transition-colors shadow-sm"
      >
        Skip
      </button>
    </div>
  )
}
