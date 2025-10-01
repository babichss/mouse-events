import { niceTimeStamp } from "../util/nice-timestamp.js";
const button = document.querySelector("button");
const container = document.querySelector("#container");

const shouldEnableContainerMouseup = false;

["dblclick", "click", "mouseup", "mousedown"].forEach((event) => {
  button.addEventListener(event, (e) => {
    console.log(niceTimeStamp(), `button.${event}`);
  });
});

container.addEventListener("mouseup", (e) => {
  shouldEnableContainerMouseup &&
    console.log(niceTimeStamp(), "container.mouseup");
});
