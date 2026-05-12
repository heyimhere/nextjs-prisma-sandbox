// EXERCISE: 'use cache' directive
// ─────────────────────────────────────────────────────────────────────────────
// Cache a data-fetching function using Next.js's 'use cache' directive:
//   1. Write an async function that fetches posts (simulate 1s delay)
//   2. Add 'use cache' at the top of the function
//   3. Call cacheLife('minutes') to set a 1-minute TTL
//   4. Call cacheTag('posts') so it can be invalidated on demand
//   5. Use the function in a page and verify it only fetches once across requests
//
// KEY CONCEPT: 'use cache' works on any async function — not just fetch()
// HINT: 'use cache' goes inside the function body, like 'use server'
// ─────────────────────────────────────────────────────────────────────────────

// ─── lib/cached-posts.ts ─────────────────────────────────────────────────────
// import { cacheLife, cacheTag } from 'next/cache'
//
// type Post = { id: number; title: string }
//
// export async function getCachedPosts(): Promise<Post[]> {
//   'use cache'
//   cacheLife('minutes')   // TTL: 1 minute
//   cacheTag('posts')      // tag for revalidateTag('posts')
//
//   // TODO: simulate slow fetch (await delay(1000))
//   // TODO: return fake posts
// }

// ─── app/cache-demo/page.tsx ─────────────────────────────────────────────────
// import { getCachedPosts } from '@/lib/cached-posts'
//
// export default async function CacheDemoPage() {
//   const posts = await getCachedPosts()
//   // The second request to this page should use the cache
//   return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>
// }

export {};
