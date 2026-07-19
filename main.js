/* ============================================================
   HOTEL AURELIA — faqja kryesore
   ============================================================ */

/* ===== KARUSEL (i ripërdorshëm) ===== */
function buildCarousel(container, images, intervalMs = 4200){
  const track = container.querySelector(".carousel__track");
  const dotsWrap = container.querySelector(".carousel__dots");
  track.innerHTML = "";
  dotsWrap.innerHTML = "";

  images.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.className = "carousel__slide" + (i === 0 ? " active" : "");
    img.onerror = () => container.classList.add("img-fallback");
    track.appendChild(img);

    const dot = document.createElement("button");
    dot.className = "carousel__dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", "Slide " + (i+1));
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  const slides = track.querySelectorAll(".carousel__slide");
  const dots = dotsWrap.querySelectorAll(".carousel__dot");
  let index = 0;
  let timer = null;

  function goTo(i){
    slides[index].classList.remove("active");
    dots[index].classList.remove("active");
    index = (i + slides.length) % slides.length;
    slides[index].classList.add("active");
    dots[index].classList.add("active");
  }
  function next(){ goTo(index + 1); }

  function start(){ timer = setInterval(next, intervalMs); }
  function stop(){ clearInterval(timer); }

  start();
  container.addEventListener("mouseenter", stop);
  container.addEventListener("mouseleave", start);
}

/* ===== RENDER DHOMAT ===== */
function renderRoomsList(){
  const wrap = document.getElementById("roomsList");
  wrap.innerHTML = "";

  ROOMS.forEach((room, i) => {
    const block = document.createElement("article");
    block.className = "room-block" + (i % 2 === 1 ? " room-block--reverse" : "");

    const carouselId = "carousel-" + room.id;
    block.innerHTML = `
      <div class="carousel" id="${carouselId}">
        <div class="carousel__track"></div>
        <div class="carousel__dots"></div>
      </div>
      <div class="room-block__info">
        <h3 data-i18n="rooms.${room.id}.name">${I18N.t("rooms." + room.id + ".name")}</h3>
        <span class="room-block__cap">${room.capacityNum} <span data-i18n="rooms.capacity">mysafirë</span></span>
        <p data-i18n="rooms.${room.id}.desc">${I18N.t("rooms." + room.id + ".desc")}</p>
        <div class="room-block__prices">
          <div class="price-item">
            <span class="price-item__label" data-i18n="rooms.weekday">Java</span>
            <span class="price-item__val">€${room.priceWeekday}<span data-i18n="rooms.perNight"> / natë</span></span>
          </div>
          <div class="price-item">
            <span class="price-item__label" data-i18n="rooms.weekend">Fundjava</span>
            <span class="price-item__val">€${room.priceWeekend}<span data-i18n="rooms.perNight"> / natë</span></span>
          </div>
        </div>
        <a class="btn btn--primary" href="booking.html?room=${room.id}" data-i18n="rooms.book">Rezervo</a>
      </div>
    `;
    wrap.appendChild(block);
    buildCarousel(document.getElementById(carouselId), room.images);
  });
}

/* ===== HEADER SCROLL + MENU ===== */
function initHeader(){
  const header = document.getElementById("header");
  if(header.classList.contains("header--static")) return;
  window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 60));

  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  toggle.addEventListener("click", () => nav.classList.toggle("nav--open"));
}

/* ===== LOADER ===== */
function initLoader(){
  const loader = document.getElementById("loader");
  if(!loader) return;
  window.addEventListener("load", () => setTimeout(() => loader.classList.add("done"), 250));
}

/* ===== SCROLL REVEAL (i thjeshtë) ===== */
function initReveal(){
  const items = document.querySelectorAll(".section, .room-block");
  items.forEach(el => el.classList.add("reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("reveal--visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => observer.observe(el));
}

/* ===== INIT ===== */
document.addEventListener("DOMContentLoaded", () => {
  initLanguageToggle();
  renderRoomsList();
  buildCarousel(document.getElementById("restaurantCarousel"), RESTAURANT_IMAGES);
  buildCarousel(document.getElementById("barCarousel"), BAR_IMAGES);
  initHeader();
  initLoader();
  initReveal();
});

/* rirendero emrat/pershkrimet e dhomave kur ndryshon gjuha (data-i18n mbulon shumicën, por titujt/pershkrimet e dhomave rifreskohen automatikisht nga apply()) */
