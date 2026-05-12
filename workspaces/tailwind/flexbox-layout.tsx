// EXERCISE: Flexbox layout
// ─────────────────────────────────────────────────────────────────────────────
// Build a page shell using Tailwind flex utilities:
//   1. Outer wrapper: full height, flex-row (sidebar + main)
//   2. Sidebar: fixed width (w-52), shrink-0, flex-col navigation
//   3. Main area: flex-1 (grows to fill), overflow-y-auto
//   4. Inside main: a top navbar (flex, items-center, justify-between)
//   5. Below navbar: a card grid (flex, flex-wrap, gap-4)
//
// KEY CONCEPT: flex-1 grows; shrink-0 prevents shrinking; gap replaces margins
// ─────────────────────────────────────────────────────────────────────────────

export default function FlexboxLayoutDemo() {
  return (
    // TODO: outer wrapper — flex h-screen
    <div>
      {/* TODO: Sidebar — w-52 shrink-0 flex flex-col bg-[#0e0e1a] border-r */}
      <aside>
        <p className="text-sm text-[#555566] p-4">Sidebar nav</p>
        {/* TODO: nav items as flex-col links */}
      </aside>

      {/* TODO: Main — flex-1 flex flex-col overflow-hidden */}
      <main>
        {/* TODO: Navbar — flex items-center justify-between px-6 py-4 border-b */}
        <nav>
          <span>Logo</span>
          <span>User menu</span>
        </nav>

        {/* TODO: Content — flex-1 overflow-y-auto p-6 */}
        <div>
          {/* TODO: Card grid — flex flex-wrap gap-4 */}
          {Array.from({ length: 6 }).map((_, i) => (
            // TODO: Card — w-48 h-32 rounded-xl border border-white/10 bg-white/5
            <div key={i}>Card {i + 1}</div>
          ))}
        </div>
      </main>
    </div>
  );
}
