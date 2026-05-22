/* ============================= */
/* CONTACT HERO BACKGROUND ACTIVITY */
/* ============================= */

const contactCanvas = document.getElementById("cbmContactCanvas");
const contactHero = document.querySelector(".cbm-contact-hero");

if (contactCanvas && contactHero) {
  const ctx = contactCanvas.getContext("2d");

  let width = 0;
  let height = 0;
  let dpr = 1;
  let time = 0;
  let points = [];
  let signals = [];

  function resizeContactCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    width = contactHero.offsetWidth;
    height = contactHero.offsetHeight;

    contactCanvas.width = Math.floor(width * dpr);
    contactCanvas.height = Math.floor(height * dpr);

    contactCanvas.style.width = `${width}px`;
    contactCanvas.style.height = `${height}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createContactNetwork();
  }

  function createContactNetwork() {
    points = [];
    signals = [];

    const total = window.innerWidth < 700 ? 12 : 22;

    for (let i = 0; i < total; i++) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.07,
        vy: (Math.random() - 0.5) * 0.07,
        phase: Math.random() * Math.PI * 2
      });
    }

    for (let i = 0; i < 4; i++) {
      signals.push({
        progress: Math.random(),
        speed: 0.0014 + Math.random() * 0.001,
        y: height * (0.2 + Math.random() * 0.58)
      });
    }
  }

  function drawContactNetwork() {
    ctx.clearRect(0, 0, width, height);

    time += 0.012;

    points.forEach((point) => {
      point.x += point.vx;
      point.y += point.vy;

      if (point.x < -40) point.x = width + 40;
      if (point.x > width + 40) point.x = -40;
      if (point.y < -40) point.y = height + 40;
      if (point.y > height + 40) point.y = -40;
    });

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i];
        const b = points[j];

        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = window.innerWidth < 700 ? 145 : 220;

        if (distance < maxDistance) {
          const opacity = (1 - distance / maxDistance) * 0.11;
          const pulse = 0.5 + Math.sin(time * 2 + a.phase) * 0.5;

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(184, 121, 9, ${opacity * pulse})`;
          ctx.lineWidth = 0.8;
          ctx.shadowBlur = 8;
          ctx.shadowColor = "rgba(184, 121, 9, 0.22)";
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(94, 220, 255, ${opacity * 0.3})`;
          ctx.lineWidth = 0.55;
          ctx.stroke();
        }
      }
    }

    points.forEach((point, index) => {
      const pulse = 0.5 + Math.sin(time * 2.4 + point.phase) * 0.5;

      ctx.beginPath();
      ctx.arc(point.x, point.y, 1.4 + pulse * 0.9, 0, Math.PI * 2);
      ctx.fillStyle =
        index % 4 === 0
          ? `rgba(94, 220, 255, ${0.09 + pulse * 0.1})`
          : `rgba(255, 184, 56, ${0.1 + pulse * 0.12})`;
      ctx.shadowBlur = 12;
      ctx.shadowColor =
        index % 4 === 0
          ? "rgba(94, 220, 255, 0.25)"
          : "rgba(255, 184, 56, 0.28)";
      ctx.fill();
    });

    signals.forEach((signal) => {
      signal.progress += signal.speed;

      if (signal.progress > 1) {
        signal.progress = 0;
        signal.y = height * (0.2 + Math.random() * 0.58);
      }

      const x = signal.progress * width;
      const trailX = Math.max(0, x - 120);

      ctx.beginPath();
      ctx.moveTo(trailX, signal.y);
      ctx.lineTo(x, signal.y);
      ctx.strokeStyle = "rgba(255, 184, 56, 0.14)";
      ctx.lineWidth = 1.4;
      ctx.shadowBlur = 14;
      ctx.shadowColor = "rgba(255, 184, 56, 0.28)";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x, signal.y, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 214, 138, 0.42)";
      ctx.shadowBlur = 18;
      ctx.shadowColor = "rgba(255, 184, 56, 0.34)";
      ctx.fill();
    });

    requestAnimationFrame(drawContactNetwork);
  }

  window.addEventListener("resize", resizeContactCanvas);

  resizeContactCanvas();
  drawContactNetwork();
}