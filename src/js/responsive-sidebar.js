let isSidebarOpen = false;

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const hamburger = document.getElementById("hamburger-menu");
  const overlay = document.getElementById("overlay");

  if (isSidebarOpen) {
    // Tutup sidebar
    overlay.classList.add("hidden");
    overlay.classList.remove("transition-all");
    overlay.classList.remove("duration-500");
    sidebar.classList.add("-translate-x-full");
    sidebar.classList.remove("translate-x-0");
    sidebar.classList.remove("transform");
    sidebar.classList.remove("duration-500");
    sidebar.classList.remove("transition-all");
    isSidebarOpen = false;
  } else {
    // Buka sidebar
    overlay.classList.remove("hidden");
    overlay.classList.add("transition-all");
    overlay.classList.add("duration-500");
    sidebar.classList.remove("-translate-x-full");
    sidebar.classList.add("translate-x-0");
    sidebar.classList.add("transform");
    sidebar.classList.add("duration-500");
    sidebar.classList.add("transition-all");
    isSidebarOpen = true;
  }
};



