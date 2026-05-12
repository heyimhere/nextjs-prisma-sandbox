import { reactExercises } from './react';
import { nextjsExercises } from './nextjs';
import { prismaExercises } from './prisma';
import { typescriptExercises } from './typescript';
import { tailwindExercises } from './tailwind';

export type Category = 'react' | 'nextjs' | 'prisma' | 'typescript' | 'tailwind';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type Exercise = {
  slug: string;
  title: string;
  category: Category;
  tier: string;
  difficulty: Difficulty;
  description: string;
  whatToBuild: string;
  concepts: string[];
  hints: string[];
  workspaceFile: string;
};

export const allExercises: Exercise[] = [
  ...reactExercises,
  ...nextjsExercises,
  ...prismaExercises,
  ...typescriptExercises,
  ...tailwindExercises,
];

export function getExercise(category: string, slug: string): Exercise | undefined {
  return allExercises.find((e) => e.category === category && e.slug === slug);
}

export function getExercisesByCategory(category: Category): Exercise[] {
  return allExercises.filter((e) => e.category === category);
}

export function getTiers(category: Category): string[] {
  const exercises = getExercisesByCategory(category);
  return [...new Set(exercises.map((e) => e.tier))];
}

export function getExercisesByTier(category: Category, tier: string): Exercise[] {
  return allExercises.filter((e) => e.category === category && e.tier === tier);
}

export const categoryLabels: Record<Category, string> = {
  react: 'React',
  nextjs: 'Next.js',
  prisma: 'Prisma',
  typescript: 'TypeScript',
  tailwind: 'Tailwind CSS',
};

export const difficultyColors: Record<Difficulty, string> = {
  beginner: 'text-emerald-400',
  intermediate: 'text-amber-400',
  advanced: 'text-rose-400',
};
