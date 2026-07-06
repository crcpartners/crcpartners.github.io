document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  const button = document.querySelector(".menu-button");
  const nav = document.querySelector(".main-nav");

  if (button && nav) {
    button.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => nav.classList.remove("open"));
    });
  }
});

document.addEventListener("DOMContentLoaded",()=>{
 const b=document.querySelector(".menu-button");
 const n=document.querySelector(".main-nav");
 if(b&&n){
   b.addEventListener("click",()=>{
      const open=n.classList.contains("open");
      const label=b.querySelector(".menu-label");
      const icon=b.querySelector(".menu-icon");
      setTimeout(()=>{
        if(n.classList.contains("open")){
          if(label) label.textContent="CERRAR";
          if(icon) icon.textContent="✕";
        }else{
          if(label) label.textContent="MENÚ";
          if(icon) icon.textContent="☰";
        }
      },10);
   });
 }
});

// V10.4 Finalizar visita
document.addEventListener("DOMContentLoaded",()=>{const b=document.querySelector(".visit-exit-button"),m=document.getElementById("visitExitModal"),x=document.querySelector(".visit-exit-close"),h=document.querySelector(".visit-exit-home"),c=document.querySelector(".visit-exit-try-close");const open=()=>{if(m){m.classList.add("open");m.setAttribute("aria-hidden","false")}},close=()=>{if(m){m.classList.remove("open");m.setAttribute("aria-hidden","true")}};if(b)b.addEventListener("click",open);if(x)x.addEventListener("click",close);if(h)h.addEventListener("click",close);if(m)m.addEventListener("click",e=>{if(e.target===m)close()});if(c)c.addEventListener("click",()=>{window.close();setTimeout(()=>alert("Si la pestaña no se cerró, puede cerrarla manualmente desde su navegador."),250)})});
document.addEventListener('DOMContentLoaded',()=>{const s=document.getElementById('crcSplash');if(!s)return;if(sessionStorage.getItem('seen')){s.remove();return;}document.getElementById('skipSplash').onclick=()=>{sessionStorage.setItem('seen','1');s.remove()};setTimeout(()=>{sessionStorage.setItem('seen','1');if(s)s.remove()},3000);});

// V11.1 Executive Platinum - Splash premium y música ambiental por WebAudio
document.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("crcSplash");
  const skip = document.getElementById("skipSplash");
  const musicBtn = document.getElementById("enableAmbient");
  if (!splash) return;

  let audioCtx = null;
  let masterGain = null;
  let ambientNodes = [];

  function startAmbient(){
    if (audioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    audioCtx = new AudioContext();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.035;
    masterGain.connect(audioCtx.destination);

    const freqs = [146.83, 220.00, 293.66, 392.00];
    freqs.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = 0.10 / (i + 1);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();
      ambientNodes.push(osc, gain);
    });

    if (musicBtn) musicBtn.textContent = "Música activada";
  }

  function stopAmbient(){
    if (!audioCtx) return;
    try {
      if (masterGain) {
        masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.35);
      }
      setTimeout(() => {
        ambientNodes.forEach(node => {
          if (node.stop) {
            try { node.stop(); } catch(e) {}
          }
        });
        if (audioCtx) audioCtx.close();
        audioCtx = null;
        ambientNodes = [];
      }, 700);
    } catch(e) {}
  }

  function hideSplash(){
    sessionStorage.setItem("crcSplashSeen", "1");
    splash.classList.add("hide");
    stopAmbient();
    setTimeout(() => splash.remove(), 800);
  }

  if (sessionStorage.getItem("crcSplashSeen")) {
    splash.remove();
    return;
  }

  if (musicBtn) {
    musicBtn.addEventListener("click", startAmbient);
  }

  if (skip) {
    skip.addEventListener("click", hideSplash);
  }

  setTimeout(hideSplash, 4500);
});

document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll(".knowledge-read").forEach(b=>b.addEventListener("click",()=>{let m=document.getElementById("article-"+b.dataset.article);if(m){m.classList.add("open");document.body.style.overflow="hidden"}}));document.querySelectorAll("[data-close-article]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".article-modal.open").forEach(m=>m.classList.remove("open"));document.body.style.overflow=""}));let s=document.getElementById("knowledgeSearch");if(s)s.addEventListener("input",()=>{let t=s.value.toLowerCase().trim();document.querySelectorAll(".knowledge-card").forEach(c=>c.classList.toggle("hidden",t&&!c.innerText.toLowerCase().includes(t)))})});
