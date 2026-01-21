let currentState = {};

export function updateData(data) {
  currentState = {
    ...currentState,
    ...data,
    lastUpdated: Date.now(),
  };
}

export function getStatus() {
  return currentState;
}
