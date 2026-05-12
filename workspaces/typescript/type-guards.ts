// EXERCISE: Type guards
// ─────────────────────────────────────────────────────────────────────────────
// Write type guards that narrow types at runtime:
//   1. typeof guard for primitives
//   2. instanceof guard for classes
//   3. in guard for object shapes
//   4. Custom type predicate: isUser(val: unknown): val is User
//
// KEY CONCEPT: type predicates (val is Type) teach TypeScript what a guard proved
// HINT: the predicate return type is (val is User) — not just boolean
// ─────────────────────────────────────────────────────────────────────────────

type User = { id: number; name: string; email: string };
type Product = { sku: string; name: string; price: number };

// TODO 1: typeof guard — process a value that might be string or number
function processValue(val: string | number): string {
  if (typeof val === 'string') {
    return val.toUpperCase();  // TypeScript knows val is string here
  }
  return val.toFixed(2);       // TypeScript knows val is number here
}

// TODO 2: instanceof guard
class ApiError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

function handleError(err: unknown): string {
  if (err instanceof ApiError) {
    return `API Error ${err.statusCode}: ${err.message}`;  // err is ApiError
  }
  if (err instanceof Error) {
    return `Error: ${err.message}`;  // err is Error
  }
  return 'Unknown error';
}

// TODO 3: in guard — distinguish between User and Product
function formatEntity(entity: User | Product): string {
  if ('sku' in entity) {
    return `Product: ${entity.name} — $${entity.price}`;  // entity is Product
  }
  return `User: ${entity.name} (${entity.email})`;         // entity is User
}

// TODO 4: Custom type predicate for runtime validation
function isUser(val: unknown): val is User {
  // TODO: check that val is an object with the right shape and types
  // return (
  //   typeof val === 'object' &&
  //   val !== null &&
  //   typeof (val as User).id === 'number' &&
  //   typeof (val as User).name === 'string' &&
  //   typeof (val as User).email === 'string'
  // )
  return false; // replace with real implementation
}

// TODO: Test isUser with JSON.parse — simulating an API response
const rawData: unknown = JSON.parse('{"id":1,"name":"Alice","email":"alice@example.com"}');
if (isUser(rawData)) {
  console.log(rawData.name);  // TypeScript knows rawData is User
} else {
  console.log('Not a valid user');
}

export { processValue, handleError, formatEntity, isUser };
