const loader = document.getElementById("loader");
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const themeBtn = document.getElementById("themeBtn");
const cursor = document.querySelector(".cursor");
const navLinks = document.querySelectorAll(".nav-link");
const reveals = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-count]");
const scrollProgress = document.getElementById("scrollProgress");
const topBtn = document.getElementById("topBtn");
const typingText = document.getElementById("typingText");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hide");
  }, 700);
});

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

document.addEventListener("mousemove", (e) => {
  if (cursor) {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  }
});

function revealOnScroll() {
  reveals.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 110) {
      item.classList.add("active");
    }
  });
}

function activeNav() {
  let current = "";

  document.querySelectorAll("section[id]").forEach(section => {
    const sectionTop = section.offsetTop - 160;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
}

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / height) * 100;
  scrollProgress.style.width = progress + "%";

  if (scrollTop > 500) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
}

let counterStarted = false;

function runCounters() {
  if (counterStarted) return;

  const numbersSection = document.querySelector(".numbers");
  const top = numbersSection.getBoundingClientRect().top;

  if (top < window.innerHeight - 100) {
    counterStarted = true;

    counters.forEach(counter => {
      const target = Number(counter.dataset.count);
      let value = 0;

      const update = () => {
        if (value < target) {
          value++;
          counter.textContent = value + "+";
          setTimeout(update, 70);
        }
      };

      update();
    });
  }
}

const typingWords = [
  "SEO | PPC | GA4 Analytics",
  "Lead Generation Specialist",
  "ROI-Focused Growth Marketer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
  const currentWord = typingWords[wordIndex];

  if (!deleting) {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typingEffect, 1200);
      return;
    }
  } else {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
    }
  }

  setTimeout(typingEffect, deleting ? 45 : 75);
}

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  revealOnScroll();
  activeNav();
  updateScrollProgress();
  runCounters();
});

revealOnScroll();
activeNav();
updateScrollProgress();
typingEffect();