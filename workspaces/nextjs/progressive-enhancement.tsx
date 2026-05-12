// EXERCISE: Progressive enhancement
// ─────────────────────────────────────────────────────────────────────────────
// Enhance the create-post form with client-side features:
//   1. useActionState to read the action's returned error/success state
//   2. useFormStatus inside SubmitButton to show a spinner when pending
//   3. Client-side validation (title required, content min 20 chars)
//   4. Verify the form still works without JavaScript (base Server Action)
//
// KEY CONCEPT: base = Server Action + <form action> works without JS;
//              enhancement = useActionState + useFormStatus adds JS features
// HINT: useFormStatus must be in a CHILD component of the form (not the form itself)
// ─────────────────────────────────────────────────────────────────────────────

// ─── components/submit-button.tsx ────────────────────────────────────────────
// 'use client'
// import { useFormStatus } from 'react-dom'
//
// export function SubmitButton() {
//   const { pending } = useFormStatus()
//   return (
//     <button type="submit" disabled={pending}>
//       {/* TODO: show spinner when pending */}
//       {pending ? 'Saving...' : 'Create Post'}
//     </button>
//   )
// }

// ─── app/posts/enhanced-form.tsx ─────────────────────────────────────────────
// 'use client'
// import { useActionState } from 'react'
// import { createPost } from './actions'  // the Server Action from the previous exercise
// import { SubmitButton } from '@/components/submit-button'
//
// type ActionState = { error?: string; success?: string } | null
//
// export function EnhancedCreateForm() {
//   const [state, dispatch] = useActionState(createPost, null)
//   return (
//     <form action={dispatch}>
//       {/* TODO: fields */}
//       {/* TODO: show state.error or state.success */}
//       <SubmitButton />
//     </form>
//   )
// }

export {};
