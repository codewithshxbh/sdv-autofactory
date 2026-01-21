let state = {
  level: 100,
  temperature: 30,
  health: 100,
};

export function updateData(data) {
  if (data.level !== undefined) state.level = data.level;
  if (data.temperature !== undefined) state.temperature = data.temperature;

  // simple health degradation logic
  if (state.temperature > 45) state.health -= 1;
  if (state.level < 20) state.health -= 0.5;

  state.lastUpdated = Date.now();
}

export function getStatus() {
  return state;
}
