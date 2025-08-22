
document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("reveal-overlay");
  const container = document.querySelector(".hidden-message");

  overlay.addEventListener("click", () => {
    container.classList.add("revealed");
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".flip-card");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const motOverlay = document.getElementById("mot-reveal-overlay");
  const motContainer = document.querySelector(".hidden-message-mot");

  if (motOverlay && motContainer) {
    motOverlay.addEventListener("click", () => {
      motContainer.classList.add("revealed");
    });
  }
});
