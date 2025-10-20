const target = document.getElementById("target");

["click", "mouseup", "mousedown"].forEach((eventName) => {
  target.addEventListener(eventName, () => {
    console.log(eventName);
  });
});
