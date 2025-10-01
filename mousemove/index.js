import { throttle } from "../util/throttle.js";
import { averageCallCount } from "../util/average-call-count.js";

const delay = 0;
const callCountAverage = averageCallCount(delay);

const handleMouseMove = throttle(
  () => callCountAverage(() => console.log("mousemove")),
  delay
);

document.addEventListener("mousemove", handleMouseMove);
