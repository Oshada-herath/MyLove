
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
document.addEventListener("DOMContentLoaded", () => {
  const birthdayOverlay = document.getElementById("birthday-reveal");
  const birthdayContainer = document.querySelector(".hidden-birthday");

  // Function to run confetti bursts
  function runConfetti() {
    const duration = 3 * 1000; // 3 seconds total
    const end = Date.now() + duration;

    (function frame() {
      // Left side burst
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 60,
        origin: { x: 0 }
      });
      // Right side burst
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 60,
        origin: { x: 1 }
      });
      // Center burst
      confetti({
        particleCount: 10,
        spread: 90,
        origin: { x: 0.5, y: 0.5 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }

  birthdayOverlay.addEventListener("click", () => {
    birthdayContainer.classList.add("revealed");
    runConfetti(); // 🎉 trigger celebration
  });
});
