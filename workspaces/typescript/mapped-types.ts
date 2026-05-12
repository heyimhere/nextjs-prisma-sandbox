// EXERCISE: Mapped types
// ─────────────────────────────────────────────────────────────────────────────
// Build utility types from scratch using mapped type syntax:
//   1. MyPartial<T> — all fields optional
//   2. MyReadonly<T> — all fields readonly
//   3. Nullable<T> — all values become T[K] | null
//   4. Getters<T> — an object with get_key() methods for each key
//   5. Mutable<T> — remove readonly from all fields
//
// KEY CONCEPT: [K in keyof T] iterates over the keys of T
// HINT: +? adds optional, -? removes optional, -readonly removes readonly
// ─────────────────────────────────────────────────────────────────────────────

// TODO 1: MyPartial — same as Partial<T> but implemented from scratch
type MyPartial<T> = {
  // TODO: [K in keyof T]?: T[K]
  [K in keyof T]?: T[K];
};

// TODO 2: MyReadonly — same as Readonly<T> but from scratch
type MyReadonly<T> = {
  readonly [K in keyof T]: T[K];
};

// TODO 3: Nullable<T> — all values become null-able
type Nullable<T> = {
  // TODO: [K in keyof T]: T[K] | null
};

// TODO 4: Mutable<T> — remove readonly from all fields (opposite of Readonly)
type Mutable<T> = {
  // TODO: -readonly [K in keyof T]: T[K]
};

// TODO 5: Getters<T> — for each key K in T, create a method get_K(): T[K]
// Example: Getters<{ name: string }> → { get_name(): string }
type Getters<T> = {
  // TODO: use template literal keys: [K in keyof T as `get_${string & K}`]: () => T[K]
};

// ─── Verification ─────────────────────────────────────────────────────────────
type User = { readonly id: number; name: string; email: string };

type PartialUser = MyPartial<User>;   // all optional
type NullableUser = Nullable<User>;   // all nullable
type MutableUser = Mutable<User>;     // removes readonly from id
type UserGetters = Getters<User>;     // { get_id(): number; get_name(): string; get_email(): string }

// Hover over these in your editor to verify:
const _partial: PartialUser = {};              // valid — all optional
const _nullable: NullableUser = { id: null, name: null, email: null };  // all null
// const _getters: UserGetters = { get_id: () => 1, get_name: () => 'Alice', get_email: () => 'a@b.com' }

export type { MyPartial, MyReadonly, Nullable, Mutable, Getters };
