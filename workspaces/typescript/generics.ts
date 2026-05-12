// EXERCISE: Generics
// ─────────────────────────────────────────────────────────────────────────────
// Build reusable generic structures:
//   1. Generic identity function
//   2. Generic Stack<T> class with push, pop, peek, isEmpty
//   3. Generic pair type
//   4. Constrained generic: function that returns the keys of an object
//   5. Multiple type params: zip function
//
// KEY CONCEPT: T is captured at the call site and propagates through the function
// HINT: T extends object — constrains T to object types only
// ─────────────────────────────────────────────────────────────────────────────

// TODO 1: Generic identity function — returns what it receives, preserving the type
function identity<T>(value: T): T {
  // TODO
  return value;
}

// TODO 2: Generic Stack<T> class
class Stack<T> {
  private items: T[] = [];

  // TODO: push(item: T): void
  // TODO: pop(): T | undefined
  // TODO: peek(): T | undefined
  // TODO: isEmpty(): boolean
  // TODO: get size(): number
}

// TODO 3: Generic Pair type — holds two values of potentially different types
type Pair<A, B> = {
  first: A;
  second: B;
};

// TODO 4: Constrained generic — only accepts objects, returns their keys
function getKeys<T extends object>(obj: T): (keyof T)[] {
  // TODO
  return [];
}

// TODO 5: Zip — combines two arrays into an array of tuples
function zip<A, B>(a: A[], b: B[]): [A, B][] {
  // TODO: zip([1,2,3], ['a','b','c']) → [[1,'a'], [2,'b'], [3,'c']]
  return [];
}

// ─── Tests — uncomment to verify ──────────────────────────────────────────────
// const n = identity(42)              // inferred as number
// const s = identity('hello')         // inferred as string
//
// const stack = new Stack<number>()
// stack.push(1); stack.push(2); stack.push(3)
// console.log(stack.pop())            // 3
// console.log(stack.peek())           // 2
//
// const keys = getKeys({ a: 1, b: 2 }) // ['a', 'b']
// console.log(zip([1,2], ['x','y']))    // [[1,'x'], [2,'y']]

export type { Pair };
export { identity, Stack, getKeys, zip };
