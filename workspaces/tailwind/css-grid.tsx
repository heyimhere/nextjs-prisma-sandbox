// EXERCISE: CSS Grid
// ─────────────────────────────────────────────────────────────────────────────
// Build a responsive dashboard using Tailwind grid utilities:
//   1. 12-column grid: sidebar spans 3, main spans 9
//   2. Inside main: 3-column card grid (1 column on mobile)
//   3. A "featured" card that spans 2 columns and 2 rows
//
// KEY CONCEPT: grid + grid-cols-12 + col-span-* for explicit placement
// HINT: auto-fit with minmax: grid-cols-[repeat(auto-fit,minmax(200px,1fr))]
// ─────────────────────────────────────────────────────────────────────────────

export default function CssGridDemo() {
  return (
    <div className="p-6">
      {/* TODO: Outer 12-column grid */}
      <div>
        {/* TODO: Sidebar — col-span-3, bg, min-h-screen */}
        <aside>Sidebar</aside>

        {/* TODO: Main content area — col-span-9 */}
        <main>
          <h1 className="text-xl font-bold text-white mb-4">Dashboard</h1>

          {/* TODO: 3-column responsive card grid — grid-cols-1 md:grid-cols-3 gap-4 */}
          <div>
            {/* TODO: Featured card — col-span-2 row-span-2 */}
            <div>Featured Card</div>

            {/* TODO: Regular cards */}
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i}>Card {i + 1}</div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
