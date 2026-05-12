// EXERCISE: Route handlers
// ─────────────────────────────────────────────────────────────────────────────
// Build a /api/posts route handler with GET and POST:
//   GET  /api/posts          → returns all posts as JSON
//   POST /api/posts          → creates a post from the request body
//                              returns 400 if title is missing
//
// CREATE: app/api/posts/route.ts
//
// KEY CONCEPT: Route handlers use web-standard Request/Response — not NextRequest
// HINT: return Response.json(data) NOT NextResponse.json(data)
// ─────────────────────────────────────────────────────────────────────────────

// ─── app/api/posts/route.ts ───────────────────────────────────────────────────
// import { prisma } from '@/lib/db'
//
// export async function GET(request: Request) {
//   // TODO: fetch all posts from prisma
//   // TODO: return Response.json(posts)
// }
//
// export async function POST(request: Request) {
//   // TODO: const body = await request.json()
//   // TODO: validate body.title is present
//   //   → if missing: return Response.json({ error: 'title required' }, { status: 400 })
//   // TODO: create the post with prisma
//   // TODO: return Response.json(newPost, { status: 201 })
// }

// Test with curl:
// GET:  curl http://localhost:3000/api/posts
// POST: curl -X POST http://localhost:3000/api/posts \
//            -H 'Content-Type: application/json' \
//            -d '{"title":"Hello","content":"World","authorId":1}'

export {};
