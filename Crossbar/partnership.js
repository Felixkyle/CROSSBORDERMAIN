const canvas = document.getElementById("partnershipCanvas");
const ctx = canvas.getContext("2d");

let width;
let height;
let particles = [];
let mouse = {
  x: null,
  y: null
};

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  createParticles();
}

function createParticles() {
  particles = [];

  const total = window.innerWidth < 700 ? 36 : 76;

  for (let i = 0; i < total; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: Math.random() * 1.8 + 0.6,
      tone: Math.random() > 0.58 ? "gold" : "blue"
    });
  }
}

function drawCanvas() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < 0 || particle.x > width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > height) particle.vy *= -1;

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle =
      particle.tone === "gold"
        ? "rgba(243, 196, 106, 0.5)"
        : "rgba(66, 200, 255, 0.42)";
    ctx.fill();
  });

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 135) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 - distance / 2300})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    if (mouse.x && mouse.y) {
      const mx = particles[i].x - mouse.x;
      const my = particles[i].y - mouse.y;
      const md = Math.sqrt(mx * mx + my * my);

      if (md < 170) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(243, 196, 106, ${0.18 - md / 1100})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawCanvas);
}

window.addEventListener("resize", resizeCanvas);

window.addEventListener("mousemove", (event) => {
  mouse.x = event.clientX;
  mouse.y = event.clientY;
});

window.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

resizeCanvas();
drawCanvas();

const revealElements = document.querySelectorAll(".reveal-up");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

const tiltElements = document.querySelectorAll("[data-tilt]");

tiltElements.forEach((element) => {
  element.addEventListener("mousemove", (event) => {
    const bounds = element.getBoundingClientRect();

    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    const centerX = bounds.width / 2;
    const centerY = bounds.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 7;

    element.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  element.addEventListener("mouseleave", () => {
    element.style.transform = "";
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  document.body.classList.toggle("menu-open");
  menuToggle.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    document.body.classList.remove("menu-open");
    menuToggle.classList.remove("active");
  });
});

const partnershipForm = document.getElementById("partnershipRequestForm");
const formMessage = document.getElementById("formMessage");

partnershipForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(partnershipForm);

  const fullName = formData.get("fullName");
  const email = formData.get("email");
  const brandName = formData.get("brandName");
  const brandLink = formData.get("brandLink");
  const projectType = formData.get("projectType");
  const projectDetails = formData.get("projectDetails");
  const timeline = formData.get("timeline");
  const budget = formData.get("budget");

  const subject = encodeURIComponent(`Partnership Request from ${brandName}`);

  const body = encodeURIComponent(
`Hello CrossBorder Marketing,

I would like to request a partnership review.

Full Name: ${fullName}
Email Address: ${email}
Brand / Business Name: ${brandName}
Website or Instagram Link: ${brandLink || "Not provided"}

What I want to build:
${projectType}

Project Details:
${projectDetails}

Timeline:
${timeline}

Budget Range:
${budget}

Thank you.`
  );

  formMessage.classList.add("active");

  window.location.href = `mailto:Hello.crossborder@gmail.com?subject=${subject}&body=${body}`;
});