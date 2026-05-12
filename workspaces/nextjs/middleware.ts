// EXERCISE: Middleware
// ─────────────────────────────────────────────────────────────────────────────
// Build authentication middleware:
//   - Redirects unauthenticated users from /dashboard/* to /login
//   - Auth is simulated: check for a "token" cookie
//   - If the cookie is missing → redirect to /login
//   - If the cookie is present → let the request through
//   - Add a matcher config to only run on /dashboard/* routes
//
// CREATE: middleware.ts (at project root, same level as app/)
//
// KEY CONCEPT: Middleware runs on the Edge before routing — great for auth checks
// HINT: export const config = { matcher: ['/dashboard/:path*'] }
// ─────────────────────────────────────────────────────────────────────────────

// ─── middleware.ts (project root) ────────────────────────────────────────────
// import { NextResponse } from 'next/server'
// import type { NextRequest } from 'next/server'
//
// export function middleware(request: NextRequest) {
//   // TODO: read the 'token' cookie: request.cookies.get('token')?.value
//   // TODO: if no token → redirect to /login
//   //   return NextResponse.redirect(new URL('/login', request.url))
//   // TODO: if token exists → let through
//   //   return NextResponse.next()
// }
//
// export const config = {
//   matcher: ['/dashboard/:path*'],
// }

// Test:
// 1. Visit /dashboard → should redirect to /login
// 2. Set a cookie in DevTools: document.cookie = "token=test"
// 3. Visit /dashboard again → should load normally

export {};
