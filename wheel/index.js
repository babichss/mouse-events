import { averageCallCount } from "../util/average-call-count.js";
import { throttle } from "../util/throttle.js";

const delay = 0;
const shouldPreventDefault = true;
const callCountAverage = averageCallCount(delay);

const handleWheel = () => callCountAverage(() => console.log("wheel"));

document.addEventListener(
  "wheel",
  (e) => shouldPreventDefault && e.preventDefault(),
  {
    passive: !shouldPreventDefault,
  }
);

document.addEventListener("scroll", (e) => console.log("scroll"));

document.addEventListener("wheel", throttle(handleWheel, delay));
