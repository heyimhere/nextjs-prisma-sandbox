// EXERCISE: Parallel routes
// ─────────────────────────────────────────────────────────────────────────────
// Build a dashboard with two parallel slots:
//   @team   — renders a team member list
//   @stats  — renders a stats/chart placeholder
//
// Both render simultaneously at /dashboard
//
// File structure:
//   app/dashboard/layout.tsx        — receives team and stats as props
//   app/dashboard/@team/page.tsx    — team member list
//   app/dashboard/@stats/page.tsx   — stats placeholder
//   app/dashboard/@team/default.tsx — fallback for non-matching navigations
//   app/dashboard/@stats/default.tsx
//
// KEY CONCEPT: @slot folders create parallel segments passed as layout props
// HINT: add default.tsx to each slot — shown when the slot has no matching page
// ─────────────────────────────────────────────────────────────────────────────

// ─── app/dashboard/layout.tsx ────────────────────────────────────────────────
// export default function DashboardLayout({
//   children,
//   team,
//   stats,
// }: {
//   children: React.ReactNode
//   team: React.ReactNode
//   stats: React.ReactNode
// }) {
//   return (
//     <div className="p-8">
//       <h1>Dashboard</h1>
//       {children}
//       <div className="grid grid-cols-2 gap-6 mt-6">
//         <div>{team}</div>
//         <div>{stats}</div>
//       </div>
//     </div>
//   )
// }

// ─── app/dashboard/@team/page.tsx ────────────────────────────────────────────
// export default function TeamSlot() {
//   return <div>Team members list</div>
// }

// ─── app/dashboard/@stats/page.tsx ───────────────────────────────────────────
// export default function StatsSlot() {
//   return <div>Stats chart placeholder</div>
// }

// ─── app/dashboard/@team/default.tsx ─────────────────────────────────────────
// export default function TeamDefault() {
//   return <div>Select a team</div>
// }

export {};
