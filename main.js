/* =========================================================
   Ritual by Padam — site script
   ---------------------------------------------------------
   Edit CONFIG and MENU below to update the site content.
   ========================================================= */

const CONFIG = {
  // Reservation number from Ritual's Instagram posters
  phone: "+355 69 876 8519",
  whatsapp: "355698768519", // digits only, international format — reservation requests are sent here
  email: "", // e.g. "hello@ritualbypadam.al" — row is hidden while empty
  // TODO: confirm Ritual's address (currently Padam's public listing)
  address: "Rruga Papa Gjon Pali II, Tiranë, Albania",
  mapQuery: "Padam Boutique Hotel, Tirana",
  // 0 = Sunday … 6 = Saturday. null = closed.
  hours: [
    { en: "Sunday", sq: "E diel", open: "10:00", close: "23:30" },
    { en: "Monday", sq: "E hënë", open: null, close: null },
    { en: "Tuesday", sq: "E martë", open: "18:00", close: "00:00" },
    { en: "Wednesday", sq: "E mërkurë", open: "18:00", close: "00:00" },
    { en: "Thursday", sq: "E enjte", open: "18:00", close: "02:00" },
    { en: "Friday", sq: "E premte", open: "18:00", close: "02:00" },
    { en: "Saturday", sq: "E shtunë", open: "10:00", close: "02:00" },
  ],
  bookingTimes: ["10:00", "11:00", "12:00", "13:00", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30"],
};

/* Menu content — names stay the same in both languages, descriptions are translated.
   tag: optional small badge (e.g. "V" for vegetarian, "Signature"). */
const MENU = {
  food: [
    {
      group: { en: "To begin", sq: "Për të filluar" },
      items: [
        { name: "Sourdough & cultured butter", price: 450, en: "House loaf, whipped butter, Lezhë sea salt.", sq: "Bukë e shtëpisë, gjalpë i rrahur, kripë deti nga Lezha.", tag: "V" },
        { name: "Byrek, reimagined", price: 750, en: "Crisp filo, wild greens, aged gjizë, chilli honey.", sq: "Peta krokante, zarzavate të egra, gjizë e regjur, mjaltë me djegës.", tag: "V" },
        { name: "Tuna crudo", price: 1400, en: "Adriatic tuna, blood orange, fennel, Albanian olive oil.", sq: "Ton i Adriatikut, portokall i kuq, finok, vaj ulliri shqiptar." },
        { name: "Truffle egg", price: 1200, en: "Slow-cooked egg, yogurt sauce, charred broccoli, black truffle.", sq: "Vezë e gatuar ngadalë, salcë kosi, brokoli i pjekur, tartuf i zi.", tag: "Signature" },
      ],
    },
    {
      group: { en: "From the fire", sq: "Nga zjarri" },
      items: [
        { name: "Lamb shoulder", price: 2400, en: "Twelve-hour lamb, smoked aubergine, pomegranate jus.", sq: "Qengj i gatuar 12 orë, patëllxhan i tymosur, lëng shege." },
        { name: "Sea bass in salt crust", price: 2600, en: "Whole fish for two, lemon, wild herbs, grilled greens.", sq: "Peshk i plotë për dy, limon, barishte të egra, zarzavate në skarë." },
        { name: "Dry-aged ribeye", price: 3800, en: "40-day aged, bone marrow butter, ember potatoes.", sq: "I regjur 40 ditë, gjalpë me palcë, patate në prush." },
        { name: "Mushroom tavë", price: 1500, en: "Forest mushrooms baked in clay, polenta, sage.", sq: "Kërpudha pylli të pjekura në tavë balte, polentë, sherebelë.", tag: "V" },
      ],
    },
    {
      group: { en: "Sushi", sq: "Sushi" },
      items: [
        { name: "All-you-can-eat sushi", price: 2500, en: "Every Saturday 19:00 – 22:00 · per person. Served fresh and without limits.", sq: "Çdo të shtunë 19:00 – 22:00 · për person. I freskët dhe pa limit.", tag: "Saturday" },
        { name: "Salmon nigiri", price: 900, en: "Torched salmon, shiso, sweet soy.", sq: "Salmon i djegur lehtë, shiso, soje e ëmbël." },
        { name: "Prawn & avocado roll", price: 1100, en: "Tempura prawn, avocado, sesame, spicy mayo.", sq: "Karkalec tempura, avokado, susam, majonezë pikante." },
      ],
    },
    {
      group: { en: "To finish", sq: "Për të mbyllur" },
      items: [
        { name: "Trileçe", price: 650, en: "Three-milk cake, burnt caramel, sea salt.", sq: "Ëmbëlsirë me tre qumështe, karamel i djegur, kripë deti." },
        { name: "Fig & walnut", price: 700, en: "Roasted figs, walnut ice cream, mountain honey.", sq: "Fiq të pjekur, akullore arre, mjaltë mali." },
      ],
    },
  ],
  cocktails: [
    {
      group: { en: "Ritual signatures", sq: "Firmat e Ritual" },
      items: [
        { name: "The Ritual", price: 1100, en: "Raki infused with mountain tea, honey, lemon, smoke.", sq: "Raki me çaj mali, mjaltë, limon, tym.", tag: "Signature" },
        { name: "Pyramid Old Fashioned", price: 1200, en: "Bourbon, fig leaf, walnut bitters.", sq: "Bourbon, gjethe fiku, bitter arre." },
        { name: "Blloku Spritz", price: 950, en: "Bitter orange, sparkling wine, sage.", sq: "Portokall i hidhur, verë e gazuar, sherebelë." },
        { name: "Midnight Negroni", price: 1100, en: "Gin, coffee-infused vermouth, Campari.", sq: "Xhin, vermut me kafe, Campari." },
        { name: "Cosmopolitan", price: 1000, en: "Vodka, orange liqueur, fresh lime juice, cranberry juice, orange peel.", sq: "Vodka, liker portokalli, lëng limoni të freskët, lëng boronice, lëkurë portokalli." },
        { name: "Grapefruit Paloma", price: 950, en: "Tequila, pink grapefruit, lime, soda, salted rim.", sq: "Tekila, grejpfrut rozë, lime, sodë, buzë me kripë." },
      ],
    },
    {
      group: { en: "Zero proof", sq: "Pa alkool" },
      items: [
        { name: "Garden Ritual", price: 650, en: "Cucumber, basil, elderflower, soda.", sq: "Kastravec, borzilok, lule shtogu, sodë." },
        { name: "Sour Cherry Fizz", price: 650, en: "Sour cherry, verjus, tonic.", sq: "Vishnje, lëng rrushi të papjekur, tonik." },
      ],
    },
  ],
  wine: [
    {
      group: { en: "By the glass", sq: "Me gotë" },
      items: [
        { name: "Shesh i Bardhë", price: 700, en: "Albania — crisp, citrus, white flowers.", sq: "Shqipëri — e freskët, agrume, lule të bardha." },
        { name: "Kallmet", price: 850, en: "Albania — dark cherry, spice, soft tannins.", sq: "Shqipëri — qershi e errët, erëza, tanine të buta." },
        { name: "Vranac", price: 800, en: "Montenegro — plum, pepper, full-bodied.", sq: "Mal i Zi — kumbull, piper, e plotë." },
        { name: "Orange Pulës", price: 900, en: "Albania — skin-contact, apricot, tea.", sq: "Shqipëri — kontakt me lëkurën, kajsi, çaj." },
      ],
    },
    {
      group: { en: "Sparkling", sq: "Të gazuara" },
      items: [
        { name: "Prosecco Superiore", price: 900, en: "Italy — fine bubbles, green apple.", sq: "Itali — flluska të imëta, mollë jeshile." },
        { name: "Champagne Brut", price: 2200, en: "France — brioche, citrus, mineral.", sq: "Francë — brioshe, agrume, minerale." },
      ],
    },
  ],
  brunch: [
    {
      group: { en: "Weekend mornings", sq: "Mëngjeset e fundjavës" },
      items: [
        { name: "Ritual breakfast", price: 1100, en: "Eggs, village cheese, olives, tomatoes, warm bread.", sq: "Vezë, djathë fshati, ullinj, domate, bukë e ngrohtë." },
        { name: "Turkish eggs", price: 950, en: "Poached eggs, garlic yogurt, chilli butter.", sq: "Vezë të ziera, kos me hudhër, gjalpë me djegës.", tag: "V" },
        { name: "Belgian waffles", price: 850, en: "Crisp waffles, fresh strawberries and blueberries, chocolate sauce.", sq: "Vafla krokante, luleshtrydhe e boronica të freskëta, salcë çokollate.", tag: "V" },
        { name: "Salmon & poached eggs", price: 1150, en: "Smoked salmon on toasted sourdough, poached eggs, herb oil.", sq: "Salmon i tymosur mbi bukë të thekur, vezë poshe, vaj me barishte." },
        { name: "Fresh juice", price: 450, en: "Watermelon, orange or seasonal blend.", sq: "Shalqi, portokall ose përzierje sezonale." },
      ],
    },
  ],
};

/* Translations — English is the HTML default; Albanian strings here. */
const I18N = {
  sq: {
    "nav.story": "Historia",
    "nav.menu": "Menuja",
    "nav.rituals": "Ritualet",
    "nav.gallery": "Galeria",
    "nav.visit": "Na vizitoni",
    "nav.reserve": "Rezervo",
    "hero.eyebrow": "Tiranë · Restorant & Kokteil Bar",
    "hero.tag": "Ha ngadalë. Pi mirë. Qëndro pak më gjatë.",
    "hero.cta1": "Rezervo një tavolinë",
    "hero.cta2": "Shiko menunë",
    "story.eyebrow": "Historia jonë",
    "story.title": "Çdo mbrëmje<br><em>është një ceremoni.</em>",
    "story.p1": "Ritual është shtëpia më e re e familjes Padam — një vend i ndërtuar rreth kënaqësive të vogla që e bëjnë një natë të paharrueshme: gota e parë, pjata e ndarë, qiriu që digjet ngadalë.",
    "story.p2": "Kuzhina jonë gatuan me atë që fermerët shqiptarë na sjellin çdo mëngjes, e ripunuar me teknikë mesdhetare dhe e shërbyer pa nxitim. Bari përgatit koktej sezonalë dhe verëra nga prodhues të vegjël të Ballkanit e më gjerë.",
    "story.s1": "ferma vendase",
    "story.s2": "verëra në listë",
    "story.s3": "porosia e fundit",
    "quote.text": "“Një ritual është thjesht një zakon për të cilin je dashuruar.”",
    "quote.cite": "— Kuzhina e Ritual",
    "menu.eyebrow": "Menuja",
    "menu.title": "Sezonale, <em>e sinqertë,</em> për të ndarë.",
    "menu.tab.food": "Kuzhina",
    "menu.tab.cocktails": "Koktejet",
    "menu.tab.wine": "Vera",
    "menu.tab.brunch": "Brunch",
    "menu.note": "Çmimet në Lekë (ALL). Ju lutem na tregoni për çdo alergji — menuja jonë ndryshon me stinët.",
    "rituals.eyebrow": "Ritualet",
    "rituals.title": "Nga drita e parë <em>deri në porosinë e fundit.</em>",
    "rituals.c1.time": "Çdo ditë · nga ora 09:00",
    "rituals.c1.title": "Rituali i Mëngjesit",
    "rituals.c1.text": "Mëngjes dhe brunch pa nxitim — vafla me fruta të freskëta, vezë poshe mbi salmon të tymosur, lëngje të freskëta dhe një kafe e mirë.",
    "rituals.c2.time": "Çdo të shtunë · 19:00 – 22:00",
    "rituals.c2.title": "E shtuna e Sushit",
    "rituals.c2.text": "Sushi pa limit, i freskët — zbuloni një botë shijesh, kafshatë pas kafshate. 2 500 lekë për person.",
    "rituals.c3.time": "E enjte – e shtunë · 21:00 deri vonë",
    "rituals.c3.title": "Netë Live & DJ",
    "rituals.c3.text": "DJ të ftuar, muzikë live dhe koktej për pas errësirës — aty ku nata gjen ritmin e saj. Ndiqni Instagramin tonë për programin e javës.",
    "events.eyebrow": "Evente private",
    "events.title": "Bëje <em>ritualin</em> tënd.",
    "events.text": "Ditëlindje, darka para dasmës, prezantime dhe tavolina të gjata deri në 80 të ftuar. Ekipi ynë do të krijojë me ju menunë, muzikën dhe atmosferën.",
    "events.cta": "Planifiko një event",
    "gallery.eyebrow": "Galeria",
    "gallery.title": "Momente <em>në Ritual.</em>",
    "reserve.eyebrow": "Rezervime",
    "reserve.title": "Na ruani <em>një vend.</em>",
    "reserve.text": "Rezervoni online dhe ne do t’ju konfirmojmë në WhatsApp. Për grupe më të mëdha se 8 persona ose për evente private, ju lutem na telefononi.",
    "reserve.phone": "Telefon",
    "form.name": "Emri",
    "form.phone": "Telefoni",
    "form.date": "Data",
    "form.time": "Ora",
    "form.guests": "Persona",
    "form.occasion": "Rasti (opsionale)",
    "form.occ.dinner": "Darkë",
    "form.occ.brunch": "Brunch",
    "form.occ.bday": "Ditëlindje",
    "form.occ.date": "Takim romantik",
    "form.occ.biz": "Biznes",
    "form.notes": "Shënime",
    "form.submit": "Kërko rezervim",
    "visit.eyebrow": "Na vizitoni",
    "visit.title": "Na gjeni <em>në Tiranë.</em>",
    "visit.address": "Adresa",
    "visit.directions": "Merr udhëzimet ↗",
    "visit.hours": "Orari",
    "footer.news": "Mësoni të parët për menutë dhe netët e reja",
    "footer.top": "Kthehu lart ↑",
  },
  msg: {
    en: {
      closed: "Closed",
      invalid: "Please fill in your name, phone, date and time.",
      sent: "Opening WhatsApp — we’ll confirm your table shortly.",
      nl: "Thank you — you’re on the list.",
      nlBad: "Please enter a valid email.",
      waIntro: "Hello Ritual! I'd like to request a reservation:",
    },
    sq: {
      closed: "Mbyllur",
      invalid: "Ju lutem plotësoni emrin, telefonin, datën dhe orën.",
      sent: "Po hapet WhatsApp — do t’ju konfirmojmë tavolinën së shpejti.",
      nl: "Faleminderit — jeni në listë.",
      nlBad: "Ju lutem shkruani një email të vlefshëm.",
      waIntro: "Përshëndetje Ritual! Dëshiroj të bëj një rezervim:",
    },
  },
};

/* ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const storage = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};

let lang = storage.get("ritual-lang") === "sq" ? "sq" : "en";
const t = (key) => I18N.msg[lang][key];

/* ---------- Intro ---------- */
window.addEventListener("load", () => {
  setTimeout(() => document.documentElement.classList.add("is-loaded"), 700);
});
// Safety net if load is slow (fonts/map)
setTimeout(() => document.documentElement.classList.add("is-loaded"), 2500);

/* ---------- Logo: drop assets/img/logo.svg (or .png) and it replaces the text wordmark ---------- */
(function loadLogo(candidates) {
  if (!candidates.length) return;
  const probe = new Image();
  probe.onload = () => {
    $$(".nav__logo, .footer__brand, .curtain").forEach((el) => {
      const img = document.createElement("img");
      img.src = probe.src;
      img.alt = "Ritual by Padam";
      img.className = "logo__img";
      el.classList.add("has-logo");
      el.prepend(img);
    });
  };
  probe.onerror = () => loadLogo(candidates.slice(1));
  probe.src = candidates[0];
})(["assets/img/logo.svg", "assets/img/logo.png"]);

/* ---------- Real photos: drop files into assets/img and they replace the art ---------- */
$$("[data-img]").forEach((el) => {
  const img = new Image();
  img.className = "photo";
  img.alt = "";
  img.decoding = "async";
  img.loading = el.closest(".hero") ? "eager" : "lazy";
  img.onload = () => img.classList.add("is-loaded");
  img.onerror = () => img.remove(); // no photo yet → keep the CSS artwork
  img.src = el.dataset.img;
  el.prepend(img);
});

/* ---------- Menu rendering ---------- */
function formatPrice(n) {
  return n.toLocaleString("en-US").replace(/,/g, " ") + " L";
}
function renderMenu() {
  Object.entries(MENU).forEach(([key, groups]) => {
    const panel = $(`[data-panel="${key}"]`);
    if (!panel) return;
    panel.innerHTML = groups
      .map(
        (g) => `
        <div class="menu__group">
          <h3>${g.group[lang]}</h3>
          ${g.items
            .map(
              (it) => `
            <div class="dish">
              <span class="dish__name">${it.name}${it.tag ? `<small>${it.tag}</small>` : ""}</span>
              <span class="dish__price">${formatPrice(it.price)}</span>
              <p class="dish__desc">${it[lang]}</p>
            </div>`
            )
            .join("")}
        </div>`
      )
      .join("");
  });
}

$$(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    $$(".tab").forEach((b) => { b.classList.toggle("is-active", b === tab); b.setAttribute("aria-selected", b === tab); });
    $$(".menu__panel").forEach((p) => p.classList.toggle("is-active", p.dataset.panel === tab.dataset.tab));
  });
});

/* ---------- Hours / contact ---------- */
function renderInfo() {
  const today = new Date().getDay();
  // Display Monday → Sunday
  const order = [1, 2, 3, 4, 5, 6, 0];
  $(".js-hours").innerHTML = order
    .map((d) => {
      const h = CONFIG.hours[d];
      const time = h.open ? `${h.open} – ${h.close}` : t("closed");
      return `<li class="${d === today ? "is-today" : ""}"><span>${h[lang]}</span><span>${time}</span></li>`;
    })
    .join("");
}

function setupContact() {
  const phone = $(".js-phone");
  phone.textContent = CONFIG.phone;
  phone.href = "tel:" + CONFIG.phone.replace(/\s/g, "");
  const email = $(".js-email");
  if (CONFIG.email) { email.textContent = CONFIG.email; email.href = "mailto:" + CONFIG.email; }
  else email.closest("li").remove();
  $(".js-address").textContent = CONFIG.address;
  const q = encodeURIComponent(CONFIG.mapQuery);
  $(".js-directions").href = `https://www.google.com/maps/search/?api=1&query=${q}`;
  $(".js-map").src = `https://www.google.com/maps?q=${q}&output=embed`;
  $(".js-year").textContent = new Date().getFullYear();
}

/* ---------- i18n ---------- */
const defaults = new Map();
$$("[data-i18n]").forEach((el) => defaults.set(el, el.textContent));
$$("[data-i18n-html]").forEach((el) => defaults.set(el, el.innerHTML));

function applyLang() {
  document.documentElement.lang = lang;
  const dict = I18N.sq;
  $$("[data-i18n]").forEach((el) => {
    const v = lang === "sq" ? dict[el.dataset.i18n] : null;
    el.textContent = v ?? defaults.get(el);
  });
  $$("[data-i18n-html]").forEach((el) => {
    const v = lang === "sq" ? dict[el.dataset.i18nHtml] : null;
    el.innerHTML = v ?? defaults.get(el);
  });
  $$(".lang [data-lang]").forEach((s) => s.classList.toggle("is-active", s.dataset.lang === lang));
  renderMenu();
  renderInfo();
}
$(".lang").addEventListener("click", () => {
  lang = lang === "en" ? "sq" : "en";
  storage.set("ritual-lang", lang);
  applyLang();
});

/* ---------- Nav behaviour ---------- */
const nav = $(".nav");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 40);
  nav.classList.toggle("is-hidden", y > lastY && y > 600 && !document.body.classList.contains("is-drawer"));
  lastY = y;
}, { passive: true });

const burger = $(".burger");
burger.addEventListener("click", () => {
  const open = document.body.classList.toggle("is-drawer");
  burger.setAttribute("aria-expanded", open);
  $(".drawer").setAttribute("aria-hidden", !open);
});
$$(".drawer a").forEach((a) => a.addEventListener("click", () => {
  document.body.classList.remove("is-drawer");
  burger.setAttribute("aria-expanded", false);
}));

// Highlight current section in nav
const sections = $$("main section[id]");
const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      $$(".nav__links a").forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => sectionObs.observe(s));

/* ---------- Reveal + counters ---------- */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    revealObs.unobserve(e.target);
    $$("[data-count]", e.target).forEach(countUp);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
$$(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  revealObs.observe(el);
});

function countUp(el) {
  const end = +el.dataset.count;
  const dur = 1600;
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Parallax ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const parallaxEls = $$(".parallax");
if (!reduceMotion && parallaxEls.length) {
  const update = () => {
    const vh = window.innerHeight;
    parallaxEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      const raw = (r.top + r.height / 2 - vh / 2) * +el.dataset.speed;
      const offset = Math.max(-70, Math.min(70, raw));
      el.style.setProperty("--py", `${offset.toFixed(1)}px`);
    });
  };
  window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  update();
}

/* ---------- Gallery lightbox ---------- */
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = '<div class="lightbox__inner media"></div>';
document.body.appendChild(lightbox);
$$(".g").forEach((g) => g.addEventListener("click", () => {
  $(".lightbox__inner", lightbox).innerHTML = g.innerHTML;
  lightbox.classList.add("is-open");
}));
lightbox.addEventListener("click", () => lightbox.classList.remove("is-open"));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lightbox.classList.remove("is-open"); });

/* ---------- Reservation form → WhatsApp ---------- */
const form = $(".form");
const timeSel = form.elements.time;
timeSel.innerHTML = CONFIG.bookingTimes.map((x) => `<option>${x}</option>`).join("");
timeSel.value = "20:00";
const dateInput = form.elements.date;
const todayISO = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = todayISO;
dateInput.value = todayISO;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = $(".form__msg");
  const required = ["name", "phone", "date", "time"];
  let ok = true;
  required.forEach((n) => {
    const f = form.elements[n];
    const bad = !f.value.trim();
    f.classList.toggle("is-invalid", bad);
    if (bad) ok = false;
  });
  if (!ok) { msg.textContent = t("invalid"); return; }

  const d = Object.fromEntries(new FormData(form));
  const lines = [
    t("waIntro"),
    `• ${d.name}`,
    `• ${d.date} @ ${d.time}`,
    `• ${d.guests} ${lang === "sq" ? "persona" : "guests"}`,
    d.occasion ? `• ${d.occasion}` : "",
    `• ${d.phone}`,
    d.notes ? `• ${d.notes}` : "",
  ].filter(Boolean);
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  msg.textContent = t("sent");
});

/* ---------- Newsletter (front-end only; connect to your provider) ---------- */
$(".newsletter").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#nl");
  const label = $(".newsletter label");
  if (!/^\S+@\S+\.\S+$/.test(input.value)) { label.textContent = t("nlBad"); return; }
  label.textContent = t("nl");
  input.value = "";
});

/* ---------- Cursor ---------- */
const cursor = $(".cursor");
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  window.addEventListener("mousemove", (e) => {
    cursor.classList.add("is-on");
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
  document.addEventListener("mouseover", (e) => {
    cursor.classList.toggle("is-big", !!e.target.closest("a, button, .g, .card"));
  });
  document.addEventListener("mouseleave", () => cursor.classList.remove("is-on"));
}

/* ---------- Init ---------- */
setupContact();
applyLang();
