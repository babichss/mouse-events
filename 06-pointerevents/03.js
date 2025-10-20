const box = document.querySelector(".box");

box.addEventListener("pointerdown", (e) => {
  box.setPointerCapture(e.pointerId);
  console.log("pointer captured", e.pointerId);
});

box.addEventListener("pointerup", (e) => {
  box.releasePointerCapture(e.pointerId);
  console.log("pointer released", e.pointerId);
});

box.addEventListener("pointermove", (e) => {
  console.log("move on box", e.pointerId);
});
