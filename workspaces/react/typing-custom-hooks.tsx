// EXERCISE: Typing custom hooks
// ─────────────────────────────────────────────────────────────────────────────
// Type three custom hooks:
//
// 1. useFetch<T>(url: string)
//    Returns: { data: T | null; loading: boolean; error: string | null }
//
// 2. useToggle(initial?: boolean)
//    Returns: [boolean, () => void]  ← as const for proper tuple type
//
// 3. useDebounce<T>(value: T, delay: number)
//    Returns: T  (the debounced value)
//
// KEY CONCEPT: explicit return types prevent widening and catch mistakes at definition
// HINT: return [value, toggle] as const — without as const, TS infers (boolean | (() => void))[]
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import { useState, useEffect } from 'react';

// TODO: Implement useFetch<T> with explicit return type
function useFetch<T>(url: string): { data: T | null; loading: boolean; error: string | null } {
  // TODO: state, useEffect with fetch, AbortController cleanup
  throw new Error('Not implemented');
}

// TODO: Implement useToggle with explicit tuple return type
function useToggle(initial = false): [boolean, () => void] {
  // TODO: useState, return [value, toggle] as const
  throw new Error('Not implemented');
}

// TODO: Implement useDebounce<T> with explicit return type
function useDebounce<T>(value: T, delay: number): T {
  // TODO: useEffect + setTimeout + cleanup
  throw new Error('Not implemented');
}

// Demo — verifies the hook types work correctly
type Post = { id: number; title: string };

export default function TypingHooksDemo() {
  const { data: posts, loading, error } = useFetch<Post[]>('https://jsonplaceholder.typicode.com/posts?_limit=3');
  const [isOpen, toggle] = useToggle(false);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);

  return (
    <div className="p-8 space-y-8">
      <section>
        <h3 className="text-sm font-semibold text-[#7c6af7] mb-2">useFetch</h3>
        {loading && <p className="text-[#8888aa]">Loading...</p>}
        {error && <p className="text-rose-400">{error}</p>}
        {posts?.map((p) => <p key={p.id} className="text-sm text-[#ccccdd]">{p.title}</p>)}
      </section>

      <section>
        <h3 className="text-sm font-semibold text-[#7c6af7] mb-2">useToggle</h3>
        <button onClick={toggle} className="px-4 py-2 rounded bg-white/10 text-white">
          {isOpen ? 'Close' : 'Open'}
        </button>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-[#7c6af7] mb-2">useDebounce</h3>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Type to debounce..."
          className="px-3 py-2 rounded bg-white/10 text-white border border-white/10"
        />
        <p className="mt-2 text-xs text-[#555566]">Debounced: {debouncedSearch}</p>
      </section>
    </div>
  );
}
