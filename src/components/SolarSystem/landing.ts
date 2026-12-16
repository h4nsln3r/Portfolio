type LandingListener = (id: string) => void;
type OverviewListener = () => void;

let listener: LandingListener | null = null;
let pending: string | null = null;
let overviewListener: OverviewListener | null = null;
let overviewPending = false;

/** Ask the solar system to fly to and land on a planet. Queued if the scene isn't mounted yet. */
export function requestLanding(id: string) {
  overviewPending = false;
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

/** Leave any planet and frame the solar system. Queued if the scene isn't mounted yet. */
export function requestOverview() {
  pending = null;
  if (overviewListener) overviewListener();
  else overviewPending = true;
}

export function onOverviewRequest(callback: OverviewListener) {
  overviewListener = callback;
  if (overviewPending) {
    overviewPending = false;
    callback();
  }
  return () => {
    if (overviewListener === callback) overviewListener = null;
  };
}
