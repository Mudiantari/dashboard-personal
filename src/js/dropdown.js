document.querySelectorAll(".sub-menu-dropdown").forEach((subMenu) => {
  const titleSubMenu = subMenu.querySelector(".title-sub-menu");
  const arrow = subMenu.querySelector(".arrow-sub-menu");
  const listSubMenu = subMenu.querySelector(".sub-menu");

  titleSubMenu.addEventListener("click", () => {
    // nampilin content dari button read more
    if (listSubMenu.classList.contains("hidden")) {
      arrow.classList.remove("-rotate-90");
      arrow.classList.add("rotate-90");
      arrow.classList.add("transition-all");
      arrow.classList.add("duration-300");
      listSubMenu.classList.remove("hidden");
    } 
    // menutup contentnya dari button read more lagi
    else {
      arrow.classList.remove("rotate-90");
      arrow.classList.add("-rotate-90");
      arrow.classList.remove("transition-all");
      arrow.classList.remove("duration-300");
      listSubMenu.classList.add("hidden");
    }
  });
});
