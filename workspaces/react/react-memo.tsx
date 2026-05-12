// EXERCISE: React.memo
// ─────────────────────────────────────────────────────────────────────────────
// Demonstrate React.memo preventing unnecessary re-renders:
//   1. A parent component with a counter (causes re-renders)
//   2. An ExpensiveChild that logs every render (console.count)
//   3. First: render without memo — see it re-render on every counter change
//   4. Then: wrap in React.memo — verify it stops re-rendering
//   5. Bonus: the child receives an onChange callback — wrap it in useCallback
//             in the parent or memo won't help
//
// KEY CONCEPT: memo skips re-render if props are shallowly equal
// HINT: functions fail shallow equality — useCallback them in the parent
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useState, useCallback, memo } from 'react';

type ExpensiveChildProps = {
  label: string;
  onChange: () => void;
};

// TODO: Build ExpensiveChild — add console.count('ExpensiveChild render') at the top
// Then wrap it in React.memo
function ExpensiveChild({ label, onChange }: ExpensiveChildProps) {
  console.count('ExpensiveChild render');
  return (
    <div className="border border-white/10 rounded-lg p-4">
      <p className="text-sm text-[#9999bb]">{label}</p>
      <button onClick={onChange} className="mt-2 px-3 py-1 text-sm rounded bg-white/10 text-white">
        Notify parent
      </button>
    </div>
  );
}

// TODO: Apply React.memo
// const MemoizedChild = React.memo(ExpensiveChild);

export default function MemoDemo() {
  const [count, setCount] = useState(0);

  // TODO: Wrap the callback in useCallback so memo works
  // const handleChange = useCallback(() => { ... }, [])

  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold text-white mb-4">React.memo Demo</h2>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => setCount((c) => c + 1)} className="px-4 py-2 rounded bg-[#7c6af7] text-white">
          Re-render parent ({count})
        </button>
        <p className="text-sm text-[#8888aa]">Watch the console — does ExpensiveChild re-render?</p>
      </div>
      {/* TODO: Use MemoizedChild here instead of ExpensiveChild */}
      <ExpensiveChild label="Expensive child (not memoized yet)" onChange={() => {}} />
    </div>
  );
}
