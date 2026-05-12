// EXERCISE: useOptimistic — React 19
// ─────────────────────────────────────────────────────────────────────────────
// Build a like button with optimistic UI:
//   - A heart button showing a like count
//   - On click: count increments immediately (optimistic), then confirms after 1s
//   - If the server call "fails" (simulate randomly), the count rolls back
//   - Show a spinner/disabled state while the action is pending
//
// KEY CONCEPT: useOptimistic shows a temp value while an async action is in-flight
// HINT: const [optimisticCount, addOptimistic] = useOptimistic(serverCount, (curr, delta) => curr + delta)
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useState, useOptimistic, useTransition } from 'react';

// TODO: Simulate a server call that takes 1s and randomly fails (30% chance)
async function likePost(currentCount: number): Promise<number> {
  // TODO: await delay, maybe throw, return new count
  throw new Error('Not implemented');
}

export default function LikeButton() {
  const [serverCount, setServerCount] = useState(42);
  const [isPending, startTransition] = useTransition();

  // TODO: Set up useOptimistic
  // const [optimisticCount, addOptimistic] = useOptimistic(serverCount, ???)

  async function handleLike() {
    // TODO: addOptimistic(1) — show +1 immediately
    // TODO: wrap the server call in startTransition
    // TODO: on success, update serverCount
    // TODO: on failure, let the optimistic state roll back automatically
  }

  return (
    <div className="p-8 flex flex-col items-center gap-4">
      <h2 className="text-lg font-semibold text-white">Like Button</h2>
      <button
        onClick={handleLike}
        disabled={isPending}
        className="flex items-center gap-2 px-6 py-3 rounded-full bg-rose-900 hover:bg-rose-800 disabled:opacity-50 text-white transition-colors"
      >
        {/* TODO: show spinner when pending, heart otherwise */}
        ♥{' '}
        {/* TODO: display optimisticCount */}
        <span>???</span>
      </button>
      <p className="text-xs text-[#555566]">Server count: {serverCount}</p>
    </div>
  );
}
