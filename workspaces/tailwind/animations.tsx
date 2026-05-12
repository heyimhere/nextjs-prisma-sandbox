// EXERCISE: Animations
// ─────────────────────────────────────────────────────────────────────────────
// Build three animation demos:
//   1. Button: transition background and scale on hover
//   2. Spinner: animate-spin on an SVG circle border element
//   3. Skeleton: animate-pulse on placeholder divs
//   4. BONUS: fade-in on mount using a custom @keyframes in globals.css
//
// KEY CONCEPT: transitions animate state changes; keyframes run continuously
// HINT: define the end state with hover: — transition-all handles the animation
// ─────────────────────────────────────────────────────────────────────────────

export default function AnimationsDemo() {
  return (
    <div className="p-8 space-y-10">

      {/* Demo 1: Hover transition */}
      <section>
        <p className="text-xs text-[#7c6af7] font-semibold mb-3">HOVER TRANSITION</p>
        {/* TODO: transition-all duration-200 ease-in-out */}
        {/* TODO: hover:scale-105 hover:bg-[#7c6af7] hover:shadow-lg */}
        <button className="px-6 py-3 rounded-xl bg-white/10 text-white font-semibold">
          Hover me
        </button>
      </section>

      {/* Demo 2: Spinner */}
      <section>
        <p className="text-xs text-[#7c6af7] font-semibold mb-3">SPINNER</p>
        {/* TODO: animate-spin on a border-based spinner */}
        {/* w-8 h-8 rounded-full border-2 border-white/20 border-t-[#7c6af7] animate-spin */}
        <div>Loading spinner here</div>
      </section>

      {/* Demo 3: Skeleton */}
      <section>
        <p className="text-xs text-[#7c6af7] font-semibold mb-3">SKELETON</p>
        {/* TODO: animate-pulse on grey placeholder blocks */}
        <div className="space-y-3">
          <div className="h-4 w-3/4 rounded bg-white/5" />
          <div className="h-4 w-1/2 rounded bg-white/5" />
          <div className="h-4 w-5/6 rounded bg-white/5" />
        </div>
        {/* Add animate-pulse to the parent or each div */}
      </section>

      {/* Demo 4: Custom fade-in (needs @keyframes in globals.css) */}
      <section>
        <p className="text-xs text-[#7c6af7] font-semibold mb-3">FADE IN</p>
        {/* TODO: add to globals.css:
            @keyframes fade-in { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: translateY(0) } }
            Then use: animate-[fade-in_0.3s_ease-out_forwards]
        */}
        <div className="p-4 rounded-xl border border-white/10 bg-white/5">
          I should fade in on mount
        </div>
      </section>
    </div>
  );
}
