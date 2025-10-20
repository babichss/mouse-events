let time = null;

function measure() {
  const now = performance.now();
  time = time ??= now;
  const delta = now - time;
  time = now;
  return delta;
}

export function addTimestamp(msg) {
  const delta = measure();
  const tag =
    delta === 0 ? "start" : `+${delta.toFixed(2)} ms`;

  return `[${tag}] ${msg}`;
}

export function resetTime() {
  time = null;
}
