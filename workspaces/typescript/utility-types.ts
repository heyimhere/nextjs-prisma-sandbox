// EXERCISE: Utility types
// ─────────────────────────────────────────────────────────────────────────────
// Derive useful types from User without redefining everything:
//   1. UserPreview — only id and name (Pick)
//   2. CreateUserInput — without id and createdAt (Omit)
//   3. UpdateUserInput — all fields optional (Partial)
//   4. ReadonlyUser — nothing can be reassigned (Readonly)
//   5. UserMap — a dictionary keyed by user id (Record)
//   6. ReturnType and Parameters on a function
//
// KEY CONCEPT: utility types transform existing types without duplication
// ─────────────────────────────────────────────────────────────────────────────

type User = {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: Date;
};

// TODO 1: UserPreview — only id and name
type UserPreview = Pick<User, 'id' | 'name'>;

// TODO 2: CreateUserInput — everything except id and createdAt
type CreateUserInput = Omit<User, 'id' | 'createdAt'>;

// TODO 3: UpdateUserInput — all fields optional (for PATCH operations)
type UpdateUserInput = Partial<Omit<User, 'id' | 'createdAt'>>;

// TODO 4: ReadonlyUser — TypeScript prevents mutation
type ReadonlyUser = Readonly<User>;

// TODO 5: UserMap — keyed by string userId
type UserMap = Record<string, User>;

// ─── Functions using the derived types ────────────────────────────────────────

// TODO: Type these functions using the derived types above
function createUser(input: CreateUserInput): User {
  return { id: Date.now(), createdAt: new Date(), ...input };
}

function updateUser(id: number, updates: UpdateUserInput): void {
  // TODO: implementation placeholder
}

function getUserPreview(user: User): UserPreview {
  // TODO: return only id and name
  return { id: user.id, name: user.name };
}

// TODO 6: Extract return type and parameter types from a function
type CreateUserReturn = ReturnType<typeof createUser>;    // should be User
type CreateUserParams = Parameters<typeof createUser>;   // should be [CreateUserInput]

// Verify in your editor — hover over these types
const _r: CreateUserReturn = createUser({ name: 'Test', email: 'test@test.com', role: 'user' });
const _p: CreateUserParams = [{ name: 'Test', email: 'test@test.com', role: 'user' }];

export type { UserPreview, CreateUserInput, UpdateUserInput, ReadonlyUser, UserMap };
