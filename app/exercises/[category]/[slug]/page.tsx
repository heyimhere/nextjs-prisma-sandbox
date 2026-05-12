import { notFound } from 'next/navigation';
import HintAccordion from '@/components/hint-accordion';
import {
  getExercise,
  categoryLabels,
  difficultyColors,
  allExercises,
  type Category,
} from '@/lib/exercises';

type Props = {
  params: Promise<{ category: string; slug: string }>;
};

export async function generateStaticParams() {
  return allExercises.map((e) => ({
    category: e.category,
    slug: e.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { category, slug } = await params;
  const exercise = getExercise(category, slug);
  if (!exercise) return {};
  return {
    title: `${exercise.title} — ${categoryLabels[exercise.category as Category]} | Practice Sandbox`,
  };
}

export default async function ExercisePage({ params }: Props) {
  const { category, slug } = await params;
  const exercise = getExercise(category, slug);

  if (!exercise) notFound();

  return (
    <div className="max-w-2xl mx-auto px-8 py-12">
      {/* Breadcrumb */}
      <p className="text-xs text-[#555566] mb-3 font-mono">
        {categoryLabels[exercise.category as Category]} / {exercise.tier}
      </p>

      {/* Title + badges */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-white">{exercise.title}</h1>
        <span
          className={`text-xs font-semibold capitalize ${difficultyColors[exercise.difficulty]}`}
        >
          {exercise.difficulty}
        </span>
      </div>

      {/* Description */}
      <section className="mb-8">
        <p className="text-[#9999bb] leading-relaxed">{exercise.description}</p>
      </section>

      {/* What to build */}
      <section className="mb-8">
        <p className="text-xs font-bold tracking-widest text-[#7c6af7] mb-3">WHAT TO BUILD</p>
        <div className="border border-white/10 rounded-xl p-5 bg-white/[0.02]">
          <p className="text-[#ccccdd] leading-relaxed">{exercise.whatToBuild}</p>
        </div>
      </section>

      {/* Key concepts */}
      <section className="mb-8">
        <p className="text-xs font-bold tracking-widest text-[#7c6af7] mb-3">KEY CONCEPTS</p>
        <div className="flex flex-wrap gap-2">
          {exercise.concepts.map((concept) => (
            <span
              key={concept}
              className="font-mono text-xs bg-white/[0.06] text-[#a594f9] px-2.5 py-1 rounded-md border border-white/10"
            >
              {concept}
            </span>
          ))}
        </div>
      </section>

      {/* Workspace file */}
      <section className="mb-8">
        <p className="text-xs font-bold tracking-widest text-[#7c6af7] mb-3">WORKSPACE FILE</p>
        <div className="flex items-center gap-3 border border-white/10 rounded-xl p-4 bg-white/[0.02]">
          <span className="text-[#555566] text-sm">Open in your editor:</span>
          <code className="font-mono text-sm text-[#a594f9] bg-white/[0.06] px-3 py-1 rounded-md">
            {exercise.workspaceFile}
          </code>
        </div>
      </section>

      {/* Hints */}
      <section>
        <p className="text-xs font-bold tracking-widest text-[#7c6af7] mb-3">
          HINTS ({exercise.hints.length})
        </p>
        <p className="text-xs text-[#555566] mb-4">
          Reveal one at a time. Try without hints first.
        </p>
        <HintAccordion hints={exercise.hints} />
      </section>
    </div>
  );
}
