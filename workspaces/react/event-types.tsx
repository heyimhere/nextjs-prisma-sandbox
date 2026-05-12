// EXERCISE: Event types
// ─────────────────────────────────────────────────────────────────────────────
// Build a form that uses properly typed React event handlers:
//   - Text input: React.ChangeEvent<HTMLInputElement>
//   - Select dropdown: React.ChangeEvent<HTMLSelectElement>
//   - Checkbox: React.ChangeEvent<HTMLInputElement>
//   - Textarea: React.ChangeEvent<HTMLTextAreaElement>
//   - Submit button: React.FormEvent<HTMLFormElement>
//   - Log submitted values in a <pre> block
//
// KEY CONCEPT: React ships typed events for every element type
// HINT: e.target.value is correctly typed when you specify the element generic
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useState } from 'react';

type FormData = {
  name: string;
  role: string;
  subscribed: boolean;
  bio: string;
};

export default function EventTypesForm() {
  const [data, setData] = useState<FormData>({
    name: '',
    role: 'developer',
    subscribed: false,
    bio: '',
  });
  const [submitted, setSubmitted] = useState<FormData | null>(null);

  // TODO: Type each handler properly:

  // function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) { ... }
  // function handleRoleChange(e: React.ChangeEvent<HTMLSelectElement>) { ... }
  // function handleSubscribedChange(e: React.ChangeEvent<HTMLInputElement>) { ... }
  // function handleBioChange(e: React.ChangeEvent<HTMLTextAreaElement>) { ... }
  // function handleSubmit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); ... }

  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold text-white mb-6">Event Types</h2>
      <form className="flex flex-col gap-4 max-w-sm">
        {/* TODO: text input with handleNameChange */}
        <input placeholder="Name" className="px-3 py-2 rounded bg-white/10 text-white border border-white/10" />

        {/* TODO: select with handleRoleChange */}
        <select className="px-3 py-2 rounded bg-white/10 text-white border border-white/10">
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="pm">Product Manager</option>
        </select>

        {/* TODO: checkbox with handleSubscribedChange */}
        <label className="flex items-center gap-2 text-sm text-[#9999bb]">
          <input type="checkbox" className="rounded" />
          Subscribe to newsletter
        </label>

        {/* TODO: textarea with handleBioChange */}
        <textarea placeholder="Bio" rows={3} className="px-3 py-2 rounded bg-white/10 text-white border border-white/10 resize-none" />

        <button type="submit" className="px-4 py-2 rounded bg-[#7c6af7] text-white">
          Submit
        </button>
      </form>

      {submitted && (
        <pre className="mt-6 p-4 rounded-lg bg-white/5 text-xs text-[#a594f9] font-mono overflow-auto">
          {JSON.stringify(submitted, null, 2)}
        </pre>
      )}
    </div>
  );
}
