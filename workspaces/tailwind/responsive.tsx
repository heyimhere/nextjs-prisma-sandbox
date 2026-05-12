// EXERCISE: Responsive design
// ─────────────────────────────────────────────────────────────────────────────
// Build a responsive profile card:
//   1. Mobile: stacked (flex-col), avatar on top
//   2. md+: side-by-side (flex-row), avatar on left
//   3. Font size increases at lg+
//   4. A secondary bio section hidden on mobile, visible on md+
//   5. A hamburger menu icon visible only on mobile
//
// KEY CONCEPT: mobile-first — write mobile style first, override at breakpoints
// HINT: hidden md:block — hidden by default, shown on md and above
// ─────────────────────────────────────────────────────────────────────────────

export default function ResponsiveCard() {
  return (
    <div className="p-6">
      {/* TODO: Card container — flex flex-col md:flex-row gap-6 p-6 border ... */}
      <div>
        {/* TODO: Avatar — w-20 h-20 rounded-full bg-[#7c6af7] */}
        <div>Avatar</div>

        {/* TODO: Content area */}
        <div>
          {/* TODO: Name — text-lg md:text-xl lg:text-2xl font-bold */}
          <h2>Alice Johnson</h2>

          {/* TODO: Role — text-sm md:text-base */}
          <p>Senior Engineer</p>

          {/* TODO: Bio — hidden on mobile, shown on md+ (hidden md:block) */}
          <p>
            Loves TypeScript and long walks on the beach.
          </p>

          {/* TODO: Hamburger icon — shown only on mobile (block md:hidden) */}
          <button>☰</button>
        </div>
      </div>

      {/* TODO: Stats row — grid-cols-2 md:grid-cols-4, numbers increase on lg */}
      <div>
        {[
          { label: 'Posts', value: 42 },
          { label: 'Followers', value: 1200 },
          { label: 'Following', value: 88 },
          { label: 'Likes', value: 5600 },
        ].map((stat) => (
          <div key={stat.label}>
            <p>{stat.value}</p>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
