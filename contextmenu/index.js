const disableContextMenu = true;
const menu = document.getElementById("actionMenu");

document.addEventListener("contextmenu", (e) => {
  console.log("contextmenu", e.target.dataset.menu);

  disableContextMenu && e.preventDefault();

  disableContextMenu && showMenu(e.clientX, e.clientY);
});

function showMenu(x, y) {
  menu.style.top = `${y}px`;
  menu.style.left = `${x}px`;
  menu.style.display = "block";
}

function hideMenu() {
  menu.style.display = "none";
}
menu.addEventListener("click", (e) => {
  console.log("click", e.target.dataset.action);
  hideMenu();
});
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) hideMenu();
});
