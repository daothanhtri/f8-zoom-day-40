export function createStore(reducer, preloadedState) {
  let state = preloadedState;
  let listeners = [];

  function getState() {
    return state;
  }

  function dispatch(action) {
    state = reducer(state, action);
    listeners.forEach((listener) => listener());
    return action;
  }

  function subscribe(listener) {
    listeners.push(listener);
    const unsubscribe = () => {
      listeners = listeners.filter((l) => l !== listener);
      console.log(
        "Listener unsubscribed. Remaining listeners:",
        listeners.length
      );
    };
    return unsubscribe;
  }

  dispatch({ type: "@@REDUX/INIT" });

  return {
    getState,
    dispatch,
    subscribe,
  };
}
