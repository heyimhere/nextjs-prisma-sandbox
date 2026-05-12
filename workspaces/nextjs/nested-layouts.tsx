// EXERCISE: Nested layouts
// ─────────────────────────────────────────────────────────────────────────────
// Build a /dashboard route with a shared sidebar layout:
//   1. Create app/dashboard/layout.tsx — shared sidebar with nav links
//   2. Create app/dashboard/home/page.tsx — "Home" content
//   3. Create app/dashboard/settings/page.tsx — "Settings" content
//   4. The sidebar links navigate between home and settings
//      without re-rendering the sidebar
//
// KEY CONCEPT: layout.tsx wraps all pages in its segment and persists across navigations
// HINT: the sidebar goes in the layout, not in individual pages
// ─────────────────────────────────────────────────────────────────────────────

// ─── app/dashboard/layout.tsx ────────────────────────────────────────────────
// import Link from 'next/link'
//
// export default function DashboardLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <div className="flex h-screen">
//       <aside className="w-48 ...">
//         {/* TODO: nav links to /dashboard/home and /dashboard/settings */}
//       </aside>
//       <main className="flex-1 overflow-auto p-6">
//         {children}
//       </main>
//     </div>
//   )
// }

// ─── app/dashboard/home/page.tsx ─────────────────────────────────────────────
// export default function DashboardHome() {
//   return <h1>Dashboard Home</h1>
// }

// ─── app/dashboard/settings/page.tsx ─────────────────────────────────────────
// export default function DashboardSettings() {
//   return <h1>Settings</h1>
// }

export {};
