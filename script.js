const sectionBtns = document.querySelectorAll(".section-btn");

  sectionBtns.forEach(btn => {
    btn.addEventListener("click", () => {

      sectionBtns.forEach(b => b.classList.remove("colorActive"));
      btn.classList.add("colorActive");
    });
  });

const stickyNav = document.getElementById("stickyNav");
const stickyOffset = stickyNav.offsetTop;

const spacer = document.createElement("div");
spacer.className = "sticky-space";

window.addEventListener("scroll", () => {
  if (window.scrollY > stickyOffset) {
    if (!stickyNav.classList.contains("sticky")) {
      stickyNav.classList.add("sticky");
      stickyNav.after(spacer);
    }
  } else {
    stickyNav.classList.remove("sticky");
    if (spacer.parentNode) {
      spacer.parentNode.removeChild(spacer);
    }
  }
});