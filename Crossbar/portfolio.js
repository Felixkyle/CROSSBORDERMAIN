/* ============================= */
/* PORTFOLIO BACKGROUND BLUEPRINT */
/* ============================= */

const portfolioCanvas = document.getElementById("cbmPortfolioCanvas");
const workSection = document.querySelector(".cbm-work-section");

if (portfolioCanvas && workSection) {
  const ctx = portfolioCanvas.getContext("2d");
  let width = 0, height = 0, dpr = 1, time = 0, points = [], signals = [];

  function resizePortfolioCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = workSection.offsetWidth;
    height = workSection.offsetHeight;
    portfolioCanvas.width = Math.floor(width * dpr);
    portfolioCanvas.height = Math.floor(height * dpr);
    portfolioCanvas.style.width = `${width}px`;
    portfolioCanvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createPortfolioNetwork();
  }

  function createPortfolioNetwork() {
    points = []; signals = [];
    const total = window.innerWidth < 700 ? 14 : 24;
    for (let i = 0; i < total; i++) {
      points.push({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.08, vy: (Math.random() - 0.5) * 0.08,
        phase: Math.random() * Math.PI * 2
      });
    }
    for (let i = 0; i < 4; i++) {
      signals.push({ progress: Math.random(), speed: 0.0015 + Math.random() * 0.001, y: height * (0.18 + Math.random() * 0.7) });
    }
  }

  function drawPortfolioNetwork() {
    ctx.clearRect(0, 0, width, height);
    time += 0.012;
    points.forEach((p) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -50) p.x = width + 50;
      if (p.x > width + 50) p.x = -50;
      if (p.y < -50) p.y = height + 50;
      if (p.y > height + 50) p.y = -50;
    });
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i], b = points[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = window.innerWidth < 700 ? 150 : 230;
        if (dist < maxDist) {
          const opacity = (1 - dist / maxDist) * 0.12;
          const glow = 0.5 + Math.sin(time * 2 + a.phase) * 0.5;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(184,121,9,${opacity * glow})`; ctx.lineWidth = 0.7;
          ctx.shadowBlur = 8; ctx.shadowColor = "rgba(184,121,9,0.2)"; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(94,220,255,${opacity * 0.35})`; ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
    }
    points.forEach((p, idx) => {
      const pulse = 0.5 + Math.sin(time * 2.4 + p.phase) * 0.5;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.3 + pulse * 0.8, 0, Math.PI * 2);
      ctx.fillStyle = idx % 4 === 0 ? `rgba(94,220,255,${0.12 + pulse * 0.12})` : `rgba(255,184,56,${0.11 + pulse * 0.1})`;
      ctx.shadowBlur = 12; ctx.shadowColor = idx % 4 === 0 ? "rgba(94,220,255,0.35)" : "rgba(255,184,56,0.3)";
      ctx.fill();
    });
    signals.forEach((s) => {
      s.progress += s.speed;
      if (s.progress > 1) { s.progress = 0; s.y = height * (0.18 + Math.random() * 0.7); }
      const x = s.progress * width, trailX = Math.max(0, x - 130);
      ctx.beginPath(); ctx.moveTo(trailX, s.y); ctx.lineTo(x, s.y);
      ctx.strokeStyle = "rgba(255,184,56,0.16)"; ctx.lineWidth = 1.4;
      ctx.shadowBlur = 14; ctx.shadowColor = "rgba(255,184,56,0.28)"; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, s.y, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,214,138,0.42)"; ctx.shadowBlur = 18;
      ctx.shadowColor = "rgba(255,184,56,0.35)"; ctx.fill();
    });
    requestAnimationFrame(drawPortfolioNetwork);
  }

  window.addEventListener("resize", resizePortfolioCanvas);
  resizePortfolioCanvas();
  drawPortfolioNetwork();
}

/* ============================= */
/* PROJECT HOVER + ACCORDION */
/* ============================= */

const projectLinks = document.querySelectorAll(".project-link");
const featuredImage = document.getElementById("cbmFeaturedImage");
const featuredTitle = document.getElementById("cbmFeaturedTitle");

let closeTimer = null;

// Inject accordion body + chevron, and restructure each project item
projectLinks.forEach((link) => {
  const item = link.querySelector("[data-project]");
  if (!item) return;

  const instagramHref = link.getAttribute("href");

  // Remove the href from the outer <a> so clicking the wrapper does nothing
  // We'll handle navigation from the title click instead
  link.removeAttribute("href");
  link.style.cursor = "default";

  // Make the h3 title itself a clickable link to Instagram
  const h3 = item.querySelector("h3");
  if (h3) {
    h3.style.cursor = "pointer";
    h3.title = "View on Instagram";
    h3.addEventListener("click", (e) => {
      e.stopPropagation();
      window.open(instagramHref, "_blank", "noopener,noreferrer");
    });
  }

  // Add chevron to heading row
  const heading = item.querySelector(".cbm-project-heading");
  if (heading && !heading.querySelector(".cbm-project-chevron")) {
    const chevron = document.createElement("span");
    chevron.className = "cbm-project-chevron";
    chevron.textContent = "▾";
    heading.appendChild(chevron);
  }

  // Move description into collapsible body
  const desc = item.querySelector("p");
  if (desc && !item.querySelector(".cbm-project-body")) {
    const body = document.createElement("div");
    body.className = "cbm-project-body";
    const inner = document.createElement("div");
    inner.className = "cbm-project-body-inner";

    // Clone description
    inner.appendChild(desc.cloneNode(true));

    // Add a subtle "view on Instagram" hint
    const hint = document.createElement("span");
    hint.className = "cbm-ig-hint";
    hint.textContent = "See more on IG →";
    inner.appendChild(hint);

    body.appendChild(inner);
    desc.replaceWith(body);
  }
});

// Hover open / mouseout close with a small delay so moving between items feels smooth
projectLinks.forEach((link) => {
  const item = link.querySelector("[data-project]");
  if (!item) return;

  link.addEventListener("mouseenter", () => {
    clearTimeout(closeTimer);

    // Update active state
    projectLinks.forEach((l) => {
      const i = l.querySelector("[data-project]");
      if (i) i.classList.remove("is-active", "is-open");
    });
    item.classList.add("is-active", "is-open");

    // Swap featured card
    const image = item.dataset.image;
    const title = item.dataset.title;

    if (featuredImage && image) {
      featuredImage.style.opacity = "0";
      setTimeout(() => {
        featuredImage.src = image;
        featuredImage.style.opacity = "1";
      }, 180);
    }
    if (featuredTitle && title) {
      featuredTitle.textContent = title;
    }
  });

  link.addEventListener("mouseleave", () => {
    // Small delay before closing so moving the mouse doesn't flicker
    closeTimer = setTimeout(() => {
      item.classList.remove("is-open");
    }, 320);
  });
});

/* ============================= */
/* 3D FLOATING BROWSER SHOWCASE */
/* ============================= */

const featuredFrame = document.getElementById("cbmFeaturedFrame");

if (featuredFrame) {
  let targetRX = 0, targetRY = 0, currentRX = 0, currentRY = 0;
  let targetMX = 0, targetMY = 0, currentMX = 0, currentMY = 0;
  let isHovering = false;

  function animateFeaturedFrame() {
    currentRX += (targetRX - currentRX) * 0.1;
    currentRY += (targetRY - currentRY) * 0.1;
    currentMX += (targetMX - currentMX) * 0.08;
    currentMY += (targetMY - currentMY) * 0.08;
    if (window.innerWidth > 900) {
      featuredFrame.style.transform = `
        translate3d(${currentMX}px, ${isHovering ? -14 + currentMY : currentMY}px, 0)
        rotateX(${currentRX}deg)
        rotateY(${currentRY}deg)
      `;
    }
    requestAnimationFrame(animateFeaturedFrame);
  }

  featuredFrame.addEventListener("mousemove", (e) => {
    if (window.innerWidth <= 900) return;
    const rect = featuredFrame.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    targetRY = (px - 0.5) * 10; targetRX = -(py - 0.5) * 10;
    targetMX = (px - 0.5) * 12; targetMY = (py - 0.5) * 8;
    featuredFrame.style.setProperty("--mx", `${px * 100}%`);
    featuredFrame.style.setProperty("--my", `${py * 100}%`);
    isHovering = true;
  });

  featuredFrame.addEventListener("mouseleave", () => {
    targetRX = 0; targetRY = 0; targetMX = 0; targetMY = 0;
    isHovering = false;
  });

  animateFeaturedFrame();
}

/* ============================= */
/* PROOF SECTION LIGHT FOLLOW */
/* ============================= */

const proofSection = document.querySelector(".cbm-proof-section");
const proofLight = document.getElementById("cbmProofLight");

if (proofSection && proofLight) {
  let currentX = proofSection.offsetWidth * 0.65, currentY = 220;
  let targetX = currentX, targetY = currentY;

  function animateProofLight() {
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;
    proofLight.style.left = `${currentX}px`;
    proofLight.style.top = `${currentY}px`;
    requestAnimationFrame(animateProofLight);
  }

  proofSection.addEventListener("mousemove", (e) => {
    const rect = proofSection.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;
    proofLight.style.opacity = "0.72";
  });

  proofSection.addEventListener("mouseleave", () => {
    proofLight.style.opacity = "0.46";
  });

  animateProofLight();
}

/* ==========================================================
   CROSSBORDER MARKETING — ZIP REVEAL PATCH
   
   HOW TO USE:
   Paste this block at the very BOTTOM of portfolio.js,
   after all existing code.
   ========================================================== */

/* ============================= */
/* PROOF SECTION ZIP REVEAL      */
/* ============================= */

(function () {
  const proofSection = document.querySelector(".cbm-proof-section");
  if (!proofSection) return;

  // Don't run if user prefers reduced motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    proofSection.classList.add("cbm-is-unzipped");
    return;
  }

  // Use IntersectionObserver so the zip fires when the section
  // enters the viewport — not on page load
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Small delay so the user sees the section before it opens
          setTimeout(() => {
            proofSection.classList.add("cbm-is-unzipped");
          }, 120);
          observer.unobserve(proofSection); // only fire once
        }
      });
    },
    {
      threshold: 0.18, // trigger when 18% of the section is visible
    }
  );

  observer.observe(proofSection);
})();