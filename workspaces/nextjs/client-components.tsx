// EXERCISE: Client Components
// ─────────────────────────────────────────────────────────────────────────────
// Build a search interface:
//   1. Server Component (app/search-demo/page.tsx): fetches a list of items
//   2. Client Component (components/search-filter.tsx): receives items as props,
//      adds a search input, filters and displays matching items interactively
//
// The Server Component passes data; the Client Component owns the interactivity.
//
// KEY CONCEPT: 'use client' marks the Client boundary — keep it as deep as possible
// HINT: 'use client' goes at the very top of the file (before imports)
// ─────────────────────────────────────────────────────────────────────────────

// ─── components/search-filter.tsx ────────────────────────────────────────────
// 'use client'
// import { useState } from 'react'
//
// type Item = { id: number; name: string }
//
// export default function SearchFilter({ items }: { items: Item[] }) {
//   // TODO: state for search query
//   // TODO: filter items whose name includes the query (case-insensitive)
//   // TODO: render input + filtered list
// }

// ─── app/search-demo/page.tsx ────────────────────────────────────────────────
// import SearchFilter from '@/components/search-filter'
//
// type Item = { id: number; name: string }
//
// async function getItems(): Promise<Item[]> {
//   // TODO: fetch or return fake data
// }
//
// export default async function SearchDemoPage() {
//   const items = await getItems()
//   return (
//     <div>
//       <h1>Search Demo</h1>
//       {/* Server fetches data, Client component handles interactivity */}
//       <SearchFilter items={items} />
//     </div>
//   )
// }

export {};
