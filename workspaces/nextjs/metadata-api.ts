// EXERCISE: Metadata API
// ─────────────────────────────────────────────────────────────────────────────
// Add SEO metadata to two pages:
//
// Part 1 — Static metadata (app/page.tsx):
//   export const metadata: Metadata = { title, description, openGraph }
//
// Part 2 — Dynamic metadata (app/blog/[slug]/page.tsx):
//   export async function generateMetadata({ params }): Promise<Metadata>
//   Should set title and OG description based on the post found by slug
//
// KEY CONCEPT: generateMetadata receives the same params as the page component
// HINT: await params before using — it's a Promise in Next.js 16
// ─────────────────────────────────────────────────────────────────────────────

// ─── Part 1: Static metadata (app/page.tsx) ───────────────────────────────────
// import type { Metadata } from 'next'
//
// export const metadata: Metadata = {
//   title: 'My Practice Sandbox',
//   description: 'A Next.js learning sandbox',
//   openGraph: {
//     title: 'My Practice Sandbox',
//     description: 'A Next.js learning sandbox',
//     type: 'website',
//   },
// }

// ─── Part 2: Dynamic metadata (app/blog/[slug]/page.tsx) ─────────────────────
// import type { Metadata } from 'next'
//
// type Props = { params: Promise<{ slug: string }> }
//
// export async function generateMetadata({ params }: Props): Promise<Metadata> {
//   const { slug } = await params  // ← must await in Next.js 16
//   // TODO: look up the post by slug
//   // TODO: return title and openGraph.description based on post data
//   // TODO: return a 404-friendly fallback if post not found
// }

export {};
