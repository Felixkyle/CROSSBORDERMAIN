const servicesHero = document.querySelector(".cbm-services-hero");
const servicesVideo = document.querySelector(".cbm-services-video");
const playButton = document.querySelector(".cbm-play-button");
const detailsBtn = document.querySelector(".cbm-details-btn");

if (servicesHero && servicesVideo) {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  function animateHeroVideo() {
    currentX += (targetX - currentX) * 0.055;
    currentY += (targetY - currentY) * 0.055;

    servicesVideo.style.transform = `
      scale(1.07)
      translate3d(${currentX}px, ${currentY}px, 0)
    `;

    requestAnimationFrame(animateHeroVideo);
  }

  servicesHero.addEventListener("mousemove", (event) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;

    targetX = x * -18;
    targetY = y * -10;
  });

  servicesHero.addEventListener("mouseleave", () => {
    targetX = 0;
    targetY = 0;
  });

  animateHeroVideo();
}

if (playButton && servicesVideo) {
  playButton.addEventListener("click", () => {
    if (servicesVideo.paused) {
      servicesVideo.play();
      playButton.classList.remove("is-paused");
    } else {
      servicesVideo.pause();
      playButton.classList.add("is-paused");
    }
  });
}

if (detailsBtn) {
  detailsBtn.addEventListener("click", (event) => {
    const target = document.querySelector("#service-details");

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
}

/* ============================= */
/* GROWTH SYSTEM INTERACTIONS */
/* ============================= */

const growthSection = document.querySelector(".cbm-growth-system");
const growthLight = document.getElementById("cbmGrowthLight");
const growthRows = document.querySelectorAll("[data-growth-row]");

if (growthSection) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          growthSection.classList.add("is-visible");
        }
      });
    },
    {
      threshold: 0.18
    }
  );

  observer.observe(growthSection);
}

if (growthSection && growthLight) {
  let currentX = growthSection.offsetWidth * 0.5;
  let currentY = 240;
  let targetX = currentX;
  let targetY = currentY;

  function animateGrowthLight() {
    currentX += (targetX - currentX) * 0.055;
    currentY += (targetY - currentY) * 0.055;

    growthLight.style.left = `${currentX}px`;
    growthLight.style.top = `${currentY}px`;

    requestAnimationFrame(animateGrowthLight);
  }

  growthSection.addEventListener("mousemove", (event) => {
    const rect = growthSection.getBoundingClientRect();

    targetX = event.clientX - rect.left;
    targetY = event.clientY - rect.top;

    growthLight.style.opacity = "0.72";
  });

  growthSection.addEventListener("mouseleave", () => {
    growthLight.style.opacity = "0.45";
  });

  animateGrowthLight();
}

growthRows.forEach((row) => {
  let targetRotateX = 0;
  let targetRotateY = 0;
  let currentRotateX = 0;
  let currentRotateY = 0;
  let isHovering = false;

  function animateRow() {
    currentRotateX += (targetRotateX - currentRotateX) * 0.12;
    currentRotateY += (targetRotateY - currentRotateY) * 0.12;

    if (window.innerWidth > 980) {
      row.style.transform = `
        translateY(${isHovering ? -8 : 0}px)
        rotateX(${currentRotateX}deg)
        rotateY(${currentRotateY}deg)
      `;
    }

    requestAnimationFrame(animateRow);
  }

  row.addEventListener("mousemove", (event) => {
    if (window.innerWidth <= 980) return;

    const rect = row.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const percentX = x / rect.width;
    const percentY = y / rect.height;

    targetRotateY = (percentX - 0.5) * 3.5;
    targetRotateX = -(percentY - 0.5) * 3.5;

    row.style.setProperty("--mx", `${percentX * 100}%`);
    row.style.setProperty("--my", `${percentY * 100}%`);

    isHovering = true;
  });

  row.addEventListener("mouseleave", () => {
    targetRotateX = 0;
    targetRotateY = 0;
    isHovering = false;
  });

  animateRow();
});

/* ============================= */
/* GROWTH SYSTEM BLUEPRINT BACKGROUND */
/* ============================= */

const growthBlueprint = document.getElementById("cbmGrowthBlueprint");

if (growthBlueprint && growthSection) {
  const blueprintCtx = growthBlueprint.getContext("2d");

  let blueprintWidth = 0;
  let blueprintHeight = 0;
  let blueprintDpr = 1;
  let blueprintTime = 0;
  let blueprintPoints = [];
  let blueprintSignals = [];

  function resizeGrowthBlueprint() {
    blueprintDpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const rect = growthSection.getBoundingClientRect();

    blueprintWidth = rect.width;
    blueprintHeight = growthSection.offsetHeight;

    growthBlueprint.width = Math.floor(blueprintWidth * blueprintDpr);
    growthBlueprint.height = Math.floor(blueprintHeight * blueprintDpr);

    growthBlueprint.style.width = `${blueprintWidth}px`;
    growthBlueprint.style.height = `${blueprintHeight}px`;

    blueprintCtx.setTransform(blueprintDpr, 0, 0, blueprintDpr, 0, 0);

    createGrowthBlueprint();
  }

  function createGrowthBlueprint() {
    blueprintPoints = [];
    blueprintSignals = [];

    const rows = 6;

    for (let i = 0; i < rows; i++) {
      const y = blueprintHeight * 0.32 + i * ((blueprintHeight * 0.58) / (rows - 1));

      blueprintPoints.push({
        x: blueprintWidth * 0.13,
        y,
        phase: Math.random() * Math.PI * 2
      });

      blueprintPoints.push({
        x: blueprintWidth * 0.5,
        y: y + (i % 2 === 0 ? -26 : 26),
        phase: Math.random() * Math.PI * 2
      });

      blueprintPoints.push({
        x: blueprintWidth * 0.86,
        y,
        phase: Math.random() * Math.PI * 2
      });
    }

    for (let i = 0; i < 7; i++) {
      blueprintSignals.push({
        progress: Math.random(),
        speed: 0.0016 + Math.random() * 0.0016,
        routeOffset: i % 5,
        size: 2 + Math.random() * 1.8
      });
    }
  }

  function getBlueprintRoutePoint(progress, routeOffset = 0) {
    const rows = 6;
    const rowHeight = (blueprintHeight * 0.58) / (rows - 1);

    const startY = blueprintHeight * 0.32 + routeOffset * rowHeight;
    const endY = blueprintHeight * 0.32 + ((routeOffset + 1) % rows) * rowHeight;

    const x1 = blueprintWidth * 0.12;
    const x2 = blueprintWidth * 0.5;
    const x3 = blueprintWidth * 0.88;

    if (progress < 0.5) {
      const t = progress / 0.5;

      return {
        x: x1 + (x2 - x1) * t,
        y: startY + (startY + (routeOffset % 2 === 0 ? -36 : 36) - startY) * Math.sin(t * Math.PI)
      };
    }

    const t = (progress - 0.5) / 0.5;

    return {
      x: x2 + (x3 - x2) * t,
      y: startY + (endY - startY) * t
    };
  }

  function drawGrowthBlueprint() {
    blueprintCtx.clearRect(0, 0, blueprintWidth, blueprintHeight);

    blueprintTime += 0.012;

    /* very faint vertical system guides */
    blueprintCtx.save();

    for (let i = 0; i < 5; i++) {
      const x = blueprintWidth * (0.16 + i * 0.17);

      blueprintCtx.beginPath();
      blueprintCtx.moveTo(x, blueprintHeight * 0.18);
      blueprintCtx.lineTo(x, blueprintHeight * 0.93);
      blueprintCtx.strokeStyle = "rgba(17, 17, 17, 0.025)";
      blueprintCtx.lineWidth = 1;
      blueprintCtx.stroke();
    }

    blueprintCtx.restore();

    /* connecting blueprint lines */
    blueprintCtx.save();

    for (let i = 0; i < blueprintPoints.length - 1; i++) {
      const a = blueprintPoints[i];
      const b = blueprintPoints[i + 1];

      const isSameBand = Math.abs(a.y - b.y) < blueprintHeight * 0.14;

      if (!isSameBand) continue;

      const pulse = 0.5 + Math.sin(blueprintTime * 2 + a.phase) * 0.5;

      blueprintCtx.beginPath();
      blueprintCtx.moveTo(a.x, a.y);
      blueprintCtx.lineTo(b.x, b.y);
      blueprintCtx.strokeStyle = `rgba(184, 121, 9, ${0.06 + pulse * 0.035})`;
      blueprintCtx.lineWidth = 1.1;
      blueprintCtx.shadowBlur = 8;
      blueprintCtx.shadowColor = "rgba(184, 121, 9, 0.14)";
      blueprintCtx.stroke();

      blueprintCtx.beginPath();
      blueprintCtx.moveTo(a.x, a.y);
      blueprintCtx.lineTo(b.x, b.y);
      blueprintCtx.strokeStyle = `rgba(94, 220, 255, ${0.018 + pulse * 0.02})`;
      blueprintCtx.lineWidth = 0.8;
      blueprintCtx.shadowBlur = 10;
      blueprintCtx.shadowColor = "rgba(94, 220, 255, 0.12)";
      blueprintCtx.stroke();
    }

    blueprintCtx.restore();

    /* nodes */
    blueprintPoints.forEach((point, index) => {
      const pulse = 0.5 + Math.sin(blueprintTime * 2.3 + point.phase) * 0.5;

      blueprintCtx.beginPath();
      blueprintCtx.arc(point.x, point.y, 2.4 + pulse * 1.4, 0, Math.PI * 2);
      blueprintCtx.fillStyle =
        index % 3 === 0
          ? `rgba(184, 121, 9, ${0.12 + pulse * 0.12})`
          : `rgba(94, 220, 255, ${0.055 + pulse * 0.08})`;
      blueprintCtx.shadowBlur = 14;
      blueprintCtx.shadowColor =
        index % 3 === 0
          ? "rgba(184, 121, 9, 0.2)"
          : "rgba(94, 220, 255, 0.16)";
      blueprintCtx.fill();
    });

    /* moving system signals */
    blueprintSignals.forEach((signal) => {
      signal.progress += signal.speed;

      if (signal.progress > 1) {
        signal.progress = 0;
        signal.routeOffset = Math.floor(Math.random() * 5);
      }

      const point = getBlueprintRoutePoint(signal.progress, signal.routeOffset);
      const trail = getBlueprintRoutePoint(
        Math.max(0, signal.progress - 0.045),
        signal.routeOffset
      );

      blueprintCtx.beginPath();
      blueprintCtx.moveTo(trail.x, trail.y);
      blueprintCtx.lineTo(point.x, point.y);
      blueprintCtx.strokeStyle = "rgba(184, 121, 9, 0.18)";
      blueprintCtx.lineWidth = 1.5;
      blueprintCtx.shadowBlur = 14;
      blueprintCtx.shadowColor = "rgba(184, 121, 9, 0.28)";
      blueprintCtx.stroke();

      blueprintCtx.beginPath();
      blueprintCtx.arc(point.x, point.y, signal.size, 0, Math.PI * 2);
      blueprintCtx.fillStyle = "rgba(255, 195, 92, 0.52)";
      blueprintCtx.shadowBlur = 18;
      blueprintCtx.shadowColor = "rgba(255, 184, 56, 0.35)";
      blueprintCtx.fill();
    });

    requestAnimationFrame(drawGrowthBlueprint);
  }

  window.addEventListener("resize", resizeGrowthBlueprint);

  resizeGrowthBlueprint();
  drawGrowthBlueprint();
}