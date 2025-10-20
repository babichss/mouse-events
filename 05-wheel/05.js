const box = document.getElementById("container");
box.style.height = "500vh";
box.style.background = "linear-gradient(white, black)";

document
  .querySelector("main")
  .addEventListener("scroll", (e) => {
    console.log("scroll");
  });

document.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    console.log("wheel");
  },
  {
    passive: false,
  }
);
