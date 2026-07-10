/* ============================================================
   AutoDoc — логика сайта
   ============================================================ */

"use strict";

/* Номер счётчика Яндекс Метрики (цели: lead, phone_click) */
const YM_ID = 110562603;

function reachGoal(goal) {
  if (typeof ym === "function") ym(YM_ID, "reachGoal", goal);
}

/* ---------- Справочник марок и моделей ----------
   Основная специализация сервиса — первые в списке. */

const OTHER = "__other__";

const CAR_DATA = {
  "BMW": ["1 серии", "2 серии", "3 серии", "4 серии", "5 серии", "6 серии", "7 серии", "X1", "X3", "X4", "X5", "X6", "X7", "M-серия"],
  "Mercedes-Benz": ["A-класс", "C-класс", "E-класс", "S-класс", "CLA", "CLS", "G-класс", "GLA", "GLB", "GLC", "GLE", "GLS", "V-класс", "Sprinter", "AMG GT"],
  "Audi": ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q3", "Q5", "Q7", "Q8", "TT", "RS / S-модели"],
  "Volkswagen": ["Amarok", "Arteon", "Caravelle", "Golf", "Jetta", "Multivan", "Passat", "Polo", "Taos", "Tiguan", "Touareg", "Transporter", "Teramont"],
  "Skoda": ["Fabia", "Karoq", "Kodiaq", "Octavia", "Rapid", "Superb", "Yeti"],
  "Porsche": ["718 Boxster", "718 Cayman", "911", "Cayenne", "Macan", "Panamera", "Taycan"],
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
  "Mitsubishi": ["ASX", "Eclipse Cross", "L200", "Lancer", "Outlander", "Pajero", "Pajero Sport"],
  "Nissan": ["Almera", "GT-R", "Juke", "Murano", "Pathfinder", "Patrol", "Qashqai", "Terrano", "X-Trail"],
  "Omoda": ["C5", "S5", "S5 GT"],
  "Opel": ["Astra", "Corsa", "Insignia", "Mokka", "Vivaro", "Zafira"],
  "Peugeot": ["308", "408", "3008", "5008", "Boxer", "Partner", "Traveller"],
  "Renault": ["Arkana", "Duster", "Kaptur", "Koleos", "Logan", "Megane", "Sandero"],
  "Subaru": ["Forester", "Impreza", "Legacy", "Outback", "WRX", "XV"],
  "Suzuki": ["Grand Vitara", "Jimny", "SX4", "Vitara"],
  "Toyota": ["Alphard", "Camry", "Corolla", "Fortuner", "Highlander", "Hilux", "Land Cruiser 200", "Land Cruiser 300", "Land Cruiser Prado", "RAV4", "Supra"],
  "УАЗ": ["Патриот", "Пикап", "Профи", "Хантер", "Буханка (СГР)"],
  "Volvo": ["S60", "S90", "XC40", "XC60", "XC90"]
};

/* ---------- Фирменная эмблема и иконка вкладки ----------
   Положите файл assets/logo.png (или logo.jpg / logo.jpeg / logo.webp) —
   он автоматически заменит текстовый логотип в шапке, подвале
   и иконку вкладки браузера. Для иконки вкладки лучше положить
   отдельную квадратную картинку assets/favicon.png — она в приоритете. */

function probeChain(candidates, onFound, onFail) {
  let i = 0;
  const probe = new Image();
  probe.onload = () => onFound(probe.src);
  probe.onerror = () => {
    i += 1;
    if (i < candidates.length) probe.src = candidates[i];
    else if (onFail) onFail();
  };
  probe.src = candidates[i];
}

function setFavicon(src) {
  const link = document.querySelector('link[rel="icon"]');
  if (!link) return;
  link.removeAttribute("type");
  link.href = src;
}

(function initBranding() {
  const faviconFiles = ["assets/favicon.png", "assets/favicon.jpg"];

  probeChain(
    ["assets/logo.png", "assets/logo.jpg", "assets/logo.jpeg", "assets/logo.webp"],
    (logoSrc) => {
      document.querySelectorAll(".logo").forEach((logo) => {
        const img = logo.querySelector(".logo-img");
        if (!img) return;
        img.src = logoSrc;
        img.hidden = false;
        logo.classList.add("has-img");
      });
      /* Иконка вкладки: отдельный favicon-файл, иначе — эмблема */
      probeChain(faviconFiles, setFavicon, () => setFavicon(logoSrc));
    },
    () => {
      /* Эмблемы нет — текстовый логотип; иконку всё равно ищем */
      probeChain(faviconFiles, setFavicon);
    }
  );
})();

/* ---------- Фоновое фото главного экрана ----------
   Положите файл assets/hero.jpg (подойдут также .JPG / .jpeg / .png / .webp) —
   фото встанет фоном первого экрана под затемнение. */

(function initHeroPhoto() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  probeChain(
    ["assets/hero.jpg", "assets/hero.JPG", "assets/hero.jpeg", "assets/hero.png", "assets/hero.webp"],
    (src) => {
      hero.style.setProperty("--hero-photo", 'url("' + src + '")');
      hero.classList.add("has-photo");
    }
  );
})();

/* ---------- Карта в разделе «Адрес» ----------
   Порядок: свой скриншот карты (assets/map.jpg / map.png) →
   статичная карта Яндекса → карточка с адресом. */

(function initMap() {
  const img = document.getElementById("mapImg");
  const fallback = document.getElementById("mapFallback");
  if (!img || !fallback) return;

  const sources = [
    "assets/map.jpg",
    "assets/map.png",
    "https://static-maps.yandex.ru/1.x/?ll=37.508382,55.723937&z=16&size=650,450&l=map&pt=37.508382,55.723937,pm2rdl"
  ];
  let i = 0;
  const probe = new Image();

  probe.onload = () => {
    img.src = probe.src;
    img.hidden = false;
    fallback.hidden = true;
  };

  probe.onerror = () => {
    i += 1;
    if (i < sources.length) probe.src = sources[i];
    /* Ничего не загрузилось — остаётся карточка с адресом */
  };

  probe.src = sources[i];
})();

/* ---------- Видео с отстрелами ----------
   Положите ролики в assets/pops1.mp4 и assets/pops2.mp4 —
   блок появится автоматически (работает и с одним файлом;
   старое имя pops.mp4 тоже подойдёт для первого слота). */

(function initVideo() {
  const card = document.getElementById("videoCard");
  if (!card) return;

  /* Проверяем и .mp4, и .MP4 — телефоны часто сохраняют расширение заглавными */
  const slots = [
    { video: document.getElementById("popsVideo1"), files: ["assets/pops1.mp4", "assets/pops1.MP4", "assets/pops.mp4"] },
    { video: document.getElementById("popsVideo2"), files: ["assets/pops2.mp4", "assets/pops2.MP4"] }
  ];

  slots.forEach(({ video, files }) => {
    if (!video) return;
    (function tryNext(i) {
      if (i >= files.length) return;
      fetch(files[i], { method: "HEAD" })
        .then((r) => {
          if (!r.ok) throw new Error();
          video.src = files[i];
          const item = video.closest(".video-item");
          if (item) item.hidden = false;
          card.hidden = false;
        })
        .catch(() => tryNext(i + 1));
    })(0);
  });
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
const fail = document.getElementById("formFail");
const resetBtn = document.getElementById("formReset");
const retryBtn = document.getElementById("formRetry");
const submitBtn = form.querySelector(".form-submit");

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

function fillOnlyPlaceholder(select, placeholder) {
  select.innerHTML = "";
  const ph = new Option(placeholder, "");
  ph.disabled = true;
  ph.selected = true;
  select.add(ph);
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

/* Сбор данных формы для отправки */
function collectLead() {
  const isOtherBrand = brandSelect.value === OTHER;
  const isOtherModel = isOtherBrand || modelSelect.value === OTHER;
  return {
    name: form.name.value,
    phone: form.phone.value,
    email: form.email.value,
    brand: isOtherBrand ? brandCustom.value : brandSelect.value,
    model: isOtherModel ? modelCustom.value : (modelSelect.value || ""),
    comment: form.comment.value,
    website: form.website.value /* ловушка для ботов, люди её не видят */
  };
}

/* Отправка: POST /api/lead → сообщение мастеру в Telegram
   (см. настройку в api/lead.js и README) */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  submitBtn.textContent = "Отправляем…";

  let sent = false;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const response = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(collectLead()),
      signal: controller.signal
    });
    clearTimeout(timer);
    sent = response.ok;
  } catch {
    sent = false;
  }

  submitBtn.disabled = false;
  submitBtn.textContent = "Отправить заявку";

  form.hidden = true;
  const shown = sent ? success : fail;
  shown.hidden = false;
  shown.scrollIntoView({ behavior: "smooth", block: "center" });

  /* Цель Метрики: успешно отправленная заявка */
  if (sent) reachGoal("lead");
});

/* Цель Метрики: клик по номеру телефона */
document.querySelectorAll('a[href^="tel:"]').forEach((link) =>
  link.addEventListener("click", () => reachGoal("phone_click"))
);

function resetFormState() {
  fillSelect(brandSelect, "Выберите марку", Object.keys(CAR_DATA), "Другая марка (ввести вручную)");
  modelSelect.hidden = false;
  modelSelect.disabled = true;
  fillOnlyPlaceholder(modelSelect, "Сначала выберите марку");
  showField(brandCustom, false, false);
  showField(modelCustom, false, false);
}

/* «Спасибо» → новая пустая форма */
resetBtn.addEventListener("click", () => {
  form.reset();
  resetFormState();
  success.hidden = true;
  form.hidden = false;
});

/* Ошибка отправки → вернуться к форме, данные сохранены */
retryBtn.addEventListener("click", () => {
  fail.hidden = true;
  form.hidden = false;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
});

/* ---------- Год в подвале ---------- */

document.getElementById("year").textContent = new Date().getFullYear();
