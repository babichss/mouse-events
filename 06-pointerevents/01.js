const box = document.querySelector(".box");

const pointerEvents = [
  "pointerdown",
  "pointerup",
  "pointermove",
  "pointerenter",
  "pointerleave",
];
const mouseEvents = [
  "mousedown",
  "mouseup",
  "mousemove",
  "mouseenter",
  "mouseleave",
];
const outputs = {};

function logEvent(event) {
  outputs[event.type].textContent = +outputs[event.type].textContent + 1 || 1;
}

[...pointerEvents, ...mouseEvents].forEach((eventName) => {
  outputs[eventName] = document.getElementById(eventName);

  box.addEventListener(eventName, logEvent);
});
