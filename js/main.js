/* ============================================================
   AutoDoc — логика сайта
   ============================================================ */

"use strict";

/* ---------- Справочник марок и моделей ---------- */

const OTHER = "__other__";

const CAR_DATA = {
  "Audi": ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q3", "Q5", "Q7", "Q8", "TT", "RS / S-модели"],
  "BMW": ["1 серии", "2 серии", "3 серии", "4 серии", "5 серии", "6 серии", "7 серии", "X1", "X3", "X4", "X5", "X6", "X7", "M-серия"],
  "Changan": ["Alsvin", "CS35 Plus", "CS55 Plus", "CS75 Plus", "UNI-K", "UNI-T", "UNI-V"],
  "Chery": ["Arrizo 8", "Tiggo 4", "Tiggo 4 Pro", "Tiggo 7 Pro", "Tiggo 7 Pro Max", "Tiggo 8", "Tiggo 8 Pro", "Tiggo 8 Pro Max"],
  "Chevrolet": ["Aveo", "Camaro", "Cobalt", "Cruze", "Lacetti", "Niva", "Tahoe"],
  "Citroen": ["C3", "C4", "C5 Aircross", "Berlingo", "Jumpy"],
  "Exeed": ["LX", "TXL", "VX", "RX"],
  "Ford": ["EcoSport", "Explorer", "Fiesta", "Focus", "Kuga", "Mondeo", "Mustang", "Transit"],
  "ГАЗ": ["ГАЗель Бизнес", "ГАЗель Next", "ГАЗель NN", "Соболь"],
  "Geely": ["Atlas", "Atlas Pro", "Coolray", "Emgrand", "Monjaro", "Tugella"],
  "Haval": ["Dargo", "F7", "F7x", "H9", "Jolion", "M6"],
  "Honda": ["Accord", "Civic", "CR-V", "HR-V", "Pilot"],
  "Hyundai": ["Creta", "Elantra", "Palisade", "Santa Fe", "Solaris", "Sonata", "Staria", "Tucson"],
  "Infiniti": ["FX", "Q50", "QX60", "QX80"],
  "Kia": ["Carnival", "Cerato", "K5", "Mohave", "Optima", "Rio", "Seltos", "Sorento", "Soul", "Sportage", "Stinger"],
  "Lada (ВАЗ)": ["Granta", "Vesta", "Largus", "Niva Legend", "Niva Travel", "XRAY", "Kalina", "Priora", "4x4"],
  "Land Rover": ["Defender", "Discovery", "Discovery Sport", "Range Rover", "Range Rover Evoque", "Range Rover Sport", "Range Rover Velar"],
  "Lexus": ["ES", "GX", "IS", "LS", "LX", "NX", "RX"],
  "Mazda": ["3", "6", "CX-30", "CX-5", "CX-9", "MX-5"],
  "Mercedes-Benz": ["A-класс", "C-класс", "E-класс", "S-класс", "CLA", "CLS", "G-класс", "GLA", "GLB", "GLC", "GLE", "GLS", "V-класс", "Sprinter", "AMG GT"],
  "Mitsubishi": ["ASX", "Eclipse Cross", "L200", "Lancer", "Outlander", "Pajero", "Pajero Sport"],
  "Nissan": ["Almera", "GT-R", "Juke", "Murano", "Pathfinder", "Patrol", "Qashqai", "Terrano", "X-Trail"],
  "Omoda": ["C5", "S5", "S5 GT"],
  "Opel": ["Astra", "Corsa", "Insignia", "Mokka", "Vivaro", "Zafira"],
  "Peugeot": ["308", "408", "3008", "5008", "Boxer", "Partner", "Traveller"],
  "Porsche": ["718 Boxster", "718 Cayman", "911", "Cayenne", "Macan", "Panamera", "Taycan"],
  "Renault": ["Arkana", "Duster", "Kaptur", "Koleos", "Logan", "Megane", "Sandero"],
  "Skoda": ["Fabia", "Karoq", "Kodiaq", "Octavia", "Rapid", "Superb", "Yeti"],
  "Subaru": ["Forester", "Impreza", "Legacy", "Outback", "WRX", "XV"],
  "Suzuki": ["Grand Vitara", "Jimny", "SX4", "Vitara"],
  "Toyota": ["Alphard", "Camry", "Corolla", "Fortuner", "Highlander", "Hilux", "Land Cruiser 200", "Land Cruiser 300", "Land Cruiser Prado", "RAV4", "Supra"],
  "УАЗ": ["Патриот", "Пикап", "Профи", "Хантер", "Буханка (СГР)"],
  "Volkswagen": ["Amarok", "Arteon", "Caravelle", "Golf", "Jetta", "Multivan", "Passat", "Polo", "Taos", "Tiguan", "Touareg", "Transporter", "Teramont"],
  "Volvo": ["S60", "S90", "XC40", "XC60", "XC90"]
};

/* ---------- Фирменная эмблема ----------
   Положите файл assets/logo.png (или logo.jpg / logo.jpeg / logo.webp) —
   он автоматически заменит текстовый логотип в шапке и подвале. */

(function initLogo() {
  const candidates = ["assets/logo.png", "assets/logo.jpg", "assets/logo.jpeg", "assets/logo.webp"];
  let i = 0;
  const probe = new Image();

  probe.onload = () => {
    document.querySelectorAll(".logo").forEach((logo) => {
      const img = logo.querySelector(".logo-img");
      if (!img) return;
      img.src = probe.src;
      img.hidden = false;
      logo.classList.add("has-img");
    });
  };

  probe.onerror = () => {
    i += 1;
    if (i < candidates.length) probe.src = candidates[i];
    /* Ни один файл не найден — остаётся текстовый логотип AUTODOC */
  };

  probe.src = candidates[i];
})();

/* ---------- Шапка: фон при прокрутке ---------- */

const header = document.querySelector(".header");

function onScrollHeader() {
  header.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", onScrollHeader, { passive: true });
onScrollHeader();

/* ---------- Мобильное меню ---------- */

const burger = document.querySelector(".burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  const open = header.classList.toggle("nav-open");
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
});

nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    header.classList.remove("nav-open");
    burger.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Плавное появление блоков ---------- */

const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

/* ---------- Подсветка активного пункта меню ---------- */

const navLinks = document.querySelectorAll(".nav-link");
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) =>
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
      );
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((s) => spyObserver.observe(s));
}

/* ---------- Форма заявки ---------- */

const form = document.getElementById("bookingForm");
const success = document.getElementById("formSuccess");
const resetBtn = document.getElementById("formReset");

const brandSelect = document.getElementById("brand");
const modelSelect = document.getElementById("model");
const brandCustom = document.getElementById("brandCustom");
const modelCustom = document.getElementById("modelCustom");

function fillSelect(select, placeholder, items, otherLabel) {
  select.innerHTML = "";
  const ph = new Option(placeholder, "");
  ph.disabled = true;
  ph.selected = true;
  select.add(ph);
  items.forEach((item) => select.add(new Option(item, item)));
  select.add(new Option(otherLabel, OTHER));
}

/* Марки */
fillSelect(brandSelect, "Выберите марку", Object.keys(CAR_DATA), "Другая марка (ввести вручную)");

function showField(input, show, required) {
  input.hidden = !show;
  input.required = Boolean(show && required);
  if (!show) input.value = "";
}

brandSelect.addEventListener("change", () => {
  const brand = brandSelect.value;
  const isOther = brand === OTHER;

  showField(brandCustom, isOther, true);
  showField(modelCustom, isOther, false);

  if (isOther) {
    /* Марка вводится вручную — модель тоже вручную */
    modelSelect.hidden = true;
    modelSelect.disabled = true;
    modelCustom.placeholder = "Введите модель";
  } else {
    modelSelect.hidden = false;
    modelSelect.disabled = false;
    fillSelect(modelSelect, "Выберите модель", CAR_DATA[brand] || [], "Другая модель (ввести вручную)");
  }
});

modelSelect.addEventListener("change", () => {
  showField(modelCustom, modelSelect.value === OTHER, false);
});

/* Отправка — заглушка без реального бэкенда */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.hidden = true;
  success.hidden = false;
  success.scrollIntoView({ behavior: "smooth", block: "center" });
});

/* Вернуть форму для новой заявки */
resetBtn.addEventListener("click", () => {
  form.reset();
  fillSelect(brandSelect, "Выберите марку", Object.keys(CAR_DATA), "Другая марка (ввести вручную)");
  modelSelect.hidden = false;
  modelSelect.disabled = true;
  fillOnlyPlaceholder(modelSelect, "Сначала выберите марку");
  showField(brandCustom, false, false);
  showField(modelCustom, false, false);
  success.hidden = true;
  form.hidden = false;
});

function fillOnlyPlaceholder(select, placeholder) {
  select.innerHTML = "";
  const ph = new Option(placeholder, "");
  ph.disabled = true;
  ph.selected = true;
  select.add(ph);
}

/* ---------- Год в подвале ---------- */

document.getElementById("year").textContent = new Date().getFullYear();
