// EXERCISE: Context + useContext
// ─────────────────────────────────────────────────────────────────────────────
// Build a theme switcher using Context:
//   1. Create a ThemeContext that holds { theme: 'light' | 'dark', toggle: () => void }
//   2. Build a ThemeProvider component that manages state and provides the context
//   3. Build a useTheme() custom hook that reads the context
//   4. A ToggleButton component (using useTheme) that switches the theme
//   5. A ThemedCard component whose background/text changes based on theme
//
// KEY CONCEPT: createContext → Provider → useContext
// HINT: createContext needs a default value, but it only matters without a Provider
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { createContext, useContext, useState } from 'react';

// TODO: Define the context value type
type ThemeContextValue = {
  // ???
};

// TODO: Create the context with a default value

// TODO: Build ThemeProvider — holds state, provides the context value

// TODO: Build useTheme() custom hook

// TODO: Build ToggleButton — uses useTheme to toggle
function ToggleButton() {
  // const { theme, toggle } = useTheme();
  return <button>Toggle theme (TODO)</button>;
}

// TODO: Build ThemedCard — changes styles based on theme
function ThemedCard() {
  // const { theme } = useTheme();
  return <div>Themed card (TODO)</div>;
}

// Demo: wrap everything in the provider
export default function ThemeSwitcherDemo() {
  return (
    <div className="p-8">
      {/* TODO: Wrap in ThemeProvider */}
      <ToggleButton />
      <ThemedCard />
    </div>
  );
}
