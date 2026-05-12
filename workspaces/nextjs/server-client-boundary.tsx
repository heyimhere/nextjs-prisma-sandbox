// EXERCISE: Server/Client boundary
// ─────────────────────────────────────────────────────────────────────────────
// Practice the rules of passing data across the boundary:
//   1. Server Component fetches a user from a fake DB
//   2. Passes ONLY serializable data (no class instances, no functions) to a Client Component
//   3. Client Component renders an editable form initialized with that data
//   4. BONUS: Pass a Server Component as children into the Client Component wrapper
//
// KEY CONCEPT: Only strings, numbers, plain objects cross the boundary as props
// HINT: <ClientWrapper>{serverRenderedContent}</ClientWrapper> — children render on server
// ─────────────────────────────────────────────────────────────────────────────

// ─── components/user-edit-form.tsx ───────────────────────────────────────────
// 'use client'
// import { useState } from 'react'
//
// type User = { id: number; name: string; email: string }
//
// export default function UserEditForm({ user }: { user: User }) {
//   // TODO: initialize state from user prop
//   // TODO: controlled inputs for name and email
//   // TODO: log the changed values on submit
// }

// ─── app/boundary-demo/page.tsx ──────────────────────────────────────────────
// import UserEditForm from '@/components/user-edit-form'
//
// async function getUser() {
//   // TODO: return a fake user object (id, name, email — plain object only)
// }
//
// export default async function BoundaryDemoPage() {
//   const user = await getUser()
//   return (
//     <div>
//       {/* Only plain data crosses the boundary */}
//       <UserEditForm user={user} />
//
//       {/* BONUS: Server component passed as children to a Client wrapper */}
//       {/* <ClientWrapper>
//             <ServerSideContent />  ← this renders on the server
//           </ClientWrapper> */}
//     </div>
//   )
// }

export {};
