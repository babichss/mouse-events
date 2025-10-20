import throttle from "../util/throttle.js";
import { makeAverageCallCountCallback } from "../util/average-call-count.js";

const throttleDelay = 100;

const averageCallCount =
  makeAverageCallCountCallback(throttleDelay);

document.addEventListener(
  "wheel",
  throttle(() => {
    averageCallCount(() => {
      console.log("wheel");
    });
  }, throttleDelay)
);
