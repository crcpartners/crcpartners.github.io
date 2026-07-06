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