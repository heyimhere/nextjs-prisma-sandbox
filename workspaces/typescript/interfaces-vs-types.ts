// EXERCISE: Interfaces vs Types
// ─────────────────────────────────────────────────────────────────────────────
// Model a blog domain using both constructs and understand the differences:
//   1. Define interface User — extend it into interface AdminUser
//   2. Define type Post — compose it with an intersection
//   3. Demonstrate declaration merging on an interface
//   4. Show what interfaces CAN'T do (unions, tuples) that types can
//
// KEY CONCEPT:
//   interface = open (extensible, mergeable)
//   type      = closed (unions, intersections, tuples, mapped types)
// ─────────────────────────────────────────────────────────────────────────────

// TODO 1: Define interface User (id, name, email, createdAt)
interface User {
  // ...
}

// TODO 2: Extend User into AdminUser (add role: 'superadmin' | 'moderator')
interface AdminUser extends User {
  // ...
}

// TODO 3: Define type Post (id, title, content?, published, authorId)
type Post = {
  // ...
};

// TODO 4: Compose types with intersection
// type AdminPost = Post & { adminNote: string }

// TODO 5: Declaration merging — add a property to an existing interface
// This only works with interface, not type:
// interface Window { sandboxVersion: string }

// TODO 6: What types can do that interfaces can't — union and tuple
// type Status = 'active' | 'inactive' | 'suspended'
// type Pair = [User, Post]
// type StringOrNumber = string | number

// TODO 7: Write a function that accepts AdminUser and accesses both User and AdminUser fields
function greetAdmin(admin: AdminUser): string {
  // TODO: use admin.name and admin.role
  return '';
}

// TODO 8: Write a function that uses the AdminPost type
// function reviewPost(post: AdminPost): void { ... }

export type { User, AdminUser, Post };
export { greetAdmin };
