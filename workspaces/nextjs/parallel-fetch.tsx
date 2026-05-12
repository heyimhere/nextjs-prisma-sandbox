// EXERCISE: Parallel fetch
// ─────────────────────────────────────────────────────────────────────────────
// Build a dashboard page that fetches two independent datasets simultaneously:
//   1. Users from https://jsonplaceholder.typicode.com/users
//   2. Posts from https://jsonplaceholder.typicode.com/posts?_limit=5
//
// Requirements:
//   - Fetch BOTH at the same time using Promise.all — no sequential awaits
//   - Display both results on the page
//   - Log a timestamp before and after to see the time difference
//
// CREATE: app/parallel-demo/page.tsx
//
// KEY CONCEPT: Promise.all runs requests concurrently — total time = max(A, B), not A+B
// HINT: const [users, posts] = await Promise.all([fetchUsers(), fetchPosts()])
// ─────────────────────────────────────────────────────────────────────────────

// ─── app/parallel-demo/page.tsx ───────────────────────────────────────────────
//
// async function fetchUsers() {
//   // TODO: fetch users
// }
//
// async function fetchPosts() {
//   // TODO: fetch posts
// }
//
// export default async function ParallelDemoPage() {
//   const start = Date.now()
//
//   // TODO: Fetch both IN PARALLEL
//   // const [users, posts] = await Promise.all([...])
//
//   const elapsed = Date.now() - start
//
//   return (
//     <div>
//       <p>Fetched in {elapsed}ms (parallel)</p>
//       {/* TODO: render users and posts */}
//     </div>
//   )
// }

export {};
