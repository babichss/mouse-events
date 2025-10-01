const container = document.querySelector("#container");

container.addEventListener("click", (e) => {
  // e.target is the element that was clicked
  // e.currentTarget is the element that the event listener is attached to
  console.log(e.target.dataset.action, e.currentTarget.dataset.role);
});
