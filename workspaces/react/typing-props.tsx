// EXERCISE: Typing props
// ─────────────────────────────────────────────────────────────────────────────
// Build a generic typed Card<T> component:
//   - Props: title (string), subtitle? (optional string),
//            status ("success" | "warning" | "error"),
//            renderBody: (data: T) => React.ReactNode
//   - The status should change the card's border color
//   - Demonstrate with two usages: Card<User> and Card<Product>
//
// KEY CONCEPT: generics let one component work with multiple data shapes
// HINT: function Card<T>({ title, ...}: CardProps<T>) — no need for React.FC
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React from 'react';

// TODO: Define CardProps<T> interface with all required and optional fields

// TODO: Build Card<T> component using the props interface

// Sample data types for the demo
type User = { id: number; name: string; email: string };
type Product = { sku: string; name: string; price: number };

const sampleUser: User = { id: 1, name: 'Alice', email: 'alice@example.com' };
const sampleProduct: Product = { sku: 'PRD-001', name: 'Widget', price: 29.99 };

export default function TypingPropsDemo() {
  return (
    <div className="p-8 grid grid-cols-2 gap-4">
      {/* TODO: Use Card<User> */}
      {/* <Card<User>
        title="User Profile"
        subtitle="Member since 2023"
        status="success"
        renderBody={(user) => <p>{user.name} — {user.email}</p>}
      /> */}

      {/* TODO: Use Card<Product> with a warning status */}
      {/* <Card<Product>
        title="Product"
        status="warning"
        renderBody={(product) => <p>{product.name}: ${product.price}</p>}
      /> */}

      <div className="border border-white/10 rounded-lg p-4 text-[#555566] text-sm">
        Implement Card&lt;T&gt; and uncomment the demos above
      </div>
    </div>
  );
}
