let state = {
  pressure: 32,
  leakDetected: false,
};

export function updateData(data) {
  if (data.pressure !== undefined) state.pressure = data.pressure;

  if (state.pressure < 25) {
    state.leakDetected = true;
  }

  state.lastUpdated = Date.now();
}

export function getStatus() {
  return state;
}
