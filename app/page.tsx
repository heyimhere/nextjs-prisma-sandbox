import { allExercises, categoryLabels, type Category } from '@/lib/exercises';

const CATEGORIES: Category[] = ['react', 'nextjs', 'prisma', 'typescript', 'tailwind'];

export default function Home() {
  const countByCategory = CATEGORIES.map((cat) => ({
    cat,
    count: allExercises.filter((e) => e.category === cat).length,
  }));

  return (
    <div className="max-w-2xl mx-auto px-8 py-12">
      <h1 className="text-3xl font-bold text-white mb-3">Practice Sandbox</h1>
      <p className="text-[#8888aa] mb-8 leading-relaxed">
        Pick an exercise from the sidebar. Each one has a description, hints, and a
        workspace file to fill in. Come back and redo them from scratch to build muscle
        memory.
      </p>

      {/* How to use */}
      <div className="border border-white/10 rounded-xl p-6 mb-10 bg-white/[0.02]">
        <p className="text-xs font-bold tracking-widest text-[#7c6af7] mb-4">HOW TO USE</p>
        <ul className="space-y-2 text-sm text-[#9999bb]">
          <li className="flex gap-2">
            <span className="text-[#7c6af7] shrink-0">•</span>
            Work through React tiers 1 → 5 first, then Next.js tiers 1 → 5
          </li>
          <li className="flex gap-2">
            <span className="text-[#7c6af7] shrink-0">•</span>
            Open the workspace file shown on each exercise page and fill in the{' '}
            <code className="bg-white/10 px-1.5 py-0.5 rounded text-[#a594f9] font-mono text-xs">
              // TODO
            </code>{' '}
            markers
          </li>
          <li className="flex gap-2">
            <span className="text-[#7c6af7] shrink-0">•</span>
            For Prisma exercises: update{' '}
            <code className="bg-white/10 px-1.5 py-0.5 rounded text-[#a594f9] font-mono text-xs">
              .env.local
            </code>{' '}
            with your{' '}
            <code className="bg-white/10 px-1.5 py-0.5 rounded text-[#a594f9] font-mono text-xs">
              DATABASE_URL
            </code>
            , then run{' '}
            <code className="bg-white/10 px-1.5 py-0.5 rounded text-[#a594f9] font-mono text-xs">
              npx prisma migrate dev
            </code>
          </li>
          <li className="flex gap-2">
            <span className="text-[#7c6af7] shrink-0">•</span>
            Redo exercises cold (without hints) to lock in patterns
          </li>
          <li className="flex gap-2">
            <span className="text-[#7c6af7] shrink-0">•</span>
            Reveal hints one at a time — only when you are truly stuck
          </li>
        </ul>
      </div>

      {/* Exercise counts */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {countByCategory.map(({ cat, count }) => (
          <div
            key={cat}
            className="border border-white/10 rounded-lg px-4 py-3 bg-white/[0.02]"
          >
            <p className="text-xs text-[#7c6af7] font-semibold mb-1">
              {categoryLabels[cat]}
            </p>
            <p className="text-2xl font-bold text-white">{count}</p>
            <p className="text-xs text-[#555566]">exercises</p>
          </div>
        ))}
        <div className="border border-white/10 rounded-lg px-4 py-3 bg-white/[0.02]">
          <p className="text-xs text-[#7c6af7] font-semibold mb-1">Total</p>
          <p className="text-2xl font-bold text-white">{allExercises.length}</p>
          <p className="text-xs text-[#555566]">exercises</p>
        </div>
      </div>
    </div>
  );
}
