// EXERCISE: Server Components
// ─────────────────────────────────────────────────────────────────────────────
// Build an async Server Component page that:
//   1. Fetches a list of users from a public API (no useEffect — just await)
//   2. Renders them in a table
//   3. Can import prisma directly (safe — server only)
//
// CREATE: app/server-demo/page.tsx
//
// KEY CONCEPT: Server Components can be async — await data directly in the component
// HINT: No 'use client', no useState, no useEffect needed
// ─────────────────────────────────────────────────────────────────────────────

// ─── app/server-demo/page.tsx ─────────────────────────────────────────────────
//
// type User = { id: number; name: string; email: string }
//
// async function fetchUsers(): Promise<User[]> {
//   // TODO: fetch from https://jsonplaceholder.typicode.com/users
// }
//
// export default async function ServerDemoPage() {
//   // TODO: directly await fetchUsers()
//   // TODO: render a table with id, name, email columns
// }
//
// Notice:
//   - No 'use client' directive
//   - No useState or useEffect
//   - The component itself is async
//   - You could replace fetchUsers with: const users = await prisma.user.findMany()

export {};
