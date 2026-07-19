/* ============================================================
   HOTEL AURELIA — faqja e rezervimit
   ============================================================ */

const params = new URLSearchParams(window.location.search);
const roomId = params.get("room") || "dyshe";
const room = ROOMS.find(r => r.id === roomId) || ROOMS[0];

let viewYear, viewMonth; // muaji i shfaqur në kalendar
let selStart = null, selEnd = null; // Date objects

const WEEKDAYS_SQ = ["Hën","Mar","Mër","Enj","Pre","Sht","Die"];
const WEEKDAYS_EN = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const MONTHS_SQ = ["Janar","Shkurt","Mars","Prill","Maj","Qershor","Korrik","Gusht","Shtator","Tetor","Nëntor","Dhjetor"];
const MONTHS_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function stripTime(d){ return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function isPast(d){ return stripTime(d) < stripTime(new Date()); }
function sameDay(a,b){ return a && b && a.getTime() === b.getTime(); }

/* ============================================================
   HERO I DHOMËS
   ============================================================ */
function renderRoomHero(){
  const heroImg = document.getElementById("roomHeroImg");
  heroImg.src = room.images[0];
  heroImg.onerror = () => { heroImg.style.display = "none"; };
  const applyText = () => {
    document.getElementById("roomEyebrow").textContent = I18N.t("rooms.eyebrow");
    document.getElementById("roomTitle").textContent = I18N.t("rooms." + room.id + ".name");
    document.getElementById("roomDesc").textContent = I18N.t("rooms." + room.id + ".desc");
    document.title = I18N.t("rooms." + room.id + ".name") + " — Hotel Aurelia";
  };
  applyText();
  document.addEventListener("langchange", applyText);
}

/* ============================================================
   KALENDARI
   ============================================================ */
function renderCalendar(){
  const grid = document.getElementById("calendarGrid");
  const weekdaysWrap = document.getElementById("calendarWeekdays");
  const label = document.getElementById("calendarMonthLabel");
  const months = I18N.lang === "en" ? MONTHS_EN : MONTHS_SQ;
  const weekdays = I18N.lang === "en" ? WEEKDAYS_EN : WEEKDAYS_SQ;

  label.textContent = `${months[viewMonth]} ${viewYear}`;
  weekdaysWrap.innerHTML = weekdays.map(w => `<span>${w}</span>`).join("");

  const firstOfMonth = new Date(viewYear, viewMonth, 1);
  let startOffset = firstOfMonth.getDay() - 1; // Hën=0
  if(startOffset < 0) startOffset = 6;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  grid.innerHTML = "";
  for(let i = 0; i < startOffset; i++){
    grid.appendChild(document.createElement("span"));
  }

  for(let day = 1; day <= daysInMonth; day++){
    const date = new Date(viewYear, viewMonth, day);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "calendar__day";
    btn.textContent = day;

    const past = isPast(date);
    const booked = isDateBooked(room.id, date);
    const isStart = sameDay(stripTime(date), selStart);
    const isEnd = sameDay(stripTime(date), selEnd);
    const inRange = selStart && selEnd && date > selStart && date < selEnd;
    const isToday = sameDay(stripTime(date), stripTime(new Date()));

    if(past || booked) btn.disabled = true;
    if(booked) btn.classList.add("is-booked");
    if(past && !booked) btn.classList.add("is-past");
    if(isStart || isEnd) btn.classList.add("is-selected");
    if(inRange) btn.classList.add("is-inrange");
    if(isToday) btn.classList.add("is-today");

    btn.addEventListener("click", () => handleDayClick(date));
    grid.appendChild(btn);
  }
}

function handleDayClick(date){
  const d = stripTime(date);

  if(!selStart || (selStart && selEnd)){
    selStart = d;
    selEnd = null;
  } else if(selStart && !selEnd){
    if(d <= selStart){
      selStart = d;
    } else {
      const nights = getNights(toISO(selStart), toISO(d));
      const blocked = nights.some(n => isDateBooked(room.id, n));
      if(blocked){
        selStart = d;
        selEnd = null;
      } else {
        selEnd = d;
      }
    }
  }

  renderCalendar();
  updateSelectionUI();
}

function resetSelection(){
  selStart = null; selEnd = null;
  renderCalendar();
  updateSelectionUI();
}

function initCalendarNav(){
  document.getElementById("prevMonth").addEventListener("click", () => {
    viewMonth--; if(viewMonth < 0){ viewMonth = 11; viewYear--; }
    renderCalendar();
  });
  document.getElementById("nextMonth").addEventListener("click", () => {
    viewMonth++; if(viewMonth > 11){ viewMonth = 0; viewYear++; }
    renderCalendar();
  });
  document.getElementById("resetDates").addEventListener("click", resetSelection);
}

/* ============================================================
   PËRMBLEDHJA E ÇMIMIT + FORMA
   ============================================================ */
function computePrice(startD, endD){
  const nights = getNights(toISO(startD), toISO(endD));
  let weekdayNights = 0, weekendNights = 0;
  nights.forEach(n => isWeekendNight(n) ? weekendNights++ : weekdayNights++);
  const total = weekdayNights * room.priceWeekday + weekendNights * room.priceWeekend;
  return { weekdayNights, weekendNights, total, totalNights: nights.length };
}

function formatDateLabel(d){
  const locale = I18N.lang === "en" ? "en-GB" : "sq-AL";
  return d.toLocaleDateString(locale, { day:"2-digit", month:"short", year:"numeric" });
}

function updateSelectionUI(){
  const box = document.getElementById("selectedDatesBox");
  const summary = document.getElementById("priceSummary");
  const form = document.getElementById("bookingForm");
  const rowsWrap = document.getElementById("priceRows");

  if(!selStart){
    box.hidden = true; summary.hidden = true; form.hidden = true;
    return;
  }

  box.hidden = false;
  document.getElementById("checkinLabel").textContent = formatDateLabel(selStart);
  document.getElementById("checkoutLabel").textContent = selEnd ? formatDateLabel(selEnd) : "—";

  if(!selEnd){
    summary.hidden = true; form.hidden = true;
    return;
  }

  const { weekdayNights, weekendNights, total } = computePrice(selStart, selEnd);
  let rows = "";
  if(weekdayNights > 0){
    rows += `<div class="price-summary__row"><span>${weekdayNights} ${I18N.t("booking.weekdayNights")} (€${room.priceWeekday})</span><span>€${weekdayNights * room.priceWeekday}</span></div>`;
  }
  if(weekendNights > 0){
    rows += `<div class="price-summary__row"><span>${weekendNights} ${I18N.t("booking.weekendNights")} (€${room.priceWeekend})</span><span>€${weekendNights * room.priceWeekend}</span></div>`;
  }
  rows += `<div class="price-summary__row total"><span>${I18N.t("booking.total")}</span><span>€${total}</span></div>`;
  rowsWrap.innerHTML = rows;

  summary.hidden = false;
  form.hidden = false;
}

function initBookingForm(){
  const form = document.getElementById("bookingForm");
  const msgEl = document.getElementById("bookingMsg");
  const confirmationEl = document.getElementById("confirmationCard");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msgEl.textContent = ""; msgEl.className = "booking__msg";

    if(!selStart || !selEnd){
      msgEl.textContent = I18N.t("booking.selectDatesFirst");
      msgEl.classList.add("error");
      return;
    }

    const name = document.getElementById("guestName").value.trim();
    const phone = document.getElementById("guestPhone").value.trim();
    const email = document.getElementById("guestEmail").value.trim();
    if(!name || !phone || !email){
      msgEl.textContent = I18N.t("booking.fillFields");
      msgEl.classList.add("error");
      return;
    }

    const checkin = toISO(selStart), checkout = toISO(selEnd);

    // rikontrollo mbivendosjen para ruajtjes
    const nights = getNights(checkin, checkout);
    const conflict = nights.some(n => isDateBooked(room.id, n));
    if(conflict){
      msgEl.textContent = I18N.t("booking.selectDatesFirst");
      msgEl.classList.add("error");
      resetSelection();
      return;
    }

    const { weekdayNights, weekendNights, total, totalNights } = computePrice(selStart, selEnd);
    const booking = {
      id: "AUR-" + Date.now().toString().slice(-6),
      roomId: room.id,
      checkin, checkout,
      weekdayNights, weekendNights, total,
      name, phone, email,
      createdAt: new Date().toISOString()
    };
    saveBooking(booking);

    document.getElementById("priceSummary").hidden = true;
    form.hidden = true;
    document.getElementById("selectedDatesBox").hidden = true;

    confirmationEl.hidden = false;
    confirmationEl.innerHTML = `
      <h3 data-i18n="booking.confirmedTitle">${I18N.t("booking.confirmedTitle")}</h3>
      <div class="confirmation__row"><span>${I18N.t("booking.confNumber")}</span><span>${booking.id}</span></div>
      <div class="confirmation__row"><span>${I18N.t("booking.room")}</span><span>${I18N.t("rooms." + room.id + ".name")}</span></div>
      <div class="confirmation__row"><span>${I18N.t("booking.checkin")}</span><span>${formatDateLabel(selStart)}</span></div>
      <div class="confirmation__row"><span>${I18N.t("booking.checkout")}</span><span>${formatDateLabel(selEnd)}</span></div>
      <div class="confirmation__row"><span>${I18N.t("booking.nights")}</span><span>${totalNights}</span></div>
      <div class="confirmation__row"><span>${I18N.t("booking.total")}</span><span>€${total}</span></div>
      <div class="confirmation__row"><span>${I18N.t("booking.name")}</span><span>${name}</span></div>
      <div class="confirmation__row"><span>${I18N.t("booking.phone")}</span><span>${phone}</span></div>
      <div class="confirmation__row"><span>${I18N.t("booking.email")}</span><span>${email}</span></div>
      <p class="confirmation__note">${I18N.t("booking.note")}</p>
      <button class="btn btn--ghost" onclick="location.reload()">${I18N.t("booking.newBooking")}</button>
    `;

    selStart = null; selEnd = null;
  });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const today = new Date();
  viewYear = today.getFullYear();
  viewMonth = today.getMonth();

  initLanguageToggle();
  renderRoomHero();
  renderCalendar();
  initCalendarNav();
  initBookingForm();
  updateSelectionUI();

  document.addEventListener("langchange", () => {
    renderCalendar();
    updateSelectionUI();
  });
});
