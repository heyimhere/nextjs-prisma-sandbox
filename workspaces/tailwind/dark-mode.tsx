// EXERCISE: Dark mode
// ─────────────────────────────────────────────────────────────────────────────
// Build a card component that adapts to dark mode:
//   1. Light mode: white bg, dark text, grey border
//   2. Dark mode: slate-900 bg, white text, white/10 border
//   3. Use a CSS variable from globals.css for the brand color
//      that changes between light/dark via @theme or media query
//   4. BONUS: Add a manual dark toggle by setting class="dark" on <html>
//
// KEY CONCEPT: dark: prefix overrides in dark mode (media or class strategy)
// HINT: Tailwind 4 auto-generates bg-accent utility for @theme --color-accent
// ─────────────────────────────────────────────────────────────────────────────

export default function DarkModeCard() {
  return (
    <div className="p-8 flex gap-4">
      {/* TODO: Card with dark: variants */}
      {/* bg-white dark:bg-slate-900 */}
      {/* text-gray-900 dark:text-white */}
      {/* border border-gray-200 dark:border-white/10 */}
      <div className="rounded-xl p-6 border">
        <h2 className="font-bold mb-2">Card Title</h2>
        <p className="text-sm">Card description text here.</p>
        {/* TODO: Button using the brand CSS variable */}
        {/* bg-[--color-accent] or bg-accent if using @theme token */}
        <button className="mt-4 px-4 py-2 rounded text-white text-sm">
          Action
        </button>
      </div>

      {/* TODO: Badge component that changes color in dark mode */}
      <div>
        {/* bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 */}
        <span className="px-2 py-1 rounded text-xs font-semibold">
          Label
        </span>
      </div>
    </div>
  );
}
