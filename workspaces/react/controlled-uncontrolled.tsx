// EXERCISE: Controlled vs Uncontrolled
// ─────────────────────────────────────────────────────────────────────────────
// Side-by-side demos:
//
// CONTROLLED FORM (left):
//   - Name + email fields driven by useState
//   - Real-time validation: email must contain "@"
//   - Submit shows an alert with the values
//
// UNCONTROLLED FORM (right):
//   - Name + email fields using useRef
//   - No live state — read values at submit time
//   - Submit shows an alert with ref values
//
// KEY CONCEPT: controlled = React owns value; uncontrolled = DOM owns value
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useState, useRef } from 'react';

function ControlledForm() {
  // TODO: State for name and email
  // TODO: Derived validation: emailError if email doesn't contain "@"

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: alert the name and email values
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold text-[#7c6af7]">Controlled</h3>
      {/* TODO: controlled name input — value={name} onChange={...} */}
      <input placeholder="Name" className="px-3 py-2 rounded bg-white/10 text-white border border-white/10" />
      {/* TODO: controlled email input */}
      <input placeholder="Email" className="px-3 py-2 rounded bg-white/10 text-white border border-white/10" />
      {/* TODO: show emailError message if validation fails */}
      <button type="submit" className="px-4 py-2 rounded bg-[#7c6af7] text-white">Submit</button>
    </form>
  );
}

function UncontrolledForm() {
  // TODO: Refs for name and email inputs

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: read values from refs and alert them
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold text-emerald-400">Uncontrolled</h3>
      {/* TODO: attach refs — use defaultValue instead of value */}
      <input placeholder="Name" className="px-3 py-2 rounded bg-white/10 text-white border border-white/10" />
      <input placeholder="Email" className="px-3 py-2 rounded bg-white/10 text-white border border-white/10" />
      <button type="submit" className="px-4 py-2 rounded bg-emerald-700 text-white">Submit</button>
    </form>
  );
}

export default function ControlledVsUncontrolled() {
  return (
    <div className="p-8 grid grid-cols-2 gap-8">
      <ControlledForm />
      <UncontrolledForm />
    </div>
  );
}
