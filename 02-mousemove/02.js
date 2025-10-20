import { makeAverageCallCountCallback } from "../util/average-call-count.js";
const averageCallCount = makeAverageCallCountCallback(100);

document.addEventListener("mousemove", () => {
  averageCallCount(() => {
    console.log("mousemove");
  });
});
