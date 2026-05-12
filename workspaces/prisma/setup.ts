// EXERCISE: Prisma Install + Configure
// ─────────────────────────────────────────────────────────────────────────────
// Steps to set up Prisma 7 with PostgreSQL in this project:
//
// 1. Install packages (already done in this sandbox):
//    npm install prisma @prisma/client pg @prisma/adapter-pg
//
// 2. Update .env.local with your PostgreSQL connection string:
//    DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/sandbox"
//
// 3. Apply the schema to your database:
//    npx prisma db push          ← pushes schema without migration files (prototyping)
//    -- or --
//    npx prisma migrate dev      ← creates migration files (production ready)
//
// 4. Open Prisma Studio to browse your data:
//    npx prisma studio
//
// 5. Generate the client after schema changes:
//    npx prisma generate
//
// ─── How to use in a Server Component or Server Action ───────────────────────
// import { prisma } from '@/lib/db'
//
// const users = await prisma.user.findMany()
//
// ─── lib/db.ts (already configured in this project) ──────────────────────────
// The Prisma client uses the PostgreSQL adapter:
//   new PrismaClient({ adapter: new PrismaPg(pool) })
//
// ─── TODO: Verify your setup ─────────────────────────────────────────────────
// 1. Update DATABASE_URL in .env.local
// 2. Run: npx prisma db push
// 3. Run: npx prisma studio
// 4. Verify the User, Post, Comment, Tag tables exist

export {};
