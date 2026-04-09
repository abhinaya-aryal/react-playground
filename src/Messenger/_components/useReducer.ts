import { useState } from "react";

export function useReducer<S, A>(
  reducer: (state: S, action: A) => S,
  initialState: S,
): [S, (action: A) => void] {
  const [state, setState] = useState<S>(initialState);

  function dispatch(action: A) {
    setState((qState) => reducer(qState, action));
  }

  return [state, dispatch];
}
