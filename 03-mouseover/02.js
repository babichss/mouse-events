import { printDirection } from "./printDirection.js";

const container = document.getElementById("container");

[
  "mouseover",
  "mouseenter",
  "mouseout",
  "mouseleave",
].forEach((eventName) => {
  container.addEventListener(eventName, (event) => {
    printDirection(event);
  });
});
