document.addEventListener(
  "mousemove",
  ({ clientX: x, clientY: y }) => {
    console.log(`Mouse moved: ${x}, ${y}`);
  }
);
