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

// V13.0 Asistente Comercial: formulario guiado y envío por WhatsApp
 document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("crcAssistantModal");
  const form = document.getElementById("crcAssistantForm");
  if (!modal || !form) return;

  const steps = [...form.querySelectorAll(".crc-assistant-step")];
  const progress = document.getElementById("crcAssistantProgress");
  const summary = document.getElementById("crcAssistantSummary");
  let current = 0;

  const fields = {
    name: document.getElementById("crcName"),
    company: document.getElementById("crcCompany"),
    email: document.getElementById("crcEmail"),
    phone: document.getElementById("crcPhone"),
    city: document.getElementById("crcCity"),
    requirement: document.getElementById("crcRequirement")
  };

  function showStep(index) {
    current = Math.max(0, Math.min(index, steps.length - 1));
    steps.forEach((step, i) => step.classList.toggle("active", i === current));
    const pct = current === 0 ? 0 : Math.round((current / (steps.length - 1)) * 100);
    if (progress) progress.style.width = `${pct}%`;
    const firstInput = steps[current].querySelector("input:not([type=radio]):not([type=checkbox]), textarea");
    if (firstInput) setTimeout(() => firstInput.focus(), 120);
    if (current === steps.length - 1) buildSummary();
  }

  function openAssistant(event) {
    if (event) event.preventDefault();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    showStep(0);
  }

  function closeAssistant() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function errorFor(step, text) {
    const error = step.querySelector(".crc-field-error");
    if (error) error.textContent = text || "";
  }

  function validateStep(index) {
    const step = steps[index];
    errorFor(step, "");
    const input = step.querySelector("input:not([type=radio]):not([type=checkbox]), textarea");
    if (input) {
      const value = input.value.trim();
      if (!value) { errorFor(step, "Por favor, complete este dato para continuar."); input.focus(); return false; }
      if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) { errorFor(step, "Ingrese un correo electrónico válido."); input.focus(); return false; }
      if (input.type === "tel" && value.replace(/\D/g, "").length < 7) { errorFor(step, "Ingrese un número celular válido."); input.focus(); return false; }
    }
    if (index === 6 && !form.querySelector('input[name="service"]:checked')) { errorFor(step, "Seleccione el servicio de su interés."); return false; }
    return true;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
  }

  function getData() {
    return {
      name: fields.name.value.trim(), company: fields.company.value.trim(), email: fields.email.value.trim(),
      phone: fields.phone.value.trim(), city: fields.city.value.trim(),
      service: form.querySelector('input[name="service"]:checked')?.value || "",
      requirement: fields.requirement.value.trim()
    };
  }

  function buildSummary() {
    const d = getData();
    summary.innerHTML = `<p><strong>Nombre:</strong> ${escapeHtml(d.name)}</p><p><strong>Empresa:</strong> ${escapeHtml(d.company)}</p><p><strong>Correo:</strong> ${escapeHtml(d.email)}</p><p><strong>Celular:</strong> ${escapeHtml(d.phone)}</p><p><strong>Ciudad:</strong> ${escapeHtml(d.city)}</p><p><strong>Servicio:</strong> ${escapeHtml(d.service)}</p><p><strong>Requerimiento:</strong><br>${escapeHtml(d.requirement).replace(/\n/g,"<br>")}</p>`;
  }

  document.querySelectorAll(".crc-assistant-open").forEach(link => link.addEventListener("click", openAssistant));
  modal.querySelectorAll("[data-assistant-close]").forEach(el => el.addEventListener("click", closeAssistant));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeAssistant(); });

  form.querySelectorAll("[data-next]").forEach(btn => btn.addEventListener("click", () => {
    if (current > 0 && !validateStep(current)) return;
    showStep(current + 1);
  }));
  form.querySelectorAll("[data-prev]").forEach(btn => btn.addEventListener("click", () => showStep(current - 1)));

  form.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA" && current > 0 && current < steps.length - 1) {
      e.preventDefault();
      if (validateStep(current)) showStep(current + 1);
    }
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const consent = document.getElementById("crcConsent");
    const consentError = document.getElementById("crcConsentError");
    if (!consent.checked) { consentError.textContent = "Debe autorizar el uso de sus datos para continuar."; return; }
    consentError.textContent = "";
    const d = getData();
    const message = `Hola David, estoy interesado(a) en los servicios de CRC Partners.\n\n*DATOS DE CONTACTO*\nNombre: ${d.name}\nEmpresa: ${d.company}\nCorreo: ${d.email}\nCelular: ${d.phone}\nCiudad: ${d.city}\n\n*SERVICIO DE INTERÉS*\n${d.service}\n\n*REQUERIMIENTO*\n${d.requirement}\n\nQuedo atento(a) a su comunicación. Muchas gracias.`;
    window.open(`https://wa.me/51981760638?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});
