import React from 'react'

export const SimulatorSkeleton: React.FC = () => (
  <>
    <p className="sr-only" role="status">
      Loading Late Fusion Simulator...
    </p>
    <div
      aria-busy="true"
      aria-hidden="true"
      className="bg-white rounded-2xl p-6 md:p-8 border border-hairline"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-hairline">
        <div className="space-y-2">
          <div className="h-5 w-56 rounded-md skeleton-block skeleton-shimmer" />
          <div className="h-3.5 w-80 max-w-full rounded-md skeleton-block skeleton-shimmer" />
        </div>
        <div className="h-8 w-36 rounded-lg skeleton-block skeleton-shimmer" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2.5">
            <div className="flex justify-between">
              <div className="h-4 w-40 rounded skeleton-block skeleton-shimmer" />
              <div className="h-4 w-10 rounded skeleton-block skeleton-shimmer" />
            </div>
            <div className="h-2 w-full rounded-full skeleton-block skeleton-shimmer" />
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between">
              <div className="h-4 w-44 rounded skeleton-block skeleton-shimmer" />
              <div className="h-4 w-10 rounded skeleton-block skeleton-shimmer" />
            </div>
            <div className="h-2 w-full rounded-full skeleton-block skeleton-shimmer" />
          </div>

          <div className="pt-4 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="h-16 rounded-xl skeleton-block skeleton-shimmer" />
            <div className="h-16 rounded-xl skeleton-block skeleton-shimmer" />
          </div>
        </div>

        <div className="lg:col-span-5 bg-alabaster border border-hairline rounded-xl p-5 space-y-3">
          <div className="h-3.5 w-32 rounded skeleton-block skeleton-shimmer" />
          <div className="h-24 rounded-xl skeleton-block skeleton-shimmer" />
          <div className="h-20 rounded-xl skeleton-block skeleton-shimmer" />
        </div>
      </div>
    </div>
  </>
)

export const ResumeModalSkeleton: React.FC = () => (
  <div
    role="status"
    aria-label="Loading resume preview"
    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm"
  >
    <div
      aria-busy="true"
      aria-hidden="true"
      className="w-full max-w-4xl bg-white border border-hairline rounded-2xl shadow-2xl p-6 sm:p-10 space-y-6"
    >
      <div className="flex flex-col items-center gap-2 pb-5 border-b border-hairline">
        <div className="h-7 w-60 rounded-md skeleton-block skeleton-shimmer" />
        <div className="h-4 w-72 rounded-md skeleton-block skeleton-shimmer" />
      </div>
      <div className="space-y-2">
        <div className="h-3.5 w-24 rounded skeleton-block skeleton-shimmer" />
        <div className="h-3.5 w-full rounded skeleton-block skeleton-shimmer" />
        <div className="h-3.5 w-4/5 rounded skeleton-block skeleton-shimmer" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="h-20 rounded-xl skeleton-block skeleton-shimmer" />
        <div className="h-20 rounded-xl skeleton-block skeleton-shimmer" />
      </div>
    </div>
  </div>
)
