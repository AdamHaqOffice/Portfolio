type ProjectDetail = {
  kicker: string;
  title: string;
  summary: string;
  built: string;
  challenge: string;
  learned: string;
  tech: string[];
  links?: { label: string; href: string }[];
};

type GalleryItem = { src: string; alt: string; caption: string };

const projectDetails: Record<string, ProjectDetail> = {
  monsuite: {
    kicker: "React and Vite · Sales tools",
    title: "MonSuite",
    summary: "I built MonSuite so the sales team would not have to hunt through manuals, spreadsheets, and separate support links to answer a customer question.",
    built: "The site includes a searchable product catalog, a scrubber selector, a visual setup builder, firmware downloads, product news, and a support assistant. The selector asks for job details and recommends equipment. The setup builder lets users place monitors and sensors, connect them, and check power use.",
    challenge: "The product rules came from several places and were not always written for software. I had to turn them into clear questions and results that a salesperson could use during a customer call. The setup builder also needed connection and power rules without becoming hard to use.",
    learned: "I used AI coding tools for parts of the build, but the useful work was still defining the product, checking the rules, testing the screens, and fixing the details. The project gave me more experience with React components, responsive layouts, product data, and tools built for nontechnical users.",
    tech: ["React", "Vite", "JavaScript", "HTML and CSS", "Responsive UI", "Product rules", "Netlify"],
    links: [{ label: "GitHub repository", href: "https://github.com/AdamHaqOffice/MonSuite" }]
  },
  "abatement-link": {
    kicker: "Web application · Device monitoring",
    title: "Abatement Link",
    summary: "Abatement Link gives customers a web app for checking connected pressure monitors, reviewing alarms, and seeing what happened at a job site.",
    built: "The system receives readings, matches them to the correct device and job, checks alarm limits, stores history, and shows the results in a dashboard. Users can view live status, alarm settings, alarm history, response logs, and exported records.",
    challenge: "The main challenge was the amount of incoming device data. I had to learn how to store it, process alarms, and keep the dashboard responsive. SMS costs were another concern, so notification choices had to be useful without wasting money.",
    learned: "I learned that a monitoring app is not just a dashboard. The data has to arrive reliably, alarms need a clear history, repeated events have to be handled carefully, and customers need to trust that the information is current.",
    tech: ["JavaScript", "REST APIs", "JSON", "Cloud ingestion", "Event logic", "SMS and email notifications", "Netlify"],
    links: [
      { label: "Live demo", href: "https://abatement-link.netlify.app" },
      { label: "GitHub repository", href: "https://github.com/AdamHaqOffice/Abatement-Link" }
    ]
  },
  agim1: {
    kicker: "C++ · Arduino · Production firmware",
    title: "AGIM1",
    summary: "AGIM1 is an Arduino based environmental monitor used in hospitals and construction areas to display pressure, temperature, humidity, and air changes per hour.",
    built: "I maintained and extended the C++ firmware. The device includes a touch screen, alarms, pressure and environmental sensors, BACnet communication, HEPA filter information, fan speed control, data logging, USB export, passwords, calibration, and saved settings.",
    challenge: "The hardware had limited memory and several older custom libraries. I had to understand legacy code, replace hardware parts, edit libraries, and add recovery code without breaking features that were already in production.",
    learned: "This project taught me to watch memory closely, test changes on real hardware, document releases, and plan for failures. It also showed me how a small hardware change can affect firmware, testing, manufacturing, and customer support.",
    tech: ["C++", "Arduino", "Custom PCB", "BACnet", "I²C", "EEPROM", "Touchscreen UI", "Sensor integration", "USB logging"],
  },
  agim2: {
    kicker: "Python / Django · Raspberry Pi",
    title: "AGIM2",
    summary: "AGIM2 is a Raspberry Pi based monitor with a larger screen, support for two rooms, more sensors, Wi Fi, reporting, and a local web application.",
    built: "I worked on the Python sensor services, serial and I²C communication, Django backend, SQLite storage, page updates, DataTables, setup screens, and CSV and XLS reports.",
    challenge: "Hardware communication and the web interface had to share the same small computer without getting in each other’s way. Sensor timing, serial devices, saved settings, page updates, and field installation all had to work together.",
    learned: "I got better at separating hardware code from application code, handling device errors, working on embedded Linux, and keeping a product maintainable when it includes both sensors and a web interface.",
    tech: ["Python 3.7", "Django 2.2", "SQLite", "HTML, CSS, and JavaScript", "jQuery", "Bootstrap", "Linux", "GPIO, I²C, and Serial", "BACnet"],
  },
  "rpm-ppm4": {
    kicker: "Project management · Product integration",
    title: "RPM / PPM4",
    summary: "I managed parts of the RPM and PPM4 product work, including requirements, screen behaviour, testing, documentation, and the connection between the monitors and the web app.",
    built: "I did not write the main device firmware. I defined what the products needed to do, described user workflows, worked with the developers, reviewed screens, supported testing, connected device behaviour to the web app, and wrote customer and internal documentation.",
    challenge: "Hospitals, construction teams, sales staff, and support staff all needed different things from the same products. The hard part was keeping the hardware, device screens, cloud service, and documentation consistent while several people worked on them.",
    learned: "I learned how to write clearer requirements, review work against real use cases, coordinate technical decisions, and decide whether a problem needed code, a process change, or better documentation.",
    tech: ["Requirements", "Project management", "UI and UX direction", "JSON and HTTP", "Device and web integration", "QA", "Technical documentation"],
  }
};

const galleries: Record<string, GalleryItem[]> = {
  monsuite: [
    { src: "assets/monsuite-selector.webp", alt: "MonSuite scrubber selector", caption: "Scrubber Selector with project inputs and recommended units." },
    { src: "assets/monsuite-setup.webp", alt: "MonSuite visual setup builder", caption: "Setup Builder with device placement, Ethernet connections, and power checks." },
    { src: "assets/monsuite-products.webp", alt: "MonSuite searchable product catalog", caption: "Searchable technical details for monitors, sensors, and accessories." },
    { src: "assets/monsuite-abatebot.webp", alt: "MonSuite product support assistant", caption: "AbateBot gives product answers with source and support links." },
    { src: "assets/monsuite-selector-2.webp", alt: "MonSuite recommendation view", caption: "Recommendation view with volume, airflow, installed estimate, and project guidance." }
  ],
  "abatement-link": [
    { src: "assets/abatement-link.webp", alt: "Abatement Link monitoring dashboard", caption: "Response log and alarm data for a connected pressure monitor." }
  ],
  agim: [
    { src: "assets/agim1.webp", alt: "AGIM1 embedded pressure monitor", caption: "AGIM1 Arduino based environmental pressure monitor." },
    { src: "assets/agim2.webp", alt: "AGIM2 Raspberry Pi pressure monitor", caption: "AGIM2 Raspberry Pi monitoring platform for two rooms." }
  ],
  "rpm-ppm4": [
    { src: "assets/monsuite-products.webp", alt: "Product catalog showing PPM4 and RPM monitors", caption: "PPM4 and RPM product information inside MonSuite." },
    { src: "assets/abatement-link.webp", alt: "Cloud response log for a PPM4 pressure monitor", caption: "Cloud monitoring workflow connected to field pressure devices." }
  ]
};

const root = document.documentElement;
const themeButton = document.querySelector<HTMLButtonElement>(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;

function updateThemeButton(): void {
  if (!themeButton) return;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  themeButton.setAttribute("aria-label", `Switch to ${next} theme`);
}
updateThemeButton();

themeButton?.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("portfolio-theme", root.dataset.theme);
  updateThemeButton();
});

const navToggle = document.querySelector<HTMLButtonElement>(".nav-toggle");
const navLinks = document.querySelector<HTMLElement>(".nav-links");
navToggle?.addEventListener("click", () => {
  const open = navLinks?.classList.toggle("open") ?? false;
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle?.setAttribute("aria-expanded", "false");
}));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
const navAnchors = [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });
sections.forEach((section) => sectionObserver.observe(section));

const filters = document.querySelectorAll<HTMLButtonElement>(".filter-button");
const cards = document.querySelectorAll<HTMLElement>(".project-card");
filters.forEach((button) => button.addEventListener("click", () => {
  filters.forEach((filter) => filter.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.filter ?? "all";
  cards.forEach((card) => {
    const categories = card.dataset.category?.split(" ") ?? [];
    card.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
  });
}));

const projectDialog = document.querySelector<HTMLDialogElement>("#project-dialog");
const dialogTitle = document.querySelector<HTMLElement>("#project-dialog-title");
const dialogKicker = document.querySelector<HTMLElement>("#project-dialog-kicker");
const dialogSummary = document.querySelector<HTMLElement>("#project-dialog-summary");
const dialogBuilt = document.querySelector<HTMLElement>("#project-dialog-built");
const dialogChallenge = document.querySelector<HTMLElement>("#project-dialog-challenge");
const dialogLearned = document.querySelector<HTMLElement>("#project-dialog-learned");
const dialogTech = document.querySelector<HTMLElement>("#project-dialog-tech");
const dialogLinks = document.querySelector<HTMLElement>("#project-dialog-links");

document.querySelectorAll<HTMLButtonElement>("[data-project]").forEach((button) => button.addEventListener("click", () => {
  const key = button.dataset.project ?? "";
  const detail = projectDetails[key];
  if (!detail || !projectDialog || !dialogTitle || !dialogKicker || !dialogSummary || !dialogBuilt || !dialogChallenge || !dialogLearned || !dialogTech || !dialogLinks) return;
  dialogTitle.textContent = detail.title;
  dialogKicker.textContent = detail.kicker;
  dialogSummary.textContent = detail.summary;
  dialogBuilt.textContent = detail.built;
  dialogChallenge.textContent = detail.challenge;
  dialogLearned.textContent = detail.learned;
  dialogTech.replaceChildren(...detail.tech.map((tech) => {
    const span = document.createElement("span");
    span.textContent = tech;
    return span;
  }));
  dialogLinks.replaceChildren(...(detail.links ?? []).map((item) => {
    const anchor = document.createElement("a");
    anchor.className = "button button-secondary";
    anchor.href = item.href;
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
    anchor.textContent = `${item.label} ↗`;
    return anchor;
  }));
  projectDialog.showModal();
}));

projectDialog?.querySelector<HTMLButtonElement>(".dialog-close")?.addEventListener("click", () => projectDialog.close());
projectDialog?.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

const galleryDialog = document.querySelector<HTMLDialogElement>("#gallery-dialog");
const galleryImage = document.querySelector<HTMLImageElement>("#gallery-image");
const galleryCaption = document.querySelector<HTMLElement>("#gallery-caption");
const galleryCount = document.querySelector<HTMLElement>("#gallery-count");
let activeGallery: GalleryItem[] = [];
let galleryIndex = 0;

function renderGallery(): void {
  const item = activeGallery[galleryIndex];
  if (!item || !galleryImage || !galleryCaption || !galleryCount) return;
  galleryImage.src = item.src;
  galleryImage.alt = item.alt;
  galleryCaption.textContent = item.caption;
  galleryCount.textContent = `${galleryIndex + 1} / ${activeGallery.length}`;
}

function moveGallery(direction: number): void {
  if (!activeGallery.length) return;
  galleryIndex = (galleryIndex + direction + activeGallery.length) % activeGallery.length;
  renderGallery();
}

document.querySelectorAll<HTMLElement>("[data-gallery]").forEach((button) => button.addEventListener("click", () => {
  activeGallery = galleries[button.dataset.gallery ?? ""] ?? [];
  if (!activeGallery.length || !galleryDialog) return;
  galleryIndex = 0;
  renderGallery();
  galleryDialog.showModal();
}));

galleryDialog?.querySelector<HTMLButtonElement>(".dialog-close")?.addEventListener("click", () => galleryDialog.close());
galleryDialog?.querySelector<HTMLButtonElement>(".gallery-prev")?.addEventListener("click", () => moveGallery(-1));
galleryDialog?.querySelector<HTMLButtonElement>(".gallery-next")?.addEventListener("click", () => moveGallery(1));
galleryDialog?.addEventListener("click", (event) => {
  if (event.target === galleryDialog) galleryDialog.close();
});
document.addEventListener("keydown", (event) => {
  if (!galleryDialog?.open) return;
  if (event.key === "ArrowLeft") moveGallery(-1);
  if (event.key === "ArrowRight") moveGallery(1);
});

document.querySelector<HTMLElement>("#year")!.textContent = String(new Date().getFullYear());
