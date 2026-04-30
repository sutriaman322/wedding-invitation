// ===== Initialize AOS (Animate On Scroll) =====
document.addEventListener("DOMContentLoaded", function () {
  AOS.init({
    duration: 800,
    easing: "ease-in-out",
    once: true,
    mirror: false,
  });
});

// ===== Splash Screen & Music =====
const splashScreen = document.getElementById("splash-screen");
const openInvitationBtn = document.getElementById("open-invitation");
const mainContent = document.getElementById("main-content");
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = musicToggle.querySelector("i");

let isMusicPlaying = false;

// Open invitation
openInvitationBtn.addEventListener("click", function () {
  splashScreen.classList.add("hidden");
  mainContent.classList.remove("hidden");

  // Start music
  bgMusic
    .play()
    .then(() => {
      isMusicPlaying = true;
      musicToggle.classList.add("playing");
    })
    .catch((error) => {
      console.log("Auto-play prevented by browser");
    });

  // Enable scrolling
  document.body.style.overflow = "auto";
});

// Prevent scroll on splash screen
document.body.style.overflow = "hidden";

// Music toggle
musicToggle.addEventListener("click", function () {
  if (isMusicPlaying) {
    bgMusic.pause();
    musicToggle.classList.remove("playing");
    musicIcon.classList.remove("fa-music");
    musicIcon.classList.add("fa-pause");
  } else {
    bgMusic.play();
    musicToggle.classList.add("playing");
    musicIcon.classList.remove("fa-pause");
    musicIcon.classList.add("fa-music");
  }
  isMusicPlaying = !isMusicPlaying;
});

// ===== Countdown Timer =====
function updateCountdown() {
  const weddingDate = new Date("2025-02-15T08:00:00").getTime();
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance > 0) {
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(
      2,
      "0",
    );
    document.getElementById("minutes").textContent = String(minutes).padStart(
      2,
      "0",
    );
    document.getElementById("seconds").textContent = String(seconds).padStart(
      2,
      "0",
    );

    // Event countdowns
    document.getElementById("akad-days").textContent = String(days).padStart(
      2,
      "0",
    );
    document.getElementById("akad-hours").textContent = String(hours).padStart(
      2,
      "0",
    );
    document.getElementById("akad-minutes").textContent = String(
      minutes,
    ).padStart(2, "0");

    document.getElementById("resepsi-days").textContent = String(days).padStart(
      2,
      "0",
    );
    document.getElementById("resepsi-hours").textContent = String(
      hours,
    ).padStart(2, "0");
    document.getElementById("resepsi-minutes").textContent = String(
      minutes,
    ).padStart(2, "0");
  } else {
    // Wedding day!
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
  }
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// ===== Lightbox Gallery =====
function openLightbox(img) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  lightboxImg.src = img.src;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Close lightbox with Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeLightbox();
  }
});

// ===== Copy to Clipboard =====
function copyToClipboard(elementId, btn) {
  const text = document.getElementById(elementId).textContent;

  navigator.clipboard
    .writeText(text)
    .then(() => {
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Tersalin!';
      btn.classList.add("copied");

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove("copied");
      }, 2000);
    })
    .catch((err) => {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);

      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Tersalin!';
      btn.classList.add("copied");

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove("copied");
      }, 2000);
    });
}

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===== Navbar Background on Scroll =====
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    document.body.classList.add("scrolled");
  } else {
    document.body.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// ===== Parallax Effect for Hero =====
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector(".hero");

  if (hero && scrolled < window.innerHeight) {
    hero.style.backgroundPositionY = scrolled * 0.5 + "px";
  }
});

// ===== Intersection Observer for Animations =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
    }
  });
}, observerOptions);

// Observe elements
document
  .querySelectorAll(".timeline-item, .event-card, .gallery-item, .gift-card")
  .forEach((el) => {
    observer.observe(el);
  });

// ===== Preload Images =====
function preloadImages() {
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    const src = img.getAttribute("src");
    if (src) {
      const preloadImg = new Image();
      preloadImg.src = src;
    }
  });
}

// Preload after page loads
window.addEventListener("load", preloadImages);

// ===== Form Handling =====
const rsvpForm = document.querySelector(".rsvp-form");
if (rsvpForm) {
  rsvpForm.addEventListener("submit", function (e) {
    // Note: Formspree handles the actual submission
    // This is just for UX enhancement
    const submitBtn = this.querySelector(".btn-submit");
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    submitBtn.disabled = true;

    // Re-enable after submission (Formspree will handle redirect)
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 3000);
  });
}

// ===== Touch/Swipe Support for Gallery =====
let touchStartX = 0;
let touchEndX = 0;

const lightbox = document.getElementById("lightbox");

lightbox.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

lightbox.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) > swipeThreshold) {
    closeLightbox();
  }
}

// ===== Confetti Effect (Optional - triggered on RSVP) =====
function createConfetti() {
  const colors = ["#c9a96e", "#e8d5b7", "#2c3e50", "#ffffff"];

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.width = "10px";
    confetti.style.height = "10px";
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-10px";
    confetti.style.borderRadius = "50%";
    confetti.style.zIndex = "9999";
    confetti.style.pointerEvents = "none";
    document.body.appendChild(confetti);

    const animation = confetti.animate(
      [
        { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
        {
          transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: Math.random() * 3000 + 2000,
        easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
    );

    animation.onfinish = () => confetti.remove();
  }
}
