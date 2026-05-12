# EXERCISE: Migrations

## Goal
Practice creating and applying Prisma migrations.

## Steps

### 1. Initial migration (if you haven't already)
```bash
npx prisma migrate dev --name init
```
This creates `prisma/migrations/<timestamp>_init/migration.sql`.
Inspect the SQL file — does it match the schema?

### 2. Add a field to User
Open `prisma/schema.prisma` and add:
```prisma
model User {
  ...
  bio String?   // ← add this
}
```

### 3. Create a migration for that change
```bash
npx prisma migrate dev --name add-user-bio
```

### 4. Inspect the new migration
Look at `prisma/migrations/<timestamp>_add_user_bio/migration.sql`
It should contain: `ALTER TABLE "User" ADD COLUMN "bio" TEXT;`

### 5. Roll back (development only)
```bash
npx prisma migrate reset   # ← drops and re-applies all migrations (dev only!)
```

## Key concepts
- `migrate dev` — creates + applies a migration, regenerates client
- `migrate deploy` — applies pending migrations in production (no dev workflow)
- `db push` — syncs schema without migration files (good for prototyping)
- Never edit a migration that's already been applied — create a new one

## TODO
- [ ] Apply initial migration
- [ ] Add bio field and create a migration
- [ ] Inspect the generated SQL
- [ ] Try rolling back and re-applying
