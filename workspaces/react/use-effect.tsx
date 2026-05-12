// EXERCISE: useEffect
// ─────────────────────────────────────────────────────────────────────────────
// Fetch a list of posts from:
//   https://jsonplaceholder.typicode.com/posts?_limit=5
//
// Requirements:
//   - Show a loading state while the request is in-flight
//   - Show an error state if the request fails
//   - Clean up the request on unmount using AbortController
//   - Display post titles in a list
//
// KEY CONCEPT: useEffect(() => { ... return cleanup }, [deps])
// HINT: AbortController lets you cancel a fetch — check error.name !== 'AbortError'
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { useState, useEffect } from 'react';

type Post = {
  id: number;
  title: string;
  body: string;
};

export default function PostList() {
  // TODO: Declare three state variables: posts, loading, error

  useEffect(() => {
    // TODO: Create an AbortController
    // TODO: fetch the posts endpoint with the signal
    // TODO: parse JSON and update state
    // TODO: handle errors (check for AbortError to avoid false error on cleanup)
    // TODO: return a cleanup function that calls controller.abort()
  }, []); // TODO: correct dependency array

  // TODO: Render a loading state, error state, or the list of post titles

  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold text-white mb-4">Posts</h2>
      {/* TODO: conditional rendering */}
    </div>
  );
}
