import {
  addTimestamp,
  resetTime,
} from "../util/getTimestamp.js";

const target = document.getElementById("target");

["dblclick", "click"].forEach((eventName) => {
  target.addEventListener(eventName, () => {
    console.log(addTimestamp(eventName));
  });
});

target.addEventListener("dblclick", () => {
  resetTime();
});
