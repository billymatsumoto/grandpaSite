const siteUrl = "https://billymatsumoto.github.io/grandpaSite";
const checkoutEmail = "orders@grandpasite.art";
const photoBasePath = "./photos";

const photoCatalog = [
  { file: "ART_8484.JPG", title: "Afterlight Ridge", note: "A mountain silhouette carved into dusk in layered violet and ember tones.", series: "Landscape Study", intent: "landscape" },
  { file: "DSC01198.JPG", title: "White Horse, Dust Trail", note: "A rider crossing open sand with a clean wake of dust behind.", series: "Motion Portrait", intent: "editorial" },
  { file: "JRCostaRica2022-06.JPG", title: "Blue Room Sneaker", note: "A candid frame of a white high-top under cinematic blue and red light.", series: "Night Interior", intent: "interior" },
  { file: "DSC01175.JPG", title: "Names on Skin", note: "Back portrait covered in hand-painted names outside an urban facade.", series: "Street Portrait", intent: "street" },
  { file: "TNC02-21.JPG", title: "Mic Check", note: "Conversation moment captured at a live table with branded microphones.", series: "Event Documentary", intent: "street" },
  { file: "DSC01665.JPG", title: "Ceiling Compass", note: "Geometric ceiling ornament viewed straight up in warm historic light.", series: "Architectural Study", intent: "interior" },
  { file: "DSC04117.JPG", title: "Ferrari Heartline", note: "A tight engine bay portrait centered on gloss, carbon, and badge detail.", series: "Automotive Detail", intent: "automotive" },
  { file: "DSC03874.JPG", title: "Mint Pickup", note: "Low-angle portrait of a classic Dodge truck in soft neighborhood light.", series: "Automotive Portrait", intent: "automotive" },
  { file: "DSC02423.JPG", title: "Arc of Sparks", note: "Long-exposure steel wool trail exploding under a dark overpass.", series: "Light Experiment", intent: "editorial" },
  { file: "DSC03446.JPG", title: "Hidden Fall", note: "A narrow waterfall glowing against deep shadow and jungle foliage.", series: "Nature Study", intent: "landscape" },
  { file: "DSC01250.JPG", title: "Flag Bearer", note: "A young protester framed mid-step in a crowded city gathering.", series: "Street Documentary", intent: "street" },
  { file: "TNC02-04.JPG", title: "Rim Hang", note: "A suspended dunk moment in front of a packed gym and bright house lights.", series: "Sport Action", intent: "editorial" },
  { file: "DSC03889.JPG", title: "Driver Seat, Vintage", note: "Classic truck interior with steering wheel and mint door framing.", series: "Automotive Detail", intent: "automotive" },
  { file: "DSC04106.JPG", title: "Red Cockpit", note: "Convertible dashboard and wheel in bold monochrome red.", series: "Automotive Detail", intent: "automotive" },
  { file: "DSC00758.JPG", title: "Two Levels", note: "Workshop composition with a black coupe lifted above a red Porsche.", series: "Garage Study", intent: "automotive" },
  { file: "DSC03777-Edit copy.JPG", title: "Beam to Stars", note: "Night sky scene with a single ground beam cutting toward constellations.", series: "Night Landscape", intent: "landscape" },
  { file: "DSC00767.JPG", title: "Machine on Pedestal", note: "Engine assembly isolated on a stand like a museum object.", series: "Garage Study", intent: "automotive" },
  { file: "DSC03800.JPG", title: "Orange Canopy Cabin", note: "An old cabin sheltered under a vivid orange tree in open field.", series: "Autumn Landscape", intent: "landscape" },
  { file: "DSC01745.JPG", title: "Empty House", note: "Symmetrical theater interior with quiet stage and curved seating.", series: "Architectural Study", intent: "interior" },
  { file: "DSC01017-Edit.JPG", title: "Road to the Range", note: "A straight desert road converging into a mountain horizon.", series: "Landscape Study", intent: "landscape" },
];

const purchaseOptions = [
  { name: "Collector Print (Limited 150)", price: 850, note: "Signed and numbered. Limited edition capped at 150." },
  { name: "Wallet Print 4x6 (Open)", price: 45, note: "Unlimited open edition for gifting and entry collecting." },
  { name: "Print-on-Demand Signed", price: 240, note: "Artist coordinates print, numbers it, and ships in the US." },
  { name: "Digital Collector File", price: 180, note: "High-resolution digital delivery with personal licensing." },
  { name: "In-Person Hard-Drive Ceremony", price: 25000, note: "Photographer delivers files by hand. Travel paid by buyer." },
];

const galleryEl = document.getElementById("gallery");
const modalEl = document.getElementById("buyModal");
const modalPhotoNameEl = document.getElementById("modalPhotoName");
const optionListEl = document.getElementById("optionList");
const leadFormEl = document.getElementById("leadForm");
const leadStatusEl = document.getElementById("leadStatus");

let activePhoto = "";
const photoLookup = Object.fromEntries(photoCatalog.map((photo) => [photo.file, photo]));

function usd(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function absolutePhotoUrl(file) {
  return `${siteUrl}/photos/${encodeURIComponent(file)}`;
}

function trackEvent(eventName, payload = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...payload });
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }
}

function initAnalytics() {
  const measurementId = (window.GA_MEASUREMENT_ID || "").trim();
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
}

function injectStructuredData() {
  const itemList = photoCatalog.map((photo, index) => ({
    "@type": "Product",
    position: index + 1,
    name: photo.title,
    description: `${photo.note} ${photo.series}. Human-made fine art photography.`,
    image: absolutePhotoUrl(photo.file),
    category: `${photo.series} / ${photo.intent}`,
    brand: { "@type": "Brand", name: "Grandpa Site" },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: purchaseOptions[0].price,
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/`,
      seller: { "@type": "Organization", name: "Grandpa Site" },
    },
  }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Grandpa Site",
        url: `${siteUrl}/`,
        description: "Human-made fine art photography prints for designers, collectors, and gift buyers.",
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "Grandpa Site",
        inLanguage: "en-US",
        description: "Original human-made photography art with signed editions.",
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#catalog`,
        name: "Grandpa Site Fine Art Photography Catalog",
        itemListElement: itemList,
      },
    ],
  };

  const el = document.createElement("script");
  el.type = "application/ld+json";
  el.textContent = JSON.stringify(schema);
  document.head.appendChild(el);
}

function buildGallery() {
  const rows = photoCatalog
    .map((photo, index) => {
      const loading = index < 2 ? "eager" : "lazy";
      const alt = `${photo.title}. ${photo.note}`;

      return `
        <section class="photo-stage" data-photo-file="${photo.file}" data-photo-title="${photo.title}" data-photo-intent="${photo.intent}">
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

  trackEvent("open_purchase_modal", { photo: title });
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

  const photo = photoLookup[activePhoto];
  const title = photo?.title || activePhoto;
  const subject = `Purchase request: ${title} - ${option.name}`;
  const body = [
    "Hello, I want to buy:",
    "",
    `Photo: ${title}`,
    `Option: ${option.name}`,
    `Price: ${usd(option.price)}`,
    "Market: United States shipping focus",
    "This is human-made photography and I understand edition rules.",
    "",
    "Please send checkout link and next steps.",
  ].join("\n");

  trackEvent("purchase_intent", {
    photo: title,
    option: option.name,
    value: option.price,
    currency: "USD",
  });

  window.location.href = `mailto:${checkoutEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function setupLeadForm() {
  if (!leadFormEl) return;

  leadFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(leadFormEl);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const interest = String(formData.get("interest") || "all-categories").trim();

    const subject = `Collector list signup - ${interest}`;
    const body = [
      "Please add this lead to the collector list.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Interest: ${interest}`,
      "",
      "Source: grandpasite homepage",
    ].join("\n");

    trackEvent("lead_capture_intent", { interest });
    if (leadStatusEl) {
      leadStatusEl.textContent = "Opening your email app to complete signup...";
    }

    window.location.href = `mailto:${checkoutEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    leadFormEl.reset();
  });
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
  initAnalytics();
  injectStructuredData();
  buildGallery();
  revealOnScroll();
  setupLeadForm();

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
