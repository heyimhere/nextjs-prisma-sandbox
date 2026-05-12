// EXERCISE: Dynamic routes
// ─────────────────────────────────────────────────────────────────────────────
// Create a blog route at /blog/[slug]:
//   1. Create app/blog/page.tsx — lists 3 fake posts with <Link> to each
//   2. Create app/blog/[slug]/page.tsx — reads the slug and shows a fake post
//   3. Add generateStaticParams to pre-render the known slugs
//
// KEY CONCEPT: In Next.js 16, params is a Promise — you MUST await it
// HINT: Folder named [slug] makes "slug" the param name
// ─────────────────────────────────────────────────────────────────────────────

// ─── app/blog/page.tsx ───────────────────────────────────────────────────────
// import Link from 'next/link'
//
// const posts = [
//   { slug: 'hello-world', title: 'Hello World' },
//   { slug: 'react-patterns', title: 'React Patterns' },
//   { slug: 'nextjs-routing', title: 'Next.js Routing' },
// ]
//
// export default function BlogIndex() {
//   return (
//     <div>
//       <h1>Blog</h1>
//       <ul>
//         {posts.map((p) => (
//           <li key={p.slug}>
//             {/* TODO: Link to /blog/[p.slug] */}
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// ─── app/blog/[slug]/page.tsx ────────────────────────────────────────────────
// type Props = {
//   params: Promise<{ slug: string }>  // ← Promise in Next.js 16
// }
//
// export async function generateStaticParams() {
//   // TODO: return array of { slug } objects
// }
//
// export default async function BlogPost({ params }: Props) {
//   // TODO: await params to get the slug
//   // TODO: find or fake the post data for this slug
//   // TODO: return notFound() if not found
//   // TODO: render the post title and a fake body
// }

export {};
