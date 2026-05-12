// EXERCISE: Error boundaries
// ─────────────────────────────────────────────────────────────────────────────
// Build a class-based ErrorBoundary:
//   - Uses getDerivedStateFromError to set { hasError: true } when a child throws
//   - Uses componentDidCatch to log the error
//   - Renders a fallback UI with a Reset button that re-renders the child
//   - Demonstrate with a Bomb component that throws randomly on a button click
//
// KEY CONCEPT: error boundaries must be class components (no hook equivalent yet)
// HINT: to reset, call setState({ hasError: false }) and use a key prop on the child
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { Component, useState } from 'react';

// TODO: Build the ErrorBoundary class component
class ErrorBoundary extends Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  // TODO: set initial state

  // TODO: static getDerivedStateFromError(error: Error)
  // Return new state to trigger fallback rendering

  // TODO: componentDidCatch(error: Error, info: React.ErrorInfo)
  // Log the error and component stack

  render() {
    // TODO: if hasError, show a fallback with a Reset button
    // TODO: otherwise render children
    return this.props.children;
  }
}

// A component that throws on demand
function Bomb() {
  const [armed, setArmed] = useState(false);

  if (armed) throw new Error('Bomb exploded!');

  return (
    <div className="border border-white/10 rounded-lg p-4">
      <p className="text-sm text-[#9999bb] mb-3">This component will throw when you arm it.</p>
      <button
        onClick={() => setArmed(true)}
        className="px-4 py-2 rounded bg-rose-800 hover:bg-rose-700 text-white text-sm"
      >
        Arm the Bomb
      </button>
    </div>
  );
}

export default function ErrorBoundaryDemo() {
  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold text-white mb-6">Error Boundary</h2>
      {/* TODO: Wrap Bomb in ErrorBoundary */}
      <Bomb />
    </div>
  );
}
