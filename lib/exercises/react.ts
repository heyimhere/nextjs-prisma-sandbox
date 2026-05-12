import type { Exercise } from './index';

export const reactExercises: Exercise[] = [
  // ─── Tier 1: Core Hooks ───────────────────────────────────────────────────
  {
    slug: 'use-state',
    title: 'useState',
    category: 'react',
    tier: 'Tier 1 — Core Hooks',
    difficulty: 'beginner',
    description:
      'useState is the fundamental hook for managing local component state. It returns a tuple: the current value and a setter function. When the setter is called, React schedules a re-render with the new value.',
    whatToBuild:
      'A counter component with increment (+1), decrement (-1), and reset buttons. The displayed count should turn red when negative and green when positive.',
    concepts: ['useState', 'state setter', 'updater function', 're-render'],
    hints: [
      'useState returns a tuple — destructure it: const [count, setCount] = useState(0)',
      'Pass an initial value to useState — it only matters on the first render',
      'The setter can take a plain value OR an updater function: setCount(prev => prev + 1)',
      'Conditional styling: use a ternary on className based on the count value',
    ],
    workspaceFile: 'workspaces/react/use-state.tsx',
  },
  {
    slug: 'use-effect',
    title: 'useEffect',
    category: 'react',
    tier: 'Tier 1 — Core Hooks',
    difficulty: 'beginner',
    description:
      'useEffect synchronizes a component with an external system. It runs after the browser paints. The dependency array controls when it re-runs, and the cleanup function runs before the next effect or on unmount.',
    whatToBuild:
      'A component that fetches a list of posts from a public API (use https://jsonplaceholder.typicode.com/posts?_limit=5) and displays them. Show a loading state while fetching and an error state if the request fails. Clean up any in-flight requests on unmount.',
    concepts: ['useEffect', 'dependency array', 'cleanup function', 'fetch', 'loading/error state', 'AbortController'],
    hints: [
      'useEffect(fn, []) — empty array means "run once on mount"',
      'To clean up, return a function from the effect: return () => { ... }',
      'Use an AbortController to cancel the fetch on cleanup: controller.abort()',
      'Track three pieces of state: data, loading (boolean), and error (string | null)',
      'Check if the component is still mounted before calling setState — or rely on AbortController to suppress the stale update',
    ],
    workspaceFile: 'workspaces/react/use-effect.tsx',
  },
  {
    slug: 'use-ref',
    title: 'useRef',
    category: 'react',
    tier: 'Tier 1 — Core Hooks',
    difficulty: 'beginner',
    description:
      'useRef gives you a mutable box (ref.current) that persists across renders without triggering a re-render when changed. It has two main uses: holding a DOM reference and storing a mutable value between renders.',
    whatToBuild:
      'A stopwatch with Start, Stop, and Reset buttons. The timer displays elapsed seconds. Use a ref to hold the interval ID so you can clear it without storing it in state.',
    concepts: ['useRef', 'ref.current', 'DOM ref', 'mutable ref', 'setInterval', 'clearInterval'],
    hints: [
      'useRef(null) — the ref object has a single property: ref.current',
      'Attach a ref to a DOM element: <input ref={inputRef} />',
      'Store the interval ID in a ref so clearing it does not trigger a re-render',
      'Only the elapsed time needs to be state (it drives the UI) — the interval ID does not',
    ],
    workspaceFile: 'workspaces/react/use-ref.tsx',
  },
  {
    slug: 'use-memo-callback',
    title: 'useMemo / useCallback',
    category: 'react',
    tier: 'Tier 1 — Core Hooks',
    difficulty: 'intermediate',
    description:
      'useMemo caches the result of an expensive computation between renders. useCallback caches a function reference. Both only recompute when their dependencies change. They exist to prevent unnecessary recalculations or child re-renders.',
    whatToBuild:
      'A filterable list of 1000 numbers (generated once). A text input filters the list. Use useMemo to avoid recomputing the filtered list on every keystroke unrelated to the filter. Wrap the filter change handler in useCallback.',
    concepts: ['useMemo', 'useCallback', 'referential equality', 'memoization', 'dependency array'],
    hints: [
      'useMemo(() => expensiveComputation(), [dep]) — re-runs only when dep changes',
      'useCallback(() => fn, [dep]) — same as useMemo but caches a function',
      'Generate the 1000 numbers with useMemo and an empty dependency array — only once',
      'The filter logic goes inside another useMemo that depends on [numbers, filterText]',
      'Add console.log inside the computation to verify it only runs when needed',
    ],
    workspaceFile: 'workspaces/react/use-memo-callback.tsx',
  },

  // ─── Tier 2: Composition ──────────────────────────────────────────────────
  {
    slug: 'context',
    title: 'Context + useContext',
    category: 'react',
    tier: 'Tier 2 — Composition',
    difficulty: 'intermediate',
    description:
      'Context provides a way to pass data through the component tree without prop drilling. Create a context, wrap a subtree in its Provider, and consume the value anywhere in that subtree with useContext.',
    whatToBuild:
      'A theme switcher. Create a ThemeContext that holds "light" | "dark" and a toggle function. Wrap the app in a ThemeProvider. A button anywhere in the tree should toggle the theme, and the UI background/text should visually react.',
    concepts: ['createContext', 'useContext', 'Provider', 'Context value', 'prop drilling avoidance'],
    hints: [
      'createContext(defaultValue) — the default is only used when there is no matching Provider above',
      'Export the context itself AND a custom hook: export function useTheme() { return useContext(ThemeContext) }',
      'The Provider wraps the part of the tree that needs the value: <ThemeContext.Provider value={...}>',
      'Put the state and toggle logic inside the Provider component, not in a separate file',
    ],
    workspaceFile: 'workspaces/react/context.tsx',
  },
  {
    slug: 'custom-hook',
    title: 'Custom hooks',
    category: 'react',
    tier: 'Tier 2 — Composition',
    difficulty: 'intermediate',
    description:
      'Custom hooks let you extract stateful logic from components into reusable functions. A custom hook is just a regular function that starts with "use" and can call other hooks. It enables sharing logic without sharing UI.',
    whatToBuild:
      'Build useLocalStorage<T>(key, initialValue) — a hook that syncs state to localStorage. It should read the saved value on mount, update localStorage whenever the value changes, and handle JSON parse errors gracefully.',
    concepts: ['custom hook', 'useState', 'useEffect', 'localStorage', 'generics', 'JSON serialization'],
    hints: [
      'A custom hook is just a function named useXxx that calls other hooks',
      'Initialize state lazily: useState(() => { try { return JSON.parse(localStorage.getItem(key)) } catch { return initialValue } })',
      'Use useEffect to sync state changes back to localStorage',
      'Return [value, setValue] just like useState does — callers should not know the difference',
    ],
    workspaceFile: 'workspaces/react/custom-hook.tsx',
  },
  {
    slug: 'compound-components',
    title: 'Compound components',
    category: 'react',
    tier: 'Tier 2 — Composition',
    difficulty: 'intermediate',
    description:
      'The compound component pattern exposes multiple related components that share implicit state via Context. Think <select>/<option> — they work together but the parent does not pass state as props to each child.',
    whatToBuild:
      'Build a Tabs component: <Tabs>, <Tabs.List>, <Tabs.Tab>, and <Tabs.Panel>. Tabs manages active tab state. Tab receives an id and renders as the active style when its id matches. Panel only renders when its id is active.',
    concepts: ['compound components', 'Context', 'implicit shared state', 'dot notation components'],
    hints: [
      'Create a TabsContext to share activeTab and setActiveTab between all sub-components',
      'Tabs holds the state and provides it via a context Provider',
      'Attach sub-components as properties: Tabs.List = TabsList — they become accessible as <Tabs.List>',
      'Tab reads activeTab from context and compares to its own id prop to determine active styling',
    ],
    workspaceFile: 'workspaces/react/compound-components.tsx',
  },
  {
    slug: 'render-props',
    title: 'Render props',
    category: 'react',
    tier: 'Tier 2 — Composition',
    difficulty: 'intermediate',
    description:
      'The render props pattern shares stateful logic by accepting a function as a prop (or as children). The parent component manages the logic and passes the current state to the render function, letting callers decide how to render it.',
    whatToBuild:
      'Build a <MouseTracker> component that tracks the cursor position (x, y) and provides it via a render prop. The consumer decides what to render at that position — e.g. a label showing the coordinates.',
    concepts: ['render props', 'children as function', 'inversion of control', 'mousemove event'],
    hints: [
      'Accept a children prop of type (pos: { x: number; y: number }) => React.ReactNode',
      'Attach a mousemove listener to the container div (not window) and update state',
      'Call children({ x, y }) in the render output',
      'Usage: <MouseTracker>{(pos) => <span>{pos.x}, {pos.y}</span>}</MouseTracker>',
    ],
    workspaceFile: 'workspaces/react/render-props.tsx',
  },
  {
    slug: 'controlled-uncontrolled',
    title: 'Controlled vs Uncontrolled',
    category: 'react',
    tier: 'Tier 2 — Composition',
    difficulty: 'beginner',
    description:
      'Controlled inputs have their value driven by React state — the component is the source of truth. Uncontrolled inputs let the DOM manage value, accessed via a ref. Understanding the difference helps you decide which to use and avoid bugs.',
    whatToBuild:
      'Side-by-side demos: a controlled form (name + email with live validation) and an uncontrolled form (same fields using refs). Both alert the submitted values. Show what makes each approach different.',
    concepts: ['controlled input', 'uncontrolled input', 'onChange', 'value prop', 'useRef', 'defaultValue'],
    hints: [
      'Controlled: value={state} onChange={e => setState(e.target.value)} — React owns the value',
      'Uncontrolled: <input ref={inputRef} defaultValue="..." /> — DOM owns the value',
      'For uncontrolled, read the value at submit time: inputRef.current.value',
      'Controlled inputs enable real-time validation; uncontrolled inputs are simpler for one-shot forms',
    ],
    workspaceFile: 'workspaces/react/controlled-uncontrolled.tsx',
  },

  // ─── Tier 3: React 19 ─────────────────────────────────────────────────────
  {
    slug: 'use-hook',
    title: 'use()',
    category: 'react',
    tier: 'Tier 3 — React 19',
    difficulty: 'intermediate',
    description:
      'The use() hook (React 19) lets you read the value of a Promise or Context inside a component body — even inside conditionals. When given a Promise, it suspends the component until the Promise resolves.',
    whatToBuild:
      'Create a server-side data promise (e.g. a delayed fetch). Pass the promise as a prop to a Client Component that uses use() to read it. Wrap the component in <Suspense> with a fallback to handle the loading state.',
    concepts: ['use()', 'Suspense', 'streaming', 'Promise prop', 'React 19'],
    hints: [
      'use(promise) suspends the component while the promise is pending — wrap it in <Suspense fallback={...}>',
      'The promise is created in a Server Component and passed as a prop — not awaited there',
      'use() is different from useEffect: it works synchronously in the render, including inside if-blocks',
      'Unlike useEffect, use() can be called conditionally',
    ],
    workspaceFile: 'workspaces/react/use-hook.tsx',
  },
  {
    slug: 'use-optimistic',
    title: 'useOptimistic',
    category: 'react',
    tier: 'Tier 3 — React 19',
    difficulty: 'intermediate',
    description:
      'useOptimistic (React 19) lets you show an optimistic state immediately while an async action (like a server mutation) is still in progress. If the action fails, the UI automatically rolls back.',
    whatToBuild:
      'A like button that increments immediately on click (optimistic), then confirms or reverts after a simulated 1-second network call. Show a spinner on the button while pending.',
    concepts: ['useOptimistic', 'optimistic UI', 'async action', 'rollback', 'React 19'],
    hints: [
      'const [optimisticCount, addOptimistic] = useOptimistic(serverCount, (current, delta) => current + delta)',
      'Call addOptimistic(1) immediately on click, then await the real mutation',
      'While the action is pending, React uses the optimistic value — on success, it reverts to the server value',
      'Wrap the async handler in startTransition (or use a form action) so React tracks pending state',
    ],
    workspaceFile: 'workspaces/react/use-optimistic.tsx',
  },
  {
    slug: 'use-action-state',
    title: 'useFormStatus / useActionState',
    category: 'react',
    tier: 'Tier 3 — React 19',
    difficulty: 'intermediate',
    description:
      'useActionState (React 19, renamed from useFormState) manages the state returned by a form action across submissions. useFormStatus reads the pending state of the nearest parent form without prop drilling.',
    whatToBuild:
      'A contact form with name and message fields. The form action (server action or async function) validates and "submits". Show a pending state on the submit button via useFormStatus, and display the action\'s returned error or success message via useActionState.',
    concepts: ['useActionState', 'useFormStatus', 'form action', 'pending state', 'React 19'],
    hints: [
      'useActionState(action, initialState) returns [state, dispatch, isPending]',
      'useFormStatus() returns { pending, data, method, action } — call it inside a child of the form',
      'The action receives (prevState, formData) as arguments',
      'Wire the dispatch to the form: <form action={dispatch}>',
    ],
    workspaceFile: 'workspaces/react/use-action-state.tsx',
  },

  // ─── Tier 4: Performance ──────────────────────────────────────────────────
  {
    slug: 'react-memo',
    title: 'React.memo',
    category: 'react',
    tier: 'Tier 4 — Performance',
    difficulty: 'intermediate',
    description:
      'React.memo wraps a component and skips re-rendering it if its props have not changed (shallow comparison). It is a performance optimization — only add it when you have confirmed unnecessary renders are a problem.',
    whatToBuild:
      'A parent with a counter (causes re-renders) and an expensive child component. First show it rendering without memo. Then wrap the child in React.memo to prevent re-renders. Add console.log to see when renders occur.',
    concepts: ['React.memo', 'shallow comparison', 'memoization', 'unnecessary re-renders', 'props comparison'],
    hints: [
      'React.memo(Component) — or: export default React.memo(function Child(props) { ... })',
      'Memo compares props shallowly — objects and functions will fail the check unless also memoized',
      'If the child receives an onChange callback, wrap it in useCallback in the parent or memo will not help',
      'Add console.count("Child render") to measure — verify renders drop after memoization',
    ],
    workspaceFile: 'workspaces/react/react-memo.tsx',
  },
  {
    slug: 'lazy-suspense',
    title: 'lazy + Suspense',
    category: 'react',
    tier: 'Tier 4 — Performance',
    difficulty: 'intermediate',
    description:
      'React.lazy lets you dynamically import a component so its code is split into a separate bundle. Suspense wraps it and renders a fallback while the chunk loads. This reduces the initial JS bundle size.',
    whatToBuild:
      'A page with a "Show Chart" toggle button. The chart component (a heavyweight placeholder) is lazy-loaded — only downloaded when the button is clicked. Wrap it in Suspense with a skeleton fallback.',
    concepts: ['React.lazy', 'dynamic import', 'Suspense', 'code splitting', 'bundle size'],
    hints: [
      'const Chart = React.lazy(() => import("./Chart")) — put this at module scope, outside the component',
      'Wrap the component in <Suspense fallback={<Skeleton />}>',
      'The lazy import fires the first time the component is rendered (not when the function is called)',
      'Only works with default exports — if the module uses named exports, re-export as default',
    ],
    workspaceFile: 'workspaces/react/lazy-suspense.tsx',
  },
  {
    slug: 'error-boundary',
    title: 'Error boundaries',
    category: 'react',
    tier: 'Tier 4 — Performance',
    difficulty: 'intermediate',
    description:
      'Error boundaries catch JavaScript errors anywhere in their child component tree and display a fallback UI instead of crashing the whole app. They must be class components (or use a library like react-error-boundary).',
    whatToBuild:
      'Build a class-based ErrorBoundary component using getDerivedStateFromError and componentDidCatch. Wrap a child that randomly throws. Add a "Reset" button that clears the error state and re-renders the child.',
    concepts: ['error boundary', 'getDerivedStateFromError', 'componentDidCatch', 'class component', 'fallback UI'],
    hints: [
      'Error boundaries must be class components — there is no hook equivalent yet',
      'static getDerivedStateFromError(error) — return new state to show the fallback',
      'componentDidCatch(error, info) — use for logging (Sentry, console, etc.)',
      'To reset: call setState({ hasError: false }) and re-render the children key prop to force remount',
    ],
    workspaceFile: 'workspaces/react/error-boundary.tsx',
  },

  // ─── Tier 5: TypeScript × React ───────────────────────────────────────────
  {
    slug: 'typing-props',
    title: 'Typing props',
    category: 'react',
    tier: 'Tier 5 — TypeScript × React',
    difficulty: 'beginner',
    description:
      'TypeScript prop types make component APIs explicit and self-documenting. You can type required props, optional props, children, event handlers, and use generics to make components flexible.',
    whatToBuild:
      'Build a typed Card<T> component: it accepts a title (string), optional subtitle, status ("success" | "warning" | "error"), and a render prop for the body. Use generics so the data type is flexible.',
    concepts: ['interface', 'type', 'React.ReactNode', 'generics', 'optional props', 'discriminated union'],
    hints: [
      'interface CardProps<T> { title: string; subtitle?: string; status: "success" | "warning" | "error"; renderBody: (data: T) => React.ReactNode }',
      'React.ReactNode is the widest type for anything renderable — use it for children',
      'React.FC<Props> is optional — just type the props parameter: function Card<T>({ title, ...}: CardProps<T>)',
      'Mark optional props with ? and provide default values in the destructuring',
    ],
    workspaceFile: 'workspaces/react/typing-props.tsx',
  },
  {
    slug: 'event-types',
    title: 'Event types',
    category: 'react',
    tier: 'Tier 5 — TypeScript × React',
    difficulty: 'beginner',
    description:
      'React provides typed event interfaces for all synthetic events. Knowing the right type prevents casting to `any` and makes event handlers type-safe.',
    whatToBuild:
      'A form with an input, select, checkbox, and textarea — each with a properly typed onChange handler. Also add a button with an onClick that reads the form data and logs it.',
    concepts: ['React.ChangeEvent', 'React.MouseEvent', 'React.FormEvent', 'React.KeyboardEvent', 'HTMLInputElement'],
    hints: [
      'onChange on input: (e: React.ChangeEvent<HTMLInputElement>) => void',
      'onChange on select: (e: React.ChangeEvent<HTMLSelectElement>) => void',
      'onClick on button: (e: React.MouseEvent<HTMLButtonElement>) => void',
      'onSubmit on form: (e: React.FormEvent<HTMLFormElement>) => void — call e.preventDefault()',
      'e.target.value is typed correctly when you specify the element generic',
    ],
    workspaceFile: 'workspaces/react/event-types.tsx',
  },
  {
    slug: 'typing-custom-hooks',
    title: 'Typing custom hooks',
    category: 'react',
    tier: 'Tier 5 — TypeScript × React',
    difficulty: 'intermediate',
    description:
      'Custom hooks benefit from careful TypeScript annotations — especially the return type, which prevents accidental destructuring mismatches and ensures callers get proper autocomplete.',
    whatToBuild:
      'Type three hooks: useFetch<T>(url) returning { data: T | null, loading, error }, useToggle(initial?) returning [boolean, () => void], and useDebounce<T>(value, delay) returning T.',
    concepts: ['generic hooks', 'return type annotation', 'const assertion', 'tuple return', 'overloads'],
    hints: [
      'Annotate the return type explicitly: function useFetch<T>(url: string): { data: T | null; loading: boolean; error: string | null }',
      'For tuple returns, use as const to prevent widening: return [value, toggle] as const',
      'useDebounce<T> takes a value of type T and returns T — the delay is internal',
      'Avoid inferred return types for hooks — explicit types catch mismatches at the definition site',
    ],
    workspaceFile: 'workspaces/react/typing-custom-hooks.tsx',
  },
];
