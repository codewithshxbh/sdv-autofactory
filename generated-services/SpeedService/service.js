let state = {
  speed: 0,
  overspeed: false,
};

export function updateData(data) {
  if (data.speed !== undefined) state.speed = data.speed;

  state.overspeed = state.speed > 120;
  state.lastUpdated = Date.now();
}

export function getStatus() {
  return state;
}
