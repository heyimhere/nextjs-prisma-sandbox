import type { Exercise } from './index';

export const nextjsExercises: Exercise[] = [
  // ─── Tier 1: Routing ──────────────────────────────────────────────────────
  {
    slug: 'dynamic-routes',
    title: 'Dynamic routes',
    category: 'nextjs',
    tier: 'Tier 1 — Routing',
    difficulty: 'beginner',
    description:
      'Dynamic route segments use square brackets in folder names ([slug], [id]). In Next.js 16, the params prop is a Promise — you must await it before reading the segment values.',
    whatToBuild:
      'A blog route at /blog/[slug] that reads the slug from params and renders a fake post. Add a /blog page listing 3 posts with <Link> components pointing to each slug.',
    concepts: ['dynamic segments', 'params Promise', 'await params', 'Link', 'generateStaticParams'],
    hints: [
      'Folder: app/blog/[slug]/page.tsx — the folder name is the param name',
      'params is a Promise in Next.js 16: const { slug } = await params',
      'Type the props: { params: Promise<{ slug: string }> }',
      'generateStaticParams() can pre-render dynamic routes at build time — return an array of param objects',
    ],
    workspaceFile: 'workspaces/nextjs/dynamic-routes.tsx',
  },
  {
    slug: 'nested-layouts',
    title: 'Nested layouts',
    category: 'nextjs',
    tier: 'Tier 1 — Routing',
    difficulty: 'beginner',
    description:
      'Layout files wrap every page inside their route segment and persist across navigations — they do not re-render. Nested layouts compose: a dashboard layout can add a sidebar while the root layout provides the shell.',
    whatToBuild:
      'A /dashboard layout with a sidebar nav (Home, Settings links). Inside /dashboard/home and /dashboard/settings, each page renders different content inside the shared sidebar layout.',
    concepts: ['layout.tsx', 'nested layouts', 'persistent UI', 'children prop', 'route segment'],
    hints: [
      'Create app/dashboard/layout.tsx — it receives children and wraps all /dashboard/* pages',
      'The root layout (app/layout.tsx) wraps everything — dashboard layout wraps only dashboard routes',
      'Layouts do not re-render on navigation between pages in the same segment',
      'Put shared state (sidebar open/close) in the layout, not in individual pages',
    ],
    workspaceFile: 'workspaces/nextjs/nested-layouts.tsx',
  },
  {
    slug: 'route-groups',
    title: 'Route groups',
    category: 'nextjs',
    tier: 'Tier 1 — Routing',
    difficulty: 'beginner',
    description:
      'Route groups use parentheses in folder names — (marketing) — to organize routes without affecting the URL. They let you apply a layout to a subset of routes without adding a URL segment.',
    whatToBuild:
      'Create two route groups: (marketing) for /about and /pricing (shared marketing layout with a top nav), and (app) for /dashboard (minimal app layout). Neither group name appears in the URL.',
    concepts: ['route groups', '(group) syntax', 'layout isolation', 'URL segments', 'organization'],
    hints: [
      'Folder named (marketing) — the parentheses tell Next.js not to include it in the URL',
      'Each group can have its own layout.tsx that only applies to routes inside that group',
      'You can have multiple root-level layouts this way (different html/body for marketing vs app)',
      'Route groups are purely organizational — they have no runtime behavior',
    ],
    workspaceFile: 'workspaces/nextjs/route-groups.tsx',
  },

  // ─── Tier 2: Components ───────────────────────────────────────────────────
  {
    slug: 'server-components',
    title: 'Server Components',
    category: 'nextjs',
    tier: 'Tier 2 — Components',
    difficulty: 'beginner',
    description:
      'Server Components are the default in the App Router. They run only on the server, can be async, and can fetch data directly — no useEffect, no loading state needed. Their code never ships to the browser.',
    whatToBuild:
      'An async Server Component page that fetches a list of users from your Prisma database (or a placeholder) and renders them in a table. No useState, no useEffect, no "use client".',
    concepts: ['Server Component', 'async component', 'direct DB access', 'zero client JS', 'no useEffect'],
    hints: [
      'Just add async to the page function: export default async function Page() { ... }',
      'await data directly in the component body — React handles the async rendering',
      'You can import prisma or call fetch() — neither runs on the client',
      'Nothing in this component runs in the browser — you can safely use secrets here',
    ],
    workspaceFile: 'workspaces/nextjs/server-components.tsx',
  },
  {
    slug: 'client-components',
    title: 'Client Components',
    category: 'nextjs',
    tier: 'Tier 2 — Components',
    difficulty: 'beginner',
    description:
      '"use client" marks a component as a Client Component. It and all its imports are bundled and sent to the browser. Use it when you need state, event handlers, browser APIs, or lifecycle hooks.',
    whatToBuild:
      'A search input Client Component that filters a list of items passed as props from a parent Server Component. The parent fetches the data; the child handles the interactive filtering.',
    concepts: ['"use client"', 'state in client', 'event handlers', 'props from server', 'client boundary'],
    hints: [
      '"use client" goes at the very top of the file, before any imports',
      'All components imported inside a "use client" file are also treated as client components',
      'The parent Server Component fetches data and passes it as props to the client child',
      'Keep the client boundary as deep (low) in the tree as possible to minimize bundle size',
    ],
    workspaceFile: 'workspaces/nextjs/client-components.tsx',
  },
  {
    slug: 'server-client-boundary',
    title: 'Server/Client boundary',
    category: 'nextjs',
    tier: 'Tier 2 — Components',
    difficulty: 'intermediate',
    description:
      'The boundary between Server and Client Components has rules: Server Components can import Client Components, but Client Components cannot import Server Components. Data crosses the boundary as serializable props.',
    whatToBuild:
      'A page that nests a Client Component inside a Server Component. The Server Component fetches user data and passes it down. The Client Component renders an editable form initialized with that data. Practice passing only serializable data across the boundary.',
    concepts: ['serializable props', 'component tree', 'import rules', 'data passing', 'hydration'],
    hints: [
      'Server → Client: pass data as props (strings, numbers, plain objects — no functions, no class instances)',
      'Client → Server: not possible via props — use Server Actions for mutations',
      'You can pass Server Components as children to Client Components: <ClientWrapper>{serverChild}</ClientWrapper>',
      'Children passed this way are rendered on the server; only the wrapper is a Client Component',
    ],
    workspaceFile: 'workspaces/nextjs/server-client-boundary.tsx',
  },

  // ─── Tier 3: Data Fetching ────────────────────────────────────────────────
  {
    slug: 'parallel-fetch',
    title: 'Parallel fetch',
    category: 'nextjs',
    tier: 'Tier 3 — Data Fetching',
    difficulty: 'intermediate',
    description:
      'Awaiting fetches sequentially creates waterfalls. Initiating multiple fetches in parallel with Promise.all() dramatically reduces total load time when the requests do not depend on each other.',
    whatToBuild:
      'A dashboard page that fetches user data AND post data simultaneously using Promise.all(). Show the total fetch time vs sequential fetch time with a timestamp comparison.',
    concepts: ['Promise.all', 'parallel fetching', 'waterfall prevention', 'async Server Component'],
    hints: [
      'const [users, posts] = await Promise.all([fetchUsers(), fetchPosts()])',
      'Sequential await adds latency: await A then await B = A + B ms total',
      'Parallel Promise.all: max(A, B) ms total',
      'Both fetches must be independent — if B needs A\'s result, they must be sequential',
    ],
    workspaceFile: 'workspaces/nextjs/parallel-fetch.tsx',
  },
  {
    slug: 'use-cache',
    title: "'use cache' directive",
    category: 'nextjs',
    tier: 'Tier 3 — Data Fetching',
    difficulty: 'intermediate',
    description:
      "The 'use cache' directive (Next.js 15+) caches the result of a function call. Add it to async functions that fetch data to avoid redundant work across requests. Configure revalidation with cacheLife() and tag with cacheTag().",
    whatToBuild:
      "Add 'use cache' to a data-fetching function. Use cacheLife('minutes') to set a 1-minute TTL. Tag the cache with cacheTag('posts') so it can be invalidated on demand via revalidateTag.",
    concepts: ["'use cache'", 'cacheLife', 'cacheTag', 'revalidateTag', 'request memoization'],
    hints: [
      '"use cache" goes at the top of an async function body (like "use server" / "use client")',
      'import { cacheLife, cacheTag } from "next/cache"',
      'cacheLife("minutes") accepts named profiles or seconds: cacheLife(60)',
      'cacheTag("posts") lets you revalidate this cache entry by tag later',
      'This is different from fetch() caching — it works with any async function, including Prisma queries',
    ],
    workspaceFile: 'workspaces/nextjs/use-cache.ts',
  },
  {
    slug: 'streaming-suspense',
    title: 'Streaming + Suspense',
    category: 'nextjs',
    tier: 'Tier 3 — Data Fetching',
    difficulty: 'intermediate',
    description:
      'Streaming lets Next.js send HTML to the client progressively. Wrap slow async components in <Suspense> to show a fallback immediately and stream the content when ready — without blocking the rest of the page.',
    whatToBuild:
      'A page with a fast section (renders instantly) and a slow section (simulates 2s fetch). Wrap the slow section in <Suspense fallback={<Skeleton />}> so the fast part appears immediately.',
    concepts: ['Suspense', 'streaming', 'fallback', 'async component', 'progressive rendering'],
    hints: [
      'Wrap the slow async component: <Suspense fallback={<div>Loading...</div>}><SlowComponent /></Suspense>',
      'The slow component is just an async Server Component — no special setup needed',
      'Multiple Suspense boundaries stream independently — no need to wait for the slowest one',
      'loading.tsx is a shorthand Suspense wrapper for the entire route segment',
    ],
    workspaceFile: 'workspaces/nextjs/streaming-suspense.tsx',
  },
  {
    slug: 'loading-pattern',
    title: 'loading.tsx pattern',
    category: 'nextjs',
    tier: 'Tier 3 — Data Fetching',
    difficulty: 'beginner',
    description:
      'A loading.tsx file in a route segment automatically wraps the page in a Suspense boundary with the loading component as the fallback. It shows instantly on navigation while the page loads.',
    whatToBuild:
      'Add loading.tsx to the /dashboard route. It should show a pulsing skeleton. Make the dashboard page slow (simulate with a delay) and verify the skeleton appears on navigation.',
    concepts: ['loading.tsx', 'automatic Suspense', 'skeleton UI', 'instant navigation feedback'],
    hints: [
      'Create app/dashboard/loading.tsx — export a default component, no other setup needed',
      'Next.js automatically wraps your page.tsx in <Suspense fallback={<Loading />}>',
      'The loading component must be a synchronous (non-async) component',
      'Use Tailwind animate-pulse on placeholder divs to create a skeleton effect',
    ],
    workspaceFile: 'workspaces/nextjs/loading-pattern.tsx',
  },

  // ─── Tier 4: Mutations ────────────────────────────────────────────────────
  {
    slug: 'server-actions',
    title: 'Server Actions',
    category: 'nextjs',
    tier: 'Tier 4 — Mutations',
    difficulty: 'intermediate',
    description:
      'Server Actions are async functions marked with "use server" that run on the server. They can be called from Client Components, wired to form actions, and handle mutations like database writes.',
    whatToBuild:
      'A form to create a new post (title + content). The form action calls a Server Action that validates the data, writes to the database with Prisma, and calls revalidatePath to refresh the post list.',
    concepts: ['"use server"', 'form action', 'Server Action', 'FormData', 'revalidatePath', 'Prisma mutation'],
    hints: [
      '"use server" at the top of the function (or file) marks it as a Server Action',
      'The action receives FormData: async function createPost(formData: FormData) { ... }',
      'Wire to form: <form action={createPost}> — no event handler needed',
      'Access fields: formData.get("title") — returns string | File | null',
      'Call revalidatePath("/posts") after the mutation to refresh cached data',
    ],
    workspaceFile: 'workspaces/nextjs/server-actions.tsx',
  },
  {
    slug: 'progressive-enhancement',
    title: 'Progressive enhancement',
    category: 'nextjs',
    tier: 'Tier 4 — Mutations',
    difficulty: 'intermediate',
    description:
      'Forms wired to Server Actions work even without JavaScript — the browser submits them natively. Adding JS enhances them with optimistic UI, pending states, and validation. This is progressive enhancement.',
    whatToBuild:
      'The same create-post form, but now enhanced: disable the submit button while pending (useFormStatus), show an inline error message from the action return value (useActionState), and add client-side validation.',
    concepts: ['progressive enhancement', 'useFormStatus', 'useActionState', 'pending state', 'no-JS fallback'],
    hints: [
      'The base form (Server Action + <form action={action}>) works without JS',
      'useActionState wraps the action and gives you the return value: const [state, dispatch] = useActionState(action, null)',
      'useFormStatus() inside a child component reads the pending state of the parent form',
      'Return { error: "..." } from the action to signal validation failure to the client',
    ],
    workspaceFile: 'workspaces/nextjs/progressive-enhancement.tsx',
  },
  {
    slug: 'revalidate',
    title: 'revalidatePath / revalidateTag',
    category: 'nextjs',
    tier: 'Tier 4 — Mutations',
    difficulty: 'intermediate',
    description:
      'After a mutation, cached data is stale. revalidatePath purges the cache for a specific URL. revalidateTag purges all cache entries tagged with a given string — more surgical when multiple pages share data.',
    whatToBuild:
      'A posts list with a delete button per post. The delete Server Action should call revalidatePath("/posts") to refresh the list. Then refactor to use cacheTag("posts") on the fetch and revalidateTag("posts") on delete.',
    concepts: ['revalidatePath', 'revalidateTag', 'cache invalidation', 'stale data', 'on-demand revalidation'],
    hints: [
      'revalidatePath("/posts") — invalidates the full-route cache for /posts',
      'revalidateTag("posts") — invalidates all cache entries tagged "posts"',
      'Tag a fetch: use cacheTag("posts") inside the cached function',
      'Both functions must be called from Server Actions or Route Handlers — not Client Components',
      'revalidatePath also accepts a second argument "layout" to invalidate the entire layout tree',
    ],
    workspaceFile: 'workspaces/nextjs/revalidate.ts',
  },

  // ─── Tier 5: Advanced ─────────────────────────────────────────────────────
  {
    slug: 'route-handler',
    title: 'Route handlers',
    category: 'nextjs',
    tier: 'Tier 5 — Advanced',
    difficulty: 'intermediate',
    description:
      'Route handlers (route.ts) replace the old pages/api pattern. They use web standard Request/Response APIs. A route.ts file cannot coexist with a page.tsx in the same segment.',
    whatToBuild:
      'A /api/posts route handler: GET returns all posts as JSON, POST creates a new post from the request body. Validate that title is present, return 400 on validation failure.',
    concepts: ['route.ts', 'GET/POST handlers', 'Request', 'Response.json()', 'API routes', 'validation'],
    hints: [
      'Create app/api/posts/route.ts — export named functions GET, POST, etc.',
      'export async function GET(request: Request) { return Response.json(data) }',
      'Read body: const body = await request.json()',
      'Return status: return Response.json({ error: "..." }, { status: 400 })',
      'route.ts and page.tsx cannot exist in the same folder — use a dedicated /api/ subtree',
    ],
    workspaceFile: 'workspaces/nextjs/route-handler.ts',
  },
  {
    slug: 'middleware',
    title: 'Middleware',
    category: 'nextjs',
    tier: 'Tier 5 — Advanced',
    difficulty: 'advanced',
    description:
      'Middleware runs on the Edge before a request is completed. It can rewrite, redirect, add headers, or check auth — for every request that matches its config. It lives in middleware.ts at the project root.',
    whatToBuild:
      'Middleware that redirects unauthenticated users from /dashboard/* to /login. Simulate auth with a cookie named "token". If the cookie is missing or invalid, redirect. Otherwise, let the request through.',
    concepts: ['middleware.ts', 'NextResponse', 'request.cookies', 'redirect', 'matcher config', 'Edge runtime'],
    hints: [
      'Create middleware.ts at the project root (same level as app/)',
      'export function middleware(request: NextRequest) { ... }',
      'export const config = { matcher: ["/dashboard/:path*"] } — limits which routes trigger it',
      'Read a cookie: request.cookies.get("token")?.value',
      'Redirect: return NextResponse.redirect(new URL("/login", request.url))',
      'Pass through: return NextResponse.next()',
    ],
    workspaceFile: 'workspaces/nextjs/middleware.ts',
  },
  {
    slug: 'metadata-api',
    title: 'Metadata API',
    category: 'nextjs',
    tier: 'Tier 5 — Advanced',
    difficulty: 'beginner',
    description:
      'The Metadata API controls <head> content (title, description, OG tags) via exported constants or async functions. Dynamic metadata can be generated from route params or fetched data.',
    whatToBuild:
      'Add static metadata to the home page and dynamic metadata to the /blog/[slug] page. The dynamic metadata should set the page title and OG description based on the post data fetched from the slug.',
    concepts: ['metadata export', 'generateMetadata', 'openGraph', 'title', 'description', 'dynamic metadata'],
    hints: [
      'Static: export const metadata: Metadata = { title: "...", description: "..." }',
      'Dynamic: export async function generateMetadata({ params }: Props): Promise<Metadata> { ... }',
      'generateMetadata receives the same params as the page — await params first',
      'Set OG data: openGraph: { title, description, images: [{ url }] }',
      'The metadata from the nearest layout/page wins — children override parents',
    ],
    workspaceFile: 'workspaces/nextjs/metadata-api.ts',
  },
  {
    slug: 'parallel-routes',
    title: 'Parallel routes',
    category: 'nextjs',
    tier: 'Tier 5 — Advanced',
    difficulty: 'advanced',
    description:
      'Parallel routes render multiple pages simultaneously in the same layout using named slots (@slot). Each slot is an independent route segment with its own loading and error states. Useful for dashboards and modals.',
    whatToBuild:
      'A dashboard layout with two parallel slots: @team (a team member list) and @analytics (a chart placeholder). Both render at /dashboard simultaneously and can have their own loading.tsx.',
    concepts: ['@slot', 'parallel routes', 'default.tsx', 'independent loading', 'layout slots'],
    hints: [
      'Create folders: app/dashboard/@team/page.tsx and app/dashboard/@analytics/page.tsx',
      'The layout receives both slots as props: function Layout({ team, analytics, children }: { team: React.ReactNode; analytics: React.ReactNode; children: React.ReactNode })',
      'Add default.tsx to each slot — shown when the slot has no matching page on navigation',
      'Each slot can have its own loading.tsx and error.tsx — they are fully independent',
    ],
    workspaceFile: 'workspaces/nextjs/parallel-routes.tsx',
  },
];
