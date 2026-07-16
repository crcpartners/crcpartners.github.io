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


// CRC Partners V15.0 - Recepción ejecutiva personalizada
 document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("crcAssistant");
  if (!modal) return;
  const steps = [...modal.querySelectorAll(".crc-step")];
  const actions = document.getElementById("crcAssistantActions");
  const progress = document.getElementById("crcProgressBar");
  const progressPercent = document.getElementById("crcProgressPercent");
  const stepText = document.getElementById("crcStepText");
  const charCount = document.getElementById("crcCharCount");
  let current = 0;
  const fields = [null,"crcName","crcCompany","crcEmail","crcPhone","crcCity","crcService","crcRequirement"];
  const values = () => ({
    name: document.getElementById("crcName").value.trim(), company: document.getElementById("crcCompany").value.trim(),
    email: document.getElementById("crcEmail").value.trim(), phone: document.getElementById("crcPhone").value.trim(),
    city: document.getElementById("crcCity").value.trim(), service: document.getElementById("crcService").value,
    requirement: document.getElementById("crcRequirement").value.trim()
  });
  function personalize(){const name=values().name.split(/\s+/)[0]||"gracias";modal.querySelectorAll("[data-crc-name]").forEach(el=>el.textContent=name);}
  function showStep(index){
    current=Math.max(0,Math.min(index,steps.length-1)); personalize();
    steps.forEach((s,i)=>s.classList.toggle("active",i===current));
    const pct=Math.round(current/(steps.length-1)*100); progress.style.width=pct+"%"; progressPercent.textContent=pct+"%";
    stepText.textContent=current===0?"Inicio":current===steps.length-1?"Final":`Paso ${current} de ${steps.length-2}`;
    actions.style.display=(current===0||current===steps.length-1)?"none":"flex";
    if(current===steps.length-1) renderSummary();
    const id=fields[current]; if(id) setTimeout(()=>document.getElementById(id).focus(),120);
  }
  function openAssistant(e){if(e)e.preventDefault();modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";showStep(0);}
  function closeAssistant(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
  function validate(){
    const id=fields[current]; if(!id)return true; const el=document.getElementById(id); const error=steps[current].querySelector(".crc-error"); let msg="";
    if(!el.value.trim())msg="Por favor, complete este dato para continuar.";
    else if(id==="crcEmail"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()))msg="Ingrese un correo electrónico válido.";
    else if(id==="crcPhone"&&el.value.replace(/\D/g,"").length<7)msg="Ingrese un número celular válido.";
    error.textContent=msg; return !msg;
  }
  function renderSummary(){const v=values();document.getElementById("crcSummary").textContent=`Nombre: ${v.name}\nEmpresa: ${v.company}\nCorreo: ${v.email}\nCelular: ${v.phone}\nCiudad: ${v.city}\nServicio: ${v.service}\n\nRequerimiento:\n${v.requirement}`;}
  document.querySelectorAll("[data-open-crc-assistant]").forEach(a=>a.addEventListener("click",openAssistant));
  modal.querySelectorAll("[data-close-crc-assistant]").forEach(b=>b.addEventListener("click",closeAssistant));
  modal.querySelectorAll("[data-next-crc]").forEach(b=>b.addEventListener("click",()=>{if(current===0||validate())showStep(current+1);}));
  modal.querySelectorAll("[data-prev-crc]").forEach(b=>b.addEventListener("click",()=>showStep(current-1)));
  modal.addEventListener("keydown",e=>{if(e.key==="Escape")closeAssistant();if(e.key==="Enter"&&current>0&&current<7){e.preventDefault();if(validate())showStep(current+1);}});
  document.getElementById("crcRequirement").addEventListener("input",e=>{charCount.textContent=e.target.value.length;});
  document.getElementById("crcSummaryToggle").addEventListener("click",e=>{const summary=document.getElementById("crcSummary");summary.classList.toggle("crc-summary-collapsed");e.currentTarget.classList.toggle("open");e.currentTarget.firstChild.textContent=summary.classList.contains("crc-summary-collapsed")?"Ver resumen de mis datos ":"Ocultar resumen ";});
  const editDataBtn=document.getElementById("crcEditData");
  if(editDataBtn) editDataBtn.addEventListener("click",()=>showStep(1));
  document.getElementById("crcSendWhatsApp").addEventListener("click",()=>{
    const consent=document.getElementById("crcConsent"), error=steps[8].querySelector(".crc-error");
    if(!consent.checked){error.textContent="Debe autorizar el uso de sus datos para enviar la consulta.";return;}
    error.textContent="";const v=values();
    const message=`Hola David.

Soy ${v.name}, de ${v.company}. Acabo de completar la evaluación inicial en la página de CRC Partners y deseo conversar con usted sobre el siguiente servicio: ${v.service}.

Datos registrados:
Correo: ${v.email}
Celular: ${v.phone}
Ciudad: ${v.city}

Mi requerimiento:
${v.requirement}

Quedo atento(a) a su comunicación. Muchas gracias.`
    window.open("https://wa.me/51981760638?text="+encodeURIComponent(message),"_blank","noopener");
  });
  showStep(0);
});
