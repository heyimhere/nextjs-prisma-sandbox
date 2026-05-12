// EXERCISE: useMemo / useCallback
// ─────────────────────────────────────────────────────────────────────────────
// Build a filterable number list:
//   - Generate 1000 numbers once (0..999) — memoize this
//   - A text input filters the list (shows numbers whose string representation contains the input)
//   - Wrap the filter change handler in useCallback
//   - Add console.log inside the filtering logic to verify it only runs when filter text changes
//
// KEY CONCEPT: useMemo caches a computed value; useCallback caches a function reference
// HINT: useMemo(() => computation, [dep]) — re-runs only when dep changes
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useState, useMemo, useCallback } from 'react';

export default function FilterableList() {
  const [filterText, setFilterText] = useState('');

  // TODO: Generate 1000 numbers using useMemo with an empty dep array

  // TODO: Filter numbers using useMemo, depending on [numbers, filterText]
  //       Add console.log('filtering...') inside to verify memoization works

  // TODO: Wrap the onChange handler in useCallback

  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold text-white mb-4">Filterable List</h2>
      {/* TODO: Input that calls the memoized handler */}
      <input
        type="text"
        placeholder="Filter numbers..."
        className="w-full mb-4 px-4 py-2 rounded bg-white/10 text-white placeholder-white/30 border border-white/10"
      />
      {/* TODO: Display count of filtered items */}
      <p className="text-sm text-[#8888aa] mb-3">Showing ??? of 1000</p>
      {/* TODO: Display first 20 filtered results */}
      <div className="grid grid-cols-5 gap-2">
        {/* filtered.slice(0, 20).map(...) */}
      </div>
    </div>
  );
}
