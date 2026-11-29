/*
  Fotocarrousel: vorige/volgende met knoppen, pijltjestoetsen en vegen.
  De breedte past zich aan de verhouding van de huidige foto aan (--current-ratio),
  de strook schuift op met de som van de verhoudingen ervoor (--offset).
*/
const SWIPE_THRESHOLD = 40;

if (document.documentElement.classList.contains("-enhanced")) {
  document.querySelectorAll(".js-carousel").forEach(initCarousel);
}

function initCarousel(carousel) {
  const frame = carousel.querySelector(".js-carousel-frame");
  const slides = [...carousel.querySelectorAll(".js-carousel-slide")];
  const captions = [...carousel.querySelectorAll(".js-carousel-caption")];
  const status = carousel.querySelector(".js-carousel-status");
  const ratios = slides.map((slide) => parseFloat(slide.style.getPropertyValue("--ratio")) || 1);
  let index = 0;

  function go(target, { announce = true } = {}) {
    const count = slides.length;
    index = ((target % count) + count) % count;
    const offset = ratios.slice(0, index).reduce((sum, ratio) => sum + ratio, 0);

    carousel.style.setProperty("--offset", offset);
    carousel.style.setProperty("--current-ratio", ratios[index]);
    slides.forEach((slide, i) => slide.setAttribute("aria-hidden", String(i !== index)));
    captions.forEach((caption, i) => caption.classList.toggle("-active", i === index));
    if (status && announce) status.textContent = `Foto ${index + 1} van ${count}`;
  }

  carousel.querySelector(".js-carousel-prev")?.addEventListener("click", () => go(index - 1));
  carousel.querySelector(".js-carousel-next")?.addEventListener("click", () => go(index + 1));

  frame.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") go(index - 1);
    else if (event.key === "ArrowRight") go(index + 1);
  });

  let startX = null;
  frame.addEventListener("touchstart", (event) => {
    startX = event.touches[0].clientX;
  }, { passive: true });
  frame.addEventListener("touchend", (event) => {
    if (startX === null) return;
    const distance = event.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(distance) > SWIPE_THRESHOLD) go(index + (distance < 0 ? 1 : -1));
  });

  go(0, { announce: false });
}
