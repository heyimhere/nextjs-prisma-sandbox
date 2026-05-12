// EXERCISE: useActionState / useFormStatus — React 19
// ─────────────────────────────────────────────────────────────────────────────
// Build a contact form:
//   - Fields: name (required) and message (required, min 10 chars)
//   - Submit button shows a loading spinner while pending (useFormStatus)
//   - On submit: validate, return error or success message (useActionState)
//   - The action return value is displayed below the form
//
// KEY CONCEPT: useActionState wraps an action and tracks its return value across submissions
// KEY CONCEPT: useFormStatus reads the parent form's pending state from any child
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

type FormState = {
  error?: string;
  success?: string;
} | null;

// TODO: Define the form action function
// It receives (prevState: FormState, formData: FormData) and returns FormState
async function contactAction(prevState: FormState, formData: FormData): Promise<FormState> {
  // TODO: Read name and message from formData
  // TODO: Validate: name required, message min 10 chars
  // TODO: Simulate a 1-second network call (await delay)
  // TODO: Return { error: '...' } or { success: 'Message sent!' }
  throw new Error('Not implemented');
}

// TODO: Build SubmitButton — uses useFormStatus to disable/show spinner when pending
function SubmitButton() {
  // const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      className="px-4 py-2 rounded bg-[#7c6af7] text-white"
    >
      {/* TODO: show spinner when pending */}
      Send Message
    </button>
  );
}

export default function ContactForm() {
  // TODO: const [state, dispatch] = useActionState(contactAction, null)

  return (
    <div className="p-8 max-w-md">
      <h2 className="text-lg font-semibold text-white mb-6">Contact</h2>
      {/* TODO: wire the form to dispatch */}
      <form className="flex flex-col gap-4">
        <input name="name" placeholder="Name" className="px-3 py-2 rounded bg-white/10 text-white border border-white/10" />
        <textarea name="message" placeholder="Message (10+ chars)" rows={4} className="px-3 py-2 rounded bg-white/10 text-white border border-white/10 resize-none" />
        <SubmitButton />
        {/* TODO: display state.error or state.success */}
      </form>
    </div>
  );
}
