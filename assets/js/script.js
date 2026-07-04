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
