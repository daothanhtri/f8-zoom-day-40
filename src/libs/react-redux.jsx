import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
} from "react";

const ReduxContext = createContext(null);

export function Provider({ store, children }) {
  const storeRef = useRef(store);
  if (storeRef.current !== store) {
    console.warn(
      "Redux Provider store prop changed. This is usually an anti-pattern. Ensure your store is stable."
    );
  }

  return (
    <ReduxContext.Provider value={storeRef.current}>
      {children}
    </ReduxContext.Provider>
  );
}

export function useStore() {
  const store = useContext(ReduxContext);
  if (!store) {
    throw new Error("useStore must be used within a Provider.");
  }
  return store;
}

export function useDispatch() {
  const store = useStore();

  return store.dispatch;
}

export function useSelector(selector) {
  const store = useStore();

  const [, forceRender] = useReducer((x) => x + 1, 0);

  const latestSelector = useRef(selector);
  const latestSelectedState = useRef();

  useEffect(() => {
    latestSelector.current = selector;
  });

  let selectedState;
  try {
    selectedState = latestSelector.current(store.getState());
  } catch (err) {
    console.error("Error in selector during initial render or re-render:", err);

    selectedState = undefined;
  }

  latestSelectedState.current = selectedState;

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      const newSelectedState = latestSelector.current(store.getState());

      if (newSelectedState !== latestSelectedState.current) {
        latestSelectedState.current = newSelectedState;
        forceRender();
      }
    });

    return () => {
      unsubscribe();
    };
  }, [store]);

  return latestSelectedState.current;
}
