const container = document.getElementById("container");

[
  "mouseover",
  "mouseenter",
  "mouseout",
  "mouseleave",
].forEach((eventName) => {
  container.addEventListener(eventName, ({ target }) => {
    console.log(`${target.dataset.target}: ${eventName}`);
  });
});
