// EXERCISE: Discriminated unions
// ─────────────────────────────────────────────────────────────────────────────
// Model a network request lifecycle with discriminated union:
//   type RequestState = IdleState | LoadingState | SuccessState<T> | ErrorState
//   Each variant has a `status` literal field (the discriminant)
//
// Requirements:
//   1. Define all four state variants
//   2. Write renderState(state: RequestState<T>) that switches on status
//   3. Each case should access ONLY the fields available in that variant
//   4. Add an exhaustive check so TypeScript catches unhandled status values
//
// KEY CONCEPT: TypeScript narrows to the exact variant inside each switch case
// HINT: default: const _exhaustive: never = state — TS errors if a case is missing
// ─────────────────────────────────────────────────────────────────────────────

// TODO: Define the four state variants with a common `status` discriminant
type IdleState = {
  status: 'idle';
};

type LoadingState = {
  status: 'loading';
  // TODO: add startedAt?: Date
};

type SuccessState<T> = {
  status: 'success';
  // TODO: add data: T and receivedAt: Date
};

type ErrorState = {
  status: 'error';
  // TODO: add message: string and code?: number
};

// TODO: Compose into a single union
type RequestState<T> = IdleState | LoadingState | SuccessState<T> | ErrorState;

// TODO: Implement renderState — switch on status and return a string description
function renderState<T>(state: RequestState<T>): string {
  switch (state.status) {
    case 'idle':
      return 'Ready';
    case 'loading':
      // TODO: access state.startedAt if you added it
      return 'Loading...';
    case 'success':
      // TODO: access state.data and state.receivedAt
      return 'Success';
    case 'error':
      // TODO: access state.message and state.code
      return 'Error';
    default:
      // Exhaustive check — TypeScript will error here if a case is missing
      const _exhaustive: never = state;
      return _exhaustive;
  }
}

// TODO: Test with each state
const idle: RequestState<string[]> = { status: 'idle' };
const loading: RequestState<string[]> = { status: 'loading' };
// const success: RequestState<string[]> = { status: 'success', data: ['a','b'], receivedAt: new Date() }
// const error: RequestState<string[]> = { status: 'error', message: 'Not found', code: 404 }

console.log(renderState(idle));
console.log(renderState(loading));

export type { RequestState };
export { renderState };
