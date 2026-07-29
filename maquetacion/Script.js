// Acordeón de "Making Records / Storage & Distribution / Support"
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".accordion-group .item");

  items.forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.toggle("open");
    });

    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        item.classList.toggle("open");
      }
    });
  });
});