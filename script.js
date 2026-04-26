const header = document.querySelector("[data-header]");
const revealTargets = document.querySelectorAll(".reveal");
const barberImages = document.querySelectorAll(".barber-photo img");
const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateScrollState() {
  const scrollY = window.scrollY || 0;
  document.documentElement.style.setProperty("--scroll-y", scrollY.toFixed(0));
  header?.classList.toggle("is-scrolled", scrollY > 24);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealTargets.forEach((target) => {
  if (motionAllowed) {
    revealObserver.observe(target);
  } else {
    target.classList.add("is-visible");
  }
});

barberImages.forEach((image) => {
  const hideMissingImage = () => {
    image.hidden = true;
  };

  image.addEventListener("error", hideMissingImage);

  if (image.complete && image.naturalWidth === 0) {
    hideMissingImage();
  }
});

let ticking = false;

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateScrollState();
        ticking = false;
      });
      ticking = true;
    }
  },
  { passive: true }
);

updateScrollState();
