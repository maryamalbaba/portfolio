
AOS.init({ once: true });

tsParticles.load("tsparticles", {
  fullScreen: { enable: false },
  background: { color: "#0f111a" },
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
      onClick: { enable: true, mode: "push" }
    },
    modes: {
      repulse: { distance: 120 },
      push: { quantity: 4 }
    }
  },
  particles: {
    number: { value: 70 },
    color: { value: "#4fd1c5" },
    links: { enable: true, distance: 150, color: "#81e6d9", opacity: 0.3 },
    move: { enable: true, speed: 2 },
    size: { value: { min: 2, max: 4 } },
    opacity: { value: 0.5 }
  }
});

// =======================
// Skills animation on scroll
// =======================
const bars = document.querySelectorAll(".progress-bar");
const progressObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      bar.style.width = bar.getAttribute("data-width");
    }
  });
}, { threshold: 0.5 });

bars.forEach(bar => progressObserver.observe(bar));

// =======================
// Dark/Light Mode Toggle
// =======================
const toggleBtn = document.getElementById("modeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    localStorage.setItem("mode", "light");
    toggleBtn.textContent = "☀️";
    loadParticles("#f5f7fb"); // light background
  } else {
    localStorage.setItem("mode", "dark");
    toggleBtn.textContent = "🌙";
    loadParticles("#0f111a"); // dark background
  }
});

// Load saved mode
if (localStorage.getItem("mode") === "light") {
  document.body.classList.add("light-mode");
  toggleBtn.textContent = "☀️";
  loadParticles("#f5f7fb");
} else {
  loadParticles("#0f111a"); // default dark
}

// Particle loader
function loadParticles(color) {
  tsParticles.load("tsparticles", {
    fullScreen: { enable: false },
    background: { color: color },
    fpsLimit: 60,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "repulse" },
        onClick: { enable: true, mode: "push" }
      },
      modes: {
        repulse: { distance: 120 },
        push: { quantity: 4 }
      }
    },
    particles: {
      number: { value: 70 },
      color: { value: "#4fd1c5" },
      links: { enable: true, distance: 150, color: "#81e6d9", opacity: 0.3 },
      move: { enable: true, speed: 2 },
      size: { value: { min: 2, max: 4 } },
      opacity: { value: 0.5 }
    }
  });
}

// =======================
// Timeline animation on scroll
// =======================
const timeline = document.querySelector(".timeline");
const items = document.querySelectorAll(".timeline-item");

const timelineObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Animate timeline line
      timeline.classList.add("animate");

      // Animate each timeline item sequentially
      items.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add("show");
        }, index * 300);
      });
    } else {
      // Only remove classes for re-animation without affecting progress bars
      timeline.classList.remove("animate");
      items.forEach(item => item.classList.remove("show"));
    }
  });
}, { threshold: 0.3 });

if (timeline) timelineObserver.observe(timeline);

// Animate Flutter projects from left/right
const projectCards = document.querySelectorAll(".project-card");
projectCards.forEach((card, index) => {
  card.classList.add(index % 2 === 0 ? "from-left" : "from-right");
});

const projectObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show"); // يسمح بإعادة الحركة عند الرجوع
    }
  });
}, { threshold: 0.3 });

projectCards.forEach(card => projectObserver.observe(card));

// Animate UI/UX cards from sides
/*
const uiuxCards = document.querySelectorAll(".uiux-card");
uiuxCards.forEach((card, index) => {
  card.classList.add(index % 2 === 0 ? "from-left" : "from-right");
});

const uiuxObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show");
    }
  });
}, { threshold: 0.3 });

uiuxCards.forEach(card => uiuxObserver.observe(card));
*/