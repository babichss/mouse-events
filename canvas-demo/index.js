const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const menu = document.getElementById("colorMenu");

// High-DPI scaling
const dpr = window.devicePixelRatio || 1;
canvas.width = window.innerWidth * dpr;
canvas.height = window.innerHeight * dpr;
canvas.style.width = window.innerWidth + "px";
canvas.style.height = window.innerHeight + "px";
ctx.scale(dpr, dpr);

ctx.lineJoin = "round";
ctx.lineCap = "round";
ctx.lineWidth = 2;
ctx.strokeStyle = "#000";

let isDrawing = false;
let lastX = 0;
let lastY = 0;

function getCanvasCoords(e) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: ((e.clientX - rect.left) * scaleX) / dpr,
    y: ((e.clientY - rect.top) * scaleY) / dpr,
  };
}

canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  const pos = getCanvasCoords(e);
  lastX = pos.x;
  lastY = pos.y;
  hideMenu();
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;
  const pos = getCanvasCoords(e);
  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
  lastX = pos.x;
  lastY = pos.y;
});

canvas.addEventListener("mouseup", () => (isDrawing = false));
canvas.addEventListener("mouseleave", () => (isDrawing = false));

// --- CONTEXT MENU ---
canvas.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  showMenu(e.clientX, e.clientY);
});

function showMenu(x, y) {
  menu.style.top = `${y}px`;
  menu.style.left = `${x}px`;
  menu.style.display = "block";
}

function hideMenu() {
  menu.style.display = "none";
}

// Click on color
menu.addEventListener("click", (e) => {
  const color = e.target.dataset.color;
  if (color) {
    ctx.strokeStyle = color;
    hideMenu();
  }
});

// Hide menu on any click elsewhere
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) hideMenu();
});
