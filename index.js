/* =====================================================
   SANDY SHARMA — ULTRA PREMIUM WEBSITE JAVASCRIPT
   Value: ₹20,00,000+
   ===================================================== */

/* ========== SMOOTH SCROLL (PERFECT) ========== */
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const id = link.getAttribute("href").slice(1);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

/* ========== ACTIVE NAV + PROGRESS ========== */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop - 150) current = sec.id;
  });

  navLinks.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) {
      a.classList.add("active");
    }
  });
});

/* ========== HEADER ELITE SCROLL EFFECT ========== */
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", scrollY > 60);
});

/* ========== HERO TYPEWRITER (PREMIUM SPEED) ========== */
const heroTitle = document.querySelector(".hero-content h1");
const heroText = heroTitle.textContent;
heroTitle.textContent = "";
let t = 0;

(function typeElite() {
  if (t < heroText.length) {
    heroTitle.textContent += heroText[t++];
    setTimeout(typeElite, 32);
  }
})();

/* ========== SCROLL REVEAL (APPLE-LEVEL) ========== */
const revealEls = document.querySelectorAll(
  ".card, .service-item, .project, .pricing"
);

const reveal = () => {
  revealEls.forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight - 90) {
      el.classList.add("show");
    }
  });
};
addEventListener("scroll", reveal);
reveal();

/* ========== PORTFOLIO MAGNETIC HOVER ========== */
document.querySelectorAll(".project").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;

    card.style.transform = `
      translate(${x * 0.03}px, ${y * 0.03}px)
      rotateX(${y * -0.04}deg)
      rotateY(${x * 0.04}deg)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translate(0) rotateX(0) rotateY(0)";
  });
});

/* ========== PRICING 3D ELITE TILT ========== */
document.querySelectorAll(".pricing").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    card.style.transform = `
      rotateX(${(y / r.height - 0.5) * 14}deg)
      rotateY(${(x / r.width - 0.5) * -14}deg)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});

/* ========== WHATSAPP CTA (CONVERSION BOOST) ========== */
const wsBtn = document.querySelector(".btn-ws");
setInterval(() => wsBtn.classList.toggle("pulse"), 1100);

/* ========== CONTACT FORM — PREMIUM UX ========== */
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const btn = form.querySelector("button");
    btn.textContent = "Sending…";
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = "Message Sent ✓";
      btn.style.background = "#16a34a";
    }, 1500);
  });
}

/* ========== CURSOR — LUXURY GLOW ========== */
const cursor = document.createElement("div");
cursor.style.cssText = `
  position:fixed;
  width:14px;
  height:14px;
  border-radius:50%;
  background:rgba(0,255,255,.8);
  box-shadow:0 0 25px rgba(0,255,255,.9);
  pointer-events:none;
  z-index:99999;
  transform:translate(-50%,-50%);
`;
document.body.appendChild(cursor);

addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

/* ========== PAGE LOAD FADE-IN (LUXURY) ========== */
document.body.style.opacity = 0;
window.addEventListener("load", () => {
  document.body.style.transition = "opacity 1s ease";
  document.body.style.opacity = 1;
});

/* ========== DEVELOPER BRANDING ========== */
console.log(
  "%cSandy Sharma — Ultra Premium Web Engineer",
  "color:#00ffff;font-size:20px;font-weight:bold"
);
console.log("This website is engineered for high-ticket clients 💎");
