document.querySelectorAll(".footer-header").forEach((header) => {
  header.addEventListener("click", () => {
    header.closest(".footer-accordion").classList.toggle("active");
  });
});

const menuItems = document.querySelectorAll(".sidebarmenu");

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    const dropdown = item.querySelector(".dropdown");

    // Close other open menus
    menuItems.forEach((other) => {
      if (other !== item) {
        other.classList.remove("active");
        other.querySelector(".dropdown").style.maxHeight = null;
      }
    });

    // Toggle current menu
    item.classList.toggle("active");

    if (item.classList.contains("active")) {
      dropdown.style.maxHeight = dropdown.scrollHeight + "px";
    } else {
      dropdown.style.maxHeight = null;
    }
  });
});

const menuOpen = document.querySelector(".menuopen");
const menuClose = document.querySelector(".menuclose");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".sidebar-overlay");

menuOpen.addEventListener("click", () => {
  sidebar.classList.add("active");
  overlay.classList.add("active");
});

menuClose.addEventListener("click", () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});
