/* =========================================================
   JOSE RIZAL TIMELINE - script.js

   >>> TO ADD A NEW YEAR: copy one { ... }, block inside EVENTS,
       paste it in the right chronological place, and edit the text.
       Don't forget the comma after the closing }.
       The year button and timeline card are created automatically.

   >>> IMAGES: put picture files in a folder named "images" and set
       image: "images/1861.jpg". Leave image: "" to show a gold
       placeholder. Write a short description in imageAlt.
   ========================================================= */
const EVENTS = [
  {
    year: 1861,
    title: "Birth in Calamba, Laguna",
    location: "Calamba, Laguna",
    summary: "José Protasio Rizal Mercado y Alonso Realonda is born on June 19.",
    description: "José Rizal was born on June 19, 1861, the seventh of eleven children of Francisco Mercado and Teodora Alonso. His family leased land from the Dominican friars and was among the educated, comfortable families of Calamba. His mother taught him to read and sparked his love of literature. He showed early talent for poetry, drawing and sculpture.",
    significance: "His upbringing shaped the values and the awareness of injustice that later drove his writing.",
    image: "", imageAlt: "Rizal ancestral home in Calamba"
  },
  {
    year: 1872,
    title: "Execution of Gomburza",
    location: "Bagumbayan, Manila",
    summary: "Fathers Gómez, Burgos and Zamora are executed, deeply affecting young Rizal.",
    description: "After the Cavite Mutiny of January 1872, the priests Mariano Gómez, José Burgos and Jacinto Zamora were accused of inspiring the revolt. They were executed by garrote on February 17, 1872. Rizal was ten years old, and his elder brother Paciano was a close friend of Father Burgos. The injustice left a lasting mark on him.",
    significance: "Rizal later dedicated El Filibusterismo to the three priests, and their fate fueled his commitment to reform.",
    image: "", imageAlt: "Monument to the Gomburza"
  },
  {
    year: 1877,
    title: "Graduation from Ateneo Municipal de Manila",
    location: "Manila",
    summary: "Rizal completes his Bachelor of Arts at the Ateneo with the highest honors.",
    description: "Rizal entered the Ateneo Municipal de Manila in 1872, a Jesuit school, and excelled in nearly every subject. In March 1877 he received his Bachelor of Arts with a grade of sobresaliente (outstanding). He also wrote poetry and was active in the school's academies. He then enrolled at the University of Santo Tomas, first in Philosophy and Letters, then in Medicine.",
    significance: "His Ateneo years built the discipline, faith and literary skill that shaped his later work.",
    image: "images/rizal-statue.webp", imageAlt: "Statue of Rizal holding a book"
  },
  {
    year: 1882,
    title: "Leaves for Europe",
    location: "Manila to Spain",
    summary: "Rizal secretly sails to Spain to continue his studies.",
    description: "On May 3, 1882, Rizal left Manila aboard the steamer Salvadora, without telling most of his family, to avoid problems with the colonial authorities. He reached Barcelona in June and soon moved to Madrid. There he enrolled at the Universidad Central de Madrid to study Medicine and Philosophy and Letters. He also trained in painting, sculpture and languages.",
    significance: "Life in Europe exposed him to liberal ideas and a free press, shaping his plans for reform in the Philippines.",
    image: "", imageAlt: "Steamship at sea"
  },
  {
    year: 1884,
    title: "Brilliant Student in Madrid",
    location: "Madrid, Spain",
    summary: "Rizal earns his medical degree and delivers a famous toast to Filipino artists.",
    description: "In June 1884 Rizal completed his Licentiate in Medicine at the Universidad Central de Madrid, and in 1885 he finished his studies in Philosophy and Letters. On September 25, 1884, he gave a toast at a banquet honoring the Filipino painters Juan Luna and Félix Resurrección Hidalgo. In it he argued that Filipinos and Spaniards were equals in talent. He also trained in ophthalmology to treat his mother's eye ailment.",
    significance: "His speech was an early public statement of Filipino dignity and equality.",
    image: "images/rizal-old-photo.webp", imageAlt: "Old photograph of a young Rizal seated, holding a hat"
  },
  {
    year: 1887,
    title: "Noli Me Tangere Published",
    location: "Berlin, Germany",
    summary: "Rizal's first novel exposes abuses under Spanish rule.",
    description: "Rizal finished Noli Me Tangere in Germany and had it printed in Berlin in March 1887, with a loan from his friend Máximo Viola paying for the printing. The novel follows Crisóstomo Ibarra and portrays the abuses of friars and colonial officials in the Philippines. Copies reached Manila despite attempts to ban it. In August 1887 Rizal himself returned home to Calamba, where he was closely watched.",
    significance: "The novel awakened national consciousness and made Rizal a target of the colonial authorities and the friars.",
    image: "images/manuscript-pages.webp", imageAlt: "Old handwritten manuscript pages displayed under glass"
  },
  {
    year: 1888,
    title: "Travels and Return to Europe",
    location: "Hong Kong, Japan, United States, London",
    summary: "After his first homecoming, Rizal leaves again and travels across the world.",
    description: "After a stay in the Philippines that began in August 1887, Rizal left again in February 1888 because of the controversy over his novel and threats to his family. He traveled through Hong Kong and Japan, then crossed the Pacific to San Francisco and traveled by train across the United States. He settled in London in May 1888. There he studied at the British Museum and annotated Antonio de Morga's history of the Philippines.",
    significance: "His travels widened his view of the world and deepened his research into Philippine history.",
    image: "", imageAlt: "Map of Rizal's travels"
  },
  {
    year: 1891,
    title: "El Filibusterismo Published",
    location: "Ghent, Belgium",
    summary: "Rizal's second novel takes a darker look at colonial injustice.",
    description: "Rizal completed El Filibusterismo, the sequel to the Noli, and had it printed in Ghent, Belgium, in September 1891. His friend Valentín Ventura helped to pay for the printing. The story follows Simoun, a changed Ibarra who plots revenge. Rizal dedicated the book to the priests Gómez, Burgos and Zamora.",
    significance: "The darker tone of the novel reflected Rizal's growing frustration that peaceful reform was being ignored.",
    image: "images/rizal-writing.webp", imageAlt: "Illustration of Rizal writing by lamplight"
  },
  {
    year: 1892,
    title: "La Liga Filipina and Exile to Dapitan",
    location: "Manila and Dapitan, Zamboanga",
    summary: "Rizal founds a civic league, is arrested, and is exiled to Dapitan.",
    description: "Rizal came home in June 1892 and founded La Liga Filipina in Tondo on July 3, a society meant to unite Filipinos and promote reform by peaceful means. Within days he was arrested and, on July 7, deported to Dapitan in Mindanao. During his four years there he practiced medicine, taught students, started a school, and helped build a water system for the town.",
    significance: "The Liga inspired many later reformers, and his exile showed that peaceful reform met resistance.",
    image: "", imageAlt: "Rizal's shrine in Dapitan"
  },
  {
    year: 1896,
    title: "Trial and Execution in Bagumbayan",
    location: "Fort Santiago and Bagumbayan, Manila",
    summary: "Rizal is tried, convicted of sedition and rebellion, and executed on December 30.",
    description: "In August 1896 Rizal left Dapitan to serve as a volunteer doctor in Cuba but was arrested on the way and returned to Manila. He was held at Fort Santiago and tried by a military court on charges of rebellion, sedition and conspiracy, though he had not supported the revolution's violent methods. He was found guilty and shot at Bagumbayan on the morning of December 30, 1896, at age 35. The night before, he wrote his farewell poem, Mi Último Adiós.",
    significance: "His death turned him into a martyr and strengthened the Philippine Revolution. Today he is the national hero of the Philippines.",
    image: "images/rizal-monument.webp", imageAlt: "The Rizal Monument at Rizal Park, Manila, with honor guards"
  }
];

/* ---------- Everything below builds the page. Edit only if you know JS. ---------- */
const timelineEl = document.getElementById("timeline");
const navEl = document.getElementById("yearNav");
const barEl = document.getElementById("bar");
const progressEl = document.getElementById("progressBar");

// Build year buttons and timeline cards from EVENTS
EVENTS.forEach((e) => {
  const pill = document.createElement("button");
  pill.className = "pill";
  pill.type = "button";
  pill.textContent = e.year;
  pill.dataset.year = e.year;
  navEl.appendChild(pill);

  const media = e.image
    ? `<img class="detail__img" src="${e.image}" alt="${e.imageAlt || e.title}" loading="lazy" />`
    : `<div class="detail__ph" role="img" aria-label="${e.imageAlt || e.title}">${e.year}</div>`;

  const item = document.createElement("article");
  item.className = "event";
  item.id = "y" + e.year;
  item.dataset.year = e.year;
  item.innerHTML = `
    <span class="event__dot"></span>
    <div class="card">
      <button class="card__head" type="button" aria-expanded="false" aria-controls="d${e.year}">
        <div class="card__year">${e.year}</div>
        <h2 class="card__title">${e.title}</h2>
        <p class="card__summary">${e.summary}</p>
        <span class="card__more"></span>
      </button>
      <div class="detail" id="d${e.year}">
        <div class="detail__clip"><div class="detail__body">
          ${media}
          <p class="detail__loc">Location: ${e.location}</p>
          <p class="detail__text">${e.description}</p>
          <p class="detail__sig"><strong>Significance.</strong> ${e.significance}</p>
        </div></div>
      </div>
    </div>`;
  timelineEl.appendChild(item);
});

const items = [...document.querySelectorAll(".event")];
const pills = [...document.querySelectorAll(".pill")];

// Keep scroll offset equal to the real height of the sticky bar
function setBarHeight() { document.documentElement.style.setProperty("--bar-h", barEl.offsetHeight + "px"); }
setBarHeight();
window.addEventListener("resize", setBarHeight);

// Open / close a card
function setOpen(item, open) {
  item.classList.toggle("is-open", open);
  item.querySelector(".card__head").setAttribute("aria-expanded", open);
}

// Mark one year as active (dot pulses, button highlights)
function setActive(year) {
  items.forEach((i) => i.classList.toggle("is-active", i.dataset.year === String(year)));
  pills.forEach((p) => {
    const on = p.dataset.year === String(year);
    p.classList.toggle("is-active", on);
    if (on) p.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  });
}

// Click a card header: toggle its detail (only in Timeline View)
items.forEach((item) => {
  item.querySelector(".card__head").addEventListener("click", () => {
    if (document.body.dataset.view === "detail") return;
    setOpen(item, !item.classList.contains("is-open"));
    setActive(item.dataset.year);
  });
});

// Click a year button: scroll to it and open its card
pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const item = document.getElementById("y" + pill.dataset.year);
    if (document.body.dataset.view === "timeline") items.forEach((i) => setOpen(i, i === item));
    setActive(pill.dataset.year);
    item.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Timeline View / Detail View toggle
document.querySelectorAll(".toggle__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const view = btn.dataset.view;
    document.body.dataset.view = view;
    document.querySelectorAll(".toggle__btn").forEach((b) => {
      b.classList.toggle("is-on", b === btn);
      b.setAttribute("aria-pressed", b === btn);
    });
    items.forEach((i) => setOpen(i, view === "detail"));
  });
});

// Fade-in on scroll
const reveal = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); reveal.unobserve(en.target); } });
}, { threshold: 0.12 });
items.forEach((i) => reveal.observe(i));

// Active year follows scrolling (watches a band near the middle of the screen)
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.dataset.year); });
}, { rootMargin: "-45% 0px -50% 0px" });
items.forEach((i) => spy.observe(i));

// Progress bar across the whole page
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressEl.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

document.getElementById("year").textContent = new Date().getFullYear();
