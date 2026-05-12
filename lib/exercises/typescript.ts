import type { Exercise } from './index';

export const typescriptExercises: Exercise[] = [
  {
    slug: 'interfaces-vs-types',
    title: 'Interfaces vs Types',
    category: 'typescript',
    tier: 'Tier 1 — Core',
    difficulty: 'beginner',
    description:
      'Both interface and type define the shape of an object, but they have different capabilities. Interfaces are open (can be extended and merged). Types are closed but support unions, intersections, and mapped types that interfaces cannot.',
    whatToBuild:
      'Model a simple blog domain using both: interface User, type Post, extend User into AdminUser with interface, compose types with intersections, and demonstrate declaration merging with an interface.',
    concepts: ['interface', 'type alias', 'extends', 'intersection (&)', 'declaration merging', 'open vs closed'],
    hints: [
      'interface User { name: string } — can be extended with interface AdminUser extends User { role: string }',
      'type Post = { title: string } — can use intersections: type AdminPost = Post & { adminNote: string }',
      'Declaration merging: declare interface Window { myProp: string } — only works with interface',
      'Prefer interface for public API shapes (extensible); prefer type for unions, tuples, or computed types',
    ],
    workspaceFile: 'workspaces/typescript/interfaces-vs-types.ts',
  },
  {
    slug: 'generics',
    title: 'Generics',
    category: 'typescript',
    tier: 'Tier 1 — Core',
    difficulty: 'intermediate',
    description:
      'Generics let you write reusable, type-safe code that works across multiple types. They capture the type at the call site and propagate it through functions, classes, and interfaces.',
    whatToBuild:
      'Build a generic Stack<T> class with push, pop, peek, and isEmpty methods. Write a generic identity function, a generic pair type, and a constrained generic (T extends object) that returns the keys of an object.',
    concepts: ['type parameter', 'generic function', 'generic class', 'generic constraint (extends)', 'type inference'],
    hints: [
      'function identity<T>(value: T): T { return value }',
      'class Stack<T> { private items: T[] = [] }',
      'Constrained generic: function getKeys<T extends object>(obj: T): (keyof T)[]',
      'TypeScript infers the type parameter from the argument — you rarely need to write it explicitly',
      'Multiple type params: function zip<A, B>(a: A[], b: B[]): [A, B][]',
    ],
    workspaceFile: 'workspaces/typescript/generics.ts',
  },
  {
    slug: 'utility-types',
    title: 'Utility types',
    category: 'typescript',
    tier: 'Tier 1 — Core',
    difficulty: 'beginner',
    description:
      'TypeScript ships built-in utility types that transform existing types. They eliminate boilerplate and encode common type transformations like making all fields optional, picking a subset, or mapping values.',
    whatToBuild:
      'Given a User type, derive: UserPreview with Pick, CreateUserInput with Omit (drop id/createdAt), UpdateUserInput with Partial, UserMap with Record, a ReadOnly version. Use them to type real functions.',
    concepts: ['Partial<T>', 'Required<T>', 'Readonly<T>', 'Pick<T, K>', 'Omit<T, K>', 'Record<K, V>', 'ReturnType<F>', 'Parameters<F>'],
    hints: [
      'Pick<User, "id" | "name"> — only those keys remain',
      'Omit<User, "password"> — all keys except password',
      'Partial<User> — all fields become optional (?)',
      'Record<string, User> — an object keyed by string with User values',
      'ReturnType<typeof myFn> — extracts the return type of a function',
    ],
    workspaceFile: 'workspaces/typescript/utility-types.ts',
  },
  {
    slug: 'discriminated-unions',
    title: 'Discriminated unions',
    category: 'typescript',
    tier: 'Tier 2 — Advanced',
    difficulty: 'intermediate',
    description:
      'A discriminated union is a union of types that each have a common literal field (the discriminant). TypeScript narrows the type based on that field, giving you type-safe exhaustive switch statements.',
    whatToBuild:
      'Model a network request state: type RequestState = IdleState | LoadingState | SuccessState<T> | ErrorState — each with a status field. Write a renderState function that switches on status and TypeScript catches unhandled cases.',
    concepts: ['union type', 'discriminant field', 'type narrowing', 'exhaustive check', 'never type'],
    hints: [
      'Each variant has a literal status: type SuccessState<T> = { status: "success"; data: T }',
      'Switch on the discriminant: switch (state.status) { case "success": ... }',
      'Inside each case, TypeScript knows the exact type — access state.data only in the success case',
      'Exhaustive check: add a default case that assigns to a variable of type never to catch missing cases',
    ],
    workspaceFile: 'workspaces/typescript/discriminated-unions.ts',
  },
  {
    slug: 'type-guards',
    title: 'Type guards',
    category: 'typescript',
    tier: 'Tier 2 — Advanced',
    difficulty: 'intermediate',
    description:
      'Type guards are runtime checks that narrow a type. TypeScript understands typeof, instanceof, in, and custom user-defined type predicates (x is Type) to refine types inside conditional branches.',
    whatToBuild:
      'Write type guards for: typeof (primitive check), instanceof (class check), in (property check), and a custom isUser(val: unknown): val is User predicate that validates shape and types at runtime.',
    concepts: ['typeof guard', 'instanceof guard', 'in guard', 'type predicate', 'user-defined guard', 'unknown'],
    hints: [
      'typeof guard: if (typeof val === "string") { /* val is string here */ }',
      'instanceof guard: if (err instanceof Error) { /* err is Error here */ }',
      'in guard: if ("email" in val) { /* val has email property */ }',
      'Custom guard: function isUser(val: unknown): val is User { return typeof val === "object" && ... }',
      'Returning val is Type from a function is the type predicate — it tells TypeScript what the guard proved',
    ],
    workspaceFile: 'workspaces/typescript/type-guards.ts',
  },
  {
    slug: 'mapped-types',
    title: 'Mapped types',
    category: 'typescript',
    tier: 'Tier 2 — Advanced',
    difficulty: 'advanced',
    description:
      'Mapped types transform every key of an existing type using [K in keyof T]. They power utility types like Partial and Readonly, and you can combine them with conditional types to build powerful type transformations.',
    whatToBuild:
      'Implement Partial<T>, Readonly<T>, and Nullable<T> (all values become T | null) from scratch using mapped types. Then build Getters<T> — an object with get_key() methods for each key of T.',
    concepts: ['[K in keyof T]', 'mapped type', '+? / -?', 'readonly modifier', 'conditional types', 'template literal'],
    hints: [
      'type MyPartial<T> = { [K in keyof T]?: T[K] } — the ? makes each field optional',
      'type MyReadonly<T> = { readonly [K in keyof T]: T[K] }',
      'type Nullable<T> = { [K in keyof T]: T[K] | null }',
      'Template literal keys: type Getters<T> = { [K in keyof T as `get_${string & K}`]: () => T[K] }',
    ],
    workspaceFile: 'workspaces/typescript/mapped-types.ts',
  },
];
