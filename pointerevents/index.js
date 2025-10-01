const container = document.getElementById("container");

container.addEventListener("click", (e) => {
  console.log("click", e.pointerType);
});
container.addEventListener("pointerdown", (e) => {
  // console.log("pointerup", e);
});

container.addEventListener("pointerup", (e) => {
  // console.log("pointerup", e);
});

container.addEventListener("pointermove", (e) => {
  console.log("pointermove", e);
  e.po
});
