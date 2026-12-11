// MOBIL NAVBAR
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.textContent = opened ? "✕" : "☰";
});

// Navbar tugmasi bosilganda menyuni yopish
document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// SCROLL QILINGANDA NAVBARDA BO'LIMNI AJRATISH
const navLinks = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach(section => observer.observe(section));
}

// YO'NALISHLARNI QIDIRISH VA FILTRLASH
const directionCards = [
  ...document.querySelectorAll(".direction-card")
];

const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("directionSearch");
const emptyState = document.getElementById("emptyState");

let activeFilter = "all";

function filterDirections() {
  const term = searchInput.value.trim().toLocaleLowerCase("uz");
  let visibleCount = 0;

  directionCards.forEach(card => {
    const categoryMatches =
      activeFilter === "all" ||
      card.dataset.category === activeFilter;

    const textMatches =
      card.dataset.name.toLocaleLowerCase("uz").includes(term);

    const visible = categoryMatches && textMatches;

    card.hidden = !visible;

    if (visible) {
      visibleCount++;
    }
  });

  emptyState.hidden = visibleCount !== 0;
}

// Kategoriya tugmalari
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach(item => {
      item.classList.toggle("active", item === button);
    });

    filterDirections();
  });
});

// Qidiruv maydoni
searchInput.addEventListener("input", filterDirections);

// FOOTERDA JORIY YIL
document.getElementById("year").textContent =
  new Date().getFullYear();

// ALOQA FORMASI
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const interest = document.getElementById("interest").value;
  const message = document.getElementById("formMessage");

  if (!name || !phone) {
    message.textContent =
      "Iltimos, ism va telefon raqamingizni kiriting.";
    return;
  }

  message.textContent =
    `${name}, ${interest} bo'yicha so'rovingiz tayyorlandi. ` +
    "Bu namuna forma: xabar maktabga yuborilmadi. " +
    "Bog'lanish uchun 90-171-07-76 raqamiga qo'ng'iroq qiling.";

  contactForm.reset();
});

// GALEREYA RASMLARINI KATTALASHTIRISH
const galleryFigures = document.querySelectorAll(".gallery-grid figure");

if (galleryFigures.length > 0) {
  const viewer = document.createElement("div");

  viewer.className = "image-viewer";
  viewer.setAttribute("role", "dialog");
  viewer.setAttribute("aria-modal", "true");
  viewer.setAttribute("aria-label", "Galereya rasmi");

  viewer.innerHTML = `
    <button type="button" aria-label="Yopish">×</button>
    <img alt="Kattalashtirilgan galereya rasmi">
    <p></p>
  `;

  document.body.appendChild(viewer);

  const viewerImage = viewer.querySelector("img");
  const viewerCaption = viewer.querySelector("p");
  const closeButton = viewer.querySelector("button");

  function closeViewer() {
    viewer.classList.remove("open");
    viewerImage.src = "";
  }

  galleryFigures.forEach(figure => {
    figure.addEventListener("click", () => {
      const image = figure.querySelector("img");
      const caption = figure.querySelector("figcaption");

      viewerImage.src = image.src;
      viewerImage.alt = image.alt;
      viewerCaption.textContent =
        caption ? caption.textContent : image.alt;

      viewer.classList.add("open");
    });
  });

  closeButton.addEventListener("click", closeViewer);

  viewer.addEventListener("click", event => {
    if (event.target === viewer) {
      closeViewer();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeViewer();
    }
  });
}