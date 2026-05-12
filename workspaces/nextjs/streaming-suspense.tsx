// EXERCISE: Streaming + Suspense
// ─────────────────────────────────────────────────────────────────────────────
// Build a page with progressive rendering:
//   1. A fast section (renders instantly — static or quick data)
//   2. A slow section (async component that simulates a 2-second fetch)
//   3. Wrap the slow section in <Suspense> with a skeleton fallback
//   4. The fast section should appear immediately; slow streams in after 2s
//
// CREATE: app/streaming-demo/page.tsx
//
// KEY CONCEPT: Suspense boundaries stream independently — no need to wait for the slowest one
// HINT: the slow component is just a regular async Server Component — no special config needed
// ─────────────────────────────────────────────────────────────────────────────

// ─── app/streaming-demo/page.tsx ─────────────────────────────────────────────
// import { Suspense } from 'react'
//
// // Renders immediately
// function FastSection() {
//   return <div>I loaded instantly!</div>
// }
//
// // Simulates a slow data fetch
// async function SlowSection() {
//   // TODO: await delay(2000)
//   return <div>I took 2 seconds to load</div>
// }
//
// function SlowSectionSkeleton() {
//   return <div className="animate-pulse h-24 bg-white/5 rounded-xl" />
// }
//
// export default function StreamingDemoPage() {
//   return (
//     <div className="p-8 space-y-6">
//       <FastSection />
//       {/* TODO: Wrap SlowSection in Suspense */}
//       <SlowSection />
//     </div>
//   )
// }

export {};
