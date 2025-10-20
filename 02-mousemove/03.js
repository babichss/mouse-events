  import throttle from "../util/throttle.js";
  import { makeAverageCallCountCallback } from "../util/average-call-count.js";

  const throttleDelay = 100;

  const averageCallCount =
    makeAverageCallCountCallback(throttleDelay);

  document.addEventListener(
    "mousemove",
    throttle(() => {
      averageCallCount(() => {
        console.log("mousemove");
      });
    }, throttleDelay)
  );
