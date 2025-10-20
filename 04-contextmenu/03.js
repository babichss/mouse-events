const menu = document.getElementById("actionMenu");

document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  console.log("contextmenu", e.target.dataset.menu);

  showMenu(e.clientX, e.clientY);
});

function showMenu(x, y) {
  menu.style.top = `${y}px`;
  menu.style.left = `${x}px`;
  menu.style.display = "block";
}
