/* ============================================================ */
/*  services-cinematic.js  v3 — CBM Services Page               */
/*  HERO BG: golden particles + signal pulse lines               */
/*  SERVICES BG: energy flow + circuit network + orbital rings   */
/*  Rows: strict L/R alternating storm-in                        */
/*  Amber cursor · scroll bar · glass header · footer            */
/* ============================================================ */

(function () {
  'use strict';

  const lerp  = (a, b, t) => a + (b - a) * t;
  const clamp = (v, mn, mx) => Math.min(Math.max(v, mn), mx);
  const rand  = (a, b) => a + Math.random() * (b - a);
  const PI2   = Math.PI * 2;

  /* ═══════════════════════════════════════════════════════════ */
  /* 0. CSS                                                       */
  /* ═══════════════════════════════════════════════════════════ */
  document.head.insertAdjacentHTML('beforeend', `<style>
    #cbmSvcBar{
      position:fixed;top:0;left:0;z-index:9999;height:3px;width:0%;
      background:linear-gradient(90deg,#b27409,#fce1c8,#f4b536,#b27409);
      background-size:200% 100%;animation:svcBarShim 2.4s linear infinite;
      pointer-events:none;
      box-shadow:0 0 10px rgba(244,181,54,.55),0 0 18px rgba(178,116,9,.35);
    }
    @keyframes svcBarShim{0%{background-position:0 0}100%{background-position:200% 0}}

    #cbmCurSvc{
      position:fixed;top:-20px;left:-20px;width:16px;height:16px;border-radius:50%;
      pointer-events:none;z-index:99998;mix-blend-mode:screen;
      background:radial-gradient(circle at 35% 30%,#fce1c8,#f4b536 55%,#b27409);
      box-shadow:0 0 14px rgba(244,181,54,.7),0 0 24px rgba(178,116,9,.45);
      transform:translate(-50%,-50%);transition:transform .18s ease;
    }
    #cbmCurSvc.big{transform:translate(-50%,-50%) scale(2.4);opacity:.65;}
    #cbmCurTrailSvc{
      position:fixed;top:-20px;left:-20px;width:36px;height:36px;border-radius:50%;
      pointer-events:none;z-index:99997;
      border:1.5px solid rgba(244,181,54,.36);
      transform:translate(-50%,-50%);
    }
    #cbmPtCvs{position:fixed;inset:0;pointer-events:none;z-index:99996;}

    .cbm-services-header.svc-scrolled{
      background:rgba(13,8,2,.94)!important;
      backdrop-filter:blur(24px)!important;
      box-shadow:0 4px 32px rgba(0,0,0,.55),0 1px 0 rgba(244,181,54,.2)!important;
    }

    /* ── Hero canvas layers ── */
    #cbmHeroAtmos,#cbmHeroSignal{
      position:absolute;inset:0;pointer-events:none;
    }
    #cbmHeroAtmos{z-index:2;}
    #cbmHeroSignal{z-index:3;}

    .cbm-svc-scanline{
      position:absolute;inset:0;z-index:4;pointer-events:none;
      background:repeating-linear-gradient(
        0deg,transparent,transparent 2px,rgba(0,0,0,.04) 2px,rgba(0,0,0,.04) 4px);
      animation:svcScanDrift 10s linear infinite;
    }
    @keyframes svcScanDrift{0%{background-position:0 0}100%{background-position:0 -200px}}

    .cbm-kicker-ln{
      display:inline-block;height:2px;width:0;border-radius:999px;
      background:#ffd7a7;vertical-align:middle;margin-right:12px;
      transition:width .9s cubic-bezier(.16,1,.3,1);
    }

    /* ── Row storm-in ── */
    .cbm-growth-system.is-visible .cbm-growth-row{animation:none!important;}

    .cbm-growth-row[data-growth-row]{
      opacity:0;overflow:hidden;perspective:1200px;
    }
    .cbm-growth-row[data-growth-row].from-left{
      transform:translateX(-120px) rotateY(10deg) translateZ(-50px);
    }
    .cbm-growth-row[data-growth-row].from-right{
      transform:translateX(120px) rotateY(-10deg) translateZ(-50px);
    }
    .cbm-growth-row[data-growth-row].landed{
      opacity:1;
      transform:translateX(0) rotateY(0deg) translateZ(0)!important;
      transition:opacity .82s cubic-bezier(.16,1,.3,1),
                 transform .82s cubic-bezier(.16,1,.3,1);
    }

    .cbm-growth-title span{
      display:inline-block;opacity:0;
      transform:scale(3) rotate(-14deg);
      transition:opacity .45s ease,transform .55s cubic-bezier(.34,1.56,.64,1);
    }
    .landed .cbm-growth-title span{
      opacity:1;transform:scale(1) rotate(0deg);transition-delay:.3s;
    }

    .cbm-growth-copy{
      opacity:0;transform:translateY(18px) scale(.97);
      transition:opacity .65s ease,transform .65s cubic-bezier(.16,1,.3,1);
    }
    .landed .cbm-growth-copy{
      opacity:1;transform:translateY(0) scale(1);transition-delay:.46s;
    }

    /* flash sweep element */
    .svc-row-flash{
      position:absolute;top:0;bottom:0;width:100px;pointer-events:none;z-index:10;opacity:0;
      background:linear-gradient(90deg,
        transparent,rgba(244,181,54,.42) 40%,rgba(252,225,200,.28) 50%,
        rgba(244,181,54,.42) 60%,transparent);
    }
    .flash-left  .svc-row-flash{animation:rowFlashL .7s ease forwards;}
    .flash-right .svc-row-flash{animation:rowFlashR .7s ease forwards;}
    @keyframes rowFlashL {0%{left:-100px;opacity:1}100%{left:110%;opacity:0}}
    @keyframes rowFlashR {0%{right:-100px;left:auto;opacity:1}100%{right:110%;left:auto;opacity:0}}

    /* hover */
    .landed:hover{
      background:rgba(255,252,240,.75)!important;
      box-shadow:0 28px 90px rgba(0,0,0,.09),
        0 0 0 1px rgba(178,116,9,.1),
        inset 0 1px 0 rgba(255,255,255,.85)!important;
    }
    .landed:hover .cbm-growth-title span{
      color:#f4b536;
      text-shadow:0 0 24px rgba(244,181,54,.65),0 0 44px rgba(178,116,9,.3);
    }
    .landed:hover .cbm-growth-copy{
      transform:translateY(-3px) translateZ(50px) scale(1.01)!important;
      background:rgba(255,255,255,.82)!important;
      box-shadow:0 18px 55px rgba(0,0,0,.06),inset 0 0 0 1px rgba(255,255,255,.7)!important;
    }

    /* side dots */
    .cbm-svc-dots{
      position:fixed;right:36px;top:50%;transform:translateY(-50%);
      z-index:9990;pointer-events:none;
      display:flex;flex-direction:column;gap:10px;
    }
    .cbm-svc-dot{
      width:6px;height:6px;border-radius:50%;
      background:rgba(178,116,9,.22);
      transition:background .3s,transform .3s,box-shadow .3s;
    }
    .cbm-svc-dot.on{
      background:#f4b536;transform:scale(1.9);
      box-shadow:0 0 10px rgba(244,181,54,.6);
    }
    @media(max-width:768px){.cbm-svc-dots{display:none;}}

    /* growth header */
    .cbm-growth-header{
      opacity:0;transform:translateY(28px);
      transition:opacity .9s ease,transform .9s cubic-bezier(.16,1,.3,1);
    }
    .cbm-growth-header.show{opacity:1;transform:translateY(0);}

    /* services bg canvas */
    #cbmSvcBg{position:absolute;inset:0;z-index:0;pointer-events:none;width:100%;height:100%;}

    /* footer */
    .cbm-footer-glow{
      position:absolute;width:320px;height:320px;border-radius:50%;
      pointer-events:none;transform:translate(-50%,-50%);
      background:radial-gradient(circle,rgba(244,181,54,.13),rgba(178,116,9,.05) 45%,transparent 70%);
      filter:blur(16px);z-index:0;
    }
  </style>`);

  /* ═══════════════════════════════════════════════════════════ */
  /* 1. SCROLL BAR + HEADER                                       */
  /* ═══════════════════════════════════════════════════════════ */
  const bar = document.createElement('div'); bar.id = 'cbmSvcBar'; document.body.appendChild(bar);
  const hdr = document.querySelector('.cbm-services-header');
  function syncUI() {
    const t = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (t > 0 ? (window.scrollY / t) * 100 : 0) + '%';
    if (hdr) hdr.classList.toggle('svc-scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', syncUI, { passive: true });

  /* ═══════════════════════════════════════════════════════════ */
  /* 2. CURSOR + PARTICLE TRAIL                                   */
  /* ═══════════════════════════════════════════════════════════ */
  const cur   = document.createElement('div'); cur.id   = 'cbmCurSvc';
  const trail = document.createElement('div'); trail.id = 'cbmCurTrailSvc';
  const pCvs  = document.createElement('canvas'); pCvs.id = 'cbmPtCvs';
  document.body.append(cur, trail, pCvs);
  const pctx = pCvs.getContext('2d');
  let pW = 0, pH = 0;
  const rP = () => { pW = pCvs.width = window.innerWidth; pH = pCvs.height = window.innerHeight; };
  rP(); window.addEventListener('resize', rP);

  let cmx = -200, cmy = -200, ctx_ = -200, cty_ = -200;
  if (window.matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', e => { cmx = e.clientX; cmy = e.clientY; });
    document.querySelectorAll('a,button,.cbm-growth-row,.cbm-footer-btn').forEach(el => {
      el.addEventListener('mouseenter', () => cur.classList.add('big'));
      el.addEventListener('mouseleave', () => cur.classList.remove('big'));
    });
    (function ac() {
      ctx_ = lerp(ctx_, cmx, .22); cty_ = lerp(cty_, cmy, .22);
      cur.style.left   = cmx + 'px'; cur.style.top   = cmy + 'px';
      trail.style.left = ctx_ + 'px'; trail.style.top = cty_ + 'px';
      requestAnimationFrame(ac);
    })();
  }

  const pts = [];
  class Pt {
    constructor(x,y){
      this.x=x;this.y=y;this.vx=rand(-.9,.9);this.vy=rand(-1,-.2);
      this.life=1;this.decay=rand(.026,.048);this.r=rand(1.2,3);this.warm=Math.random()>.4;
    }
    tick(){this.x+=this.vx;this.y+=this.vy;this.vy+=.016;this.life-=this.decay;this.r*=.97;}
    draw(){
      pctx.save();pctx.globalAlpha=Math.max(0,this.life*.65);
      pctx.beginPath();pctx.arc(this.x,this.y,this.r,0,PI2);
      pctx.fillStyle=this.warm?`rgba(244,181,54,${this.life})`:`rgba(252,225,200,${this.life*.8})`;
      pctx.shadowBlur=10;pctx.shadowColor='rgba(178,116,9,.8)';pctx.fill();pctx.restore();
    }
  }
  let lpx=0,lpy=0;
  document.addEventListener('mousemove',e=>{
    const d=Math.hypot(e.clientX-lpx,e.clientY-lpy);
    if(d>10){for(let i=0;i<Math.min(2,Math.floor(d/10));i++)pts.push(new Pt(e.clientX,e.clientY));lpx=e.clientX;lpy=e.clientY;}
  });
  (function ap(){
    pctx.clearRect(0,0,pW,pH);
    for(let i=pts.length-1;i>=0;i--){pts[i].tick();pts[i].draw();if(pts[i].life<=0)pts.splice(i,1);}
    requestAnimationFrame(ap);
  })();

  /* ═══════════════════════════════════════════════════════════ */
  /* 3. HERO — DUAL CANVAS: particles + signal lines             */
  /* ═══════════════════════════════════════════════════════════ */
  function initHero() {
    const hero = document.querySelector('.cbm-services-hero');
    if (!hero) return;

    /* scanline */
    const sl = document.createElement('div'); sl.className = 'cbm-svc-scanline'; hero.appendChild(sl);

    /* ── Canvas A: golden particle atmosphere ── */
    const ac = document.createElement('canvas'); ac.id = 'cbmHeroAtmos'; hero.appendChild(ac);
    const ax = ac.getContext('2d');
    let aW = 0, aH = 0, aTime = 0;

    /* ── Canvas B: signal / data pulse lines ── */
    const sc = document.createElement('canvas'); sc.id = 'cbmHeroSignal'; hero.appendChild(sc);
    const sx = sc.getContext('2d');

    function resizeHero() {
      const r = hero.getBoundingClientRect();
      aW = ac.width  = sc.width  = r.width  || window.innerWidth;
      aH = ac.height = sc.height = r.height || window.innerHeight;
    }
    resizeHero(); window.addEventListener('resize', resizeHero);

    /* ── Particle pool ── */
    const POOL = 130;
    const pPool = Array.from({ length: POOL }, () => ({
      x:rand(0,1), y:rand(0,1),
      vx:rand(-.00025,.00025), vy:rand(-.0006,-.00005),
      r:rand(.5,2.8), alpha:rand(.1,.52),
      phase:rand(0,PI2), speed:rand(.5,1.8),
      warm:Math.random()>.35, burst:false,
      burstAlpha:0, burstR:0, burstDecay:0
    }));

    function triggerBursts() {
      const cnt = Math.floor(rand(3,9));
      for (let i=0;i<cnt;i++) {
        const p = pPool[Math.floor(Math.random()*POOL)];
        p.burst=true; p.burstAlpha=rand(.65,1); p.burstR=p.r*rand(2.5,5.5); p.burstDecay=rand(.014,.028);
      }
      setTimeout(triggerBursts, rand(700,2200));
    }
    triggerBursts();

    /* ── Signal lines ── */
    /* Each signal: a horizontal pulse line that sweeps across the hero */
    const SIGNALS = [];
    const MAX_SIG = 5;
    function spawnSig() {
      SIGNALS.push({
        y:     rand(.08, .9),
        progress: 0,
        speed: rand(.0005, .0014),
        width: rand(60, 160),
        alpha: rand(.18, .42),
        warm:  Math.random() > .4,
        dir:   Math.random() > .5 ? 1 : -1   /* L→R or R→L */
      });
    }
    for (let i=0;i<MAX_SIG;i++) setTimeout(()=>spawnSig(), i*600);

    /* ── Draw loop — particle canvas ── */
    (function drawA() {
      ax.clearRect(0,0,aW,aH);
      aTime += .007;

      pPool.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if(p.x<0)p.x=1;if(p.x>1)p.x=0;if(p.y<0)p.y=1;if(p.y>1)p.y=0;
        const px=p.x*aW, py=p.y*aH;
        const pulse=.5+Math.sin(aTime*p.speed+p.phase)*.5;
        if (p.burst) {
          const bg=ax.createRadialGradient(px,py,0,px,py,Math.max(p.burstR,1));
          bg.addColorStop(0,`rgba(252,225,200,${p.burstAlpha})`);
          bg.addColorStop(.4,`rgba(244,181,54,${p.burstAlpha*.7})`);
          bg.addColorStop(1,'rgba(178,116,9,0)');
          ax.beginPath();ax.arc(px,py,Math.max(p.burstR,1),0,PI2);
          ax.fillStyle=bg;ax.fill();
          p.burstAlpha-=p.burstDecay;
          if(p.burstAlpha<=0)p.burst=false;
        } else {
          ax.beginPath();ax.arc(px,py,p.r*(.7+pulse*.5),0,PI2);
          ax.fillStyle=p.warm
            ?`rgba(244,181,54,${p.alpha*(.5+pulse*.5)})`
            :`rgba(252,225,200,${p.alpha*(.4+pulse*.45)})`;
          ax.shadowBlur=8+pulse*10;
          ax.shadowColor=p.warm?'rgba(244,181,54,.5)':'rgba(252,225,200,.32)';
          ax.fill();ax.shadowBlur=0;
        }
      });

      /* slow lens-streak every ~5s */
      const sp=(aTime*.038)%1;
      if(sp<.16){
        const prog=sp/.16;
        const sy=aH*(.2+Math.sin(aTime*.28)*.22);
        const g=ax.createLinearGradient(0,sy,aW,sy);
        g.addColorStop(0,'rgba(244,181,54,0)');
        g.addColorStop(clamp(prog-.12,0,1),'rgba(244,181,54,0)');
        g.addColorStop(prog,`rgba(252,225,200,${.1*Math.sin(prog*Math.PI)})`);
        g.addColorStop(clamp(prog+.12,0,1),'rgba(244,181,54,0)');
        g.addColorStop(1,'rgba(244,181,54,0)');
        ax.fillStyle=g;ax.fillRect(0,sy-1,aW,2);
      }
      requestAnimationFrame(drawA);
    })();

    /* ── Draw loop — signal canvas ── */
    (function drawS() {
      sx.clearRect(0,0,aW,aH);

      for (let i=SIGNALS.length-1;i>=0;i--) {
        const sig=SIGNALS[i];
        sig.progress += sig.speed;

        /* position */
        const cx = sig.dir===1
          ? sig.progress*aW
          : aW - sig.progress*aW;
        const cy = sig.y*aH;

        /* draw glowing line streak */
        const grd=sx.createLinearGradient(cx-sig.width,cy,cx+20,cy);
        if (sig.dir===1) {
          grd.addColorStop(0,'rgba(244,181,54,0)');
          grd.addColorStop(.5,sig.warm?`rgba(252,225,200,${sig.alpha})`:`rgba(244,181,54,${sig.alpha})`);
          grd.addColorStop(1,`rgba(178,116,9,${sig.alpha*.6})`);
        } else {
          grd.addColorStop(0,`rgba(178,116,9,${sig.alpha*.6})`);
          grd.addColorStop(.5,sig.warm?`rgba(252,225,200,${sig.alpha})`:`rgba(244,181,54,${sig.alpha})`);
          grd.addColorStop(1,'rgba(244,181,54,0)');
        }
        sx.beginPath();sx.moveTo(cx-sig.width,cy);sx.lineTo(cx+20,cy);
        sx.strokeStyle=grd;sx.lineWidth=1.5;
        sx.shadowBlur=12;sx.shadowColor=`rgba(244,181,54,${sig.alpha*.8})`;
        sx.stroke();sx.shadowBlur=0;

        /* leading dot */
        sx.beginPath();sx.arc(cx,cy,2.5,0,PI2);
        sx.fillStyle=`rgba(252,225,200,${sig.alpha*1.4})`;
        sx.shadowBlur=16;sx.shadowColor='rgba(244,181,54,.7)';
        sx.fill();sx.shadowBlur=0;

        /* done? respawn */
        if(sig.progress>1.15){
          SIGNALS.splice(i,1);
          setTimeout(spawnSig, rand(300,1200));
        }
      }
      requestAnimationFrame(drawS);
    })();

    /* kicker line */
    const kicker=document.querySelector('.cbm-kicker');
    if(kicker&&!kicker.querySelector('.cbm-kicker-ln')){
      const txt=kicker.textContent.trim();
      kicker.innerHTML=`<span class="cbm-kicker-ln"></span>${txt}`;
      setTimeout(()=>{const l=kicker.querySelector('.cbm-kicker-ln');if(l)l.style.width='34px';},300);
    }
  }

  /* ═══════════════════════════════════════════════════════════ */
  /* 4. SERVICE ROWS — strict L/R alternating                    */
  /* ═══════════════════════════════════════════════════════════ */
  function initRows() {
    const rows=document.querySelectorAll('.cbm-growth-row[data-growth-row]');
    if(!rows.length)return;

    rows.forEach((row,i)=>{
      row.classList.add(i%2===0?'from-left':'from-right');
      const fl=document.createElement('span');fl.className='svc-row-flash';
      row.style.position='relative';row.appendChild(fl);
    });

    /* side dots */
    const dw=document.createElement('div');dw.className='cbm-svc-dots';
    rows.forEach(()=>{const d=document.createElement('div');d.className='cbm-svc-dot';dw.appendChild(d);});
    document.body.appendChild(dw);
    const dots=dw.querySelectorAll('.cbm-svc-dot');

    /* 3D tilt */
    rows.forEach(row=>{
      let rf=null,hx=0,hy=0,tx=0,ty=0,hov=false;
      const M=7;
      function tl(){
        hx=lerp(hx,tx,.08);hy=lerp(hy,ty,.08);
        if(row.classList.contains('landed'))
          row.style.transform=hov
            ?`perspective(1200px) rotateX(${hx}deg) rotateY(${hy}deg) translateZ(8px)`
            :`perspective(1200px) rotateX(${hx*.25}deg) rotateY(${hy*.25}deg)`;
        if(hov||Math.abs(hx)>.05||Math.abs(hy)>.05)rf=requestAnimationFrame(tl);else rf=null;
      }
      row.addEventListener('mouseenter',()=>{hov=true;if(!rf)rf=requestAnimationFrame(tl);});
      row.addEventListener('mousemove',e=>{
        const r=row.getBoundingClientRect();
        ty=clamp(((e.clientX-r.left-r.width/2)/(r.width/2))*M,-M,M);
        tx=clamp(-((e.clientY-r.top-r.height/2)/(r.height/2))*M*.6,-M,M);
      });
      row.addEventListener('mouseleave',()=>{hov=false;tx=0;ty=0;if(!rf)rf=requestAnimationFrame(tl);});
    });

    /* observer */
    const obs=new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(!e.isIntersecting)return;
        const row=e.target;
        const idx=Array.from(rows).indexOf(row);
        const fromLeft=idx%2===0;
        setTimeout(()=>{
          row.classList.add('landed');
          setTimeout(()=>{
            row.classList.add(fromLeft?'flash-left':'flash-right');
            setTimeout(()=>row.classList.remove('flash-left','flash-right'),750);
          },260);
          dots.forEach((d,j)=>d.classList.toggle('on',j===idx));
        },idx*85);
        obs.unobserve(row);
      });
    },{threshold:.18,rootMargin:'0px 0px -55px 0px'});
    rows.forEach(r=>obs.observe(r));

    window.addEventListener('scroll',()=>{
      rows.forEach((row,i)=>{
        const r=row.getBoundingClientRect();
        if(r.top<window.innerHeight*.6&&r.bottom>window.innerHeight*.25)
          dots.forEach((d,j)=>d.classList.toggle('on',j===i));
      });
    },{passive:true});

    const gh=document.querySelector('.cbm-growth-header');
    if(gh){
      const go=new IntersectionObserver(en=>{en.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');go.unobserve(e.target);}});},{threshold:.15});
      go.observe(gh);
    }
  }

  /* ═══════════════════════════════════════════════════════════ */
  /* 5. SERVICES SECTION — TRIPLE-LAYER BACKGROUND CANVAS        */
  /*                                                              */
  /*  Layer A: Energy delivery — glowing orbs travel L→R         */
  /*           CBM (left halo) → Client (right halo)             */
  /*  Layer B: Circuit/network — nodes connected by live lines,  */
  /*           signals travel the edges like electricity         */
  /*  Layer C: Orbital rings — 3 concentric rings rotating at    */
  /*           different speeds around the section's centre       */
  /*           Warm amber, very faint, breathe in/out             */
  /* ═══════════════════════════════════════════════════════════ */
  function initSvcBg() {
    const section=document.querySelector('.cbm-growth-system');
    if(!section)return;
    section.style.position='relative';
    const ec=document.createElement('canvas');ec.id='cbmSvcBg';
    section.insertBefore(ec,section.firstChild);
    const ctx=ec.getContext('2d');
    let eW=0,eH=0,eTime=0;

    function resizeE(){
      const r=section.getBoundingClientRect();
      eW=ec.width=r.width||window.innerWidth;
      eH=ec.height=r.height||800;
    }
    resizeE();window.addEventListener('resize',resizeE);

    /* ══ LAYER B — Circuit network nodes ══ */
    const NC=window.innerWidth<700?16:32;
    const nodes=Array.from({length:NC},()=>({
      x:rand(.04,.96),y:rand(.04,.96),
      vx:rand(-.00012,.00012),vy:rand(-.00009,.00009),
      r:rand(2,4.5),phase:rand(0,PI2),speed:rand(.4,1.2),
    }));

    /* edge signals: a tiny bright dot travels along a node-node edge */
    const EDGE_SIGS=[];
    function spawnEdgeSig(){
      /* pick two nearby nodes */
      for(let attempts=0;attempts<12;attempts++){
        const ai=Math.floor(Math.random()*NC);
        const bi=Math.floor(Math.random()*NC);
        if(ai===bi)continue;
        const a=nodes[ai],b=nodes[bi];
        const d=Math.hypot((a.x-b.x)*eW,(a.y-b.y)*eH);
        if(d<(eW<600?140:200)){
          EDGE_SIGS.push({ai,bi,progress:0,speed:rand(.004,.01),size:rand(1.5,3)});
          break;
        }
      }
    }
    for(let i=0;i<6;i++)setTimeout(()=>spawnEdgeSig(),i*350);

    /* ══ LAYER A — Energy delivery packets ══ */
    const PKTS=[];
    const MAX_PKTS=window.innerWidth<700?4:8;
    function spawnPkt(){
      PKTS.push({
        progress:0,laneY:rand(.08,.9),
        amplitude:rand(-.13,.13),speed:rand(.0008,.0016),
        size:rand(3.5,7),tail:Math.floor(rand(10,26)),
        tailPts:[],warm:Math.random()>.35
      });
    }
    for(let i=0;i<MAX_PKTS;i++)setTimeout(()=>spawnPkt(),i*380);

    function pktPos(p,t){
      const x=t*eW;
      const env=Math.sin(t*Math.PI);
      const y=(p.laneY+p.amplitude*env*Math.sin(t*Math.PI*2.8))*eH;
      return{x,y};
    }

    /* ══ LAYER C — Orbital rings ══ */
    /* 3 rings, slow rotation, centred in section, very faint */
    const RINGS=[
      {r:.22,speed:.0004,phase:0,       alpha:.055,lw:1.2},
      {r:.34,speed:.00025,phase:Math.PI/3,alpha:.04, lw:.8},
      {r:.46,speed:.00015,phase:Math.PI/1.5,alpha:.03,lw:.6},
    ];
    /* dots orbit each ring */
    const ORBIT_DOTS=RINGS.map((ring,ri)=>
      Array.from({length:ri===0?3:ri===1?2:1},(_,i)=>({
        ringIdx:ri,
        offsetAngle:(PI2/( ri===0?3:ri===1?2:1))*i,
        r:ri===0?3.5:ri===1?2.5:1.8,
        alpha:ring.alpha*5,
      }))
    ).flat();

    /* ══ MAIN DRAW ══ */
    (function draw(){
      ctx.clearRect(0,0,eW,eH);
      eTime+=.006;

      const cx=eW/2, cy=eH/2;
      const minDim=Math.min(eW,eH);

      /* ── LAYER C: orbital rings (drawn first, behind everything) ── */
      RINGS.forEach((ring,ri)=>{
        ring.phase+=ring.speed;
        const rPx=ring.r*minDim;
        const pulse=.5+Math.sin(eTime*.8+ri*1.2)*.5;

        /* ring itself */
        ctx.beginPath();ctx.arc(cx,cy,rPx,0,PI2);
        ctx.strokeStyle=`rgba(178,116,9,${ring.alpha*(0.6+pulse*.4)})`;
        ctx.lineWidth=ring.lw;ctx.stroke();

        /* dashes on ring — creates "orbit track" feel */
        ctx.save();ctx.translate(cx,cy);ctx.rotate(ring.phase);
        ctx.beginPath();ctx.arc(0,0,rPx,0,PI2);
        ctx.setLineDash([6,rPx*.18]);ctx.lineDashOffset=0;
        ctx.strokeStyle=`rgba(244,181,54,${ring.alpha*.7*(0.5+pulse*.5)})`;
        ctx.lineWidth=ring.lw*.7;ctx.stroke();
        ctx.setLineDash([]);ctx.restore();
      });

      /* orbit dots */
      ORBIT_DOTS.forEach(od=>{
        const ring=RINGS[od.ringIdx];
        const angle=ring.phase+od.offsetAngle;
        const rPx=ring.r*minDim;
        const dx=cx+Math.cos(angle)*rPx;
        const dy=cy+Math.sin(angle)*rPx;
        const pulse=.5+Math.sin(eTime*1.4+od.offsetAngle)*.5;
        const g=ctx.createRadialGradient(dx,dy,0,dx,dy,od.r*2.5);
        g.addColorStop(0,`rgba(252,225,200,${od.alpha})`);
        g.addColorStop(.5,`rgba(244,181,54,${od.alpha*.7})`);
        g.addColorStop(1,'rgba(178,116,9,0)');
        ctx.beginPath();ctx.arc(dx,dy,od.r*(0.7+pulse*.5),0,PI2);
        ctx.fillStyle=g;
        ctx.shadowBlur=8+pulse*6;ctx.shadowColor='rgba(244,181,54,.4)';
        ctx.fill();ctx.shadowBlur=0;
      });

      /* ── LAYER B: circuit network ── */
      nodes.forEach(n=>{
        n.x+=n.vx;n.y+=n.vy;
        if(n.x<0)n.x=1;if(n.x>1)n.x=0;if(n.y<0)n.y=1;if(n.y>1)n.y=0;
      });
      const MAXD=eW<600?130:200;
      for(let i=0;i<NC;i++){
        for(let j=i+1;j<NC;j++){
          const a=nodes[i],b=nodes[j];
          const d=Math.hypot((a.x-b.x)*eW,(a.y-b.y)*eH);
          if(d<MAXD){
            const op=(1-d/MAXD)*.055;
            ctx.beginPath();ctx.moveTo(a.x*eW,a.y*eH);ctx.lineTo(b.x*eW,b.y*eH);
            ctx.strokeStyle=`rgba(178,116,9,${op})`;ctx.lineWidth=.5;ctx.stroke();
          }
        }
      }
      nodes.forEach((n,i)=>{
        const pulse=.5+Math.sin(eTime*n.speed+n.phase)*.5;
        ctx.beginPath();ctx.arc(n.x*eW,n.y*eH,n.r*(.6+pulse*.45),0,PI2);
        ctx.fillStyle=`rgba(178,116,9,${.04+pulse*.055})`;ctx.fill();
      });

      /* edge signals */
      for(let i=EDGE_SIGS.length-1;i>=0;i--){
        const es=EDGE_SIGS[i];
        es.progress+=es.speed;
        const a=nodes[es.ai],b=nodes[es.bi];
        const px=(a.x+(b.x-a.x)*es.progress)*eW;
        const py=(a.y+(b.y-a.y)*es.progress)*eH;
        ctx.beginPath();ctx.arc(px,py,es.size,0,PI2);
        const g2=ctx.createRadialGradient(px,py,0,px,py,es.size*2.5);
        g2.addColorStop(0,'rgba(252,225,200,.9)');
        g2.addColorStop(.5,'rgba(244,181,54,.6)');
        g2.addColorStop(1,'rgba(178,116,9,0)');
        ctx.fillStyle=g2;
        ctx.shadowBlur=12;ctx.shadowColor='rgba(244,181,54,.5)';
        ctx.fill();ctx.shadowBlur=0;
        if(es.progress>=1){EDGE_SIGS.splice(i,1);setTimeout(spawnEdgeSig,rand(200,800));}
      }

      /* ── LAYER A: energy delivery (top layer, most visible) ── */
      /* Source halo — left */
      const srcP=.5+Math.sin(eTime*1.8)*.5;
      const sg=ctx.createRadialGradient(eW*.02,eH*.5,0,eW*.02,eH*.5,eH*.42);
      sg.addColorStop(0,`rgba(178,116,9,${.1+srcP*.08})`);
      sg.addColorStop(.5,`rgba(244,181,54,${.04+srcP*.03})`);
      sg.addColorStop(1,'rgba(244,181,54,0)');
      ctx.fillStyle=sg;ctx.fillRect(0,0,eW*.5,eH);

      /* Receiving halo — right */
      const dstP=.5+Math.sin(eTime*1.4+1.3)*.5;
      const dg=ctx.createRadialGradient(eW*.98,eH*.5,0,eW*.98,eH*.5,eH*.38);
      dg.addColorStop(0,`rgba(178,116,9,${.06+dstP*.045})`);
      dg.addColorStop(.5,`rgba(244,181,54,${.025+dstP*.02})`);
      dg.addColorStop(1,'rgba(244,181,54,0)');
      ctx.fillStyle=dg;ctx.fillRect(eW*.5,0,eW*.5,eH);

      /* drifting lane guides */
      [.18,.36,.56,.74].forEach((ly,li)=>{
        const off=(eTime*16*(li%2===0?1:-1))%28;
        ctx.beginPath();ctx.setLineDash([7,21]);ctx.lineDashOffset=off;
        ctx.moveTo(0,ly*eH);ctx.lineTo(eW,ly*eH);
        ctx.strokeStyle=`rgba(178,116,9,${.038+Math.sin(eTime+li)*.014})`;
        ctx.lineWidth=.55;ctx.stroke();ctx.setLineDash([]);
      });

      /* packets */
      for(let pi=PKTS.length-1;pi>=0;pi--){
        const pk=PKTS[pi];
        pk.progress+=pk.speed;
        const pos=pktPos(pk,pk.progress);
        pk.tailPts.unshift({x:pos.x,y:pos.y});
        if(pk.tailPts.length>pk.tail)pk.tailPts.pop();

        pk.tailPts.forEach((tp,ti)=>{
          const tf=1-ti/pk.tail;
          const tr=pk.size*tf*.5;if(tr<.2)return;
          ctx.beginPath();ctx.arc(tp.x,tp.y,tr,0,PI2);
          ctx.fillStyle=pk.warm?`rgba(244,181,54,${tf*.3})`:`rgba(252,225,200,${tf*.24})`;
          ctx.fill();
        });

        if(pos.x>=0&&pos.x<=eW){
          const pg=ctx.createRadialGradient(pos.x,pos.y,0,pos.x,pos.y,pk.size*2.4);
          if(pk.warm){pg.addColorStop(0,'rgba(252,225,200,.88)');pg.addColorStop(.35,'rgba(244,181,54,.75)');pg.addColorStop(.75,'rgba(178,116,9,.32)');pg.addColorStop(1,'rgba(178,116,9,0)');}
          else{pg.addColorStop(0,'rgba(255,238,210,.82)');pg.addColorStop(.4,'rgba(244,181,54,.58)');pg.addColorStop(1,'rgba(244,181,54,0)');}
          ctx.beginPath();ctx.arc(pos.x,pos.y,pk.size*2.4,0,PI2);
          ctx.fillStyle=pg;ctx.shadowBlur=16;ctx.shadowColor='rgba(244,181,54,.48)';ctx.fill();ctx.shadowBlur=0;
        }
        if(pk.progress>=1.05){PKTS.splice(pi,1);setTimeout(spawnPkt,rand(180,800));}
      }

      requestAnimationFrame(draw);
    })();
  }

  /* ═══════════════════════════════════════════════════════════ */
  /* 6. FOOTER                                                    */
  /* ═══════════════════════════════════════════════════════════ */
  function initFooter(){
    const fc=document.querySelector('.cbm-footer-cta');if(!fc)return;
    const glow=document.createElement('div');glow.className='cbm-footer-glow';
    fc.style.position='relative';fc.appendChild(glow);
    fc.addEventListener('mousemove',e=>{const r=fc.getBoundingClientRect();glow.style.left=(e.clientX-r.left)+'px';glow.style.top=(e.clientY-r.top)+'px';});

    const h2=fc.querySelector('h2');
    if(h2){
      const wk=document.createTreeWalker(h2,NodeFilter.SHOW_TEXT);
      const tn=[];let n;while((n=wk.nextNode()))tn.push(n);
      tn.forEach(t=>{
        const f=document.createDocumentFragment();
        Array.from(t.textContent).forEach(ch=>{
          if(!ch.trim()){f.appendChild(document.createTextNode(ch));return;}
          const sp=document.createElement('span');sp.className='cbm-footer-char';sp.textContent=ch;
          sp.style.cssText='display:inline-block;transition:color .22s ease,transform .22s ease,text-shadow .22s ease;';
          f.appendChild(sp);
        });
        t.parentNode.replaceChild(f,t);
      });
      const chars=h2.querySelectorAll('.cbm-footer-char');
      fc.addEventListener('mousemove',e=>{
        chars.forEach(ch=>{
          const cr=ch.getBoundingClientRect();
          const dist=Math.abs(e.clientX-(cr.left+cr.width/2));
          if(dist<90){const ii=1-dist/90;ch.style.color=`rgba(244,181,54,${.6+ii*.4})`;ch.style.transform=`translateY(${-ii*5}px)`;ch.style.textShadow=`0 0 ${20*ii}px rgba(178,116,9,.8)`;}
          else{ch.style.color='';ch.style.transform='';ch.style.textShadow='';}
        });
      });
      fc.addEventListener('mouseleave',()=>{chars.forEach(ch=>{ch.style.color='';ch.style.transform='';ch.style.textShadow='';});});
    }

    const btn=fc.querySelector('.cbm-footer-btn');
    if(btn){
      btn.addEventListener('mousemove',e=>{const r=btn.getBoundingClientRect();btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.22}px) scale(1.012)`;});
      btn.addEventListener('mouseleave',()=>{btn.style.transform='';});
    }

    const map=document.querySelector('.cbm-footer-map');
    if(map){
      window.addEventListener('scroll',()=>{
        const r=map.closest('.cbm-footer-main').getBoundingClientRect();
        const ratio=(r.top+r.height/2-window.innerHeight/2)/window.innerHeight;
        map.style.transform=`scale(1.1) translate3d(${-ratio*14}px,${ratio*10}px,0)`;
      },{passive:true});
    }
  }

  /* ═══════════════════════════════════════════════════════════ */
  /* BOOT                                                         */
  /* ═══════════════════════════════════════════════════════════ */
  function boot(){
    syncUI();
    initHero();
    initRows();
    initSvcBg();
    initFooter();
  }
  document.readyState==='loading'
    ?document.addEventListener('DOMContentLoaded',boot)
    :boot();

})();
