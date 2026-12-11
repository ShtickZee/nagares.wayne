import React, { useState, useRef, Suspense, lazy } from 'react'
import {
  ExternalLink,
  Download,
  Cpu,
  Smartphone,
  Server,
  Layers,
  Zap,
  Database,
  Check,
} from 'lucide-react'
import { GithubIcon } from './GithubIcon'
import { NIYOSENSE_DETAILS } from '../data/portfolioData'
import { SimulatorSkeleton } from './Skeletons'

const LateFusionSimulator = lazy(() =>
  import('./LateFusionSimulator').then((m) => ({ default: m.LateFusionSimulator }))
)

type TabId = 'overview' | 'simulator' | 'architecture'

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Device Showcase', icon: Layers },
  { id: 'simulator', label: 'Fusion Simulator', icon: Zap },
  { id: 'architecture', label: 'Architecture & Sync', icon: Server },
]

export const NiyoSenseShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('overview')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex: number | null = null
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % TABS.length
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + TABS.length) % TABS.length
    else if (e.key === 'Home') nextIndex = 0
    else if (e.key === 'End') nextIndex = TABS.length - 1

    if (nextIndex !== null) {
      e.preventDefault()
      setActiveTab(TABS[nextIndex].id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <section id="niyosense" className="py-20 border-t border-hairline bg-alabaster">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-sage-soft text-sage border border-sage-border mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true" />
              <span>Flagship Capstone &bull; {NIYOSENSE_DETAILS.status}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-ink tracking-tight">
              {NIYOSENSE_DETAILS.title}
            </h2>
            <p className="text-ink-muted text-sm sm:text-base mt-1.5 max-w-xl">
              {NIYOSENSE_DETAILS.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={NIYOSENSE_DETAILS.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-plum hover:bg-plum-hover text-white font-medium text-xs transition-colors shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Live Portal</span>
            </a>
            <a
              href={NIYOSENSE_DETAILS.apkUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white hover:bg-plum-soft text-plum font-medium text-xs border border-plum-border transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>APK (v1.5.2)</span>
            </a>
            <a
              href={NIYOSENSE_DETAILS.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white hover:bg-alabaster text-ink-muted hover:text-plum font-medium text-xs border border-hairline hover:border-plum-border transition-colors"
              aria-label="View NiyoSense GitHub source"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Source</span>
            </a>
          </div>
        </div>

        {/* Compact Role Metadata Bar */}
        <div className="bg-white border border-hairline rounded-xl px-4 py-3 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-ochre uppercase tracking-wider text-[11px]">Role:</span>
            <span className="font-medium text-ink">{NIYOSENSE_DETAILS.role}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-ink-muted">
            <span className="px-2 py-0.5 rounded bg-plum-soft text-plum border border-plum-border/60">
              YOLOv8 &bull; INT8 TFLite
            </span>
            <span className="px-2 py-0.5 rounded bg-alabaster text-ink-muted border border-hairline">
              Flutter &bull; Django 6.1
            </span>
          </div>
        </div>

        {/* Accessible Tablist */}
        <div
          role="tablist"
          aria-label="NiyoSense project views"
          className="flex items-center gap-6 mb-8 border-b border-hairline overflow-x-auto"
        >
          {TABS.map((tab, idx) => {
            const Icon = tab.icon
            const isSelected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el
                }}
                type="button"
                role="tab"
                id={`niyosense-tab-${tab.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative pb-3 text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap ${isSelected ? 'text-plum' : 'text-ink-muted hover:text-ink'
                  }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-plum rounded-full"
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Tab 1: Device Showcase */}
        <div
          role="tabpanel"
          id="niyosense-panel-overview"
          aria-labelledby="niyosense-tab-overview"
          hidden={activeTab !== 'overview'}
        >
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Web Portal Mockup */}
                <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-hairline shadow-sm">
                  <div className="flex items-center justify-between pb-3.5 border-b border-hairline text-xs text-ink-subtle">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-plum/30" aria-hidden="true" />
                      <span className="font-mono text-[11px] text-ink-muted">
                        niyosense.me/dashboard
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-sage font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true" />
                      Cloudflare Edge
                    </span>
                  </div>

                  <div className="mt-4 bg-alabaster rounded-xl p-4 border border-hairline space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-hairline">
                      <div>
                        <div className="text-[11px] text-ink-subtle uppercase tracking-wide">
                          Harvest Portal
                        </div>
                        <div className="text-sm font-semibold text-ink">
                          Batangas Sector 4 &bull; Batch #849
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] text-ink-subtle uppercase tracking-wide">
                          Valuation
                        </div>
                        <div className="text-sm font-semibold text-sage">
                          &#8369;32.00 / pc (Buko)
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="bg-white p-3 rounded-lg border border-hairline">
                        <div className="text-[11px] text-ink-subtle">Total Scans</div>
                        <div className="text-base sm:text-lg font-bold text-ink mt-0.5 font-heading">
                          1,482
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-hairline">
                        <div className="text-[11px] text-ink-subtle">Buko Yield</div>
                        <div className="text-base sm:text-lg font-bold text-sage mt-0.5 font-heading">
                          73.4%
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-hairline">
                        <div className="text-[11px] text-ink-subtle">Variance</div>
                        <div className="text-base sm:text-lg font-bold text-plum mt-0.5 font-heading">
                          0.0%
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-hairline flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[11px] text-ink-muted">
                        Kamalig-Shed-A_Device-02
                      </span>
                      <span className="text-sage font-medium text-[11px]">
                        12 Scans Synced &bull; Late Fusion Pass
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-ink-subtle font-mono">
                    <span>Django 6.1 &bull; PostgreSQL 16</span>
                    <span>Render Cloud</span>
                  </div>
                </div>

                {/* Mobile Client Mockup */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-[280px] sm:w-[296px] rounded-[34px] border-[5px] border-ink bg-white p-4 shadow-md">
                    <div className="w-20 h-2.5 bg-ink/10 rounded-full mx-auto mb-3.5" />

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs pb-2 border-b border-hairline">
                        <span className="font-semibold text-ink font-heading">NiyoSense Field</span>
                        <span className="bg-sage-soft text-sage px-2 py-0.5 rounded text-[10px] font-medium border border-sage-border">
                          Offline Ready
                        </span>
                      </div>

                      <div className="relative h-36 rounded-xl bg-alabaster border border-hairline flex flex-col items-center justify-center p-3 text-center">
                        <div className="w-10 h-10 rounded-full bg-plum-soft border border-plum-border flex items-center justify-center text-lg mb-1.5" aria-hidden="true">
                          🥥
                        </div>
                        <div className="text-xs font-semibold text-ink">Target Aligned</div>
                        <div className="text-[10px] text-ink-subtle mt-0.5">
                          HSV Passed &bull; 3 Knocks
                        </div>

                        <div className="mt-2.5 w-full bg-white border border-hairline px-2.5 py-1 rounded-md text-[10px] flex justify-between">
                          <span className="text-ink-muted">Audio: 88%</span>
                          <span className="text-plum font-semibold">P_final: 84% Buko</span>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-alabaster border border-hairline space-y-1.5">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-ink-subtle">SQLite Queue</span>
                          <span className="text-ink font-medium">8 pending</span>
                        </div>
                        <div className="w-full bg-hairline h-1.5 rounded-full overflow-hidden">
                          <div className="bg-plum h-full w-2/3 rounded-full" />
                        </div>
                      </div>

                      <div className="w-full py-2 bg-plum text-white font-medium text-xs rounded-lg text-center">
                        Scan Batch (&lt;1s)
                      </div>
                    </div>

                    <div className="w-16 h-1 bg-ink/15 rounded-full mx-auto mt-4" />
                  </div>
                </div>
              </div>

              {/* Concise 3-Column Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-white rounded-2xl p-5 border border-hairline">
                  <div className="w-9 h-9 rounded-lg bg-plum-soft border border-plum-border flex items-center justify-center text-plum mb-3">
                    <Cpu className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold font-heading text-ink mb-1">
                    Dual YOLOv8 Inference
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    Separate visual and 128-band Mel-spectrogram models quantized to INT8 for sub-1s CPU inference.
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-hairline text-[11px] font-mono text-ink-subtle">
                    img_best_v2.tflite + spec_best_v2.tflite
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-hairline">
                  <div className="w-9 h-9 rounded-lg bg-plum-soft border border-plum-border flex items-center justify-center text-plum mb-3">
                    <Smartphone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold font-heading text-ink mb-1">
                    Offline-First Mobile
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    ACID-compliant SQLite queue records field batches without cellular signal and syncs on reconnect.
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-hairline text-[11px] font-mono text-ink-subtle">
                    Flutter 3 &bull; SQLite 3 &bull; tflite_flutter
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-hairline">
                  <div className="w-9 h-9 rounded-lg bg-plum-soft border border-plum-border flex items-center justify-center text-plum mb-3">
                    <Database className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold font-heading text-ink mb-1">
                    Django &amp; Cloud Ledger
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    Centralized REST API handling batch sync, dynamic pricing, and audit logs behind Cloudflare Edge.
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-hairline text-[11px] font-mono text-ink-subtle">
                    Django REST &bull; PostgreSQL 16
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Tab 2: Late Fusion Simulator */}
        <div
          role="tabpanel"
          id="niyosense-panel-simulator"
          aria-labelledby="niyosense-tab-simulator"
          hidden={activeTab !== 'simulator'}
        >
          {activeTab === 'simulator' && (
            <Suspense fallback={<SimulatorSkeleton />}>
              <LateFusionSimulator />
            </Suspense>
          )}
        </div>

        {/* Tab 3: Architecture & Sync */}
        <div
          role="tabpanel"
          id="niyosense-panel-architecture"
          aria-labelledby="niyosense-tab-architecture"
          hidden={activeTab !== 'architecture'}
        >
          {activeTab === 'architecture' && (
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-hairline space-y-6">
              <div>
                <h3 className="text-lg font-bold font-heading text-ink">
                  End-to-End Pipeline
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted mt-1">
                  From sensor capture and on-device TFLite inference to atomic cloud synchronization.
                </p>
              </div>

              <div className="bg-alabaster border border-hairline rounded-xl p-5 space-y-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-ochre">
                  1. Edge Field Device (Offline)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 bg-white border border-hairline rounded-lg">
                    <div className="font-semibold text-ink">Camera Frame</div>
                    <div className="text-[11px] text-ink-subtle mt-0.5">224&times;224 Exocarp (30%)</div>
                  </div>
                  <div className="p-3 bg-white border border-hairline rounded-lg">
                    <div className="font-semibold text-ink">Knock Audio</div>
                    <div className="text-[11px] text-ink-subtle mt-0.5">128-Band STFT (70%)</div>
                  </div>
                  <div className="p-3 bg-plum-soft border border-plum-border rounded-lg">
                    <div className="font-semibold text-plum">Late Fusion</div>
                    <div className="text-[11px] text-ink-muted mt-0.5">&lt;1.0s on-device</div>
                  </div>
                  <div className="p-3 bg-white border border-hairline rounded-lg">
                    <div className="font-semibold text-ink">SQLite 3 Queue</div>
                    <div className="text-[11px] text-ink-subtle mt-0.5">ACID local cache</div>
                  </div>
                </div>

                <div className="text-xs font-semibold uppercase tracking-wider text-ochre pt-2 border-t border-hairline">
                  2. Cloud Synchronization
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-white border border-hairline rounded-lg">
                    <div className="font-semibold text-ink">Session Handshake</div>
                    <div className="text-[11px] text-ink-subtle mt-0.5">Dynamic token pairing</div>
                  </div>
                  <div className="p-3 bg-white border border-hairline rounded-lg">
                    <div className="font-semibold text-ink">Django REST API</div>
                    <div className="text-[11px] text-ink-subtle mt-0.5">JWT &bull; Cloudflare Proxy</div>
                  </div>
                  <div className="p-3 bg-white border border-hairline rounded-lg">
                    <div className="font-semibold text-ink">PostgreSQL 16</div>
                    <div className="text-[11px] text-ink-subtle mt-0.5">Render Cloud Ledger</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-ink-muted">
                {NIYOSENSE_DETAILS.contributions.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-alabaster border border-hairline"
                  >
                    <Check className="w-3.5 h-3.5 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-hairline">
                {NIYOSENSE_DETAILS.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-alabaster border border-hairline text-xs text-ink-muted font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
