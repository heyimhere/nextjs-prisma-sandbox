// EXERCISE: lazy + Suspense
// ─────────────────────────────────────────────────────────────────────────────
// Build a page with a "Show Chart" toggle:
//   - The chart component is lazy-loaded (only downloaded when shown)
//   - Wrap it in <Suspense> with a skeleton fallback
//   - Verify: the chart chunk only loads when the button is clicked
//
// KEY CONCEPT: React.lazy splits the component into a separate JS chunk
// HINT: lazy(() => import('./HeavyChart')) — the import fires on first render, not import time
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useState, lazy, Suspense } from 'react';

// TODO: Lazily import HeavyChart from './heavy-chart' (create that file below)
// const HeavyChart = lazy(() => import('./heavy-chart'))

// TODO: Build a ChartSkeleton loading fallback (pulsing placeholder)
function ChartSkeleton() {
  return (
    <div className="animate-pulse h-48 rounded-xl bg-white/5 border border-white/10" />
  );
}

// ─── Create this file as workspaces/react/heavy-chart.tsx ───────────────────
// It should be a default export — a "heavy" component (big placeholder is fine)
// export default function HeavyChart() {
//   return <div className="h-48 ...">Chart loaded!</div>
// }
// ─────────────────────────────────────────────────────────────────────────────

export default function LazyDemo() {
  const [show, setShow] = useState(false);

  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold text-white mb-4">Lazy + Suspense</h2>
      <button
        onClick={() => setShow((v) => !v)}
        className="px-4 py-2 rounded bg-[#7c6af7] text-white mb-6"
      >
        {show ? 'Hide' : 'Show'} Chart
      </button>

      {show && (
        // TODO: wrap HeavyChart in Suspense with ChartSkeleton as fallback
        <div>
          {/* <Suspense fallback={<ChartSkeleton />}><HeavyChart /></Suspense> */}
          <ChartSkeleton />
        </div>
      )}
    </div>
  );
}
