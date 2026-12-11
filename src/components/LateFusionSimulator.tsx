import React, { useState } from 'react'
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react'

export const LateFusionSimulator: React.FC = () => {
  const [audioScore, setAudioScore] = useState<number>(85)
  const [visualScore, setVisualScore] = useState<number>(75)
  const [knockCount, setKnockCount] = useState<number>(3)
  const [isCoconutHsvValid, setIsCoconutHsvValid] = useState<boolean>(true)

  const audioFraction = audioScore / 100
  const visualFraction = visualScore / 100
  const passedHsvGate = isCoconutHsvValid
  const passedKnockGate = knockCount >= 2 && knockCount <= 4
  const scoreDiffPercent = Math.abs(audioScore - visualScore)
  const isConflictVeto = scoreDiffPercent > 40

  const finalProbability = 0.7 * audioFraction + 0.3 * visualFraction
  const finalScorePercent = Math.round(finalProbability * 100)

  let decision = ''
  let statusType: 'success' | 'warning' | 'error' = 'success'
  let explanation = ''

  if (!passedHsvGate) {
    decision = 'REJECTED: Non-Coconut Target'
    statusType = 'error'
    explanation = 'Gate 1 failed HSV chromatic thresholds. Scan aborted.'
  } else if (!passedKnockGate) {
    decision = 'INVALID: Knock Cadence'
    statusType = 'warning'
    explanation = `Gate 2 detected ${knockCount} strikes; 2–4 distinct strikes are required.`
  } else if (isConflictVeto) {
    decision = 'VETO: Sensor Divergence'
    statusType = 'warning'
    explanation = `Gate 3 flagged a ${scoreDiffPercent}% gap between audio and visual (>40% limit).`
  } else if (finalScorePercent >= 60) {
    decision = 'GRADE: Buko (Tender Meat)'
    statusType = 'success'
    explanation = 'Acoustic resonance and hue alignment confirm Grade A Buko (₱32/pc).'
  } else {
    decision = 'GRADE: Malauhog (Soft Jelly)'
    statusType = 'success'
    explanation = 'Lower resonance density indicates younger Malauhog stage (₱24/pc).'
  }

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 border border-hairline">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-hairline">
        <div>
          <h3 className="text-lg font-bold font-heading text-ink">
            70/30 Late Fusion Simulator
          </h3>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Adjust model confidences and sensor guardrails to test the on-device decision rule.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-sage-soft px-3 py-1.5 rounded-lg border border-sage-border font-mono text-xs text-sage self-start">
          <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true" />
          <span>&lt;180 ms (INT8 TFLite)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs sm:text-sm">
              <label htmlFor="audio-score-range" className="font-medium text-ink">
                Acoustic Model (70% Weight)
              </label>
              <span className="font-mono text-plum font-semibold">{audioScore}%</span>
            </div>
            <input
              id="audio-score-range"
              type="range"
              min="0"
              max="100"
              value={audioScore}
              onChange={(e) => setAudioScore(Number(e.target.value))}
              className="w-full h-1.5 bg-hairline rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs sm:text-sm">
              <label htmlFor="visual-score-range" className="font-medium text-ink">
                Visual Exocarp Model (30% Weight)
              </label>
              <span className="font-mono text-plum font-semibold">{visualScore}%</span>
            </div>
            <input
              id="visual-score-range"
              type="range"
              min="0"
              max="100"
              value={visualScore}
              onChange={(e) => setVisualScore(Number(e.target.value))}
              className="w-full h-1.5 bg-hairline rounded-lg cursor-pointer"
            />
          </div>

          <div className="pt-4 border-t border-hairline space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle block">
              Pre-Inference Guardrails
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                aria-pressed={isCoconutHsvValid}
                onClick={() => setIsCoconutHsvValid(!isCoconutHsvValid)}
                className={`p-3 rounded-xl border text-left transition-colors ${
                  isCoconutHsvValid
                    ? 'bg-sage-soft border-sage-border text-sage'
                    : 'bg-red-50 border-red-200 text-red-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold mb-1">
                  <span>Gate 1: HSV Color</span>
                  <span className="text-[11px] font-mono">
                    {isCoconutHsvValid ? 'PASSED' : 'BLOCKED'}
                  </span>
                </div>
                <div className="text-[11px] text-ink-muted">
                  {isCoconutHsvValid ? 'Valid coconut surface' : 'Non-coconut target'}
                </div>
              </button>

              <div className="p-3 rounded-xl border border-hairline bg-alabaster flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-semibold text-ink mb-1.5">
                  <span>Gate 2: Knocks</span>
                  <span
                    className={`text-[11px] font-mono ${
                      passedKnockGate ? 'text-sage' : 'text-ochre'
                    }`}
                  >
                    {knockCount} ({passedKnockGate ? 'Valid' : 'Invalid'})
                  </span>
                </div>
                <div className="flex gap-1" role="group" aria-label="Knock count">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      aria-pressed={knockCount === num}
                      onClick={() => setKnockCount(num)}
                      className={`flex-1 py-1 text-xs font-mono rounded-md border transition-colors ${
                        knockCount === num
                          ? 'bg-plum text-white border-plum font-semibold'
                          : 'bg-white text-ink-muted border-hairline hover:border-plum-border'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Result Readout */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-alabaster border border-hairline rounded-xl p-5 space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] text-ink-subtle pb-2 border-b border-hairline font-mono uppercase">
              <span>Fusion Output</span>
              <span>Edge Telemetry</span>
            </div>

            <div className="p-3.5 bg-white rounded-xl font-mono text-xs text-ink-muted space-y-2 border border-hairline">
              <div>
                P_final = 0.70({audioFraction.toFixed(2)}) + 0.30({visualFraction.toFixed(2)})
              </div>
              <div className="text-ink font-semibold pt-2 border-t border-hairline flex justify-between">
                <span>Weighted Score</span>
                <span className="text-plum">{finalScorePercent}%</span>
              </div>
              <div className="text-[11px] flex justify-between">
                <span>Divergence</span>
                <span className={isConflictVeto ? 'text-ochre font-semibold' : 'text-ink-subtle'}>
                  {scoreDiffPercent}% {isConflictVeto ? '(Veto >40%)' : '(OK)'}
                </span>
              </div>
            </div>

            <div
              className={`p-3.5 rounded-xl border ${
                statusType === 'success'
                  ? 'bg-sage-soft border-sage-border text-sage'
                  : statusType === 'warning'
                  ? 'bg-ochre-soft border-ochre-border text-ochre'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-xs sm:text-sm mb-1">
                {statusType === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />}
                {statusType === 'warning' && <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />}
                {statusType === 'error' && <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />}
                <span>{decision}</span>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">{explanation}</p>
            </div>
          </div>

          <div className="pt-2.5 border-t border-hairline text-[11px] text-ink-subtle flex justify-between font-mono">
            <span>YOLOv8-cls INT8</span>
            <span>Pure-Dart DSP</span>
          </div>
        </div>
      </div>
    </div>
  )
}
