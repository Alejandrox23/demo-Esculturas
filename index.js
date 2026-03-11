/* ========================= */
/* EFECTO SCROLL NAVBAR */
/* ========================= */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY > 50){

navbar.classList.add("scrolled");

}else{

navbar.classList.remove("scrolled");

}

});


/* ========================= */
/* INDICADOR LINK ACTIVO */
/* ========================= */

const links = document.querySelectorAll(".nav-link");

links.forEach(link =>{

link.addEventListener("click",()=>{

links.forEach(l=>l.classList.remove("active"));

link.classList.add("active");

});

});
/* ============================= */
/* ANIMACIÓN DE ENTRADA */
/* ============================= */

window.addEventListener("load", () => {

  const titulo = document.querySelector(".inicio-titulo");
  const texto = document.querySelector(".inicio-subtitulo");
  const imagen = document.querySelector(".inicio-img");

  /* estado inicial */
  titulo.style.opacity = "0";
  titulo.style.transform = "translateY(30px)";

  texto.style.opacity = "0";
  texto.style.transform = "translateY(30px)";

  imagen.style.opacity = "0";
  imagen.style.transform = "scale(.9)";

  /* transición */
  titulo.style.transition = "0.8s";
  texto.style.transition = "1s";
  imagen.style.transition = "1s";

  /* animación */
  setTimeout(()=>{
    titulo.style.opacity="1";
    titulo.style.transform="translateY(0)";
  },200);

  setTimeout(()=>{
    texto.style.opacity="1";
    texto.style.transform="translateY(0)";
  },400);

  setTimeout(()=>{
    imagen.style.opacity="1";
    imagen.style.transform="scale(1)";
  },600);

});
/* ============================= */
/* ANIMACIÓN DE APARICIÓN CARDS */
/* ============================= */

const cards = document.querySelectorAll(".personaje-card");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});


cards.forEach(card =>{

card.style.opacity="0";
card.style.transform="translateY(40px)";
card.style.transition="0.6s";

observer.observe(card);

});
/* ============================= */
/* ANIMACIÓN DE APARICIÓN */
/* ============================= */

const autisianteCards = document.querySelectorAll(".autisiante-card");

const observerAut = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";

    }

  });

});


autisianteCards.forEach(card => {

  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "0.6s";

  observerAut.observe(card);

});
/* ========================================= */
/* GALERÍA DIGITAL INTERACTIVA */
/* ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const thumbs = document.querySelectorAll(".gallery-thumb");
  const slides = document.querySelectorAll(".gallery-slide");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const progressLine = document.querySelector(".gallery-progress-line");

  let currentIndex = 0;

  function updateGallery(index) {
    currentIndex = index;

    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle("active", i === index);
    });

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });

    const progress = ((index + 1) / slides.length) * 100;
    progressLine.style.width = `${progress}%`;

    const activeThumb = thumbs[index];
    if (window.innerWidth < 992) {
      activeThumb.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
      });
    }
  }

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => updateGallery(index));
  });

  prevBtn.addEventListener("click", () => {
    const newIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
    updateGallery(newIndex);
  });

  nextBtn.addEventListener("click", () => {
    const newIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
    updateGallery(newIndex);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      prevBtn.click();
    }
    if (e.key === "ArrowRight") {
      nextBtn.click();
    }
  });

  updateGallery(0);
});