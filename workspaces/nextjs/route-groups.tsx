// EXERCISE: Route groups
// ─────────────────────────────────────────────────────────────────────────────
// Organize routes with parentheses folders that don't affect the URL:
//   1. Create app/(marketing)/about/page.tsx → accessible at /about
//   2. Create app/(marketing)/pricing/page.tsx → accessible at /pricing
//   3. Create app/(marketing)/layout.tsx → marketing layout (top nav)
//   4. Create app/(app)/dashboard/page.tsx → accessible at /dashboard
//   5. Create app/(app)/layout.tsx → minimal app layout
//
// KEY CONCEPT: (group) folders organize routes without adding URL segments
// HINT: you can have separate layouts for each group — even separate root html/body
// ─────────────────────────────────────────────────────────────────────────────

// ─── app/(marketing)/layout.tsx ──────────────────────────────────────────────
// A marketing layout with a header nav:
//   <header>
//     <nav>About | Pricing</nav>
//   </header>
//   <main>{children}</main>

// ─── app/(marketing)/about/page.tsx ──────────────────────────────────────────
// export default function AboutPage() {
//   return <h1>About Us</h1>
// }

// ─── app/(marketing)/pricing/page.tsx ────────────────────────────────────────
// export default function PricingPage() {
//   return <h1>Pricing</h1>
// }

// ─── app/(app)/layout.tsx ────────────────────────────────────────────────────
// Minimal layout for the app section:
//   <div className="min-h-screen bg-slate-950">{children}</div>

// ─── app/(app)/dashboard/page.tsx ────────────────────────────────────────────
// export default function AppDashboard() {
//   return <h1>App Dashboard</h1>
// }

export {};
