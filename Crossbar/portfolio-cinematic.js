/* ============================================================
   portfolio-cinematic.js — CrossBorder Marketing
   v2: zip reveal · bigger card · premium IG link · all prior FX
   ============================================================ */

(function () {
  "use strict";

  /* ─────────────────────────────────────────
     0.  INJECT ALL KEYFRAMES + STYLES UPFRONT
  ───────────────────────────────────────── */
  document.head.insertAdjacentHTML("beforeend", `<style id="cbm-cinematic-styles">

    /* Progress bar shimmer */
    @keyframes cbmProgressShimmer {
      0%   { background-position: 0% 0%; }
      100% { background-position: 200% 0%; }
    }

    /* Ken Burns on featured image */
    @keyframes cbmKenBurns {
      0%   { transform: scale(1.07) translate(0,0); }
      33%  { transform: scale(1.14) translate(-1.2%,-.6%); }
      66%  { transform: scale(1.10) translate(.9%,.5%); }
      100% { transform: scale(1.07) translate(0,0); }
    }
    #cbmFeaturedImage { animation: cbmKenBurns 13s ease-in-out infinite; }

    /* Scanline sweep */
    @keyframes cbmScanSweep {
      0%   { top: -8px; opacity: .8; }
      100% { top: 108%; opacity: 0; }
    }
    .cbm-scanline-sweep {
      position: absolute; left: 0; right: 0; height: 7px; z-index: 10;
      background: linear-gradient(180deg,rgba(244,181,54,.28),rgba(94,220,255,.18),transparent);
      pointer-events: none; top: -8px;
      animation: cbmScanSweep 2.2s cubic-bezier(.4,0,.6,1) forwards;
    }

    /* ── ZIP EFFECT ── */
    /* The project body uses two halves clipped by a zipper pull */
    @keyframes cbmZipPull {
      0%   { top: 0%; }
      100% { top: 100%; }
    }
    .cbm-zip-body {
      position: relative;
      overflow: hidden;
      max-height: 0;
      transition: max-height .55s cubic-bezier(.16,1,.3,1);
    }
    .cbm-project-item.is-open .cbm-zip-body {
      max-height: 160px;
    }
    /* Zipper track line */
    .cbm-zip-track {
      position: absolute;
      left: 50%; top: 0;
      width: 1px; height: 100%;
      background: linear-gradient(180deg, rgba(184,121,9,.7), rgba(94,220,255,.4), transparent);
      transform: translateX(-50%);
      opacity: 0;
      transition: opacity .2s ease;
      pointer-events: none;
      z-index: 4;
    }
    .cbm-project-item.is-open .cbm-zip-track { opacity: 1; }

    /* Zipper pull dot that travels down */
    .cbm-zip-pull {
      position: absolute;
      left: 50%; top: 0%;
      width: 10px; height: 10px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #ffe090, #f4b536 55%, #b27409);
      box-shadow: 0 0 12px rgba(244,181,54,.8), 0 0 20px rgba(244,181,54,.4);
      transform: translate(-50%,-50%);
      pointer-events: none;
      z-index: 5;
      opacity: 0;
      transition: opacity .15s ease;
    }
    .cbm-project-item.is-open .cbm-zip-pull {
      opacity: 1;
      animation: cbmZipPull .55s cubic-bezier(.16,1,.3,1) forwards;
    }

    /* Content inside zip body — bold on open */
    .cbm-zip-inner {
      padding: 14px 0 18px 30px;
      opacity: 0;
      transform: scaleY(.7);
      transform-origin: top center;
      transition: opacity .3s ease .2s, transform .35s cubic-bezier(.16,1,.3,1) .15s;
    }
    .cbm-project-item.is-open .cbm-zip-inner {
      opacity: 1;
      transform: scaleY(1);
    }

    /* Heading bold-pulse on hover */
    .cbm-project-item.is-active .cbm-project-heading h3,
    .cbm-project-item.is-open   .cbm-project-heading h3 {
      letter-spacing: -0.05em;
      text-shadow: 0 0 22px rgba(244,181,54,.18);
    }

    /* Premium IG link */
    .cbm-view-campaign {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      margin-top: 10px;
      color: #b87909;
      font-size: 13px;
      font-weight: 750;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      text-decoration: none;
      opacity: .85;
      transition: opacity .25s ease, letter-spacing .25s ease, color .25s ease;
      position: relative;
    }
    .cbm-view-campaign::after {
      content: '';
      position: absolute;
      left: 0; bottom: -3px;
      width: 0; height: 1px;
      background: linear-gradient(90deg, #f4b536, rgba(94,220,255,.7));
      transition: width .35s cubic-bezier(.16,1,.3,1);
    }
    .cbm-view-campaign:hover {
      opacity: 1;
      letter-spacing: 0.18em;
      color: #f4b536;
    }
    .cbm-view-campaign:hover::after { width: 100%; }
    .cbm-view-campaign .cbm-vc-arrow {
      display: inline-block;
      transition: transform .25s ease;
    }
    .cbm-view-campaign:hover .cbm-vc-arrow { transform: translate(3px,-3px); }

    /* ── BIGGER BROWSER CARD ── */
    .cbm-browser-card {
      width: min(100%, 860px) !important;
      height: auto !important;
      min-height: unset !important;
    }
    .cbm-browser-screen {
      height: 560px !important;
    }
    .cbm-showcase-stage {
      min-height: unset !important;
    }
    .cbm-work-inner {
      grid-template-columns: 1.12fr 0.88fr !important;
      gap: 52px !important;
      align-items: start !important;
    }
    @media (max-width: 1100px) {
      .cbm-browser-card { width: 100% !important; }
      .cbm-browser-screen { height: 420px !important; }
      .cbm-work-inner { grid-template-columns: 1fr !important; }
    }
    @media (max-width: 640px) {
      .cbm-browser-screen { height: 280px !important; }
    }

    /* ── PROOF SECTION ── */
    @keyframes cbmCurtainDrop {
      0%   { clip-path: inset(0 0 100% 0); transform: translateY(-18px); opacity: 0; }
      100% { clip-path: inset(0 0 0% 0);   transform: translateY(0);     opacity: 1; }
    }
    @keyframes cbmCurtainRise {
      0%   { clip-path: inset(0 0 0% 0);   opacity: 1; }
      100% { clip-path: inset(0 0 100% 0); opacity: 0; }
    }
    .cbm-proof-inner h2 {
      clip-path: inset(0 0 100% 0); opacity: 0;
    }
    .cbm-proof-inner h2.curtain-in  { animation: cbmCurtainDrop .85s cubic-bezier(.16,1,.3,1) forwards; }
    .cbm-proof-inner h2.curtain-out { animation: cbmCurtainRise  .6s cubic-bezier(.7,0,1,1) forwards; }

    /* ── PILL BREATHING ── */
    @keyframes cbmPillBreathe {
      0%,100% { box-shadow: 0 0 0 0 rgba(184,121,9,.2), 0 4px 18px rgba(0,0,0,.06); transform: scale(1); }
      50%      { box-shadow: 0 0 28px 6px rgba(184,121,9,.22), 0 8px 32px rgba(0,0,0,.1); transform: scale(1.025); }
    }
    @keyframes cbmDotOrbit {
      0%   { transform: rotate(0deg)   translateX(18px) rotate(0deg); }
      100% { transform: rotate(360deg) translateX(18px) rotate(-360deg); }
    }
    .cbm-proof-pill.is-breathing { animation: cbmPillBreathe 2.4s ease-in-out infinite; }
    .cbm-proof-pill.is-breathing .cbm-orbit-wrapper {
      animation: cbmDotOrbit 1.6s linear infinite;
    }

    /* ── CHAR SHIMMER ── */
    @keyframes cbmCharGold {
      0%,100% { color: inherit; text-shadow: none; }
      50% { color: #f4b536; text-shadow: 0 0 14px rgba(244,181,54,.7), 0 0 24px rgba(244,181,54,.35); }
    }
    .cbm-char-shimmer { display: inline-block; cursor: default; }
    .cbm-char-shimmer:hover { animation: cbmCharGold .5s ease forwards; }

  </style>`);

  /* ─────────────────────────────────────────
     1.  CUSTOM AMBER CURSOR + PARTICLE TRAIL
  ───────────────────────────────────────── */
  const cursorDot  = document.createElement("div");
  const cursorRing = document.createElement("div");
  cursorDot.id  = "cbmCursorDot";
  cursorRing.id = "cbmCursorRing";
  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorRing);

  Object.assign(cursorDot.style, {
    position:"fixed",top:0,left:0,width:"8px",height:"8px",
    borderRadius:"50%",background:"#f4b536",
    boxShadow:"0 0 12px rgba(244,181,54,.9),0 0 20px rgba(244,181,54,.45)",
    pointerEvents:"none",zIndex:99999,
    transform:"translate(-50%,-50%)",transition:"transform .1s ease",
  });
  Object.assign(cursorRing.style, {
    position:"fixed",top:0,left:0,width:"36px",height:"36px",
    borderRadius:"50%",border:"1.5px solid rgba(244,181,54,.55)",
    pointerEvents:"none",zIndex:99998,
    transform:"translate(-50%,-50%)",
    transition:"width .3s ease,height .3s ease,border-color .3s ease",
  });

  let mx=-200,my=-200,rx=-200,ry=-200;
  document.addEventListener("mousemove",(e)=>{ mx=e.clientX; my=e.clientY; });

  (function animCursor(){
    rx+=(mx-rx)*.14; ry+=(my-ry)*.14;
    cursorDot.style.left=mx+"px"; cursorDot.style.top=my+"px";
    cursorRing.style.left=rx+"px"; cursorRing.style.top=ry+"px";
    requestAnimationFrame(animCursor);
  })();

  const PARTICLE_COUNT=12; const particles=[];
  for(let i=0;i<PARTICLE_COUNT;i++){
    const p=document.createElement("div");
    Object.assign(p.style,{
      position:"fixed",width:"4px",height:"4px",borderRadius:"50%",
      background:`rgba(244,181,54,${0.55-i*.04})`,
      pointerEvents:"none",zIndex:99990,transform:"translate(-50%,-50%)",
    });
    document.body.appendChild(p);
    particles.push({el:p,x:-200,y:-200});
  }
  (function animP(){
    let px=mx,py=my;
    particles.forEach((p)=>{ p.x+=(px-p.x)*.28; p.y+=(py-p.y)*.28;
      p.el.style.left=p.x+"px"; p.el.style.top=p.y+"px"; px=p.x; py=p.y; });
    requestAnimationFrame(animP);
  })();

  document.querySelectorAll("a,button,[data-project],.cbm-project-item,.cbm-proof-pill").forEach((el)=>{
    el.addEventListener("mouseenter",()=>{
      cursorRing.style.width="58px"; cursorRing.style.height="58px";
      cursorRing.style.borderColor="rgba(244,181,54,.85)";
    });
    el.addEventListener("mouseleave",()=>{
      cursorRing.style.width="36px"; cursorRing.style.height="36px";
      cursorRing.style.borderColor="rgba(244,181,54,.55)";
    });
  });

  /* ─────────────────────────────────────────
     2.  GOLD SCROLL PROGRESS BAR
  ───────────────────────────────────────── */
  const progressBar=document.createElement("div");
  progressBar.id="cbmScrollProgress";
  Object.assign(progressBar.style,{
    position:"fixed",top:0,left:0,height:"3px",width:"0%",
    background:"linear-gradient(90deg,#b27409,#f4b536,#fce1c8,#f4b536)",
    backgroundSize:"200% 100%",
    boxShadow:"0 0 10px rgba(244,181,54,.6),0 0 20px rgba(244,181,54,.3)",
    zIndex:999999,pointerEvents:"none",
    animation:"cbmProgressShimmer 2.4s linear infinite",
  });
  document.body.appendChild(progressBar);
  window.addEventListener("scroll",()=>{
    const h=document.documentElement;
    progressBar.style.width=((h.scrollTop/(h.scrollHeight-h.clientHeight))*100)+"%";
  },{passive:true});

  /* ─────────────────────────────────────────
     3.  STICKY GLASS HEADER
  ───────────────────────────────────────── */
  const header=document.querySelector(".cbm-portfolio-header");
  if(header){
    header.style.cssText+=`
      position:sticky;top:0;z-index:200;
      transition:background .4s ease,backdrop-filter .4s ease,box-shadow .4s ease,padding .4s ease;
    `;
    const onScroll=()=>{
      if(window.scrollY>60){
        header.style.background="rgba(11,10,8,.82)";
        header.style.backdropFilter="blur(22px) saturate(1.4)";
        header.style.webkitBackdropFilter="blur(22px) saturate(1.4)";
        header.style.boxShadow="0 2px 32px rgba(0,0,0,.55),0 1px 0 rgba(244,181,54,.1)";
        header.style.padding="18px 7.2%";
      } else {
        header.style.background="#111111";
        header.style.backdropFilter="none";
        header.style.webkitBackdropFilter="none";
        header.style.boxShadow="none";
        header.style.padding="";
      }
    };
    window.addEventListener("scroll",onScroll,{passive:true});
    onScroll();
  }

  /* ─────────────────────────────────────────
     4.  WORK SECTION FLY-IN
  ───────────────────────────────────────── */
  const workIntro=document.querySelector(".cbm-work-intro");
  if(workIntro){
    workIntro.style.opacity="0";
    workIntro.style.transform="translateY(40px)";
    workIntro.style.transition="opacity .9s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1)";
    setTimeout(()=>{ workIntro.style.opacity="1"; workIntro.style.transform="translateY(0)"; },220);
  }
  const browserCard=document.getElementById("cbmFeaturedFrame");
  if(browserCard){
    browserCard.style.opacity="0";
    browserCard.style.transform="translateY(60px) scale(.96)";
    browserCard.style.transition="opacity 1.1s cubic-bezier(.16,1,.3,1),transform 1.1s cubic-bezier(.16,1,.3,1)";
    setTimeout(()=>{ browserCard.style.opacity="1"; browserCard.style.transform="translateY(0) scale(1)"; },480);
  }

  /* ─────────────────────────────────────────
     5.  PROJECT ITEMS — STAGGER FLY-IN + ZIP EFFECT
  ───────────────────────────────────────── */
  const projectLinks = document.querySelectorAll(".project-link");

  // Rebuild each item with zip structure
  projectLinks.forEach((link) => {
    const item = link.querySelector("[data-project]");
    if (!item) return;

    const igHref = link.dataset.igHref || link.getAttribute("href") || "#";
    // Store href and remove from wrapper (portfolio.js may have already done this)
    link.dataset.igHref = igHref;
    link.removeAttribute("href");
    link.style.cursor = "default";

    // Make h3 clickable to IG
    const h3 = item.querySelector("h3");
    if (h3 && !h3.dataset.cbmPatched) {
      h3.dataset.cbmPatched = "1";
      h3.style.cursor = "pointer";
      h3.addEventListener("click", (e) => {
        e.stopPropagation();
        if (igHref && igHref !== "#") window.open(igHref,"_blank","noopener,noreferrer");
      });
    }

    // Add chevron if missing
    const heading = item.querySelector(".cbm-project-heading");
    if (heading && !heading.querySelector(".cbm-project-chevron")) {
      const chev = document.createElement("span");
      chev.className = "cbm-project-chevron";
      chev.textContent = "▾";
      heading.appendChild(chev);
    }

    // Replace old description / body with zip structure (idempotent)
    if (!item.querySelector(".cbm-zip-body")) {
      // Grab existing description text
      const existingBody = item.querySelector(".cbm-project-body");
      const existingP    = item.querySelector("p:not(.cbm-zip-inner p)");
      let descText = "";
      if (existingBody) {
        const inner = existingBody.querySelector(".cbm-project-body-inner");
        descText = inner ? inner.querySelector("p")?.textContent || "" : existingBody.textContent;
        existingBody.remove();
      } else if (existingP) {
        descText = existingP.textContent;
        existingP.remove();
      }

      // Build zip container
      const zipBody = document.createElement("div");
      zipBody.className = "cbm-zip-body";

      const track = document.createElement("div");
      track.className = "cbm-zip-track";

      const pull = document.createElement("div");
      pull.className = "cbm-zip-pull";

      const inner = document.createElement("div");
      inner.className = "cbm-zip-inner";

      const descP = document.createElement("p");
      descP.textContent = descText;
      Object.assign(descP.style, {
        color:"rgba(255,255,255,.52)",
        fontSize:"clamp(12px,.9vw,14px)",
        lineHeight:"1.55",
        fontWeight:"400",
        margin:"0 0 10px 0",
      });

      // Premium IG link
      const vcLink = document.createElement("a");
      vcLink.href = igHref;
      vcLink.target = "_blank";
      vcLink.rel = "noopener noreferrer";
      vcLink.className = "cbm-view-campaign";
      vcLink.innerHTML = `View campaign <span class="cbm-vc-arrow">↗</span>`;
      vcLink.addEventListener("click",(e)=>e.stopPropagation());

      inner.appendChild(descP);
      inner.appendChild(vcLink);
      zipBody.appendChild(track);
      zipBody.appendChild(pull);
      zipBody.appendChild(inner);
      item.appendChild(zipBody);
    }

    // Initial hidden state for fly-in
    item.style.opacity = "0";
    item.style.transform = "translateX(48px)";
    item.style.transition = "opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1)";
  });

  // Stagger fly-in on scroll
  const workRight = document.querySelector(".cbm-work-right");
  if (workRight) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          document.querySelectorAll(".cbm-project-item").forEach((item, i) => {
            setTimeout(()=>{ item.style.opacity="1"; item.style.transform="translateX(0)"; }, i*120);
          });
          io.disconnect();
        }
      });
    }, { threshold: 0.1 });
    io.observe(workRight);
  }

  // Zip open/close on hover
  let closeZipTimer = null;
  projectLinks.forEach((link) => {
    const item = link.querySelector("[data-project]");
    if (!item) return;

    link.addEventListener("mouseenter", () => {
      clearTimeout(closeZipTimer);
      // Close all others
      document.querySelectorAll(".cbm-project-item.is-open").forEach((other) => {
        if (other !== item) {
          other.classList.remove("is-open","is-active");
          // Reset pull animation
          const pull = other.querySelector(".cbm-zip-pull");
          if (pull) { pull.style.animation="none"; pull.offsetHeight; }
        }
      });
      // Open this one
      item.classList.add("is-active","is-open");
      // Re-trigger pull animation
      const pull = item.querySelector(".cbm-zip-pull");
      if (pull) {
        pull.style.animation = "none";
        pull.offsetHeight; // reflow
        pull.style.animation = "";
      }
      // Swap featured card
      const src   = item.dataset.image;
      const title = item.dataset.title;
      if (src) window._cbmSwapFeatured && window._cbmSwapFeatured(src, title);
    });

    link.addEventListener("mouseleave", () => {
      closeZipTimer = setTimeout(() => {
        item.classList.remove("is-open");
        // Don't remove is-active immediately so chevron stays gold briefly
        setTimeout(()=>item.classList.remove("is-active"), 400);
      }, 280);
    });
  });

  /* ─────────────────────────────────────────
     6.  FEATURED IMAGE — KEN BURNS + SCANLINE
  ───────────────────────────────────────── */
  const featuredImg   = document.getElementById("cbmFeaturedImage");
  const featuredTitle = document.getElementById("cbmFeaturedTitle");
  const browserScreen = document.querySelector(".cbm-browser-screen");

  window._cbmSwapFeatured = function(src, title) {
    if (browserScreen) {
      const scan = document.createElement("div");
      scan.className = "cbm-scanline-sweep";
      browserScreen.appendChild(scan);
      scan.addEventListener("animationend", ()=>scan.remove());
    }
    if (featuredImg) {
      featuredImg.style.transition = "opacity .35s ease,filter .35s ease";
      featuredImg.style.opacity = "0";
      featuredImg.style.filter  = "brightness(.4) saturate(.3)";
      setTimeout(()=>{
        featuredImg.src = src;
        featuredImg.style.animation = "none";
        featuredImg.offsetHeight;
        featuredImg.style.animation = "cbmKenBurns 13s ease-in-out infinite";
        featuredImg.style.opacity = "1";
        featuredImg.style.filter  = "brightness(.72) saturate(.9)";
      }, 210);
    }
    if (featuredTitle && title) {
      featuredTitle.style.transition = "opacity .25s ease";
      featuredTitle.style.opacity = "0";
      setTimeout(()=>{ featuredTitle.textContent=title; featuredTitle.style.opacity="1"; },210);
    }
  };

  /* ─────────────────────────────────────────
     7.  PROOF SECTION
  ───────────────────────────────────────── */
  const proofSection = document.querySelector(".cbm-proof-section");
  const proofH2      = proofSection && proofSection.querySelector("h2");
  const proofP       = proofSection && proofSection.querySelector("p");
  const proofPills   = proofSection ? [...proofSection.querySelectorAll(".cbm-proof-pill")] : [];

  // Split paragraph into line-chunks
  if (proofP && !proofP.dataset.cbmSplit) {
    proofP.dataset.cbmSplit = "1";
    const words = proofP.textContent.trim().split(" ");
    const chunkSize = 9;
    const chunks = [];
    for (let i=0; i<words.length; i+=chunkSize)
      chunks.push(words.slice(i,i+chunkSize).join(" "));
    proofP.innerHTML = chunks.map((c,i)=>
      `<span class="cbm-proof-line" style="display:block;opacity:0;transform:translateY(18px);transition:opacity .6s ease ${i*120}ms,transform .6s cubic-bezier(.16,1,.3,1) ${i*120}ms">${c}</span>`
    ).join("");
  }

  // Initial pill state
  proofPills.forEach((pill)=>{
    pill.style.opacity="0";
    pill.style.transform="translateY(40px) scale(.94)";
    pill.style.transition="opacity .65s ease,transform .65s cubic-bezier(.16,1,.3,1)";
  });

  // Orbit wrapper for each pill dot
  proofPills.forEach((pill)=>{
    const dot=pill.querySelector("span:not(.cbm-orbit-wrapper)");
    if(!dot || dot.classList.contains("cbm-orbit-wrapper")) return;
    const wrapper=document.createElement("span");
    wrapper.className="cbm-orbit-wrapper";
    Object.assign(wrapper.style,{
      display:"inline-flex",alignItems:"center",justifyContent:"center",
      width:"24px",height:"24px",position:"relative",
    });
    dot.parentNode.insertBefore(wrapper,dot);
    wrapper.appendChild(dot);
    pill.addEventListener("mouseenter",()=>pill.classList.add("is-breathing"));
    pill.addEventListener("mouseleave",()=>pill.classList.remove("is-breathing"));
  });

  // IntersectionObserver
  if (proofSection) {
    let proofTriggered=false;
    const proofIO=new IntersectionObserver((entries)=>{
      entries.forEach((entry)=>{
        if(entry.isIntersecting && !proofTriggered){
          proofTriggered=true;
          if(proofH2){ proofH2.classList.remove("curtain-out"); proofH2.classList.add("curtain-in"); }
          proofP && proofP.querySelectorAll(".cbm-proof-line").forEach((l)=>{
            setTimeout(()=>{ l.style.opacity="1"; l.style.transform="translateY(0)"; },600);
          });
          [2,1,0].forEach((idx,order)=>{
            if(proofPills[idx]) setTimeout(()=>{
              proofPills[idx].style.opacity="1";
              proofPills[idx].style.transform="translateY(0) scale(1)";
            }, 800+order*180);
          });
        }
        if(!entry.isIntersecting && proofTriggered){
          proofTriggered=false;
          if(proofH2){
            proofH2.classList.remove("curtain-in");
            proofH2.classList.add("curtain-out");
            setTimeout(()=>proofH2.classList.remove("curtain-out"),620);
          }
          proofP && proofP.querySelectorAll(".cbm-proof-line").forEach((l)=>{
            l.style.opacity="0"; l.style.transform="translateY(18px)";
          });
          proofPills.forEach((p)=>{ p.style.opacity="0"; p.style.transform="translateY(40px) scale(.94)"; });
        }
      });
    },{threshold:0.22});
    proofIO.observe(proofSection);
  }

  /* ─────────────────────────────────────────
     8.  FOOTER FX
  ───────────────────────────────────────── */
  const footer=document.querySelector(".cbm-footer");

  // Cursor glow
  if(footer){
    const glow=document.createElement("div");
    Object.assign(glow.style,{
      position:"absolute",width:"380px",height:"380px",borderRadius:"50%",
      background:"radial-gradient(circle,rgba(244,181,54,.14),rgba(94,220,255,.07) 40%,transparent 70%)",
      pointerEvents:"none",zIndex:0,filter:"blur(8px)",
      transform:"translate(-50%,-50%)",opacity:"0",
      transition:"opacity .4s ease",top:"50%",left:"50%",
    });
    footer.style.position="relative";
    footer.appendChild(glow);
    let glowX=0,glowY=0,tGX=0,tGY=0;
    footer.addEventListener("mousemove",(e)=>{
      const r=footer.getBoundingClientRect();
      tGX=e.clientX-r.left; tGY=e.clientY-r.top; glow.style.opacity="1";
    });
    footer.addEventListener("mouseleave",()=>{ glow.style.opacity="0"; });
    (function ag(){ glowX+=(tGX-glowX)*.08; glowY+=(tGY-glowY)*.08;
      glow.style.left=glowX+"px"; glow.style.top=glowY+"px"; requestAnimationFrame(ag); })();
  }

  // Char shimmer
  const footerH2=footer && footer.querySelector(".cbm-footer-cta h2");
  if(footerH2 && !footerH2.dataset.cbmShimmer){
    footerH2.dataset.cbmShimmer="1";
    const lines=footerH2.innerHTML.split("<br>");
    footerH2.innerHTML=lines.map((line)=>
      line.split("").map((ch)=>ch===" "?" ":`<span class="cbm-char-shimmer">${ch}</span>`).join("")
    ).join("<br>");
  }

  // Magnetic button
  const footerBtn=footer && footer.querySelector(".cbm-footer-btn");
  if(footerBtn){
    let bx=0,by=0,tbx=0,tby=0;
    footerBtn.addEventListener("mousemove",(e)=>{
      const r=footerBtn.getBoundingClientRect();
      tbx=(e.clientX-r.left-r.width/2)*.38; tby=(e.clientY-r.top-r.height/2)*.38;
    });
    footerBtn.addEventListener("mouseleave",()=>{ tbx=0; tby=0; });
    (function ab(){ bx+=(tbx-bx)*.14; by+=(tby-by)*.14;
      footerBtn.style.transform=`translate(${bx}px,${by}px)`; requestAnimationFrame(ab); })();
  }

  // Map parallax
  const footerMap=footer && footer.querySelector(".cbm-footer-map");
  if(footerMap){
    window.addEventListener("scroll",()=>{
      const r=footer.getBoundingClientRect();
      const p=Math.max(0,Math.min(1,1-r.top/window.innerHeight));
      footerMap.style.transform=`scale(1.1) translateY(${p*22}px)`;
    },{passive:true});
  }

  /* ─────────────────────────────────────────
     9.  WARM FOG LIFT ON WORK SECTION
  ───────────────────────────────────────── */
  const workSection=document.querySelector(".cbm-work-section");
  if(workSection){
    const fog=document.createElement("div");
    Object.assign(fog.style,{
      position:"absolute",inset:"0",zIndex:1,pointerEvents:"none",
      background:`radial-gradient(ellipse at 60% 38%,rgba(180,110,0,.09) 0%,transparent 55%),
        radial-gradient(ellipse at 22% 72%,rgba(94,220,255,.04) 0%,transparent 45%)`,
    });
    workSection.insertBefore(fog,workSection.firstChild);
  }

})();