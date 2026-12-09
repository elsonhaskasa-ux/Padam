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
  address: "Rruga Papa Gjon Pali II, Tiranë, Albania",
  mapQuery: "Padam Boutique Hotel, Tirana",
  // 0 = Sunday … 6 = Saturday. null = closed.
  hours: [
    { en: "Sunday", sq: "E diel", open: "07:30", close: "23:30" },
    { en: "Monday", sq: "E hënë", open: "07:30", close: "00:00" },
    { en: "Tuesday", sq: "E martë", open: "07:30", close: "00:00" },
    { en: "Wednesday", sq: "E mërkurë", open: "07:30", close: "00:00" },
    { en: "Thursday", sq: "E enjte", open: "07:30", close: "02:00" },
    { en: "Friday", sq: "E premte", open: "07:30", close: "02:00" },
    { en: "Saturday", sq: "E shtunë", open: "07:30", close: "02:00" },
  ],
  bookingTimes: ["07:30", "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "15:00", "16:00", "17:00", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30"],
};

/* Menu content — taken from Ritual's printed menus (Brunch, Kitchen, Sushi, Cocktails).
   Each item: name, price in ALL (number, or [a, b] for two sizes), English (en) and Albanian (sq)
   description, and an optional tag — a plain string or { en, sq }. */
const S = (en, sq) => ({ en, sq: sq ?? en }); // helper: same text when sq omitted
const MENU = {
  food: [
    {
      group: S("Side dishes", "Pjata anësore"),
      items: [
        { name: "French Fries with Grana", price: 500, ...S("Fries with Grana cheese.", "Patate të skuqura me djathë Grana.") },
        { name: "Bruschetta with Smoked Salmon", price: 450, ...S("Bruschetta topped with smoked salmon.", "Brusketa me salmon të tymosur.") },
        { name: "Chicken Fingers with Almonds", price: 600, ...S("Crispy chicken pieces with almonds.", "Copa pule krokante me bajame.") },
        { name: "Bao Buns", price: 800, ...S("Bao buns with crispy shrimp, guacamole and spicy sauce.", "Bukë bao me karkalec krokant, guacamole dhe salcë pikante.") },
        { name: "Mini Tacos", price: 900, ...S("Mini tacos with Angus brisket, barbecue sauce and sour cream.", "Mini taco me mish gjoksi Angus, salcë barbecue dhe krem të freskët.") },
        { name: "Classic Burger", price: 900, ...S("Beef patty, pickles, lettuce, cheddar, caramelised onions and fries.", "Burger klasik me qofte viçi, kastravec, sallatë jeshile, djathë çedar, qepë të karamelizuara dhe patate të skuqura.") },
        { name: "Crunchy Shrimp", price: 900, ...S("Crispy shrimp with pistachio and sweet chili sauce.", "Karkaleca krokantë me fëstëk dhe salcë sweet chili (e ëmbël-pikante).") },
        { name: "Mac and Cheese", price: 900, ...S("Macaroni with cheese.", "Makarona me djathë.") },
        { name: "Cold Cuts", price: [800, 1600], tag: S("2 / 4 people", "2 / 4 persona"), ...S("Sharing board for 2 or 4: brie, Grana, mozzarella, scamorza, tahini, mortadella, bresaola, baked “milanese” cheese and cherry jam.", "Pjatë me produkte të ftohta për 2 ose 4 persona: brie, Grana, mocarela, djathë Scamorza, tahini, mortadela, bresaola, djathë i pjekur “milanese” dhe reçel qershie.") },
      ],
    },
    {
      group: S("Salads", "Sallata"),
      items: [
        { name: "Burrata Pugliese", price: 600, ...S("Burrata, cherry tomatoes, Genovese pesto.", "Burrata, domate qershi, pesto gjenoveze.") },
        { name: "Ritual Salad", price: 650, ...S("Mixed greens, avocado, brie, dried figs, cherry tomatoes.", "Mix sallate, avokado, brie, fiq të thatë, domate qershi.") },
      ],
    },
    {
      group: S("Bowls"),
      items: [
        { name: "Chicken Fillet", price: 780, ...S("Cherry tomatoes, avocado, cucumber, corn, basmati rice.", "Domate qershi, avokado, kastravec, misër, oriz basmati.") },
        { name: "Salmon Fillet", price: 930, ...S("Avocado, cherry tomatoes, basmati rice, cucumber, red beans.", "Avokado, domate qershi, oriz basmati, kastravec, fasule të kuqe.") },
        { name: "Shrimp Quinoa", price: 880, ...S("Salmon, avocado, Philadelphia, spicy mayo.") },
      ],
    },
    {
      group: S("Desserts", "Ëmbëlsira"),
      items: [
        { name: "Chocolate Soufflé", price: 600, ...S("Ice cream, biscuit, seasonal fruit.", "Akullore, biskotë, fruta të stinës.") },
        { name: "Classic Tiramisu", price: 500, ...S("The classic tiramisu.", "Tiramisu klasike.") },
      ],
    },
  ],
  sushi: [
    {
      group: S("Every Saturday", "Çdo të shtunë"),
      items: [
        { name: "All-you-can-eat Sushi", price: 2500, tag: S("per person", "për person"), ...S("Saturdays 19:00 – 22:00. Your Saturday ritual, served fresh and without limits.", "E shtunë 19:00 – 22:00. Rituali juaj i së shtunës, i freskët dhe pa limit.") },
      ],
    },
    {
      group: S("Classic rolls", "Rolle klasike"),
      items: [
        { name: "Spicy Ebi", price: 950, ...S("Shrimp, spicy mayo.") },
        { name: "California Roll", price: 1200, ...S("Crab, avocado, unagi, mango cream.") },
        { name: "Tuna Tartare Roll", price: 1700, ...S("Tuna, avocado, herbs, spicy mayo.") },
        { name: "Hoso", price: 500, ...S("Sea bass, salmon, tuna, avocado.") },
        { name: "Crunchy Roll", price: 1800, ...S("Salmon, avocado, Philadelphia, spicy mayo.") },
      ],
    },
    {
      group: S("Special maki rolls", "Maki speciale"),
      items: [
        { name: "Golden Tuna Truffle", price: 2200, ...S("Truffle, tuna, cucumber, spicy mayo.") },
        { name: "Sweet Salmon", price: 1000, ...S("Salmon tartare, avocado, cucumber, spicy mayo.") },
        { name: "Sweet & Spicy", price: 1600, ...S("Salmon, sea bass, shrimp, Philadelphia, avocado, spicy mayo.") },
        { name: "White Tail Roll", price: 1600, ...S("Hamachi, ponzu, herbs, cucumber, torched hamachi.") },
        { name: "Tri Color Roll", price: 1800, ...S("Sea bass / hamachi, tuna, salmon, herbs, cucumber, avocado.") },
        { name: "Violet Sea Roll", price: 1500, ...S("Violet, sea bass, cucumber, spicy mayo, unagi.") },
      ],
    },
    {
      group: S("Sashimi & nigiri"),
      items: [
        { name: "Sashimi", price: 450, ...S("Salmon, tuna, sea bass.") },
        { name: "Sashimi Mix", price: 650, ...S("Salmon, avocado, ponzu.") },
        { name: "Nigiri", price: 450, ...S("Salmon, tuna, sea bass.") },
        { name: "Nigiri Mix", price: 650, ...S("A selection of nigiri.", "Përzgjedhje nigiri.") },
      ],
    },
    {
      group: S("Tartare"),
      items: [
        { name: "Tuna Tartare", price: 950, ...S("Tuna, ponzu, avocado, spicy mayo.") },
        { name: "Salmon Tartare", price: 900, ...S("Salmon, avocado, ponzu.") },
      ],
    },
    {
      group: S("Specials", "Speciale"),
      items: [
        { name: "Shrimp Tempura", price: 850, ...S("Tempura shrimp.") },
        { name: "Ocean Trio", price: 800, ...S("Salmon, tuna, sea bass.") },
      ],
    },
  ],
  cocktails: [
    {
      group: S("Signature cocktails", "Koktejet firmë"),
      items: [
        { name: "My Ritual", price: 1000, tag: S("Sour", "I thartë"), ...S("Hendrick’s gin, St-Germain, lime juice, orange bitters.") },
        { name: "Blush Hour", price: 1000, tag: S("Sweet", "I ëmbël"), ...S("Grey Goose vodka, maraschino liqueur, elderflower liqueur, lime juice.") },
        { name: "Kumquat Kiss", price: 1000, tag: S("Medium", "Mesatar"), ...S("Hennessy V.S., honey, kumquat, fresh mint.") },
        { name: "Fizz Poison", price: 1000, tag: S("Sour", "I thartë"), ...S("Hendrick’s gin, fresh raspberries, jasmine, lemon juice.") },
        { name: "Tropical Crash", price: 1000, tag: S("Medium", "Mesatar"), ...S("Bacardí Carta Blanca, Havana Club 7 Años, triple sec, pineapple juice, lime juice.") },
      ],
    },
  ],
  brunch: [
    {
      group: S("Brunch"),
      items: [
        { name: "Pistachio Croissant", price: 200, ...S("Croissant with pistachio.", "Kroasant me fëstëk.") },
        { name: "Nutella Croissant", price: 200, ...S("Croissant with Nutella.", "Kroasant me Nutella.") },
        { name: "Salted Croissant", price: 250, ...S("Philadelphia, prosciutto, mixed greens, cherry tomatoes.", "Philadelphia, proshutë, miks sallate, pomodorini.") },
        { name: "Homemade Muesli", price: 450, ...S("Oats, banana, blueberries, honey.", "Tërshërë, banane, boronicë, mjaltë.") },
        { name: "Pancakes", price: 500, ...S("Nutella, strawberries, blueberries, raspberries, hazelnuts.", "Nutella, luleshtrydhe, boronicë, mjedër, lajthi.") },
        { name: "Royal Baguette", price: 500, ...S("Scrambled eggs, pancetta, crème fraîche, cherry tomatoes.", "Vezë skrembell, pancetë, krem fresh, pomodorini.") },
        { name: "Avocado Toast", price: 550, ...S("Avocado cream, poached egg, hollandaise sauce.", "Krem avokadoje, vezë poché, salcë hollandeze.") },
        { name: "Waffle", price: 550, ...S("Nutella, fresh fruit, blueberries.", "Nutella, fruta të freskëta, boronicë.") },
        { name: "Classic Breakfast", price: 600, ...S("Two eggs, avocado, cherry tomatoes, cucumber, white cheese.", "2 vezë, avokado, pomodorini, kastravec, djathë i bardhë.") },
        { name: "Salmon Toast", price: 670, ...S("Poached egg, crème fraîche, smoked salmon, spring onion.", "Vezë poché, krem fresh, salmon i tymosur, qepë të njoma.") },
        { name: "Burrata Sandwich", price: 670, ...S("Baguette, burrata, basil pesto, mixed greens, sun-dried tomatoes.", "Bagetë, burrata, pesto borziloku, miks sallate, domate të thata.") },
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
    "hero.tag": "Rituali yt i përditshëm.",
    "hero.cta1": "Rezervo një tavolinë",
    "hero.cta2": "Shiko menunë",
    "hero.cta3": "Na telefononi",
    "story.eyebrow": "Historia jonë",
    "story.title": "Çdo mbrëmje<br><em>është një ceremoni.</em>",
    "story.p1": "Ritual është shtëpia më e re e familjes Padam — një vend i ndërtuar rreth kënaqësive të vogla që e bëjnë një ditë të paharrueshme: kafeja e mëngjesit, pjata që ndahet me të tjerët, gota e parë e mbrëmjes.",
    "story.p2": "Gatuajmë vetëm me përbërësit më të mirë, të zgjedhur me kujdes dhe të përgatitur me përkushtim, dhe i shërbejmë pa nxitim. Nga brunch-i te sushi e koktejet tona të veçanta, çdo pjatë dhe çdo gotë është bërë për t’u kujtuar.",
    "story.s1": "hapur çdo ditë",
    "story.v2": "E shtunë",
    "story.s2": "e shtuna e sushit",
    "story.v3": "Enj–Sht",
    "story.s3": "netë live & DJ",
    "quote.text": "“Një ritual është thjesht një zakon për të cilin je dashuruar.”",
    "quote.cite": "— Kuzhina e Ritual",
    "menu.eyebrow": "Menuja",
    "menu.title": "Sezonale, <em>e sinqertë,</em> për t’u ndarë.",
    "menu.tab.food": "Kuzhina",
    "menu.tab.cocktails": "Koktejet",
    "menu.tab.sushi": "Sushi",
    "menu.tab.brunch": "Brunch",
    "menu.note": "Çmimet në Lekë (ALL). Ju lutem na tregoni për çdo alergji.",
    "rituals.eyebrow": "Ritualet",
    "rituals.title": "Nga drita e parë <em>deri në porosinë e fundit.</em>",
    "rituals.c1.time": "Çdo ditë · nga ora 07:30",
    "rituals.c1.title": "Rituali i Mëngjesit",
    "rituals.c1.text": "Mëngjes dhe brunch pa nxitim — vafla me fruta të freskëta, vezë poshe mbi salmon të tymosur, lëngje të freskëta dhe një kafe e mirë.",
    "rituals.c2.time": "Çdo të shtunë · 19:00 – 22:00",
    "rituals.c2.title": "E shtuna e Sushit",
    "rituals.c2.text": "Sushi pa limit, i freskët — zbuloni një botë shijesh, kafshatë pas kafshate. 2 500 lekë për person.",
    "rituals.c3.time": "E enjte – e shtunë · 21:00 deri vonë",
    "rituals.c3.title": "Netë Live & DJ",
    "rituals.c3.text": "DJ të ftuar, muzikë live dhe koktej për netët e vona — aty ku nata gjen ritmin e saj. Ndiqni Instagramin tonë për programin e javës.",
    "events.eyebrow": "Evente private",
    "events.title": "Bëje <em>ritualin</em> tënd.",
    "events.text": "Ditëlindje, festime, prezantime dhe tavolina të gjata me miqtë. Ekipi ynë do të krijojë me ju menunë, muzikën dhe atmosferën.",
    "events.cta": "Planifiko një event",
    "gallery.eyebrow": "Galeria",
    "gallery.title": "Momente <em>në Ritual.</em>",
    "gallery.all": "Të gjitha",
    "gallery.food": "Ushqim",
    "gallery.drinks": "Pije",
    "gallery.space": "Ambienti",
    "gallery.more": "Shfaq më shumë",
    "reserve.eyebrow": "Rezervime",
    "reserve.title": "Na ruani <em>një vend.</em>",
    "reserve.text": "Rezervoni online dhe ne do t’ju konfirmojmë në WhatsApp. Për grupe më të mëdha se 8 persona ose për evente private, ju lutem na telefononi.",
    "reserve.phone": "Telefon",
    "form.name": "Emri",
    "form.phone": "Telefoni",
    "form.date": "Data",
    "form.time": "Ora",
    "form.guests": "Persona",
    "form.occasion": "Rasti (opsional)",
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
    "visit.directions": "Merrni udhëzimet ↗",
    "visit.hours": "Orari",
    "closing.title": "Tavolina juaj <em>ju pret.</em>",
    "closing.sub": "Çdo ditë nga ora 07:30 · Tiranë",
    "closing.cta": "Rezervo një tavolinë",
    "footer.top": "Kthehu lart ↑",
  },
  msg: {
    en: {
      closed: "Closed",
      invalid: "Please fill in your name, phone, date and time.",
      sent: "Opening WhatsApp — we’ll confirm your table shortly.",
      waIntro: "Hello Ritual! I'd like to request a reservation:",
    },
    sq: {
      closed: "Mbyllur",
      invalid: "Ju lutem plotësoni emrin, telefonin, datën dhe orën.",
      sent: "Po hapet WhatsApp — do t’ju konfirmojmë tavolinën së shpejti.",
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
// Lift the intro as soon as the page is ready — never wait for the map or late images.
const lift = () => document.documentElement.classList.add("is-loaded");
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(lift, 350));
else setTimeout(lift, 350);
setTimeout(lift, 1200);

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
  img.alt = el.dataset.alt || "";
  img.decoding = "async";
  const isHero = !!el.closest(".hero");
  img.loading = isHero ? "eager" : "lazy";
  if (isHero) img.fetchPriority = "high";
  img.onload = () => img.classList.add("is-loaded");
  img.onerror = () => img.remove(); // no photo yet → keep the CSS artwork
  const small = el.dataset.imgSm && window.matchMedia("(max-width: 820px)").matches;
  img.src = small ? el.dataset.imgSm : el.dataset.img;
  el.prepend(img);
});

/* ---------- Menu rendering ---------- */
function formatPrice(p) {
  const fmt = (n) => n.toLocaleString("en-US");
  return (Array.isArray(p) ? p.map(fmt).join(" / ") : fmt(p)) + " ALL";
}
const tagText = (tag) => (typeof tag === "string" ? tag : tag[lang]);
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
              <span class="dish__name">${it.name}${it.tag ? `<small>${tagText(it.tag)}</small>` : ""}</span>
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

/* ---------- Gallery ----------
   Every photo lives in assets/img/g/. To add one: drop the file there and add a line
   below — [file number, category, aspect ratio (optional, width / height)]. */
const GALLERY = [
  [59, "space", "", "Arched dining room with an olive tree"],
  [25, "food", "4/5", "Fries, burrata, sushi and a martini on red marble"],
  [53, "space", "", "Arches framing a booth beneath a large painting"],
  [30, "food", "", "Sushi, tartare and drinks seen from above"],
  [13, "drinks", "4/5", "Two martinis raised in a toast"],
  [56, "space", "4/5", "Arched corridor with a lit plant"],
  [38, "food", "", "Sushi platter on red marble"],
  [9, "drinks", "", "Pink coupe cocktail in the afternoon sun"],
  [33, "food", "3/2", "Salmon poke bowl"],
  [52, "space", "", "Mirror wall with gold petals and plants"],
  [41, "food", "", "A bowl of tartare served by hand"],
  [51, "drinks", "", "Prosecco poured at the table"],
  [37, "food", "", "Sushi rolls and cocktails on the table"],
  [18, "space", "", "Dining room by the window in daylight"],
  [14, "drinks", "", "Orange sour with a dried orange slice"],
  [29, "food", "", "Shrimp salad bowl"],
  [15, "drinks", "", "Martini with an olive"],
  [40, "food", "", "Sushi roll lifted with chopsticks"],
  [57, "drinks", "", "Bottles lit along the back bar"],
  [36, "food", "", "Chocolate pancakes with fresh berries"],
  [50, "space", "", "Mirror wall in golden evening light"],
  [46, "food", "3/2", "Burrata salad with a cocktail"],
  [55, "drinks", "", "Prosecco being poured into a flute"],
  [12, "space", "", "The dining room in the evening"],
  [39, "food", "", "Shared plate on a banana leaf with lime"],
  [42, "food", "", "Croissant with pistachio cream and berries"],
  [17, "space", "", "Garden entrance and steps"],
  [44, "food", "", "Burger, fries and sides"],
  [11, "space", "", "Padam sign by the entrance stairs"],
  [26, "food", "", "Crunchy pistachio shrimp"],
  [60, "space", "", "The Padam sign seen through a window"],
  [45, "food", "", "Burger and sides beside the olive tree"],
  [31, "food", "", "Salmon bowl with avocado"],
].map(([n, cat, ar, alt]) => ({ src: `assets/img/g/${n}.jpg`, cat, ar: ar || "2/3", alt }));

const galleryEl = $(".js-gallery");
const moreBtn = $(".js-more");
const FIRST_BATCH = 16;
let galleryFilter = "all";
let galleryExpanded = false;

galleryEl.innerHTML = GALLERY.map((p, i) =>
  `<button class="g" data-i="${i}" data-cat="${p.cat}" style="--ar:${p.ar}" aria-label="Open photo: ${p.alt}">` +
  `<img src="${p.src}" alt="${p.alt}" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')"></button>`
).join("");
const tiles = $$(".g", galleryEl);

const visibleTiles = () => tiles.filter((t) => !t.classList.contains("is-hidden"));
function applyGallery() {
  let shown = 0;
  tiles.forEach((t) => {
    const match = galleryFilter === "all" || t.dataset.cat === galleryFilter;
    const inBatch = galleryFilter !== "all" || galleryExpanded || shown < FIRST_BATCH;
    const show = match && inBatch;
    t.classList.toggle("is-hidden", !show);
    if (show) shown++;
  });
  moreBtn.parentElement.hidden = galleryFilter !== "all" || galleryExpanded;
}
$$(".chip").forEach((c) => c.addEventListener("click", () => {
  $$(".chip").forEach((x) => x.classList.toggle("is-active", x === c));
  galleryFilter = c.dataset.filter;
  applyGallery();
}));
moreBtn.addEventListener("click", () => { galleryExpanded = true; applyGallery(); });
applyGallery();

/* Lightbox with previous / next (arrows, keyboard and swipe) */
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML =
  '<img class="lightbox__img" alt="">' +
  '<button class="lightbox__btn lightbox__prev" aria-label="Previous">←</button>' +
  '<button class="lightbox__btn lightbox__next" aria-label="Next">→</button>' +
  '<button class="lightbox__btn lightbox__close" aria-label="Close">✕</button>' +
  '<span class="lightbox__count"></span>';
document.body.appendChild(lightbox);
const lbImg = $(".lightbox__img", lightbox);
let lbList = [], lbPos = 0;
function lbShow(pos) {
  lbPos = (pos + lbList.length) % lbList.length;
  const item = GALLERY[+lbList[lbPos].dataset.i];
  lbImg.src = item.src;
  lbImg.alt = item.alt;
  $(".lightbox__count", lightbox).textContent = `${lbPos + 1} / ${lbList.length}`;
}
const lbClose = () => { lightbox.classList.remove("is-open"); document.body.style.overflow = ""; };
galleryEl.addEventListener("click", (e) => {
  const t = e.target.closest(".g");
  if (!t) return;
  lbList = visibleTiles();
  lbShow(lbList.indexOf(t));
  lightbox.classList.add("is-open");
  document.body.style.overflow = "hidden";
});
$(".lightbox__prev", lightbox).addEventListener("click", (e) => { e.stopPropagation(); lbShow(lbPos - 1); });
$(".lightbox__next", lightbox).addEventListener("click", (e) => { e.stopPropagation(); lbShow(lbPos + 1); });
lightbox.addEventListener("click", (e) => { if (e.target === lightbox || e.target === lbImg || e.target.closest(".lightbox__close")) lbClose(); });
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("is-open")) return;
  if (e.key === "Escape") lbClose();
  if (e.key === "ArrowLeft") lbShow(lbPos - 1);
  if (e.key === "ArrowRight") lbShow(lbPos + 1);
});
let touchX = null;
lightbox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) lbShow(lbPos + (dx < 0 ? 1 : -1));
  touchX = null;
});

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

/* ---------- Floating WhatsApp button (appears after the hero) ---------- */
const wa = document.createElement("a");
wa.className = "wa-float";
wa.target = "_blank";
wa.rel = "noopener";
wa.setAttribute("aria-label", "WhatsApp");
wa.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.3-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2 2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.6-.4z"/></svg>';
document.body.appendChild(wa);
const setWa = () => { wa.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lang === "sq" ? "Përshëndetje Ritual!" : "Hello Ritual!")}`; };
setWa();
$(".lang").addEventListener("click", setWa);
const heroEl = $(".hero");
new IntersectionObserver(([e]) => wa.classList.toggle("is-on", !e.isIntersecting), { threshold: 0.15 }).observe(heroEl);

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
