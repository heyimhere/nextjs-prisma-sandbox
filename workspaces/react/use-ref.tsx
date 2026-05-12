// EXERCISE: useRef
// ─────────────────────────────────────────────────────────────────────────────
// Build a stopwatch with:
//   - Displayed elapsed time in seconds (e.g. "4s")
//   - Start button
//   - Stop button
//   - Reset button (stops and resets to 0)
//
// Requirements:
//   - Use a ref to hold the interval ID (not state — changing it shouldn't re-render)
//   - Only the elapsed time needs to be state (it drives the display)
//
// KEY CONCEPT: ref.current is a mutable box that persists across renders
// HINT: store setInterval's return value in intervalRef.current so you can clearInterval it
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useState, useRef } from 'react';

export default function Stopwatch() {
  // TODO: State for elapsed seconds
  // TODO: Ref for the interval ID (useRef<ReturnType<typeof setInterval> | null>(null))

  function start() {
    // TODO: Start an interval that increments elapsed every second
    // TODO: Store the interval ID in the ref
  }

  function stop() {
    // TODO: Clear the interval using the ref
  }

  function reset() {
    // TODO: Stop and reset elapsed to 0
  }

  return (
    <div className="p-8 flex flex-col items-center gap-6">
      <h2 className="text-lg font-semibold text-white">Stopwatch</h2>
      {/* TODO: Display elapsed time */}
      <span className="text-5xl font-mono font-bold text-white">0s</span>
      <div className="flex gap-3">
        <button onClick={start} className="px-4 py-2 rounded bg-emerald-700 hover:bg-emerald-600 text-white">Start</button>
        <button onClick={stop} className="px-4 py-2 rounded bg-amber-700 hover:bg-amber-600 text-white">Stop</button>
        <button onClick={reset} className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-white">Reset</button>
      </div>
    </div>
  );
}
