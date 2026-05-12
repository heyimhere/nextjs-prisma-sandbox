import type { Exercise } from './index';

export const tailwindExercises: Exercise[] = [
  {
    slug: 'flexbox-layout',
    title: 'Flexbox layout',
    category: 'tailwind',
    tier: 'Tier 1 — Layout',
    difficulty: 'beginner',
    description:
      'Tailwind\'s flex utilities map directly to CSS Flexbox. Mastering flex, flex-col, items-*, justify-*, gap, flex-1, and shrink-0 covers the vast majority of layouts you will build.',
    whatToBuild:
      'Build a page shell: a fixed sidebar (flex-col, shrink-0) and a scrollable main area (flex-1). Inside main, a top navbar (flex, items-center, justify-between) and a card grid (flex, flex-wrap, gap-4).',
    concepts: ['flex', 'flex-col', 'flex-1', 'shrink-0', 'items-*', 'justify-*', 'gap-*', 'flex-wrap'],
    hints: [
      'flex-1 means flex: 1 1 0% — the element grows to fill available space',
      'shrink-0 prevents an element from shrinking below its natural size',
      'items-center centers children on the cross axis; justify-between spaces them on the main axis',
      'gap-4 adds space between flex children without using margin',
    ],
    workspaceFile: 'workspaces/tailwind/flexbox-layout.tsx',
  },
  {
    slug: 'css-grid',
    title: 'CSS Grid',
    category: 'tailwind',
    tier: 'Tier 1 — Layout',
    difficulty: 'beginner',
    description:
      'Tailwind\'s grid utilities cover grid-cols-*, grid-rows-*, col-span-*, row-span-*, and gap. CSS Grid excels at two-dimensional layouts — use it for dashboards, galleries, and form layouts.',
    whatToBuild:
      'A responsive dashboard layout: a 12-column grid where the sidebar spans 3 columns, main content spans 9. Inside main, a 3-column card grid that collapses to 1 column on mobile. Use col-span and row-span for a featured card.',
    concepts: ['grid', 'grid-cols-*', 'col-span-*', 'row-span-*', 'gap-*', 'grid-template', 'auto-fit'],
    hints: [
      'grid grid-cols-12 on the container, then col-span-3 and col-span-9 on children',
      'Responsive: grid-cols-1 md:grid-cols-3 — 1 column mobile, 3 on medium+',
      'grid-cols-[repeat(auto-fit,minmax(250px,1fr))] for fluid responsive grids',
      'row-span-2 makes a card span two rows — useful for feature items',
    ],
    workspaceFile: 'workspaces/tailwind/css-grid.tsx',
  },
  {
    slug: 'responsive',
    title: 'Responsive design',
    category: 'tailwind',
    tier: 'Tier 1 — Layout',
    difficulty: 'beginner',
    description:
      'Tailwind uses a mobile-first breakpoint system: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px). Unprefixed utilities apply at all sizes; prefixed utilities apply at that size and above.',
    whatToBuild:
      'A responsive profile card: stacked on mobile (flex-col), side-by-side on md+ (flex-row). The font size increases at lg+. The card hides a secondary section on mobile and shows it on md+. Navigation collapses to a hamburger on mobile.',
    concepts: ['sm:', 'md:', 'lg:', 'xl:', 'mobile-first', 'hidden md:block', 'responsive typography'],
    hints: [
      'Mobile-first: write the mobile style first (flex-col), then override for larger screens (md:flex-row)',
      'hidden md:block — hidden on mobile, shown on medium and above',
      'text-sm md:text-base lg:text-lg — increases with breakpoint',
      'There is no "below sm:" class — that is the default (unprefixed) style',
    ],
    workspaceFile: 'workspaces/tailwind/responsive.tsx',
  },
  {
    slug: 'dark-mode',
    title: 'Dark mode',
    category: 'tailwind',
    tier: 'Tier 2 — Design',
    difficulty: 'intermediate',
    description:
      'Tailwind 4 defaults to the media strategy (prefers-color-scheme). The class strategy uses a dark class on <html> for manual control. CSS custom properties (--color-*) integrate with @theme in Tailwind 4.',
    whatToBuild:
      'A card component that adapts to light/dark mode: light (white bg, dark text), dark (slate-900 bg, white text). Use CSS variables defined in globals.css for the primary brand color that changes between modes.',
    concepts: ['dark:', 'prefers-color-scheme', '@theme', 'CSS custom properties', 'color tokens', 'dark class strategy'],
    hints: [
      'dark:bg-slate-900 dark:text-white — overrides in dark mode',
      'In Tailwind 4, define tokens in globals.css: @theme { --color-brand: oklch(...) }',
      'Reference tokens: bg-brand (Tailwind 4 auto-generates utilities for @theme variables)',
      'For manual dark toggle, add class="dark" to <html> and configure darkMode: "class" in config',
    ],
    workspaceFile: 'workspaces/tailwind/dark-mode.tsx',
  },
  {
    slug: 'animations',
    title: 'Animations',
    category: 'tailwind',
    tier: 'Tier 2 — Design',
    difficulty: 'intermediate',
    description:
      'Tailwind includes transition-*, duration-*, ease-*, and animation-* utilities. Transitions animate between state changes (hover, focus). Keyframe animations (animate-*) run continuously or on trigger.',
    whatToBuild:
      'Three demos: a button that transitions background and scale on hover, a loading spinner using animate-spin, and a skeleton screen using animate-pulse. Add a fade-in on mount using a CSS keyframe defined in globals.css.',
    concepts: ['transition-*', 'duration-*', 'ease-*', 'hover:', 'animate-spin', 'animate-pulse', '@keyframes'],
    hints: [
      'transition-all duration-200 ease-in-out — apply transitions on the element itself',
      'hover:scale-105 hover:bg-blue-600 — define the end state with hover: prefix',
      'animate-spin is built in — put it on an SVG or border-based spinner',
      'animate-pulse makes opacity oscillate — use on grey placeholder blocks',
      'Custom keyframe in globals.css: @keyframes fade-in { from { opacity: 0 } to { opacity: 1 } }',
    ],
    workspaceFile: 'workspaces/tailwind/animations.tsx',
  },
];
