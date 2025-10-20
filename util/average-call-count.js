import { debounce } from "./debounce.js";
import { round } from "./round.js";

export function makeAverageCallCountCallback(delay = 1) {
  let count = 0;
  let startTime = null;
  let endTime = null;

  const log = debounce(() => {
    const elapsedTime = endTime - startTime;
    if (elapsedTime === 0) {
      return;
    }
    console.log(
      `${round(
        count / (elapsedTime / 1000)
      )} calls per second`
    );
    count = 0;
    startTime = null;
    endTime = null;
  }, delay + 50);

  return function (callback) {
    startTime = startTime ?? Date.now();
    count++;
    endTime = Date.now();
    log();
    callback?.();
  };
}
