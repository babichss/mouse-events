document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  console.log("contextmenu:", e.target.dataset.menu);
});
