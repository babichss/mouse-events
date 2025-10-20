import {
  addTimestamp,
  resetTime,
} from "../util/getTimestamp.js";

const target = document.getElementById("target");

["click", "mouseup", "mousedown"].forEach((eventName) => {
  target.addEventListener(eventName, () => {
    console.log(addTimestamp(eventName));
  });
});

target.addEventListener("click", () => {
  resetTime();
});
