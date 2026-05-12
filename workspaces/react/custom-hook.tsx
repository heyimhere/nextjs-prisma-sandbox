// EXERCISE: Custom hooks
// ─────────────────────────────────────────────────────────────────────────────
// Build useLocalStorage<T>(key: string, initialValue: T):
//   - Reads from localStorage on mount (parse JSON, fall back to initialValue on error)
//   - Returns [storedValue, setValue] — same signature as useState
//   - Syncs changes back to localStorage via useEffect
//   - Works with any serializable type T
//
// KEY CONCEPT: a custom hook is just a function named useXxx that can call other hooks
// HINT: lazy initializer in useState avoids running on every render:
//       useState(() => { try { return JSON.parse(...) } catch { return initial } })
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useState, useEffect } from 'react';

// TODO: Implement useLocalStorage<T>
function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  // TODO: Initialize state lazily from localStorage
  // TODO: useEffect to sync value changes back to localStorage
  // TODO: Return [value, setValue]
  throw new Error('Not implemented');
}

// Demo component — do not modify the shape, only implement the hook
export default function LocalStorageDemo() {
  const [name, setName] = useLocalStorage('sandbox-name', '');

  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold text-white mb-4">useLocalStorage Demo</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type a name — it persists across refreshes"
        className="w-full px-4 py-2 rounded bg-white/10 text-white placeholder-white/30 border border-white/10"
      />
      <p className="mt-3 text-sm text-[#8888aa]">
        Stored value: <code className="text-[#a594f9]">{JSON.stringify(name)}</code>
      </p>
    </div>
  );
}
