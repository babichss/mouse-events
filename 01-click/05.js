const target = document.getElementById("target");
const otherTarget = document.getElementById("other-target");

["mousedown", "mouseup", "click"].forEach((event) => {
  target.addEventListener(event, () => {
    console.log(`target.${event}`);
  });

  otherTarget.addEventListener(event, () => {
    console.log(`otherTarget.${event}`);
  });
});
