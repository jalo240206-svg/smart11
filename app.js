const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const toast=(msg)=>{const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),3200)};
const money=n=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(n);
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$$(".main-nav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
let authMode="login", selectedCourse="", selectedPrice=0;
function openModal(id){$(id).classList.add("show");$(id).setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeModals(){$$(".modal-backdrop").forEach(m=>{m.classList.remove("show");m.setAttribute("aria-hidden","true")});document.body.style.overflow=""}
$$("[data-close-modal]").forEach(b=>b.addEventListener("click",closeModals));
$$(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModals()}));
function setAuthMode(mode){authMode=mode;const reg=mode==="register";$("#authTitle").textContent=reg?"Crea tu cuenta SMART11.":"Tu aprendizaje comienza aquí.";$("#authSubtitle").textContent=reg?"Regístrate para estar más cerca de tus metas.":"Ingresa a tu cuenta para continuar.";$("#nameField").classList.toggle("hidden",!reg);$("#authName").required=reg;$("#authPassword").autocomplete=reg?"new-password":"current-password";$("#authSubmit").innerHTML=(reg?"Crear mi cuenta":"Iniciar sesión")+" <span>→</span>";$$("[data-auth-tab]").forEach(b=>b.classList.toggle("active",b.dataset.authTab===mode));$("#authFeedback").textContent=""}
$$("[data-open-auth]").forEach(b=>b.addEventListener("click",()=>{setAuthMode(b.dataset.openAuth);openModal("#authModal")}));
$$("[data-auth-tab]").forEach(b=>b.addEventListener("click",()=>setAuthMode(b.dataset.authTab)));
$("#authForm").addEventListener("submit",e=>{e.preventDefault();$("#authFeedback").textContent="Esta es una demostración visual. Conecta Firebase Authentication o Supabase para crear cuentas y validar contraseñas de forma segura.";});
$$(".course-buy").forEach(b=>b.addEventListener("click",()=>{selectedCourse=b.dataset.course;selectedPrice=Number(b.dataset.price);$("#checkoutCourse").textContent=selectedCourse;$("#checkoutPrice").textContent=money(selectedPrice)+" COP";openModal("#checkoutModal")}));
$("#payButton").addEventListener("click",()=>toast("Pasarela pendiente de configuración. No se ha realizado ningún cobro."));
$("#contactForm").addEventListener("submit",e=>{e.preventDefault();$("#contactFeedback").textContent="¡Gracias! Este formulario es una demostración. Conéctalo a un servicio de correo para recibir mensajes.";e.target.reset()});
let testimonialIndex=0;const track=$("#testimonialTrack");function shiftTestimonials(dir){const cards=$$(".testimonial-card",track);if(window.innerWidth<=700){testimonialIndex=(testimonialIndex+dir+cards.length)%cards.length;cards.forEach((c,i)=>c.style.display=i===testimonialIndex?"block":"none")}else{testimonialIndex=(testimonialIndex+dir+cards.length)%cards.length;track.style.transform=`translateX(${testimonialIndex*-8}px)`;}}
$("#prevTestimonial").addEventListener("click",()=>shiftTestimonials(-1));$("#nextTestimonial").addEventListener("click",()=>shiftTestimonials(1));
if(window.innerWidth<=700){$$(".testimonial-card",track).forEach((c,i)=>c.style.display=i===0?"block":"none")}
window.addEventListener("resize",()=>{const cards=$$(".testimonial-card",track);if(window.innerWidth>700){cards.forEach(c=>c.style.display="block");track.style.transform=""}else{cards.forEach((c,i)=>c.style.display=i===testimonialIndex?"block":"none")}});
$$(".faq-list details").forEach(d=>d.addEventListener("toggle",()=>{if(d.open)$$(".faq-list details").filter(x=>x!==d).forEach(x=>x.open=false)}));
