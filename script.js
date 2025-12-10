// ------------------------------------------------------
// Premium Page Switcher + Smooth Transitions + Year Set
// ------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  
  const navBtns = document.querySelectorAll(".nav-btn");
  const pages = document.querySelectorAll(".page");
  const yearEl = document.getElementById("year");
  const homeLink = document.getElementById("home-link");

  // Set year automatically
  yearEl.textContent = new Date().getFullYear();

  // Smooth fade animation when switching pages
  function animatePage(pageEl) {
    pageEl.style.opacity = 0;
    pageEl.style.transform = "translateY(12px)";
    setTimeout(() => {
      pageEl.style.opacity = 1;
      pageEl.style.transform = "translateY(0)";
    }, 50);
  }

  // Show the selected page
  function showPage(targetId) {
    pages.forEach((page) => {
      const isActive = page.id === targetId;
      page.classList.toggle("active", isActive);

      if (isActive) animatePage(page);
    });

    navBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === targetId);
    });
  }

  // Navbar buttons
  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      showPage(btn.dataset.target);
    });
  });

  // Clicking the brand/logo returns to resume page
  homeLink.addEventListener("click", (e) => {
    e.preventDefault();
    showPage("resume");
  });

  // Default active: resume
  showPage("resume");
});
