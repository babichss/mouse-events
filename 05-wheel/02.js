document
  .querySelector("main")
  .addEventListener("scroll", (e) => {
    console.log("scroll");
  });

document.addEventListener("wheel", (e) => {
  console.log("wheel");
});
