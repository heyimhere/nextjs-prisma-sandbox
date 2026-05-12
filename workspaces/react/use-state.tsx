// EXERCISE: useState
// ─────────────────────────────────────────────────────────────────────────────
// Build a Counter component with:
//   - A displayed count (number)
//   - An Increment (+1) button
//   - A Decrement (-1) button
//   - A Reset button (back to 0)
//   - The count should appear red when negative, green when positive, white when zero
//
// KEY CONCEPT: useState returns a [value, setter] tuple
// HINT: setter can take an updater fn: setCount(prev => prev + 1)
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React from 'react';

// TODO: Define a TypeScript type/interface for any props (there are none here,
//       but practice declaring the component with explicit typing)

export default function Counter() {
  // TODO: Declare your count state variable using useState
  // const [count, setCount] = useState(???)

  // TODO: Derive a CSS class for the count color based on the current value

  return (
    <div className="p-8 flex flex-col items-center gap-6">
      <h2 className="text-lg font-semibold text-white">Counter</h2>

      {/* TODO: Display the count with conditional color styling */}
      <span className="text-5xl font-bold font-mono">???</span>

      <div className="flex gap-3">
        {/* TODO: Decrement button */}
        <button className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-white">
          −1
        </button>

        {/* TODO: Reset button */}
        <button className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-white">
          Reset
        </button>

        {/* TODO: Increment button */}
        <button className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-white">
          +1
        </button>
      </div>
    </div>
  );
}
