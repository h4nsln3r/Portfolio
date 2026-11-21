type Listener = () => void;

const ready = new Set<string>();
const listeners = new Set<Listener>();

export function markReady(task: string) {
  if (ready.has(task)) return;
  ready.add(task);
  listeners.forEach((listener) => listener());
}

export function isReady(task: string) {
  return ready.has(task);
}

export function onReadyChange(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
