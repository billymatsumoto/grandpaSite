const photoCatalog = [
  {
    file: "ART_8484.JPG",
    title: "Afterlight Ridge",
    note: "A mountain silhouette carved into dusk in layered violet and ember tones.",
    series: "Landscape Study",
  },
  {
    file: "DSC01198.JPG",
    title: "White Horse, Dust Trail",
    note: "A rider crossing open sand with a clean wake of dust behind.",
    series: "Motion Portrait",
  },
  {
    file: "JRCostaRica2022-06.JPG",
    title: "Blue Room Sneaker",
    note: "A candid frame of a white high-top under cinematic blue and red light.",
    series: "Night Interior",
  },
  {
    file: "DSC01175.JPG",
    title: "Names on Skin",
    note: "Back portrait covered in hand-painted names outside an urban facade.",
    series: "Street Portrait",
  },
  {
    file: "TNC02-21.JPG",
    title: "Mic Check",
    note: "Conversation moment captured at a live table with branded microphones.",
    series: "Event Documentary",
  },
  {
    file: "DSC01665.JPG",
    title: "Ceiling Compass",
    note: "Geometric ceiling ornament viewed straight up in warm historic light.",
    series: "Architectural Study",
  },
  {
    file: "DSC02423.JPG",
    title: "Ferrari Heartline",
    note: "A tight engine bay portrait centered on gloss, carbon, and badge detail.",
    series: "Automotive Detail",
  },
  {
    file: "DSC03874.JPG",
    title: "Mint Pickup",
    note: "Low-angle portrait of a classic Dodge truck in soft neighborhood light.",
    series: "Automotive Portrait",
  },
  {
    file: "DSC04117.JPG",
    title: "Arc of Sparks",
    note: "Long-exposure steel wool trail exploding under a dark overpass.",
    series: "Light Experiment",
  },
  {
    file: "DSC03446.JPG",
    title: "Hidden Fall",
    note: "A narrow waterfall glowing against deep shadow and jungle foliage.",
    series: "Nature Study",
  },
  {
    file: "TNC02-04.JPG",
    title: "Flag Bearer",
    note: "A young protester framed mid-step in a crowded city gathering.",
    series: "Street Documentary",
  },
  {
    file: "DSC01250.JPG",
    title: "Rim Hang",
    note: "A suspended dunk moment in front of a packed gym and bright house lights.",
    series: "Sport Action",
  },
  {
    file: "DSC03889.JPG",
    title: "Driver Seat, Vintage",
    note: "Classic truck interior with steering wheel and mint door framing.",
    series: "Automotive Detail",
  },
  {
    file: "DSC04106.JPG",
    title: "Red Cockpit",
    note: "Convertible dashboard and wheel in bold monochrome red.",
    series: "Automotive Detail",
  },
  {
    file: "DSC00758.JPG",
    title: "Two Levels",
    note: "Workshop composition with a black coupe lifted above a red Porsche.",
    series: "Garage Study",
  },
  {
    file: "DSC00767.JPG",
    title: "Beam to Stars",
    note: "Night sky scene with a single ground beam cutting toward constellations.",
    series: "Night Landscape",
  },
  {
    file: "DSC03800.JPG",
    title: "Machine on Pedestal",
    note: "Engine assembly isolated on a stand like a museum object.",
    series: "Garage Study",
  },
  {
    file: "DSC03777-Edit copy.JPG",
    title: "Orange Canopy Cabin",
    note: "An old cabin sheltered under a vivid orange tree in open field.",
    series: "Autumn Landscape",
  },
  {
    file: "DSC01017-Edit.JPG",
    title: "Empty House",
    note: "Symmetrical theater interior with quiet stage and curved seating.",
    series: "Architectural Study",
  },
  {
    file: "DSC01745.JPG",
    title: "Road to the Range",
    note: "A straight desert road converging into a mountain horizon.",
    series: "Landscape Study",
  },
];

const purchaseOptions = [
  {
    name: "Digital Copy",
    price: 240,
    note: "Instant high-resolution delivery.",
  },
  {
    name: "Museum Print",
    price: 1200,
    note: "Gallery-grade print, signed and sealed.",
  },
  {
    name: "Metaphorical Copy",
    price: 3100,
    note: "Delivered as a mood and an extremely poetic email.",
  },
  {
    name: "In-Person Hard-Drive Ceremony",
    price: 25000,
    note: "Photographer delivers your files to your place by hand. Travel paid by buyer.",
  },
];

const checkoutEmail = "orders@grandpasite.art";
const photoBasePath = "./photos";

const galleryEl = document.getElementById("gallery");
const modalEl = document.getElementById("buyModal");
const modalPhotoNameEl = document.getElementById("modalPhotoName");
const optionListEl = document.getElementById("optionList");

let activePhoto = "";
const photoLookup = Object.fromEntries(photoCatalog.map((photo) => [photo.file, photo]));

function usd(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function buildGallery() {
  const rows = photoCatalog
    .map((photo, index) => {
      const loading = index < 2 ? "eager" : "lazy";
      const alt = `${photo.title}. ${photo.note}`;

      return `
        <section class="photo-stage" data-photo-file="${photo.file}" data-photo-title="${photo.title}">
          <div class="panel-backdrop" style="background-image: url('${photoBasePath}/${photo.file}')"></div>
          <div class="panel-center">
            <img class="panel-image" src="${photoBasePath}/${photo.file}" alt="${alt}" loading="${loading}" />
          </div>
          <div class="panel-overlay"></div>
          <article class="panel-card">
            <p class="panel-label">Edition ${String(index + 1).padStart(2, "0")}</p>
            <h2>${photo.title}</h2>
            <p>${photo.note}</p>
            <p class="panel-meta">${photo.series}</p>
            <button class="buy-btn" type="button" data-buy-photo="${photo.file}">Buy this photo</button>
          </article>
        </section>
      `;
    })
    .join("");

  galleryEl.innerHTML = rows;
}

function showModal(photoFile) {
  activePhoto = photoFile;
  const title = photoLookup[photoFile]?.title || photoFile;
  modalPhotoNameEl.textContent = title;

  optionListEl.innerHTML = purchaseOptions
    .map(
      (option, idx) => `
        <div class="option-row">
          <div>
            <p class="option-name">${option.name}</p>
            <p class="option-note">${option.note}</p>
          </div>
          <button type="button" class="option-cta" data-option-index="${idx}">
            Buy ${usd(option.price)}
          </button>
        </div>
      `
    )
    .join("");

  modalEl.classList.add("is-open");
  modalEl.setAttribute("aria-hidden", "false");
}

function hideModal() {
  modalEl.classList.remove("is-open");
  modalEl.setAttribute("aria-hidden", "true");
  activePhoto = "";
}

function startPurchase(optionIndex) {
  const option = purchaseOptions[optionIndex];
  if (!option || !activePhoto) return;

  const title = photoLookup[activePhoto]?.title || activePhoto;
  const subject = `Purchase request: ${title} - ${option.name}`;
  const body = [
    `Hello, I want to buy:`,
    ``,
    `Photo: ${title}`,
    `Option: ${option.name}`,
    `Price: ${usd(option.price)}`,
    ``,
    `If this is the In-Person Hard-Drive Ceremony:`,
    `I understand travel is paid by me.`,
    ``,
    `Please send checkout link and next steps.`,
  ].join("\n");

  window.location.href = `mailto:${checkoutEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function onGalleryClick(event) {
  const buyBtn = event.target.closest("[data-buy-photo]");
  if (buyBtn) {
    showModal(buyBtn.dataset.buyPhoto);
    return;
  }

  const optionBtn = event.target.closest("[data-option-index]");
  if (optionBtn) {
    startPurchase(Number(optionBtn.dataset.optionIndex));
  }
}

function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
        }
      });
    },
    { threshold: 0.23 }
  );

  document.querySelectorAll(".photo-stage").forEach((stage) => observer.observe(stage));
}

function init() {
  buildGallery();
  revealOnScroll();

  galleryEl.addEventListener("click", onGalleryClick);
  optionListEl.addEventListener("click", onGalleryClick);
  modalEl.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-modal]")) hideModal();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hideModal();
  });
}

init();
