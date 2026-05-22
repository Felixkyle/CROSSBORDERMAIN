const aboutImage = document.getElementById("cbmAboutImage");

if (aboutImage) {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  function animateAboutImage() {
    currentX += (targetX - currentX) * 0.055;
    currentY += (targetY - currentY) * 0.055;

    aboutImage.style.transform = `
      scale(1.08)
      translate3d(${currentX}px, ${currentY}px, 0)
    `;

    requestAnimationFrame(animateAboutImage);
  }

  window.addEventListener("mousemove", (event) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;

    targetX = x * -28;
    targetY = y * -14;
  });

  window.addEventListener("mouseleave", () => {
    targetX = 0;
    targetY = 0;
  });

  animateAboutImage();
}

/* ============================= */
/* 3D STORY CARDS */
/* ============================= */

const storyCards = document.querySelectorAll("[data-story-card]");

storyCards.forEach((card) => {
  let currentRotateX = 0;
  let currentRotateY = 0;
  let targetRotateX = 0;
  let targetRotateY = 0;
  let isHovering = false;

  function animateCard() {
    currentRotateX += (targetRotateX - currentRotateX) * 0.12;
    currentRotateY += (targetRotateY - currentRotateY) * 0.12;

    card.style.transform = `
      translateY(${isHovering ? -12 : 0}px)
      rotateX(${currentRotateX}deg)
      rotateY(${currentRotateY}deg)
    `;

    requestAnimationFrame(animateCard);
  }

  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const percentX = x / rect.width;
    const percentY = y / rect.height;

    targetRotateY = (percentX - 0.5) * 9;
    targetRotateX = -(percentY - 0.5) * 9;

    card.style.setProperty("--mx", `${percentX * 100}%`);
    card.style.setProperty("--my", `${percentY * 100}%`);

    isHovering = true;
  });

  card.addEventListener("mouseleave", () => {
    targetRotateX = 0;
    targetRotateY = 0;
    isHovering = false;
  });

  animateCard();
});

/* ============================= */
/* PARTNERSHIP FIT LIGHT FOLLOW */
/* ============================= */

const fitSection = document.querySelector(".cbm-fit-section");
const fitLight = document.getElementById("cbmFitLight");

if (fitSection && fitLight) {
  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;

  function animateFitLight() {
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;

    fitLight.style.left = `${currentX}px`;
    fitLight.style.top = `${currentY}px`;

    requestAnimationFrame(animateFitLight);
  }

  fitSection.addEventListener("mousemove", (event) => {
    const rect = fitSection.getBoundingClientRect();

    targetX = event.clientX - rect.left;
    targetY = event.clientY - rect.top;

    fitLight.style.opacity = "0.75";
  });

  fitSection.addEventListener("mouseleave", () => {
    fitLight.style.opacity = "0.42";
  });

  targetX = fitSection.offsetWidth * 0.65;
  targetY = fitSection.offsetHeight * 0.35;

  animateFitLight();
}