import { makeAverageCallCountCallback } from "../util/average-call-count.js";

const throttleDelay = 100;

const averageCallCount =
  makeAverageCallCountCallback(throttleDelay);

document.addEventListener("wheel", () => {
  averageCallCount(() => {
    console.log("wheel");
  });
});
