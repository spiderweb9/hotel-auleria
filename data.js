/* ============================================================
   HOTEL AURELIA — të dhëna të përbashkëta (dhoma, rezervime, gjuha)
   ============================================================ */

const ROOMS = [
  {
    id: "dyshe",
    priceWeekday: 50,
    priceWeekend: 70,
    capacityNum: 2,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "katerreshe",
    priceWeekday: 80,
    priceWeekend: 100,
    capacityNum: 4,
    images: [
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];

const RESTAURANT_IMAGES = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
];

const BAR_IMAGES = [
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=1200&q=80"
];

const STORAGE_KEY = "aurelia_bookings";
const LANG_KEY = "aurelia_lang";

/* ============================================================
   REZERVIME — ndihmëse
   ============================================================ */
function getBookings(){
  try{ return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch(e){ return []; }
}
function saveBooking(booking){
  const all = getBookings();
  all.push(booking);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}
function toISO(date){
  const y = date.getFullYear(), m = String(date.getMonth()+1).padStart(2,"0"), d = String(date.getDate()).padStart(2,"0");
  return `${y}-${m}-${d}`;
}
function parseISO(str){
  const [y,m,d] = str.split("-").map(Number);
  return new Date(y, m-1, d);
}
function isWeekendNight(date){
  const day = date.getDay();
  return day === 0 || day === 6;
}
function getNights(startISO, endISO){
  const start = parseISO(startISO), end = parseISO(endISO);
  const nights = [];
  let cur = new Date(start);
  while(cur < end){ nights.push(new Date(cur)); cur.setDate(cur.getDate()+1); }
  return nights;
}
function rangesOverlap(sA, eA, sB, eB){ return sA < eB && sB < eA; }

function isDateBooked(roomId, dateObj){
  const bookings = getBookings().filter(b => b.roomId === roomId);
  return bookings.some(b => {
    const s = parseISO(b.checkin), e = parseISO(b.checkout);
    return dateObj >= s && dateObj < e;
  });
}

/* ============================================================
   GJUHA — fjalor sq / en
   ============================================================ */
const I18N = {
  lang: localStorage.getItem(LANG_KEY) || "sq",
  dict: {
    sq: {
      "nav.about": "Rreth nesh",
      "nav.rooms": "Dhomat",
      "nav.restaurant": "Restoranti",
      "nav.bar": "Bari",
      "nav.booking": "Rezervime",
      "nav.contact": "Kontakt",
      "hero.eyebrow": "Riviera Shqiptare",
      "hero.title1": "Deti përpara,",
      "hero.title2": "qetësia brenda",
      "hero.lead": "Hotel Aurelia bashkon pamjen drejt detit me dizajn modern minimalist — çdo dhomë, çdo vakt dhe çdo moment janë menduar për ty.",
      "hero.cta": "Shiko dhomat",
      "hero.reason1": "Pamje direkt nga deti",
      "hero.reason2": "Kuzhinë mesdhetare autentike",
      "hero.reason3": "Spa & bar deri vonë",
      "hero.reason4": "Shërbim personal 24/7",
      "about.eyebrow": "Rreth nesh",
      "about.title": "Historia jonë",
      "about.text": "Hotel Aurelia lindi nga dëshira për të sjellë një përvojë hoteliere të qetë dhe autentike në brigjet e Shqipërisë. 24 dhoma, një restorant me pamje nga deti dhe një bar që zgjatet deri vonë — gjithçka e projektuar për t'u ndjerë si shtëpi, jo si hotel.",
      "about.stat1": "dhoma boutique",
      "about.stat2": "vlerësim mesatar",
      "about.stat3": "metra nga deti",
      "rooms.eyebrow": "Qëndrimi",
      "rooms.title": "Dhomat",
      "rooms.lead": "Zgjidh formatin që të përshtatet — çmimi ndryshon vetëm sipas ditës.",
      "rooms.dyshe.name": "Dhomë Dyshe",
      "rooms.dyshe.desc": "Hapësirë e ngrohtë me shtrat queen-size, ballkon me pamje nga deti dhe dizajn minimalist.",
      "rooms.katerreshe.name": "Dhomë Katërshe",
      "rooms.katerreshe.desc": "Ideale për familje apo grupe — dy shtretër dyshe, hapësirë ndenjeje dhe banjë e gjerë private.",
      "rooms.capacity": "mysafirë",
      "rooms.weekday": "Java",
      "rooms.weekend": "Fundjava",
      "rooms.perNight": "/ natë",
      "rooms.book": "Rezervo",
      "restaurant.eyebrow": "Shija",
      "restaurant.title": "Restoranti",
      "restaurant.text": "Kuzhinë mesdhetare e ripërpunuar — peshk i freskët nga deti ynë, vaj ulliri lokal dhe një menu që ndryshon me stinët. Mëngjes 07:00–10:30, darkë 19:00–23:00, tarracë me pamje nga deti.",
      "bar.eyebrow": "Pauza",
      "bar.title": "Bari",
      "bar.text": "Koktej-e artizanale, verëra vendase dhe kafe e pjekur në sasi të vogla — hapur nga mëngjesi herët deri vonë natën, me tarracë pranë detit për të ndjekur perëndimin e diellit.",
      "footer.heading.contact": "Kontakt",
      "footer.heading.follow": "Ndiqni",
      "footer.rights": "Të gjitha të drejtat e rezervuara.",
      "booking.back": "Kthehu te faqja kryesore",
      "booking.selectDates": "Zgjidh datat",
      "booking.instructions": "Kliko datën e hyrjes, pastaj datën e daljes. Datat gri janë të zëna.",
      "booking.checkin": "Hyrja",
      "booking.checkout": "Dalja",
      "booking.reset": "Rifillo zgjedhjen",
      "booking.priceTitle": "Përmbledhja e çmimit",
      "booking.weekdayNights": "netë × java",
      "booking.weekendNights": "netë × fundjavë",
      "booking.total": "Totali",
      "booking.yourInfo": "Të dhënat e tua",
      "booking.name": "Emri i plotë",
      "booking.phone": "Numri i telefonit",
      "booking.email": "Email",
      "booking.confirm": "Konfirmo rezervimin",
      "booking.selectDatesFirst": "Zgjidh fillimisht datat e hyrjes dhe daljes.",
      "booking.fillFields": "Ju lutem plotësoni të gjitha fushat.",
      "booking.success": "Rezervimi u konfirmua me sukses.",
      "booking.confirmedTitle": "Rezervimi juaj është konfirmuar",
      "booking.confNumber": "Numri i rezervimit",
      "booking.room": "Dhoma",
      "booking.nights": "Netë gjithsej",
      "booking.note": "Anulim falas deri në 48 orë para check-in. Email konfirmimi do t'ju dërgohet.",
      "booking.newBooking": "Bëj një rezervim tjetër"
    },
    en: {
      "nav.about": "About",
      "nav.rooms": "Rooms",
      "nav.restaurant": "Restaurant",
      "nav.bar": "Bar",
      "nav.booking": "Booking",
      "nav.contact": "Contact",
      "hero.eyebrow": "Albanian Riviera",
      "hero.title1": "The sea ahead,",
      "hero.title2": "calm within",
      "hero.lead": "Hotel Aurelia pairs sea views with modern minimalist design — every room, every meal and every moment made for you.",
      "hero.cta": "View rooms",
      "hero.reason1": "Direct sea views",
      "hero.reason2": "Authentic Mediterranean cuisine",
      "hero.reason3": "Spa & bar until late",
      "hero.reason4": "24/7 personal service",
      "about.eyebrow": "About us",
      "about.title": "Our story",
      "about.text": "Hotel Aurelia was born from the desire to bring a calm, authentic hospitality experience to the Albanian coast. 24 boutique rooms, a sea-view restaurant and a bar open until late — everything designed to feel like home, not a hotel.",
      "about.stat1": "boutique rooms",
      "about.stat2": "average rating",
      "about.stat3": "meters from the sea",
      "rooms.eyebrow": "Your stay",
      "rooms.title": "Rooms",
      "rooms.lead": "Pick the format that suits you — price only changes by day of week.",
      "rooms.dyshe.name": "Double Room",
      "rooms.dyshe.desc": "A warm space with a queen-size bed, sea-view balcony and minimalist design.",
      "rooms.katerreshe.name": "Quad Room",
      "rooms.katerreshe.desc": "Ideal for families or groups — two double beds, a lounge area and a spacious private bathroom.",
      "rooms.capacity": "guests",
      "rooms.weekday": "Weekday",
      "rooms.weekend": "Weekend",
      "rooms.perNight": "/ night",
      "rooms.book": "Book now",
      "restaurant.eyebrow": "Flavor",
      "restaurant.title": "Restaurant",
      "restaurant.text": "Reimagined Mediterranean cuisine — fresh fish from our own sea, local olive oil and a menu that changes with the seasons. Breakfast 07:00–10:30, dinner 19:00–23:00, sea-view terrace.",
      "bar.eyebrow": "The break",
      "bar.title": "Bar",
      "bar.text": "Artisanal cocktails, local wines and small-batch roasted coffee — open from early morning until late night, with a seaside terrace for watching the sunset.",
      "footer.heading.contact": "Contact",
      "footer.heading.follow": "Follow",
      "footer.rights": "All rights reserved.",
      "booking.back": "Back to homepage",
      "booking.selectDates": "Select dates",
      "booking.instructions": "Click the check-in date, then the check-out date. Grey dates are already booked.",
      "booking.checkin": "Check-in",
      "booking.checkout": "Check-out",
      "booking.reset": "Reset selection",
      "booking.priceTitle": "Price summary",
      "booking.weekdayNights": "nights × weekday",
      "booking.weekendNights": "nights × weekend",
      "booking.total": "Total",
      "booking.yourInfo": "Your details",
      "booking.name": "Full name",
      "booking.phone": "Phone number",
      "booking.email": "Email",
      "booking.confirm": "Confirm booking",
      "booking.selectDatesFirst": "Please select check-in and check-out dates first.",
      "booking.fillFields": "Please fill in all fields.",
      "booking.success": "Booking confirmed successfully.",
      "booking.confirmedTitle": "Your booking is confirmed",
      "booking.confNumber": "Booking number",
      "booking.room": "Room",
      "booking.nights": "Total nights",
      "booking.note": "Free cancellation up to 48 hours before check-in. A confirmation email will be sent to you.",
      "booking.newBooking": "Make another booking"
    }
  },
  t(key){
    return (this.dict[this.lang] && this.dict[this.lang][key]) || key;
  },
  setLang(lang){
    this.lang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    this.apply();
  },
  apply(){
    document.documentElement.lang = this.lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = this.t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.placeholder = this.t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll(".lang-toggle").forEach(btn => {
      btn.querySelectorAll("[data-lang]").forEach(s => s.classList.toggle("active", s.dataset.lang === this.lang));
    });
    document.dispatchEvent(new CustomEvent("langchange"));
  }
};

function initLanguageToggle(){
  document.querySelectorAll(".lang-toggle [data-lang]").forEach(btn => {
    btn.addEventListener("click", () => I18N.setLang(btn.dataset.lang));
  });
  I18N.apply();
}
