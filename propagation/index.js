import { niceTimeStamp } from "../util/nice-timestamp.js";

const button = document.querySelector("button");
const container = document.querySelector("#container");

const capture = false;
const shouldStopPropagation = true;
const shouldStopImmediatePropagation = true;

["dblclick", "click", "mouseup", "mousedown"].forEach((event) => {
  button.addEventListener(event, (e) => {
    console.log(niceTimeStamp(), `button.${event}`);

    shouldStopPropagation && e.stopPropagation();
    shouldStopImmediatePropagation && e.stopImmediatePropagation();
  });

  container.addEventListener(
    event,
    () => console.log(niceTimeStamp(), `container.${event}`),
    {
      capture,
    }
  );
});

button.addEventListener("mousedown", (e) => {
  console.log(niceTimeStamp(), "button.mousedown duplicate");
});
