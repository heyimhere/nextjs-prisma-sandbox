import type { Exercise } from './index';

export const prismaExercises: Exercise[] = [
  // ─── Setup ────────────────────────────────────────────────────────────────
  {
    slug: 'setup',
    title: 'Install + configure',
    category: 'prisma',
    tier: 'Setup',
    difficulty: 'beginner',
    description:
      'Prisma consists of two packages: prisma (CLI and migrations) and @prisma/client (the generated query builder). After installing, you initialize the project, configure the datasource, and generate the client.',
    whatToBuild:
      'Install Prisma in a project, run prisma init, set up the datasource to connect to PostgreSQL via .env, write a minimal schema, run prisma db push, and confirm the client generates without errors.',
    concepts: ['npm install prisma @prisma/client', 'prisma init', 'datasource block', 'DATABASE_URL', 'prisma db push', 'prisma generate'],
    hints: [
      'npm install prisma @prisma/client, then: npx prisma init',
      'prisma init creates prisma/schema.prisma and a .env file',
      'Set DATABASE_URL in .env — format: postgresql://USER:PASS@HOST:PORT/DB',
      'npx prisma db push applies your schema to the DB without migrations (good for prototyping)',
      'npx prisma generate regenerates the client after schema changes',
    ],
    workspaceFile: 'workspaces/prisma/setup.ts',
  },
  {
    slug: 'schema-models',
    title: 'Schema models',
    category: 'prisma',
    tier: 'Setup',
    difficulty: 'beginner',
    description:
      'The Prisma schema defines your database structure using models. Each model maps to a table. Fields have types (String, Int, Boolean, DateTime) and attributes (@id, @unique, @default, @relation).',
    whatToBuild:
      'Write a schema with User, Post, Comment, and Tag models. User has posts. Post has an author, comments, and tags. Tag has many posts (many-to-many). Include createdAt/updatedAt timestamps.',
    concepts: ['model', 'field types', '@id', '@unique', '@default', '@relation', '@updatedAt', 'many-to-many implicit'],
    hints: [
      'Every model needs a unique identifier field: id Int @id @default(autoincrement())',
      '@default(now()) sets the default to the current timestamp',
      '@updatedAt automatically updates the field on every write',
      'Many-to-many: reference each other by type — Prisma creates a hidden join table',
      'Relations need both sides declared: User has posts Post[], Post has author User and authorId Int',
    ],
    workspaceFile: 'workspaces/prisma/schema-models.prisma',
  },
  {
    slug: 'migrations',
    title: 'Migrations',
    category: 'prisma',
    tier: 'Setup',
    difficulty: 'beginner',
    description:
      'Migrations track schema changes over time with SQL files. prisma migrate dev creates and applies a migration in development. prisma migrate deploy applies pending migrations in production.',
    whatToBuild:
      'Create an initial migration from your schema, then add a new field to User (bio String?), create a second migration, and inspect the generated SQL files in prisma/migrations/.',
    concepts: ['prisma migrate dev', 'migration files', 'migration history', 'prisma migrate deploy', 'prisma db push vs migrate'],
    hints: [
      'npx prisma migrate dev --name init — creates and applies the first migration',
      'Each migration is a folder in prisma/migrations/ containing migration.sql',
      'Add a field to the schema, then: npx prisma migrate dev --name add-user-bio',
      'db push is schema-first (no SQL files); migrate dev is migration-first (SQL files tracked in git)',
      'Never edit a migration file that has already been applied — create a new one instead',
    ],
    workspaceFile: 'workspaces/prisma/migrations.md',
  },

  // ─── Tier 1: CRUD ─────────────────────────────────────────────────────────
  {
    slug: 'create',
    title: 'Create records',
    category: 'prisma',
    tier: 'Tier 1 — CRUD',
    difficulty: 'beginner',
    description:
      'prisma.model.create() inserts a single record. createMany() inserts multiple records at once. You can also create related records inline with nested writes.',
    whatToBuild:
      'Write functions to create a single User, create multiple Posts at once, and create a User with two Posts in a single nested write. Log the results.',
    concepts: ['create()', 'createMany()', 'data field', 'nested create', 'returned record'],
    hints: [
      'await prisma.user.create({ data: { email: "...", name: "..." } })',
      'createMany takes an array: await prisma.post.createMany({ data: [...] })',
      'Nested create: data: { email: "...", posts: { create: [{ title: "..." }] } }',
      'create() returns the created record; createMany() returns { count: n }',
      'Wrap in a try/catch — unique constraint violations throw a Prisma error',
    ],
    workspaceFile: 'workspaces/prisma/create.ts',
  },
  {
    slug: 'read',
    title: 'Read records',
    category: 'prisma',
    tier: 'Tier 1 — CRUD',
    difficulty: 'beginner',
    description:
      'Prisma provides findMany (multiple records), findUnique (by unique field), and findFirst (first match). All accept where clauses for filtering and select to control which fields are returned.',
    whatToBuild:
      'Write queries to: get all users, find a user by email, find all published posts, find posts whose title contains a search term, and get only the id and title of all posts.',
    concepts: ['findMany()', 'findUnique()', 'findFirst()', 'where', 'select', 'contains filter'],
    hints: [
      'findUnique requires a unique field: where: { email: "..." } or where: { id: 1 }',
      'findMany with filter: where: { published: true }',
      'String filter: where: { title: { contains: "search", mode: "insensitive" } }',
      'Select specific fields: select: { id: true, title: true } — excluded fields are not fetched',
      'findFirst returns one record or null; findMany returns an array (possibly empty)',
    ],
    workspaceFile: 'workspaces/prisma/read.ts',
  },
  {
    slug: 'update',
    title: 'Update records',
    category: 'prisma',
    tier: 'Tier 1 — CRUD',
    difficulty: 'beginner',
    description:
      'update() updates a single record identified by a unique field. updateMany() updates all records matching a where clause. Both accept a data object with the new values.',
    whatToBuild:
      'Write functions to: update a user\'s name by id, toggle all posts to published, and use an atomic increment on a hypothetical view count field.',
    concepts: ['update()', 'updateMany()', 'where + data', 'atomic operations', 'increment'],
    hints: [
      'await prisma.user.update({ where: { id: 1 }, data: { name: "New Name" } })',
      'updateMany: await prisma.post.updateMany({ where: { published: false }, data: { published: true } })',
      'Atomic increment: data: { views: { increment: 1 } } — avoids read-modify-write race conditions',
      'update() throws if the record does not exist; updateMany() returns { count: 0 } instead',
    ],
    workspaceFile: 'workspaces/prisma/update.ts',
  },
  {
    slug: 'delete',
    title: 'Delete records',
    category: 'prisma',
    tier: 'Tier 1 — CRUD',
    difficulty: 'beginner',
    description:
      'delete() removes a single record by unique field. deleteMany() removes all matching records. Foreign key constraints mean you may need to delete related records first unless cascading deletes are configured.',
    whatToBuild:
      'Write functions to: delete a single post by id, delete all posts from a user, and delete a user plus their posts using a cascade (configure @relation with onDelete: Cascade in the schema).',
    concepts: ['delete()', 'deleteMany()', 'cascade delete', 'onDelete: Cascade', 'foreign key constraints'],
    hints: [
      'await prisma.post.delete({ where: { id: 1 } })',
      'deleteMany: await prisma.post.deleteMany({ where: { authorId: userId } })',
      'Without cascade, deleting a User with Posts throws a FK violation — delete posts first',
      'Or add to Post\'s relation: @relation(fields: [authorId], references: [id], onDelete: Cascade)',
      'delete() returns the deleted record; deleteMany() returns { count: n }',
    ],
    workspaceFile: 'workspaces/prisma/delete.ts',
  },

  // ─── Tier 2: Relations ────────────────────────────────────────────────────
  {
    slug: 'one-to-many',
    title: 'One-to-many',
    category: 'prisma',
    tier: 'Tier 2 — Relations',
    difficulty: 'intermediate',
    description:
      'A one-to-many relation (User has many Posts) requires a foreign key on the "many" side (authorId on Post). Prisma\'s include lets you eagerly load related records in a single query.',
    whatToBuild:
      'Query a user and include all their posts. Query all posts and include their author. Query users and include only their published posts (filtered include). Count posts per user.',
    concepts: ['include', 'select with include', 'filtered relation', '_count', 'foreign key', 'relation fields'],
    hints: [
      'include: { posts: true } — fetches the user\'s posts in the same query',
      'Filter an include: include: { posts: { where: { published: true } } }',
      'Count relations without fetching them: include: { _count: { select: { posts: true } } }',
      'select and include cannot both be used at the top level — use select for everything or include for relations',
    ],
    workspaceFile: 'workspaces/prisma/one-to-many.ts',
  },
  {
    slug: 'many-to-many',
    title: 'Many-to-many',
    category: 'prisma',
    tier: 'Tier 2 — Relations',
    difficulty: 'intermediate',
    description:
      'Many-to-many relations (Posts ↔ Tags) use an implicit join table when you list each model as an array in the other. You connect existing records with connect, disconnect them, and query through the relation.',
    whatToBuild:
      'Assign tags to a post using connect. Remove a tag from a post using disconnect. Query all posts that have a specific tag. Query all tags on a specific post.',
    concepts: ['connect', 'disconnect', 'set', 'implicit join table', 'many-to-many filter'],
    hints: [
      'Connect an existing tag: data: { tags: { connect: { id: tagId } } }',
      'Connect multiple: tags: { connect: [{ id: 1 }, { id: 2 }] }',
      'Replace all tags: tags: { set: [{ id: 3 }] } — disconnects all others',
      'Filter posts by tag: where: { tags: { some: { name: "typescript" } } }',
      'Include tags on a post: include: { tags: true }',
    ],
    workspaceFile: 'workspaces/prisma/many-to-many.ts',
  },
  {
    slug: 'nested-writes',
    title: 'Nested writes',
    category: 'prisma',
    tier: 'Tier 2 — Relations',
    difficulty: 'intermediate',
    description:
      'Nested writes let you create, update, or delete related records in a single Prisma operation — all within one database transaction. This ensures consistency without manual transaction handling.',
    whatToBuild:
      'Create a user with three posts in one call. Update a post and add a new comment to it simultaneously. Upsert a tag on a post (create if not exists, connect if it does).',
    concepts: ['nested create', 'nested update', 'upsert', 'connectOrCreate', 'transaction implicit'],
    hints: [
      'Create with relations: data: { email: "...", posts: { create: [{ title: "Post 1" }] } }',
      'Nested update: data: { title: "New", comments: { create: { body: "Nice!" } } }',
      'connectOrCreate: tags: { connectOrCreate: { where: { name: "ts" }, create: { name: "ts" } } }',
      'Nested writes are automatically wrapped in a transaction — either all succeed or all fail',
    ],
    workspaceFile: 'workspaces/prisma/nested-writes.ts',
  },

  // ─── Tier 3: Advanced ─────────────────────────────────────────────────────
  {
    slug: 'filtering-pagination',
    title: 'Filtering + pagination',
    category: 'prisma',
    tier: 'Tier 3 — Advanced',
    difficulty: 'intermediate',
    description:
      'Prisma supports rich filtering with AND, OR, NOT, and field-level operators. Pagination uses take (limit) and skip (offset) for offset-based pagination, or cursor-based pagination for large datasets.',
    whatToBuild:
      'Build a paginated post list: 5 per page using take/skip. Add filtering by published status and a title search. Sort by createdAt descending. Implement cursor-based "next page" using the last item\'s id as cursor.',
    concepts: ['where', 'AND/OR/NOT', 'take', 'skip', 'cursor', 'orderBy', 'pagination'],
    hints: [
      'Offset pagination: take: 5, skip: (page - 1) * 5',
      'orderBy: { createdAt: "desc" }',
      'Combine filters: where: { AND: [{ published: true }, { title: { contains: q } }] }',
      'Cursor pagination: cursor: { id: lastId }, skip: 1, take: 5 — skip: 1 skips the cursor itself',
      'Cursor pagination performs better on large tables than offset pagination',
    ],
    workspaceFile: 'workspaces/prisma/filtering-pagination.ts',
  },
  {
    slug: 'transactions',
    title: 'Transactions',
    category: 'prisma',
    tier: 'Tier 3 — Advanced',
    difficulty: 'advanced',
    description:
      'Transactions ensure multiple operations succeed or fail together. Prisma supports sequential transactions (array form) and interactive transactions (callback with tx client for conditional logic).',
    whatToBuild:
      'Transfer "authorship" of posts from one user to another — update the posts and log the transfer in a single transaction. Use interactive transaction so you can read and write conditionally.',
    concepts: ['$transaction', 'sequential transaction', 'interactive transaction', 'tx client', 'atomicity'],
    hints: [
      'Sequential: await prisma.$transaction([prisma.post.updateMany(...), prisma.log.create(...)])',
      'Interactive: await prisma.$transaction(async (tx) => { const posts = await tx.post.findMany(...); ... })',
      'Use the tx parameter (not prisma) for all queries inside an interactive transaction',
      'If any operation throws inside the callback, the entire transaction rolls back',
      'Interactive transactions are more flexible but hold a DB connection open longer — use for conditional logic only',
    ],
    workspaceFile: 'workspaces/prisma/transactions.ts',
  },
];
