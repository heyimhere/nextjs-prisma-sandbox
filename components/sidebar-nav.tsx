'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  allExercises,
  categoryLabels,
  getTiers,
  getExercisesByTier,
  type Category,
} from '@/lib/exercises';

const CATEGORIES: Category[] = ['react', 'nextjs', 'prisma', 'typescript', 'tailwind'];

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col h-full overflow-y-auto py-4 px-3">
      <Link
        href="/"
        className="text-xs font-bold tracking-widest text-[#7c6af7] mb-6 px-2 hover:text-[#a594f9] transition-colors"
      >
        PRACTICE SANDBOX
      </Link>

      <div className="space-y-6">
        {CATEGORIES.map((category) => {
          const tiers = getTiers(category);
          return (
            <section key={category}>
              <p className="text-[10px] font-bold tracking-widest text-[#555566] uppercase px-2 mb-2">
                {categoryLabels[category]}
              </p>
              <div className="space-y-4">
                {tiers.map((tier) => {
                  const exercises = getExercisesByTier(category, tier);
                  return (
                    <div key={tier}>
                      <p className="text-[10px] text-[#445566] px-2 mb-1">{tier}</p>
                      <ul className="space-y-0.5">
                        {exercises.map((ex) => {
                          const href = `/exercises/${ex.category}/${ex.slug}`;
                          const isActive = pathname === href;
                          return (
                            <li key={ex.slug}>
                              <Link
                                href={href}
                                className={[
                                  'block px-3 py-1.5 rounded text-sm transition-colors',
                                  isActive
                                    ? 'bg-[#7c6af7]/20 text-white'
                                    : 'text-[#8888aa] hover:text-white hover:bg-white/5',
                                ].join(' ')}
                              >
                                {ex.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </nav>
  );
}
