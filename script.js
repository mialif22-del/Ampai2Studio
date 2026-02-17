/**
 * AMPAI2 STUDIO - GLOBAL SCRIPT
 */

// --- 1. PAGE TRANSITIONS ---
window.addEventListener("load", () => {
  const overlay = document.getElementById("transition-overlay");
  if (overlay) {
    overlay.classList.add("fade-out");
  }
});

document.addEventListener("click", (e) => {
  const link = e.target.closest(
    ".view-btn, .navbar-nav a, .btn-back, .navbar-logo"
  );

  if (link) {
    const href = link.getAttribute("href");
    if (
      href &&
      !href.startsWith("#") &&
      !href.startsWith("javascript") &&
      !link.target
    ) {
      e.preventDefault();
      const overlay = document.getElementById("transition-overlay");

      if (overlay) {
        overlay.classList.remove("fade-out");
        setTimeout(() => {
          window.location.href = href;
        }, 500);
      } else {
        window.location.href = href;
      }
    }
  }
});

// --- 2. MOBILE NAVIGATION ---
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");

if (hamburger) {
  hamburger.onclick = (e) => {
    navbarNav.classList.toggle("active");
    e.preventDefault();
  };
}

document.addEventListener("click", (e) => {
  if (
    hamburger &&
    !hamburger.contains(e.target) &&
    !navbarNav.contains(e.target)
  ) {
    navbarNav.classList.remove("active");
  }
});

// --- 3. HERO SLIDER ---
const slides = document.querySelectorAll(".slide");
if (slides.length > 0) {
  let currentSlide = 0;
  setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
  }, 5000);
}

// --- 4. LIGHTBOX SYSTEM ---
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxVideo = document.getElementById("lightbox-video");
const lightboxCaption = document.getElementById("caption");
const closeBtn = document.querySelector(".close-lightbox");

window.openLightbox = function (src, title, isVideo = false) {
  if (!lightbox) return;

  if (lightboxImg) lightboxImg.style.display = "none";
  if (lightboxVideo) {
    lightboxVideo.style.display = "none";
    lightboxVideo.pause();
    lightboxVideo.src = "";
  }

  if (isVideo && lightboxVideo) {
    lightboxVideo.style.display = "block";
    lightboxVideo.src = src;
    lightboxVideo.load();
    lightboxVideo.play();
  } else if (lightboxImg) {
    lightboxImg.style.display = "block";
    lightboxImg.src = src;
  }

  if (lightboxCaption) lightboxCaption.textContent = title || "";

  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
};

// Listeners for portfolio and masonry images
const allImages = document.querySelectorAll(
  ".masonry-item img, .photo-image img"
);
allImages.forEach((img) => {
  img.addEventListener("click", (e) => {
    // Prevent opening lightbox if clicking the 'View Gallery' button container
    if (!e.target.closest(".photo-overlay")) {
      openLightbox(img.src, img.alt, false);
    }
  });
});

window.closeLightbox = function () {
  if (lightbox) {
    lightbox.classList.remove("active");
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.src = "";
    }
    document.body.style.overflow = "auto";
  }
};

if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// --- 5. SCROLL REVEAL ENGINE ---
const scrollReveal = () => {
  const reveals = document.querySelectorAll(".reveal");

  const observerOptions = {
    threshold: 0.15, // Trigger when 15% of the element is visible
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Animation happens only once
      }
    });
  }, observerOptions);

  reveals.forEach((el) => observer.observe(el));
};

document.addEventListener("DOMContentLoaded", scrollReveal);
