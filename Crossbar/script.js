/* ================================================ */
/* SCRIPT.JS — CrossBorder Marketing               */
/* Globe + Brands Canvas + Image Reel +            */
/* All cinematic effects in one file               */
/* ================================================ */

(function () {
  'use strict';

  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, mn, mx) => Math.min(Math.max(v, mn), mx);

  /* ========================= */
  /* GLOBE                      */
  /* ========================= */

  const canvas = document.getElementById('cbmGlobeCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0, dpr = 1, time = 0;
    let autoLon = 0, targetLat = 0, targetLon = 0;
    let currentLat = 0, currentLon = 0, mouseActive = false;
    let d3 = null, topojson = null, worldData = null;
    let projection = null, geoPath = null, graticule = null;
    let pulses = [];
    const globeOutline = { type: 'Sphere' };

    function loadScript(src) {
      return new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = src; s.onload = res; s.onerror = rej;
        document.head.appendChild(s);
      });
    }

    function loadDeps() {
      return loadScript('https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js')
        .then(() => loadScript('https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js'))
        .then(() => {
          d3 = window.d3; topojson = window.topojson;
          graticule = d3.geoGraticule()();
          return fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
        })
        .then(r => r.json())
        .then(topo => { worldData = topojson.feature(topo, topo.objects.countries); });
    }

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth; height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildProjection(); createPulses();
    }

    function rebuildProjection() {
      if (!d3) return;

      const R = Math.min(width, height) * 0.44;

      projection = d3.geoOrthographic()
        .scale(R)
        .translate([width / 2, height * 0.54])
        .clipAngle(90);

      geoPath = d3.geoPath(projection, ctx);
    }

    function makePulse() {
      const lat = (Math.random() - 0.5) * 130, lon0 = Math.random() * 360 - 180;
      return {
        lat, lon0, lon1: lon0 + (Math.random() * 100 - 50),
        progress: Math.random(), speed: 0.003 + Math.random() * 0.005,
        size: 1.6 + Math.random() * 2, warm: Math.random() > 0.5
      };
    }

    function createPulses() { pulses = Array.from({ length: 14 }, makePulse); }

    function drawAura() {
      const R = Math.min(width, height) * 0.43, cx = width / 2, cy = height * 0.58;
      const p = 0.5 + Math.sin(time * 2.2) * 0.5;
      const g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.4);
      g.addColorStop(0, `rgba(255,174,43,${0.13 + p * 0.07})`);
      g.addColorStop(0.45, `rgba(200,90,30,${0.06 + p * 0.05})`);
      g.addColorStop(0.75, `rgba(255,174,43,${0.04 + p * 0.03})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, width, height);
    }

    function drawOcean() {
      ctx.save(); geoPath.context(ctx);
      ctx.beginPath(); geoPath(globeOutline);
      ctx.fillStyle = 'rgba(18,10,2,0.82)'; ctx.fill(); ctx.restore();
    }

    function drawGraticule() {
      ctx.save(); geoPath.context(ctx);
      ctx.beginPath(); geoPath(graticule);
      ctx.strokeStyle = 'rgba(255,183,58,0.07)'; ctx.lineWidth = 0.55; ctx.stroke(); ctx.restore();
    }

    function drawLand() {
      if (!worldData) return;
      const p = 0.5 + Math.sin(time * 1.8) * 0.5;
      ctx.save(); geoPath.context(ctx);
      ctx.beginPath(); geoPath(worldData);
      ctx.fillStyle = `rgba(185,105,25,${0.30 + p * 0.08})`; ctx.fill();
      worldData.features.forEach(feature => {
        ctx.beginPath(); geoPath(feature);
        ctx.strokeStyle = `rgba(255,195,80,${0.50 + p * 0.22})`;
        ctx.lineWidth = 0.75; ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(255,175,45,0.75)'; ctx.stroke();
      });
      ctx.restore();
    }

    function drawShell() {
      const R = Math.min(width, height) * 0.43, cx = width / 2, cy = height * 0.58;
      const p = 0.5 + Math.sin(time * 2.4) * 0.5;
      ctx.save(); geoPath.context(ctx);
      ctx.beginPath(); geoPath(globeOutline);
      ctx.strokeStyle = `rgba(255,180,49,${0.20 + p * 0.14})`; ctx.lineWidth = 1.4;
      ctx.shadowBlur = 28; ctx.shadowColor = 'rgba(255,177,45,0.85)'; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.014, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(180,80,20,${0.12 + p * 0.13})`; ctx.lineWidth = 1;
      ctx.shadowBlur = 32; ctx.shadowColor = 'rgba(210,100,35,0.9)'; ctx.stroke();
      ctx.restore();
    }

    function drawPulses() {
      if (!projection) return;
      ctx.save();
      pulses.forEach(pulse => {
        pulse.progress += pulse.speed;
        if (pulse.progress > 1) { Object.assign(pulse, makePulse(), { progress: 0 }); return; }
        const lon = pulse.lon0 + (pulse.lon1 - pulse.lon0) * pulse.progress;
        const lonT = pulse.lon0 + (pulse.lon1 - pulse.lon0) * Math.max(0, pulse.progress - 0.07);
        const pt = projection([lon, pulse.lat]), ptT = projection([lonT, pulse.lat]);
        if (!pt || !ptT) return;
        ctx.beginPath(); ctx.moveTo(ptT[0], ptT[1]); ctx.lineTo(pt[0], pt[1]);
        ctx.strokeStyle = pulse.warm ? 'rgba(255,140,50,0.32)' : 'rgba(255,184,56,0.32)';
        ctx.lineWidth = 1.3; ctx.shadowBlur = 16;
        ctx.shadowColor = pulse.warm ? 'rgba(210,100,35,1)' : 'rgba(255,180,46,1)'; ctx.stroke();
        ctx.beginPath(); ctx.arc(pt[0], pt[1], pulse.size, 0, Math.PI * 2);
        ctx.fillStyle = pulse.warm ? 'rgba(255,225,180,0.95)' : 'rgba(255,220,130,0.95)';
        ctx.shadowBlur = 22; ctx.shadowColor = pulse.warm ? 'rgba(210,100,35,1)' : 'rgba(255,184,56,1)';
        ctx.fill();
      });
      ctx.restore();
    }

    function animate() {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, width, height);
      time += 0.016;
      currentLat += (targetLat - currentLat) * 0.055;
      currentLon += (targetLon - currentLon) * 0.055;
      autoLon += mouseActive ? 0.25 : 0.14;
      drawAura();
      if (!d3 || !projection) return;
      projection.rotate([autoLon + currentLon, -currentLat, 0]);
      drawOcean(); drawGraticule(); drawLand(); drawPulses(); drawShell();
    }

    window.addEventListener('mousemove', e => {
      targetLon = (e.clientX / window.innerWidth - 0.5) * 55;
      targetLat = (e.clientY / window.innerHeight - 0.5) * 25;
      mouseActive = true;
    });
    window.addEventListener('mouseleave', () => { targetLat = 0; targetLon = 0; mouseActive = false; });
    window.addEventListener('resize', resizeCanvas);

    resizeCanvas();
    animate();
    loadDeps().then(() => { rebuildProjection(); createPulses(); })
      .catch(err => console.warn('Globe deps failed:', err));
  }

  /* ========================= */
  /* BRANDS CANVAS              */
  /* ========================= */

  const brandsCanvas = document.getElementById('cbmBrandsCanvas');
  if (brandsCanvas) {
    const bCtx = brandsCanvas.getContext('2d');
    let bW = 0, bH = 0, bDpr = 1, bTime = 0, bPts = [];

    function resizeBrands() {
      bDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const r = document.querySelector('.cbm-brands-section').getBoundingClientRect();
      bW = r.width; bH = r.height;
      brandsCanvas.width = Math.floor(bW * bDpr);
      brandsCanvas.height = Math.floor(bH * bDpr);
      brandsCanvas.style.width = bW + 'px';
      brandsCanvas.style.height = bH + 'px';
      bCtx.setTransform(bDpr, 0, 0, bDpr, 0, 0);
      bPts = Array.from({ length: window.innerWidth < 700 ? 10 : 16 }, () => ({
        x: Math.random() * bW, y: Math.random() * bH,
        vx: (Math.random() - 0.5) * 0.14, vy: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2
      }));
    }

    (function drawBrands() {
      bCtx.clearRect(0, 0, bW, bH);
      bTime += 0.012;
      const maxD = window.innerWidth < 700 ? 160 : 230;
      bPts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -50) p.x = bW + 50; if (p.x > bW + 50) p.x = -50;
        if (p.y < -50) p.y = bH + 50; if (p.y > bH + 50) p.y = -50;
      });
      for (let i = 0; i < bPts.length; i++) {
        for (let j = i + 1; j < bPts.length; j++) {
          const a = bPts[i], b = bPts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxD) {
            const op = (1 - d / maxD) * 0.14, gl = 0.5 + Math.sin(bTime * 2 + a.phase) * 0.5;
            bCtx.beginPath(); bCtx.moveTo(a.x, a.y); bCtx.lineTo(b.x, b.y);
            bCtx.strokeStyle = `rgba(210,100,35,${op * 0.65})`; bCtx.lineWidth = 0.7;
            bCtx.shadowBlur = 10; bCtx.shadowColor = 'rgba(210,100,35,0.45)'; bCtx.stroke();
            bCtx.beginPath(); bCtx.moveTo(a.x, a.y); bCtx.lineTo(b.x, b.y);
            bCtx.strokeStyle = `rgba(255,184,56,${op * gl})`; bCtx.lineWidth = 0.45;
            bCtx.shadowBlur = 8; bCtx.shadowColor = 'rgba(255,184,56,0.32)'; bCtx.stroke();
          }
        }
      }
      bPts.forEach((p, i) => {
        const pl = 0.5 + Math.sin(bTime * 2.4 + p.phase) * 0.5;
        bCtx.beginPath(); bCtx.arc(p.x, p.y, 1.4 + pl * 0.8, 0, Math.PI * 2);
        bCtx.fillStyle = i % 4 === 0 ? `rgba(210,100,35,${0.16 + pl * 0.18})` : `rgba(255,184,56,${0.12 + pl * 0.12})`;
        bCtx.shadowBlur = 12; bCtx.shadowColor = i % 4 === 0 ? 'rgba(210,100,35,0.5)' : 'rgba(255,184,56,0.38)';
        bCtx.fill();
      });
      requestAnimationFrame(drawBrands);
    })();

    window.addEventListener('resize', resizeBrands);
    resizeBrands();
  }

  /* ========================= */
  /* SCROLL PROGRESS BAR        */
  /* ========================= */

  const scrollBar = document.getElementById('cbmScrollProgress');
  function updateScrollProgress() {
    if (!scrollBar) return;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
  }

  /* ========================= */
  /* HEADER GLASS               */
  /* ========================= */

  const header = document.getElementById('cbmHeader');
  function syncHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 50);
  }

  /* ========================= */
  /* CUSTOM CURSOR              */
  /* ========================= */

  const cursor = document.getElementById('cbmCursor');
  const cursorTrail = document.getElementById('cbmCursorTrail');
  let mouseX = -200, mouseY = -200, trailX = -200, trailY = -200;

  if (cursor && cursorTrail && window.matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
    document.querySelectorAll('a, button, .cbm-bento-card, .cbm-brand-pill, .cbm-services-btn').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
    });
    (function animateCursor() {
      trailX += (mouseX - trailX) * 0.28; trailY += (mouseY - trailY) * 0.28;
      cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px';
      cursorTrail.style.left = trailX + 'px'; cursorTrail.style.top = trailY + 'px';
      requestAnimationFrame(animateCursor);
    })();
  }

  /* ========================= */
  /* PARTICLE TRAIL             */
  /* ========================= */

  const pCanvas = document.createElement('canvas');
  pCanvas.id = 'cbmParticleCanvas';
  document.body.appendChild(pCanvas);
  const pCtx = pCanvas.getContext('2d');
  let pW = 0, pH = 0;
  const particles = [];

  function resizePCanvas() { pW = pCanvas.width = window.innerWidth; pH = pCanvas.height = window.innerHeight; }
  resizePCanvas();
  window.addEventListener('resize', resizePCanvas);

  class Particle {
    constructor(x, y) {
      this.x = x; this.y = y;
      this.vx = (Math.random() - 0.5) * 1.2; this.vy = (Math.random() - 0.5) * 1.2 - 0.5;
      this.life = 1; this.decay = 0.028 + Math.random() * 0.025;
      this.size = 1.5 + Math.random() * 2.5; this.warm = Math.random() > 0.4;
    }
    update() { this.x += this.vx; this.y += this.vy; this.vy += 0.018; this.life -= this.decay; this.size *= 0.97; }
    draw(c) {
      c.save(); c.globalAlpha = Math.max(0, this.life * 0.7);
      c.beginPath(); c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      c.fillStyle = this.warm ? `rgba(244,181,54,${this.life})` : `rgba(252,225,200,${this.life * 0.8})`;
      c.shadowBlur = 12; c.shadowColor = 'rgba(178,116,9,0.8)'; c.fill(); c.restore();
    }
  }

  let lastPX = 0, lastPY = 0;
  document.addEventListener('mousemove', e => {
    const dist = Math.hypot(e.clientX - lastPX, e.clientY - lastPY);
    if (dist > 10) {
      for (let i = 0; i < Math.min(2, Math.floor(dist / 10)); i++) particles.push(new Particle(e.clientX, e.clientY));
      lastPX = e.clientX; lastPY = e.clientY;
    }
  });
  (function animateParticles() {
    pCtx.clearRect(0, 0, pW, pH);
    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update(); particles[i].draw(pCtx);
      if (particles[i].life <= 0) particles.splice(i, 1);
    }
    requestAnimationFrame(animateParticles);
  })();

  /* ========================= */
  /* SCROLL REVEALS             */
  /* ========================= */

  function fireHeroReveals() {
    document.querySelectorAll('.cbm-reveal').forEach(el => setTimeout(() => el.classList.add('is-visible'), 100));
  }

  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.cbm-scroll-reveal').forEach(el => revealObs.observe(el));

  const cardObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); cardObs.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.cbm-3d-card').forEach(el => cardObs.observe(el));

  /* ========================= */
  /* 3D MAGNETIC TILT           */
  /* ========================= */

  document.querySelectorAll('.cbm-bento-card').forEach(card => {
    let rafId = null, curX = 0, curY = 0, tarX = 0, tarY = 0, hover = false;
    const isHero = card.classList.contains('cbm-bento-hero'), maxT = isHero ? 10 : 14;
    function animateTilt() {
      curX = lerp(curX, tarX, 0.09); curY = lerp(curY, tarY, 0.09);
      card.style.transform = hover
        ? `perspective(1000px) rotateX(${curX}deg) rotateY(${curY}deg) translateZ(${isHero ? 18 : 12}px) scale(1.02)`
        : `perspective(1000px) rotateX(${curX}deg) rotateY(${curY}deg) scale(1)`;
      const img = card.querySelector('.cbm-bento-img');
      if (img) img.style.transform = `scale(1.1) translateX(${-curY * 1.6}px) translateY(${curX * 1.6}px)`;
      card.style.boxShadow = hover
        ? `${curY * 2.5}px ${-curX * 2.5 + 30}px 80px rgba(0,0,0,0.65)`
        : '0 24px 80px rgba(0,0,0,0.55)';
      if (hover || Math.abs(curX) > 0.05 || Math.abs(curY) > 0.05) rafId = requestAnimationFrame(animateTilt);
      else rafId = null;
    }
    card.addEventListener('mouseenter', () => { hover = true; if (!rafId) rafId = requestAnimationFrame(animateTilt); });
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      tarY = clamp(((e.clientX - r.left - r.width / 2) / (r.width / 2)) * maxT, -maxT, maxT);
      tarX = clamp(-((e.clientY - r.top - r.height / 2) / (r.height / 2)) * maxT * 0.65, -maxT, maxT);
    });
    card.addEventListener('mouseleave', () => { hover = false; tarX = 0; tarY = 0; if (!rafId) rafId = requestAnimationFrame(animateTilt); });
  });

  /* ========================= */
  /* IMAGE REEL                 */
  /* ========================= */

  const REEL_STAY = 3500, REEL_SPEED = 1100;
  const reelImages = [
    { src: 'images/cbm 03.jpg', label: 'Global Reach', tag: 'Culture' },
    { src: 'images/cbm 04.jpg', label: 'Bold Campaigns', tag: 'Strategy' },
    { src: 'images/cbm 07.jpg', label: 'Real Results', tag: 'Performance' },
    { src: 'images/cbm 11.jpg', label: 'Premium Content', tag: 'Production' },
    { src: 'images/cbm 12.jpg', label: 'Brand Identity', tag: 'Strategy' },
    { src: 'images/cmb 08.jpg', label: 'Cross-Border', tag: 'Expansion' },
    { src: 'images/cmb 01.jpeg', label: 'Human Stories', tag: 'Content' },
  ];
  function rIdx(n) { return ((n % reelImages.length) + reelImages.length) % reelImages.length; }

  function initReel() {
    if (document.querySelector('.cbm-reel-master')) return;
    const strip = document.getElementById('cbmImageStrip');
    if (!strip) { setTimeout(initReel, 200); return; }

    /* Preload all images */
    reelImages.forEach(img => { new Image().src = img.src; });

    /* Build wrapper */
    const reel = document.createElement('div');
    reel.className = 'cbm-reel-master';
    reel.style.cssText = `
      position:relative;
      width:100%;
      margin:60px auto 70px;
      height:640px;
      display:flex;
      align-items:center;
      justify-content:center;
      gap:0;
      perspective:1400px;
      overflow:visible;
    `;

    /* We show 3 panels: left (prev), center (active), right (next) */
    function makePanel(role) {
      const panel = document.createElement('div');
      panel.className = 'cbm-reel-panel cbm-reel-panel--' + role;
      panel.style.cssText = role === 'center' ? `
     position:relative;
  flex:0 0 44%;
  aspect-ratio:1/1;
  height:auto;
  max-height:620px;
  border-radius:24px;
  overflow:hidden;
  box-shadow:0 40px 100px rgba(0,0,0,0.7),0 0 0 1px rgba(178,116,9,0.12);
  z-index:2;
  transition:transform 0.9s cubic-bezier(0.77,0,0.18,1), filter 0.9s ease;
  cursor:default;
` : `
      position:relative;
flex:0 0 23%;
aspect-ratio:1/1;
height:auto;
border-radius:22px;
overflow:hidden;
opacity:0.72;
filter:brightness(0.58) saturate(0.82);
transform:scale(0.94) translateZ(-40px);
transition:transform 0.9s cubic-bezier(0.77,0,0.18,1),
           filter 0.9s ease, opacity 0.9s ease;
z-index:1;
cursor:pointer;
margin:0 18px;
      `;

      const bg = document.createElement('div');
      bg.className = 'cbm-reel-panel-bg';
      /* background-size cover but NOT over-zoomed */
      bg.style.cssText = `
        position:absolute;
        inset:0;
        background-size:contain;
        background-repeat:no-repeat;
        background-color:#090909;
        background-position:center center;
        transform:scale(1.0);
        transition:transform 6s cubic-bezier(0.25,0.46,0.45,0.94);
      `;


      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:absolute;inset:0;
        background:linear-gradient(180deg,rgba(0,0,0,0.04) 0%,rgba(13,8,2,0.65) 100%);
        z-index:1;pointer-events:none;
      `;

      panel.appendChild(bg);
      panel.appendChild(overlay);

      if (role === 'center') {
        const content = document.createElement('div');
        content.className = 'cbm-reel-content';
        content.style.cssText = `
          position:absolute;bottom:0;left:0;right:0;z-index:2;
          padding:40px 44px;
          opacity:0;transform:translateY(12px);
          transition:opacity 0.6s 0.5s ease,transform 0.6s 0.5s ease;
        `;
        content.innerHTML = '<div class="cbm-reel-tag"></div><div class="cbm-reel-title"></div>';
        panel.appendChild(content);
      }

      return panel;
    }

    const leftPanel = makePanel('left');
    const centerPanel = makePanel('center');
    const rightPanel = makePanel('right');

    reel.appendChild(leftPanel);
    reel.appendChild(centerPanel);
    reel.appendChild(rightPanel);

    /* Insert reel after strip with extra top margin */
    strip.parentNode.insertBefore(reel, strip.nextSibling);

    /* State */
    let cur = 0, locked = false, timer = null;

    function setImage(panel, i) {
      const bg = panel.querySelector('.cbm-reel-panel-bg');
      if (bg) bg.style.backgroundImage = `url('${reelImages[rIdx(i)].src}')`;
    }

    function renderContent(i) {
      const tag = centerPanel.querySelector('.cbm-reel-tag');
      const title = centerPanel.querySelector('.cbm-reel-title');
      const cont = centerPanel.querySelector('.cbm-reel-content');
      if (tag) tag.textContent = reelImages[rIdx(i)].tag;
      if (title) title.textContent = reelImages[rIdx(i)].label;
      if (cont) {
        cont.style.opacity = '0'; cont.style.transform = 'translateY(12px)';
        setTimeout(() => {
          cont.style.opacity = '1'; cont.style.transform = 'translateY(0)';
        }, 500);
      }
    }

    function render() {
      setImage(leftPanel, cur - 1);
      setImage(centerPanel, cur);
      setImage(rightPanel, cur + 1);
      renderContent(cur);
      /* Animate center bg drift */
      const bg = centerPanel.querySelector('.cbm-reel-panel-bg');
      if (bg) {
        bg.style.transform = 'scale(1.0)';
        requestAnimationFrame(() => {
          bg.style.transform = 'scale(1.04) translate(0.4%,0.2%)';
        });
      }
    }

    function goTo(n) {
      if (locked) return; locked = true;
      cur = rIdx(n);
      render();
      setTimeout(() => { locked = false; }, 950);
    }

    function advance() { goTo(cur + 1); }
    function startTimer() { clearInterval(timer); timer = setInterval(advance, REEL_STAY); }

    /* Click side panels to navigate */
    leftPanel.addEventListener('click', () => { goTo(cur - 1); startTimer(); });
    rightPanel.addEventListener('click', () => { goTo(cur + 1); startTimer(); });

    reel.addEventListener('mouseenter', () => clearInterval(timer));
    reel.addEventListener('mouseleave', () => startTimer());
    document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : startTimer());

    let tx = 0;
    reel.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    reel.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 44) { dx < 0 ? advance() : goTo(cur - 1); startTimer(); }
    });

    render();
    startTimer();
  }

  /* ========================= */
  /* BRANDS MARQUEE             */
  /* ========================= */

  function initBrands() {
    const brandsInner = document.querySelector('.cbm-brands-inner');
    if (!brandsInner || brandsInner.querySelector('.cbm-brands-marquee-wrap')) return;

    const brands = [
      { name: 'Mahindra' }, { name: 'OPPO', style: 'font-size:30px;font-weight:500;' },
      { name: 'FILA', style: 'font-size:40px;font-weight:900;letter-spacing:-0.06em;' },
      { name: 'ŠKODA', style: 'letter-spacing:0.1em;' },
      { name: 'NOKIA', style: 'font-size:26px;font-weight:400;letter-spacing:0.08em;' },
      { name: 'KIA', style: 'font-size:32px;font-weight:900;' },
      { name: 'SAMSUNG', style: 'font-size:20px;letter-spacing:0.12em;font-weight:400;' },
      { name: 'HUAWEI', style: 'font-size:19px;letter-spacing:0.14em;font-weight:600;' },
    ];

    const heading = brandsInner.querySelector('.cbm-brands-heading');
    if (heading && !heading.querySelector('.cbm-brands-stat-row')) {
      const row = document.createElement('div');
      row.className = 'cbm-brands-stat-row';
      row.innerHTML = `
        <div class="cbm-brands-stat cbm-scroll-reveal"><strong>40+</strong><span>Brands Served</span></div>
        <div class="cbm-brands-stat-divider"></div>
        <div class="cbm-brands-stat cbm-scroll-reveal" style="transition-delay:0.12s"><strong>12</strong><span>Countries</span></div>
        <div class="cbm-brands-stat-divider"></div>
        <div class="cbm-brands-stat cbm-scroll-reveal" style="transition-delay:0.24s"><strong>98%</strong><span>Client Retention</span></div>`;
      heading.appendChild(row);
      row.querySelectorAll('.cbm-brands-stat').forEach(el => {
        new IntersectionObserver(entries => {
          entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible'); });
        }, { threshold: 0.3 }).observe(el);
      });
    }

    brandsInner.querySelectorAll('.cbm-logo-grid').forEach(el => { el.style.display = 'none'; });

    const wrap = document.createElement('div');
    wrap.className = 'cbm-brands-marquee-wrap';
    const makePill = b => `<div class="cbm-brand-pill"><span class="cbm-pill-dot"></span><span class="cbm-pill-logo" style="${b.style || ''}">${b.name}</span><span class="cbm-pill-dot"></span></div>`;
    const row1 = document.createElement('div'); row1.className = 'cbm-brands-row';
    const row2 = document.createElement('div'); row2.className = 'cbm-brands-row';
    const rev = [...brands].reverse();
    row1.innerHTML = [...brands, ...brands, ...brands].map(makePill).join('');
    row2.innerHTML = [...rev, ...rev, ...rev].map(makePill).join('');
    wrap.appendChild(row1); wrap.appendChild(row2);
    brandsInner.appendChild(wrap);

    let paused = false, p1 = 0, p2 = 0, sw1 = 0, sw2 = 0;
    function getSetW(row) {
      const pills = row.querySelectorAll('.cbm-brand-pill');
      let w = 0;
      for (let i = 0; i < brands.length; i++) w += (pills[i] ? pills[i].getBoundingClientRect().width : 0) + 20;
      return w;
    }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      sw1 = getSetW(row1); sw2 = getSetW(row2); p2 = sw2 * 0.33;
      (function animateMarquee() {
        if (!paused) {
          p1 += 0.55; p2 += 0.42;
          if (sw1 > 0 && p1 >= sw1) p1 -= sw1;
          if (sw2 > 0 && p2 >= sw2) p2 -= sw2;
          /* top row moves RIGHT, bottom row moves LEFT */
          row1.style.transform = `translateX(${p1 - sw1}px)`;
          row2.style.transform = `translateX(${-p2}px)`;
        }
        requestAnimationFrame(animateMarquee);
      })();
    }));
    wrap.addEventListener('mouseenter', () => { paused = true; });
    wrap.addEventListener('mouseleave', () => { paused = false; });
    window.addEventListener('resize', () => requestAnimationFrame(() => { sw1 = getSetW(row1); sw2 = getSetW(row2); }));
  }

  /* ========================= */
  /* FOOTER                     */
  /* ========================= */

  function initFooter() {
    const footerCta = document.querySelector('.cbm-footer-cta');
    if (!footerCta) return;

    const glow = document.createElement('div');
    glow.className = 'cbm-footer-glow';
    footerCta.appendChild(glow);
    footerCta.addEventListener('mousemove', e => {
      const r = footerCta.getBoundingClientRect();
      glow.style.left = (e.clientX - r.left) + 'px';
      glow.style.top = (e.clientY - r.top) + 'px';
    });

    const h2 = footerCta.querySelector('h2');
    if (h2) {
      /* Safe: only wrap text nodes, never touch HTML tags like <br> */
      const walker = document.createTreeWalker(h2, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      let node;
      while ((node = walker.nextNode())) textNodes.push(node);
      textNodes.forEach(tn => {
        const frag = document.createDocumentFragment();
        Array.from(tn.textContent).forEach(ch => {
          if (ch.trim() === '') { frag.appendChild(document.createTextNode(ch)); return; }
          const span = document.createElement('span');
          span.className = 'cbm-footer-char';
          span.textContent = ch;
          span.style.cssText = 'display:inline-block;transition:color 0.25s ease,transform 0.25s ease,text-shadow 0.25s ease;';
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
            ch.style.color = ''; ch.style.transform = ''; ch.style.textShadow = '';
          }
        });
      });
      footerCta.addEventListener('mouseleave', () => {
        chars.forEach(ch => { ch.style.color = ''; ch.style.transform = ''; ch.style.textShadow = ''; });
      });
    }

    const btn = footerCta.querySelector('.cbm-footer-btn');
    if (btn) {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.22}px) scale(1.012)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    }

    const map = document.querySelector('.cbm-footer-map');
    if (map) {
      window.addEventListener('scroll', () => {
        const r = map.closest('.cbm-footer-main').getBoundingClientRect();
        const ratio = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        map.style.transform = `scale(1.1) translate3d(${-ratio * 14}px,${ratio * 10}px,0)`;
      }, { passive: true });
    }
  }

  /* ========================= */
  /* SCROLL EVENTS + INIT       */
  /* ========================= */

  window.addEventListener('scroll', () => { updateScrollProgress(); syncHeader(); }, { passive: true });

  function onReady() {
    syncHeader(); updateScrollProgress(); fireHeroReveals();
    initReel(); initBrands(); initFooter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }

})();
