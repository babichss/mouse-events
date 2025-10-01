const container = document.getElementById("container");

// mouseover is triggered when the mouse enters the element or any of its children
container.addEventListener("mouseover", (e) => {
  console.log("mouseover", e.target);
});

// mouseenter is triggered when the mouse enters the element
container.addEventListener("mouseenter", (e) => {
  console.log("mouseenter", e.target);
});

// mouseleave is triggered when the mouse leaves the element
container.addEventListener("mouseleave", (e) => {
  console.log("mouseleave", e.target);
});
