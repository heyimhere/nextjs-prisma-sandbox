// EXERCISE: loading.tsx pattern
// ─────────────────────────────────────────────────────────────────────────────
// Add a loading.tsx to the /dashboard route:
//   1. Create app/dashboard/loading.tsx — a pulsing skeleton UI
//   2. Make app/dashboard/page.tsx slow (simulate 2s delay)
//   3. Navigate to /dashboard and verify the skeleton shows immediately
//
// KEY CONCEPT: loading.tsx automatically wraps the page in <Suspense>
// HINT: the loading component must be synchronous (not async)
// ─────────────────────────────────────────────────────────────────────────────

// ─── app/dashboard/loading.tsx ───────────────────────────────────────────────
// export default function DashboardLoading() {
//   return (
//     <div className="p-8 space-y-4 animate-pulse">
//       {/* TODO: skeleton header */}
//       <div className="h-8 w-48 rounded bg-white/5" />
//       {/* TODO: skeleton grid of cards */}
//       <div className="grid grid-cols-3 gap-4">
//         {Array.from({ length: 6 }).map((_, i) => (
//           <div key={i} className="h-24 rounded-xl bg-white/5" />
//         ))}
//       </div>
//     </div>
//   )
// }

// ─── app/dashboard/page.tsx ──────────────────────────────────────────────────
// Make this page slow to trigger the loading state:
//
// async function getStats() {
//   // TODO: simulate delay: await new Promise(r => setTimeout(r, 2000))
//   return { users: 123, posts: 456, comments: 789 }
// }
//
// export default async function DashboardPage() {
//   const stats = await getStats()
//   return (
//     <div className="p-8">
//       <h1>Dashboard</h1>
//       {/* TODO: display stats */}
//     </div>
//   )
// }

export {};
