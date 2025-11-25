/* script.js — animate language bars + mobile menu toggle */
document.addEventListener("DOMContentLoaded", () => {
  // Animate horizontal language bars
  const bars = [
    { selector: ".progress-malay", value: 95 },
    { selector: ".progress-english", value: 70 }
  ];
  setTimeout(() => {
    bars.forEach(item => {
      const el = document.querySelector(item.selector);
      if (el) el.style.width = item.value + "%";
    });
  }, 250);

  // Simple mobile menu toggle if you add a menu later
  const hamb = document.querySelector(".hamburger");
  const mobile = document.querySelector(".mobile-menu");
  if (hamb && mobile) {
    hamb.addEventListener("click", () => {
      mobile.style.display = mobile.style.display === "flex" ? "none" : "flex";
    });
  }
});
