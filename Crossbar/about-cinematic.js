/* ================================================ */
/* ABOUT-CINEMATIC.JS — CrossBorder About Page     */
/* Scroll reveals · 3D cards · Text animation ·    */
/* Value flips · Footer glow · Particle hero       */
/* ================================================ */

(function () {
  'use strict';

  /* ========================= */
  /* UTILS                      */
  /* ========================= */

  const lerp = (a, b, t) => a + (b - a) * t;

  function onScrollInto(el, cb, threshold = 0.15) {
    new IntersectionObserver((entries, obs) => {
      entries.forEach(e => {
        if (e.isIntersecting) { cb(e.target); obs.unobserve(e.target); }
      });
    }, { threshold, rootMargin: '0px 0px -60px 0px' }).observe(el);
  }

  /* ========================= */
  /* CUSTOM CURSOR              */
  /* ========================= */

  // Inject cursor elements
  const cursorDot = document.createElement('div');
  cursorDot.id = 'aboutCursor';
  cursorDot.style.cssText = `
    position:fixed;top:0;left:0;width:7px;height:7px;border-radius:50%;
    background:rgba(244,181,54,0.92);pointer-events:none;z-index:9999;
    transform:translate(-50%,-50%);
    transition:width .18s ease,height .18s ease,background .18s ease;
    mix-blend-mode:normal;
  `;

  const cursorRing = document.createElement('div');
  cursorRing.id = 'aboutCursorRing';
  cursorRing.style.cssText = `
    position:fixed;top:0;left:0;width:22px;height:22px;border-radius:50%;
    border:1px solid rgba(178,116,9,0.35);pointer-events:none;z-index:9998;
    transform:translate(-50%,-50%);opacity:0.6;
  `;

  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorRing);
  document.body.style.cursor = 'none';
  document.querySelectorAll('*').forEach(el => el.style.cursor = 'none');

  let mx = -200, my = -200, rx = -200, ry = -200;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  document.querySelectorAll('a, button, .cbm-story-card, .cbm-value-card, .cbm-fit-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.style.width = '34px'; cursorDot.style.height = '34px';
      cursorDot.style.background = 'rgba(178,116,9,0.12)';
      cursorDot.style.border = '1px solid rgba(178,116,9,0.55)';
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.style.width = '7px'; cursorDot.style.height = '7px';
      cursorDot.style.background = 'rgba(244,181,54,0.92)';
      cursorDot.style.border = 'none';
    });
  });

  (function animateCursor() {
    rx += (mx - rx) * 0.28; ry += (my - ry) * 0.28;
    cursorDot.style.left = mx + 'px'; cursorDot.style.top = my + 'px';
    cursorRing.style.left = rx + 'px'; cursorRing.style.top = ry + 'px';
    requestAnimationFrame(animateCursor);
  })();

  /* ========================= */
  /* SCROLL PROGRESS BAR        */
  /* ========================= */

  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position:fixed;top:0;left:0;height:2px;width:0%;z-index:9997;
    background:linear-gradient(90deg,#b27409,#fce1c8,#b27409);
    box-shadow:0 0 12px rgba(178,116,9,0.6);transition:width .1s linear;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
  }, { passive: true });

  /* ========================= */
  /* HEADER GLASS ON SCROLL     */
  /* ========================= */

  const aboutHeader = document.querySelector('.cbm-about-header');
  if (aboutHeader) {
    aboutHeader.style.cssText += `
      position:sticky;top:0;z-index:100;
      transition:background .4s ease,box-shadow .4s ease,padding .4s ease;
    `;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        aboutHeader.style.background = 'rgba(17,17,17,0.88)';
        aboutHeader.style.backdropFilter = 'blur(22px)';
        aboutHeader.style.boxShadow = '0 4px 40px rgba(0,0,0,0.4)';
        aboutHeader.style.borderBottom = '1px solid rgba(178,116,9,0.12)';
      } else {
        aboutHeader.style.background = 'rgba(17,17,17,0.96)';
        aboutHeader.style.backdropFilter = 'none';
        aboutHeader.style.boxShadow = 'none';
        aboutHeader.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
      }
    }, { passive: true });
  }

  /* ========================= */
  /* HERO — FLOATING PARTICLES  */
  /* ========================= */

  const heroSection = document.querySelector('.cbm-about-hero');
  if (heroSection) {
    heroSection.style.position = 'relative';
    heroSection.style.overflow = 'hidden';

    // Inject hero style
    const heroStyle = document.createElement('style');
    heroStyle.textContent = `
      @keyframes cbmHeroKenBurns {
        0%   { transform: scale(1.08) translate(0%, 0%); }
        50%  { transform: scale(1.14) translate(-1.5%, -0.8%); }
        100% { transform: scale(1.08) translate(0%, 0%); }
      }
      @keyframes cbmHeroWordIn {
        from { opacity:0; transform:translateY(32px) scale(0.96); }
        to   { opacity:1; transform:translateY(0) scale(1); }
      }
      @keyframes cbmHeroLineGrow {
        from { width:0; }
        to   { width:80px; }
      }
      @keyframes cbmHeroCountUp {
        from { opacity:0; transform:translateY(20px); }
        to   { opacity:1; transform:translateY(0); }
      }
      @keyframes cbmScanline {
        0%   { top:0%; opacity:0.4; }
        100% { top:100%; opacity:0; }
      }
      .cbm-hero-img-animated {
        animation: cbmHeroKenBurns 14s ease-in-out infinite !important;
      }
    `;
    document.head.appendChild(heroStyle);

    // Animate the existing image
    const heroImg = heroSection.querySelector('#cbmAboutImage');
    if (heroImg) {
      heroImg.style.transformOrigin = 'center center';
      heroImg.classList.add('cbm-hero-img-animated');
    }

    // Scanline overlay for cinematic feel
    const scanline = document.createElement('div');
    scanline.style.cssText = `
      position:absolute;left:0;right:0;height:2px;z-index:3;pointer-events:none;
      background:linear-gradient(90deg,
        transparent, rgba(178,116,9,0.3) 30%,
        rgba(252,225,200,0.25) 50%,
        rgba(178,116,9,0.3) 70%, transparent);
      animation: cbmScanline 6s linear infinite;
    `;
    heroSection.appendChild(scanline);

    // Film grain overlay
    const grain = document.createElement('div');
    grain.style.cssText = `
      position:absolute;inset:0;z-index:2;pointer-events:none;
      opacity:0.035;
      background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      background-size:256px 256px;
    `;
    heroSection.appendChild(grain);

    // Dark vignette
    const vignette = document.createElement('div');
    vignette.style.cssText = `
      position:absolute;inset:0;z-index:3;pointer-events:none;
      background:
        linear-gradient(180deg, rgba(17,17,17,0.55) 0%, transparent 30%, transparent 60%, rgba(17,17,17,0.85) 100%),
        linear-gradient(90deg, rgba(17,17,17,0.4) 0%, transparent 25%, transparent 75%, rgba(17,17,17,0.4) 100%);
    `;
    heroSection.appendChild(vignette);

    // Narrative overlay — tells the CBM story visually
    const narrative = document.createElement('div');
    narrative.style.cssText = `
      position:absolute;inset:0;z-index:4;pointer-events:none;
      display:flex;flex-direction:column;justify-content:space-between;
      padding:48px 7.2%;
    `;

    // Top row — label + stats
    narrative.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div style="display:inline-flex;align-items:center;gap:12px;
          opacity:0;animation:cbmHeroWordIn 0.8s 0.3s ease forwards;">
          <div style="width:0;height:1px;background:rgba(178,116,9,0.8);
            animation:cbmHeroLineGrow 0.8s 0.8s ease forwards;"></div>
          <span style="font-size:11px;letter-spacing:0.3em;text-transform:uppercase;
            color:rgba(252,225,200,0.65);font-weight:600;">Our Story</span>
        </div>
        <div style="display:flex;gap:40px;
          opacity:0;animation:cbmHeroWordIn 0.8s 0.6s ease forwards;">
          <div style="text-align:right;">
            <div style="font-size:clamp(22px,2.5vw,34px);font-weight:800;
              color:#f4b536;letter-spacing:-0.04em;line-height:1;
              opacity:0;animation:cbmHeroCountUp 0.8s 1s ease forwards;">40+</div>
            <div style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;
              color:rgba(252,225,200,0.45);margin-top:4px;">Brands</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:clamp(22px,2.5vw,34px);font-weight:800;
              color:#f4b536;letter-spacing:-0.04em;line-height:1;
              opacity:0;animation:cbmHeroCountUp 0.8s 1.2s ease forwards;">12</div>
            <div style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;
              color:rgba(252,225,200,0.45);margin-top:4px;">Countries</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:clamp(22px,2.5vw,34px);font-weight:800;
              color:#f4b536;letter-spacing:-0.04em;line-height:1;
              opacity:0;animation:cbmHeroCountUp 0.8s 1.4s ease forwards;">98%</div>
            <div style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;
              color:rgba(252,225,200,0.45);margin-top:4px;">Retention</div>
          </div>
        </div>
      </div>

      <div style="max-width:720px;">
        <div style="font-size:clamp(28px,4.5vw,64px);font-weight:800;
          color:#f4f1ff;letter-spacing:-0.04em;line-height:1.08;
          text-shadow:0 4px 40px rgba(0,0,0,0.6);">
          <span style="display:block;opacity:0;animation:cbmHeroWordIn 0.9s 0.5s cubic-bezier(0.16,1,0.3,1) forwards;">
            Where culture
          </span>
          <span style="display:block;opacity:0;animation:cbmHeroWordIn 0.9s 0.75s cubic-bezier(0.16,1,0.3,1) forwards;">
            meets <em style="font-style:normal;background:linear-gradient(135deg,#f4b536,#fce1c8);
              -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">ambition.</em>
          </span>
        </div>
        <p style="margin-top:20px;font-size:clamp(15px,1.4vw,20px);line-height:1.6;
          color:rgba(255,255,255,0.72);font-weight:300;max-width:520px;
          opacity:0;animation:cbmHeroWordIn 0.9s 1.1s ease forwards;">
          CrossBorder Marketing — building brands that travel across cultures,<br/>
          borders, and generations.
        </p>
      </div>
    `;

    heroSection.appendChild(narrative);
  }

  /* ========================= */
  /* STORY TEXT — LINE BY LINE  */
  /* ========================= */

  const storyInner = document.querySelector('.cbm-story-inner p');
  if (storyInner) {
    const fullText = storyInner.textContent.trim();
    storyInner.textContent = '';

    // Add blinking cursor
    const cursor = document.createElement('span');
    cursor.style.cssText = `
      display:inline-block;width:3px;height:0.85em;
      background:rgba(178,116,9,0.9);vertical-align:middle;
      margin-left:4px;
      animation:cbmTypeCursor 0.8s step-end infinite;
    `;

    // Inject cursor blink keyframe
    if (!document.getElementById('cbmTypeStyle')) {
      const style = document.createElement('style');
      style.id = 'cbmTypeStyle';
      style.textContent = `
        @keyframes cbmTypeCursor {
          0%,100% { opacity:1; }
          50%      { opacity:0; }
        }
        @keyframes cbmWordGlow {
          0%   { text-shadow: 0 0 0 rgba(244,181,54,0); }
          40%  { text-shadow: 0 0 18px rgba(244,181,54,0.7), 0 0 30px rgba(252,225,200,0.4); }
          100% { text-shadow: 0 0 0 rgba(244,181,54,0); }
        }
      `;
      document.head.appendChild(style);
    }

    let started = false;

    function startTypewriter() {
      if (started) return;
      started = true;

      const words = fullText.split(' ');
      let wordIndex = 0;
      let charIndex = 0;
      let currentWordEl = null;

      function typeNextChar() {
        if (wordIndex >= words.length) {
          // Done — remove cursor blink after a moment
          setTimeout(() => { cursor.style.animation = 'none'; cursor.style.opacity = '0'; }, 1200);
          return;
        }

        const word = words[wordIndex];

        if (charIndex === 0) {
          // New word — create span
          currentWordEl = document.createElement('span');
          currentWordEl.style.cssText = `
            display:inline;
            color:#ffe6c7;
          `;
          storyInner.insertBefore(currentWordEl, cursor);
        }

        currentWordEl.textContent = word.slice(0, charIndex + 1);
        charIndex++;

        if (charIndex >= word.length) {
          // Word complete — add space, flash glow
          currentWordEl.style.animation = 'cbmWordGlow 0.6s ease forwards';
          storyInner.insertBefore(document.createTextNode(' '), cursor);
          wordIndex++;
          charIndex = 0;
          setTimeout(typeNextChar, 60 + Math.random() * 40);
        } else {
          setTimeout(typeNextChar, 38 + Math.random() * 28);
        }
      }

      storyInner.appendChild(cursor);
      setTimeout(typeNextChar, 300);
    }

    onScrollInto(storyInner, startTypewriter, 0.1);
  }

  /* ========================= */
  /* MISSION CARD — ENTRANCE    */
  /* ========================= */

  const missionCard = document.querySelector('.cbm-mission-card');
  if (missionCard) {
    missionCard.style.opacity = '0';
    missionCard.style.transform = 'translateY(60px) scale(0.96)';
    missionCard.style.transition = 'opacity 1s ease, transform 1s cubic-bezier(0.16,1,0.3,1)';

    onScrollInto(missionCard, () => {
      missionCard.style.opacity = '1';
      missionCard.style.transform = '';
    }, 0.1);
  }

  /* ========================= */
  /* STORY CARDS — SCROLL ENTRY */
  /* ========================= */

  document.querySelectorAll('[data-story-card]').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = `translateY(80px) translateZ(-60px) scale(0.94)`;
    card.style.transition = `
      opacity 1s ${i * 0.15}s cubic-bezier(0.16,1,0.3,1),
      transform 1s ${i * 0.15}s cubic-bezier(0.16,1,0.3,1),
      box-shadow 0.45s ease,
      filter 0.45s ease
    `;

    onScrollInto(card, el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0) translateZ(0) scale(1)';
    }, 0.08);
  });

  /* ========================= */
  /* VALUES — 3D FLIP CARDS     */
  /* ========================= */

  // Inject bounce + flip keyframes
  (function() {
    if (document.getElementById('cbmValueStyle')) return;
    const s = document.createElement('style');
    s.id = 'cbmValueStyle';
    s.textContent = `
      @keyframes cbmCardBreathe {
        0%   { transform: translateY(0px);  box-shadow: 0 30px 90px rgba(0,0,0,0.34), 0 8px 24px rgba(0,0,0,0.18); }
        50%  { transform: translateY(-14px); box-shadow: 0 48px 120px rgba(0,0,0,0.52), 0 24px 48px rgba(0,0,0,0.28); }
        100% { transform: translateY(0px);  box-shadow: 0 30px 90px rgba(0,0,0,0.34), 0 8px 24px rgba(0,0,0,0.18); }
      }
      .cbm-value-card.is-breathing {
        animation: cbmCardBreathe 3.2s ease-in-out infinite;
      }
      .cbm-value-card.is-flipped .cbm-value-flip-inner {
        transform: rotateY(180deg);
      }
      .cbm-value-flip-inner {
        position: relative;
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        transition: transform 0.75s cubic-bezier(0.16,1,0.3,1);
      }
      .cbm-value-flip-front,
      .cbm-value-flip-back {
        position: absolute;
        inset: 0;
        backface-visibility: hidden;
        border-radius: 24px;
        overflow: hidden;
      }
      .cbm-value-flip-back {
        transform: rotateY(180deg);
        background: linear-gradient(135deg, #1a1208 0%, #0d0b07 100%);
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 48px 40px;
        border: 1px solid rgba(178,116,9,0.25);
      }
    `;
    document.head.appendChild(s);
  })();

  document.querySelectorAll('.cbm-value-card').forEach((card, i) => {
    const head = card.querySelector('.cbm-value-head');
    const body = card.querySelector('.cbm-value-body');
    if (!head || !body) return;

    // Restructure card for flip
    const title = head.querySelector('h3') ? head.querySelector('h3').textContent : '';
    const desc  = body.querySelector('p')  ? body.querySelector('p').textContent  : '';

    // Build flip structure
    card.style.cssText += `
      perspective: 1000px;
      cursor: pointer;
      opacity: 0;
      min-height: 490px;
    `;
    card.style.transform = 'translateY(70px)';

    // Wrap existing content in flip inner/front
    const flipInner = document.createElement('div');
    flipInner.className = 'cbm-value-flip-inner';

    const flipFront = document.createElement('div');
    flipFront.className = 'cbm-value-flip-front';
    flipFront.appendChild(head.cloneNode(true));
    flipFront.appendChild(body.cloneNode(true));

    // Back face — rich description
    const flipBack = document.createElement('div');
    flipBack.className = 'cbm-value-flip-back';
    flipBack.innerHTML = `
      <div style="
        font-size:11px;letter-spacing:0.28em;text-transform:uppercase;
        color:rgba(178,116,9,0.7);font-weight:700;margin-bottom:20px;
        display:flex;align-items:center;gap:10px;
      ">
        <span style="display:block;width:20px;height:1px;background:rgba(178,116,9,0.6);"></span>
        ${title}
      </div>
      <p style="
        color:rgba(255,230,200,0.92);
        font-size:clamp(22px,2.2vw,34px);
        line-height:1.35;font-weight:300;
        letter-spacing:-0.02em;margin-bottom:32px;
      ">${desc}</p>
      <div style="
        width:48px;height:2px;border-radius:999px;
        background:linear-gradient(90deg,rgba(178,116,9,0.8),rgba(252,225,200,0.4));
      "></div>
    `;

    flipInner.appendChild(flipFront);
    flipInner.appendChild(flipBack);

    // Replace card contents
    card.innerHTML = '';
    card.appendChild(flipInner);

    // Scroll entrance — then start breathing
    onScrollInto(card, el => {
      el.style.transition = `opacity 0.8s ${i * 0.18}s ease, transform 0.8s ${i * 0.18}s cubic-bezier(0.16,1,0.3,1)`;
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
      // Start breathing after entrance
      setTimeout(() => {
        el.style.transition = '';
        el.style.animation = `cbmCardBreathe ${3.0 + i * 0.4}s ${i * 0.6}s ease-in-out infinite`;
      }, 800 + i * 180);
    }, 0.1);

    // Hover — flip to back, stop bouncing
    card.addEventListener('mouseenter', () => {
      card.style.animation = 'none';
      card.classList.add('is-flipped');
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-flipped');
      // Resume breathing after flip back
      setTimeout(() => {
        card.style.animation = `cbmCardBreathe ${3.0 + i * 0.4}s ease-in-out infinite`;
      }, 750);
    });
  });

  /* ========================= */
  /* FIT ITEMS — STAGGER IN     */
  /* ========================= */

  // Inject fit section styles
  (function() {
    if (document.getElementById('cbmFitStyle')) return;
    const s = document.createElement('style');
    s.id = 'cbmFitStyle';
    s.textContent = `
      @keyframes cbmFitIconPulse {
        0%,100% { transform:translateY(-2px) scale(1);   color:#b87909; }
        50%      { transform:translateY(-2px) scale(1.3); color:#f4b536;
                   text-shadow:0 0 18px rgba(244,181,54,0.8); }
      }
      @keyframes cbmFitSweep {
        0%   { background-position: -200% center; }
        100% { background-position: 200% center; }
      }
      @keyframes cbmFitItemFloat {
        0%,100% { transform:translateY(0); }
        50%     { transform:translateY(-4px); }
      }
      .cbm-fit-item-active {
        animation: cbmFitItemFloat 4s ease-in-out infinite;
      }
      .cbm-fit-item-active .cbm-fit-icon {
        animation: cbmFitIconPulse 2.4s ease-in-out infinite !important;
      }
      .cbm-fit-sweep-text {
        background: linear-gradient(
          90deg,
          #111111 0%,
          #111111 35%,
          rgba(178,116,9,0.9) 50%,
          #111111 65%,
          #111111 100%
        );
        background-size: 200% auto;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        animation: cbmFitSweep 3s linear infinite;
      }
      .cbm-fit-heading-label {
        overflow: hidden;
      }
    `;
    document.head.appendChild(s);
  })();

  // Animate fit heading label with sweeping gold text
  const fitLabel = document.querySelector('.cbm-fit-heading > span');
  if (fitLabel) {
    onScrollInto(fitLabel, el => {
      el.classList.add('cbm-fit-sweep-text');
    }, 0.1);
  }

  // Fit heading h2 — dramatic entrance
  const fitH2 = document.querySelector('.cbm-fit-heading h2');
  if (fitH2) {
    fitH2.style.opacity = '0';
    fitH2.style.transform = 'translateY(50px) scale(0.96)';
    fitH2.style.transition = 'opacity 1s 0.1s ease, transform 1s 0.1s cubic-bezier(0.16,1,0.3,1)';
    onScrollInto(fitH2, el => {
      el.style.opacity = '1'; el.style.transform = 'translateY(0) scale(1)';
    }, 0.1);
  }

  // Fit heading subtext — word by word reveal
  const fitSubP = document.querySelector('.cbm-fit-heading p');
  if (fitSubP) {
    const words = fitSubP.textContent.trim().split(' ');
    fitSubP.innerHTML = words.map((w, i) => `
      <span style="
        display:inline-block;opacity:0;
        transform:translateY(16px);
        transition:opacity 0.5s ${0.2 + i * 0.08}s ease,
                   transform 0.5s ${0.2 + i * 0.08}s ease;
      ">${w}&nbsp;</span>
    `).join('');
    onScrollInto(fitSubP, el => {
      el.querySelectorAll('span').forEach(s => {
        s.style.opacity = '1'; s.style.transform = 'translateY(0)';
      });
    }, 0.1);
  }

  // Fit items — stagger in + floating animation + gold sweep on text
  document.querySelectorAll('.cbm-fit-item').forEach((item, i) => {
    const textEl = item.querySelector('p');
    item.style.opacity = '0';
    item.style.transform = 'translateX(-50px) scale(0.97)';
    item.style.transition = `
      opacity 0.8s ${i * 0.14}s cubic-bezier(0.16,1,0.3,1),
      transform 0.8s ${i * 0.14}s cubic-bezier(0.16,1,0.3,1)
    `;

    onScrollInto(item, el => {
      el.style.opacity = '1';
      el.style.transform = 'translateX(0) scale(1)';
      // Start floating after entrance, staggered
      setTimeout(() => {
        el.style.transition = '';
        el.classList.add('cbm-fit-item-active');
        el.style.animationDelay = `${i * 0.5}s`;
      }, 800 + i * 140);

      // Animate the text with a sweep
      if (textEl) {
        setTimeout(() => {
          textEl.style.background = `linear-gradient(
            90deg,
            #111111 0%, #111111 30%,
            rgba(178,116,9,0.85) 50%,
            #111111 70%, #111111 100%
          )`;
          textEl.style.backgroundSize = '200% auto';
          textEl.style.webkitBackgroundClip = 'text';
          textEl.style.webkitTextFillColor = 'transparent';
          textEl.style.backgroundClip = 'text';
          textEl.style.animation = `cbmFitSweep ${3.5 + i * 0.3}s ${i * 0.4}s linear infinite`;
        }, 1000 + i * 150);
      }
    }, 0.1);

    // Hover — stop float, highlight
    item.addEventListener('mouseenter', () => {
      item.classList.remove('cbm-fit-item-active');
      item.style.animation = 'none';
      item.style.transform = 'translateY(-8px) scale(1.01)';
      item.style.transition = 'transform 0.35s cubic-bezier(0.16,1,0.3,1)';
      if (textEl) {
        // Fully reset — never leave transparent fill
        textEl.style.animation = 'none';
        textEl.style.backgroundImage = 'none';
        textEl.style.background = 'none';
        textEl.style.webkitBackgroundClip = 'unset';
        textEl.style.backgroundClip = 'unset';
        textEl.style.webkitTextFillColor = '#111111';
        textEl.style.color = '#111111';
      }
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
      item.style.transition = '';
      setTimeout(() => {
        item.classList.add('cbm-fit-item-active');
        item.style.animationDelay = `${i * 0.5}s`;
        if (textEl) {
          textEl.style.backgroundImage = `linear-gradient(
            90deg,
            #111111 0%, #111111 30%,
            rgba(178,116,9,0.85) 50%,
            #111111 70%, #111111 100%
          )`;
          textEl.style.backgroundSize = '200% auto';
          textEl.style.webkitBackgroundClip = 'text';
          textEl.style.webkitTextFillColor = 'transparent';
          textEl.style.backgroundClip = 'text';
          textEl.style.color = 'transparent';
          textEl.style.animation = `cbmFitSweep ${3.5 + i * 0.3}s ${i * 0.4}s linear infinite`;
        }
      }, 400);
    });
  });

  const fitClosing = document.querySelector('.cbm-fit-closing');
  if (fitClosing) {
    fitClosing.style.opacity = '0';
    fitClosing.style.transform = 'translateY(30px)';
    fitClosing.style.transition = 'opacity 0.9s 0.5s ease, transform 0.9s 0.5s ease';
    onScrollInto(fitClosing, el => {
      el.style.opacity = '1'; el.style.transform = 'translateY(0)';
    }, 0.1);
  }

  /* ========================= */
  /* FOOTER — CURSOR GLOW +     */
  /* MAGNETIC BTN + CHAR GLOW   */
  /* ========================= */

  const footerCta = document.querySelector('.cbm-footer-cta');
  if (footerCta) {
    footerCta.style.position = 'relative';
    footerCta.style.overflow = 'hidden';

    // Ambient glow
    const glow = document.createElement('div');
    glow.style.cssText = `
      position:absolute;width:500px;height:300px;border-radius:50%;
      background:radial-gradient(circle,rgba(178,116,9,0.12) 0%,transparent 70%);
      pointer-events:none;transform:translate(-50%,-50%);
      opacity:0;transition:opacity 0.4s ease;z-index:0;filter:blur(2px);
    `;
    footerCta.appendChild(glow);

    footerCta.addEventListener('mousemove', e => {
      const r = footerCta.getBoundingClientRect();
      glow.style.left = (e.clientX - r.left) + 'px';
      glow.style.top  = (e.clientY - r.top)  + 'px';
      glow.style.opacity = '1';
    });
    footerCta.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });

    // Character shimmer on h2 — safe tree walker, never touches br tags
    const h2 = footerCta.querySelector('h2');
    if (h2) {
      const walker = document.createTreeWalker(h2, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      let node;
      while ((node = walker.nextNode())) textNodes.push(node);

      textNodes.forEach(tn => {
        const frag = document.createDocumentFragment();
        Array.from(tn.textContent).forEach(ch => {
          if (ch.trim() === '') { frag.appendChild(document.createTextNode(ch)); return; }
          const span = document.createElement('span');
          span.style.cssText = 'display:inline-block;transition:color .25s ease,transform .25s ease,text-shadow .25s ease;';
          span.textContent = ch;
          span.className = 'cbm-footer-char';
          frag.appendChild(span);
        });
        tn.parentNode.replaceChild(frag, tn);
      });

      const chars = h2.querySelectorAll('.cbm-footer-char');
      footerCta.addEventListener('mousemove', e => {
        const mx = e.clientX;
        chars.forEach(ch => {
          const cr = ch.getBoundingClientRect();
          const dist = Math.abs(mx - (cr.left + cr.width / 2));
          if (dist < 90) {
            const intensity = 1 - dist / 90;
            ch.style.color = `rgba(244,181,54,${0.6 + intensity * 0.4})`;
            ch.style.transform = `translateY(${-intensity * 5}px)`;
            ch.style.textShadow = `0 0 ${20 * intensity}px rgba(178,116,9,0.8)`;
          } else {
            ch.style.color = '';
            ch.style.transform = '';
            ch.style.textShadow = '';
          }
        });
      });
      footerCta.addEventListener('mouseleave', () => {
        chars.forEach(ch => { ch.style.color = ''; ch.style.transform = ''; ch.style.textShadow = ''; });
      });
    }

    // Magnetic button
    const footerBtn = footerCta.querySelector('.cbm-footer-btn');
    if (footerBtn) {
      footerBtn.addEventListener('mousemove', e => {
        const r = footerBtn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.22;
        const dy = (e.clientY - r.top - r.height / 2) * 0.22;
        footerBtn.style.transform = `translate(${dx}px,${dy}px) scale(1.012)`;
      });
      footerBtn.addEventListener('mouseleave', () => { footerBtn.style.transform = ''; });
    }
  }

  // Footer map parallax
  const footerMap = document.querySelector('.cbm-footer-map');
  if (footerMap) {
    window.addEventListener('scroll', () => {
      const r = footerMap.closest('.cbm-footer-main');
      if (!r) return;
      const rect = r.getBoundingClientRect();
      const ratio = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      footerMap.style.transform = `scale(1.1) translate3d(${-ratio * 14}px,${ratio * 10}px,0)`;
    }, { passive: true });
  }

  /* ========================= */
  /* SECTION LABEL REVEALS      */
  /* ========================= */

  // Animate the "Partnership fit" label
  const fitHeading = document.querySelector('.cbm-fit-heading');
  if (fitHeading) {
    fitHeading.style.opacity = '0';
    fitHeading.style.transform = 'translateY(40px)';
    fitHeading.style.transition = 'opacity 0.9s ease, transform 0.9s cubic-bezier(0.16,1,0.3,1)';
    onScrollInto(fitHeading, el => {
      el.style.opacity = '1'; el.style.transform = 'translateY(0)';
    }, 0.1);
  }

})();