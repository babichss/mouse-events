const target = document.getElementById("target");

const MouseButtons = {
  0: "Left",
  1: "Middle",
  2: "Right",
};

["mousedown", "mouseup", "click"].forEach((eventName) => {
  target.addEventListener(eventName, ({ button }) => {
    console.log(
      `${eventName}: ${button} ${MouseButtons[button]}`
    );
  });
});
