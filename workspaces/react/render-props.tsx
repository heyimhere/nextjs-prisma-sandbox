// EXERCISE: Render props
// ─────────────────────────────────────────────────────────────────────────────
// Build a <MouseTracker> component:
//   - Tracks the mouse (x, y) position within its container div
//   - Passes the position to children via a render prop (children as function)
//
// Usage:
//   <MouseTracker>
//     {({ x, y }) => <span>{x}, {y}</span>}
//   </MouseTracker>
//
// KEY CONCEPT: children as a function — parent owns logic, caller owns UI
// HINT: attach onMouseMove to the container div and update state
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useState } from 'react';

type Position = { x: number; y: number };

// TODO: Build MouseTracker — accepts children: (pos: Position) => React.ReactNode
function MouseTracker({ children }: { children: (pos: Position) => React.ReactNode }) {
  // TODO: State for x, y position
  // TODO: onMouseMove handler that reads e.clientX / e.clientY relative to the container

  return (
    <div
      className="relative w-full h-48 border border-white/10 rounded-xl bg-white/[0.02] flex items-center justify-center"
      // TODO: attach onMouseMove
    >
      {/* TODO: call children with the current position */}
      <p className="text-[#555566] text-sm">Move your mouse here</p>
    </div>
  );
}

export default function MouseTrackerDemo() {
  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold text-white mb-4">Mouse Tracker</h2>

      {/* Demo 1: coordinate display */}
      <MouseTracker>
        {({ x, y }) => (
          <span className="font-mono text-[#a594f9] text-lg">
            {x}, {y}
          </span>
        )}
      </MouseTracker>

      {/* Demo 2: a dot that follows the mouse */}
      <div className="mt-4">
        <MouseTracker>
          {({ x, y }) => (
            <div
              className="w-4 h-4 rounded-full bg-[#7c6af7] absolute pointer-events-none"
              style={{ left: x, top: y, transform: 'translate(-50%, -50%)' }}
            />
          )}
        </MouseTracker>
      </div>
    </div>
  );
}
