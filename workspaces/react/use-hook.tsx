// EXERCISE: use() — React 19
// ─────────────────────────────────────────────────────────────────────────────
// Demonstrate the use() hook for resolving Promises in components:
//   1. Create a Server Component (or async function) that returns a Promise of data
//      (simulate with a 2-second delay)
//   2. Pass the Promise as a prop to a Client Component
//   3. The Client Component uses use(promise) to read the resolved value
//   4. Wrap the Client Component in <Suspense> with a loading fallback
//
// KEY CONCEPT: use(promise) suspends the component until the promise resolves
// HINT: The promise is created on the server and passed down — not awaited there
// ─────────────────────────────────────────────────────────────────────────────

import React, { Suspense, use } from 'react';

type Post = { id: number; title: string };

// TODO: Create a function that returns a Promise<Post[]> with a simulated delay
async function fetchPosts(): Promise<Post[]> {
  // TODO: await a delay, then return fake data
  throw new Error('Not implemented');
}

// TODO: Build PostList — a Client Component that uses use(postsPromise)
// It should be 'use client' and receive the promise as a prop
function PostList({ postsPromise }: { postsPromise: Promise<Post[]> }) {
  // TODO: const posts = use(postsPromise)
  return (
    <ul>
      {/* TODO: render posts */}
    </ul>
  );
}

// TODO: Build a LoadingSkeleton component for the Suspense fallback

// Server Component (default) — creates the promise and passes it down
export default function UseHookDemo() {
  // TODO: Call fetchPosts() WITHOUT awaiting — pass the promise as a prop
  // const postsPromise = fetchPosts()
  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold text-white mb-4">use() Demo</h2>
      {/* TODO: Wrap PostList in Suspense with a fallback */}
    </div>
  );
}
