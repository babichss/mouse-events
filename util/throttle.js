export default function throttle(fn, delay = 100) {
  let lastTime = 0;
  if (delay === 0) {
    return fn;
  }

  return function (...args) {
    const now = Date.now();
    if (now - lastTime >= delay) {
      fn(...args);
      lastTime = now;
    }
  };
}
