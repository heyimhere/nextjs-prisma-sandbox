'use client';

import { useState } from 'react';

type Props = {
  hints: string[];
};

export default function HintAccordion({ hints }: Props) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  function toggle(i: number) {
    setRevealed((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }

  return (
    <div className="space-y-2">
      {hints.map((hint, i) => {
        const isOpen = revealed.has(i);
        return (
          <div key={i} className="border border-white/10 rounded-lg overflow-hidden">
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-center justify-between px-4 py-3 text-left text-sm text-[#a0a0b0] hover:text-white hover:bg-white/5 transition-colors"
            >
              <span className="font-mono text-xs text-[#7c6af7] mr-3">#{i + 1}</span>
              {isOpen ? (
                <span className="flex-1">{hint}</span>
              ) : (
                <span className="flex-1 opacity-60">Click to reveal hint {i + 1}</span>
              )}
              <span className="ml-3 shrink-0 text-[#7c6af7]">
                {isOpen ? '▲' : '▼'}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
