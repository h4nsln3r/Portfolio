type LandingListener = (id: string) => void;

let listener: LandingListener | null = null;
let pending: string | null = null;

/** Ask the solar system to fly to and land on a planet. Queued if the scene isn't mounted yet. */
export function requestLanding(id: string) {
  if (listener) listener(id);
  else pending = id;
}

export function onLandingRequest(callback: LandingListener) {
  listener = callback;
  if (pending) {
    const id = pending;
    pending = null;
    callback(id);
  }
  return () => {
    if (listener === callback) listener = null;
  };
}
