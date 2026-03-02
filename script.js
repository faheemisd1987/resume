/* =========================================================
   FINAL PORTFOLIO — script.js
   Includes:
   - SPA panels (header + sidebar + footer)
   - Mobile sidebar drawer with backdrop
   - Theme toggle persisted
   - Copy actions + toast
   - Profile photo upload preview
   - Resume PDF export (multi-page) + print
   - vCard download
   - Portfolio: filter/search/sort/featured toggle + modal
   - Modal: focus trap + ESC + carousel screenshots
   - Contact: validation + Formspree-ready send (if endpoint set) + mailto fallback
   ========================================================= */

const data = {
  name: "Muhammad Faheem",
  title: "Database Developer",
  currentRole: "Database Developer, specializing in Oracle APEX and PL/SQL.",
  additional: "MERN Stack development",
  degree: "MCS — VCOMSATS, Islamabad (2018)",
  email: "faheem.isd1987@gmail.com",
  phone: "+92-313-6760737",
  address: "House No. Cat-IV-80, Chashma, District Mianwali",
  linkedin: "https://www.linkedin.com/in/faheem69pk/",
};

/*
  Optional local assets structure (deploy-ready):
  - assets/
    - projects/
      - sms-1.jpg, sms-2.jpg...
      - apex-1.jpg...
  This code also works with remote placeholder images if assets are missing.
*/
const projects = [
  {
    id: "p1",
    title: "School Management System",
    category: ["mern"],
    featured: true,
    year: 2025,
    tags: ["MERN", "Role-based Access", "REST API"],
    summary:
      "A robust MERN stack system for students, attendance, fees, exams, and reporting dashboards.",
    details: `
      <ul>
        <li><strong>Modules:</strong> Students, Classes, Attendance, Fees, Exams, Reports</li>
        <li><strong>Security:</strong> Role-based access (Admin/Teacher/Student), secure endpoints</li>
        <li><strong>Database:</strong> MongoDB schema design for scalable entities</li>
        <li><strong>UI:</strong> Responsive dashboards with reusable components</li>
      </ul>
      <p><strong>Contribution:</strong> Designed API structure, built UI, implemented validations, optimized queries.</p>
    `,
    shots: [
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1400&q=80",
    ],
    demo: "#",
    repo: "#",
  },
  {
    id: "p2",
    title: "Oracle APEX Business Workflow Suite (Template)",
    category: ["apex", "database"],
    featured: true,
    year: 2024,
    tags: ["Oracle APEX", "PL/SQL", "Workflows"],
    summary:
      "A production-style APEX suite (template) for approvals, reporting, and operational dashboards.",
    details: `
      <ul>
        <li><strong>Features:</strong> Approval flows, role-based pages, dashboards, exports</li>
        <li><strong>PL/SQL:</strong> Packages for validations, business rules, and automation</li>
        <li><strong>Performance:</strong> Query tuning, indexing strategy, report optimization</li>
      </ul>
      <p><strong>Replace:</strong> Add your real APEX module list and screenshots later.</p>
    `,
    shots: [
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
    ],
    demo: "#",
    repo: "#",
  },
  {
    id: "p3",
    title: "Database Optimization & Reporting Pack (Template)",
    category: ["database"],
    featured: false,
    year: 2023,
    tags: ["SQL", "Indexing", "Optimization"],
    summary:
      "A template project for SQL performance tuning, indexing, and reporting improvements.",
    details: `
      <ul>
        <li><strong>Scope:</strong> Query plan analysis, indexing, constraints, data integrity</li>
        <li><strong>Deliverables:</strong> Reports, dashboards, optimized stored logic</li>
        <li><strong>Impact:</strong> Reduced response time and improved maintainability</li>
      </ul>
    `,
    shots: [
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1400&q=80",
    ],
    demo: "#",
    repo: "#",
  },
  {
    id: "p4",
    title: "Reusable React Admin UI Kit (Template)",
    category: ["mern"],
    featured: false,
    year: 2022,
    tags: ["React", "UI Components", "Responsive"],
    summary:
      "A clean admin UI component kit template for dashboards and management screens.",
    details: `
      <ul>
        <li><strong>Components:</strong> Tables, filters, modals, forms, layouts</li>
        <li><strong>UX:</strong> Accessibility-first focus handling and keyboard navigation</li>
        <li><strong>Responsive:</strong> Mobile-friendly layout patterns</li>
      </ul>
    `,
    shots: [
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80",
    ],
    demo: "#",
    repo: "#",
  },
];

/* Helpers */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

function showToast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("is-show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove("is-show"), 2200);
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied: ${text}`);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast("Copied to clipboard");
  }
}

/* Dynamic text */
function setDynamicText() {
  const bio =
    `A seasoned ${data.title} with expertise in Oracle APEX, PL/SQL, and MERN Stack, holding an MCS degree, ` +
    `focused on building secure, scalable systems and clean user experiences.`;

  const about =
    `I am ${data.name}, a ${data.title}. I specialize in Oracle APEX and PL/SQL for building business-ready workflows, ` +
    `reporting, and automation. I also develop full-stack web applications using the MERN stack. ` +
    `My approach emphasizes performance, security, and maintainability.`;

  const resumeSummary =
    `${data.title} specializing in Oracle APEX and PL/SQL, with additional MERN stack expertise. ` +
    `Skilled in database design, performance tuning, secure workflows, and delivering responsive applications.`;

  $("#dynamicBio") && ($("#dynamicBio").textContent = bio);
  $("#aboutText") && ($("#aboutText").textContent = about);
  $("#resumeSummary") && ($("#resumeSummary").textContent = resumeSummary);
}

/* Panels */
function openPanel(panelKey) {
  $$(".panel").forEach((p) =>
    p.classList.toggle("is-active", p.dataset.panel === panelKey),
  );
  $$(".sideMenu__item").forEach((b) =>
    b.classList.toggle("is-active", b.dataset.openPanel === panelKey),
  );
  $$(".navlink").forEach((b) =>
    b.classList.toggle("is-active", b.dataset.openPanel === panelKey),
  );

  if (panelKey === "skills") animateBars();

  closeSidebar();

  $("#main")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function initPanelButtons() {
  $$("[data-open-panel]").forEach((btn) => {
    btn.addEventListener("click", () => openPanel(btn.dataset.openPanel));
  });
}

/* Theme */
function initTheme() {
  const btn = $("#themeToggle");
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") {
    document.documentElement.setAttribute("data-theme", saved);
  }
  btn?.addEventListener("click", () => {
    const current =
      document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    showToast(`Theme: ${next}`);
  });
}

/* Copy */
function initCopyButtons() {
  $$("[data-copy]").forEach((b) => {
    b.addEventListener("click", () =>
      copyToClipboard(b.getAttribute("data-copy") || ""),
    );
  });

  $("#copyAllContact")?.addEventListener("click", () => {
    const all = [
      `Name: ${data.name}`,
      `Title: ${data.title}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Address: ${data.address}`,
      `LinkedIn: ${data.linkedin}`,
    ].join("\n");
    copyToClipboard(all);
  });
}

/* Photo upload */
function initPhotoUpload() {
  const input = $("#photoInput");
  const img = $("#profileImage");
  const btn = $("#changePhotoBtn");

  btn?.addEventListener("click", () => input?.click());

  input?.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please select a valid image file.");
      return;
    }
    const url = URL.createObjectURL(file);
    img.src = url;
    showToast("Profile photo updated (local preview).");
  });
}

/* Bars */
function animateBars() {
  $$(".bar__fill").forEach((fill) => {
    fill.style.width = "0%";
    const val = Number(fill.getAttribute("data-fill")) || 0;
    requestAnimationFrame(() => {
      fill.style.width = `${Math.max(0, Math.min(100, val))}%`;
    });
  });
}

/* Portfolio: filter/search/sort/featured */
let activeFilter = "all";
function getSortValue() {
  return $("#sortProjects")?.value || "newest";
}
function isFeaturedOnly() {
  return !!$("#featuredOnly")?.checked;
}

function renderProjects() {
  const grid = $("#projectGrid");
  if (!grid) return;

  const q = ($("#projectSearch")?.value || "").trim().toLowerCase();
  const sort = getSortValue();
  const featuredOnly = isFeaturedOnly();

  let list = projects.slice();

  // Filter
  list = list.filter((p) => {
    const matchesFilter =
      activeFilter === "all" ? true : p.category.includes(activeFilter);
    const matchesFeatured = featuredOnly ? !!p.featured : true;
    const hay = (
      p.title +
      " " +
      p.summary +
      " " +
      p.tags.join(" ")
    ).toLowerCase();
    const matchesSearch = q ? hay.includes(q) : true;
    return matchesFilter && matchesFeatured && matchesSearch;
  });

  // Sort
  if (sort === "newest") list.sort((a, b) => (b.year || 0) - (a.year || 0));
  if (sort === "oldest") list.sort((a, b) => (a.year || 0) - (b.year || 0));
  if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));

  grid.innerHTML = list
    .map(
      (p) => `
    <article class="projectCard" role="button" tabindex="0" data-project="${p.id}" aria-label="Open project ${p.title}">
      <h4 class="projectTitle">${p.title}</h4>
      <p class="projectDesc">${p.summary}</p>
      <div class="projectMeta">
        ${p.featured ? `<span class="badge">Featured</span>` : ``}
        <span class="badge">${p.year || ""}</span>
        ${p.tags
          .slice(0, 3)
          .map((t) => `<span class="badge">${t}</span>`)
          .join("")}
      </div>
    </article>
  `,
    )
    .join("");

  $$("[data-project]", grid).forEach((card) => {
    card.addEventListener("click", () => openProject(card.dataset.project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProject(card.dataset.project);
      }
    });
  });
}

function initPortfolioTools() {
  $$(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      $$(".filter").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderProjects();
    });
  });
  $("#projectSearch")?.addEventListener("input", renderProjects);
  $("#sortProjects")?.addEventListener("change", renderProjects);
  $("#featuredOnly")?.addEventListener("change", renderProjects);
}

/* Modal + Focus Trap + Carousel */
let lastFocus = null;
let focusTrapHandler = null;
let activeShots = [];
let shotIndex = 0;

function setCarousel(shots) {
  activeShots =
    shots && shots.length
      ? shots
      : [
          "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=80",
        ];
  shotIndex = 0;
  updateCarousel();
}

function updateCarousel() {
  const img = $("#carouselImage");
  const dots = $("#carouselDots");
  if (!img || !dots) return;

  img.src = activeShots[shotIndex];
  img.alt = `Project screenshot ${shotIndex + 1} of ${activeShots.length}`;

  dots.innerHTML = activeShots
    .map(
      (_, i) => `
    <button class="dotbtn ${i === shotIndex ? "is-active" : ""}" type="button" aria-label="Go to screenshot ${i + 1}" data-dot="${i}"></button>
  `,
    )
    .join("");

  $$(".dotbtn", dots).forEach((b) => {
    b.addEventListener("click", () => {
      shotIndex = Number(b.dataset.dot) || 0;
      updateCarousel();
    });
  });
}

function nextShot() {
  if (!activeShots.length) return;
  shotIndex = (shotIndex + 1) % activeShots.length;
  updateCarousel();
}
function prevShot() {
  if (!activeShots.length) return;
  shotIndex = (shotIndex - 1 + activeShots.length) % activeShots.length;
  updateCarousel();
}

function openProject(projectId) {
  const p = projects.find((x) => x.id === projectId);
  if (!p) return;

  const modal = $("#projectModal");
  const title = $("#modalTitle");
  const body = $("#modalBody");
  const demo = $("#modalDemo");
  const repo = $("#modalRepo");

  title.textContent = p.title;
  body.innerHTML = `
    <p><strong>${p.year || ""}</strong> • ${p.featured ? "<strong>Featured</strong> • " : ""}${p.tags.join(" • ")}</p>
    <p>${p.summary}</p>
    <div class="divider"></div>
    ${p.details}
  `;

  demo.href = p.demo || "#";
  repo.href = p.repo || "#";

  setCarousel(p.shots);

  lastFocus = document.activeElement;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  const content = $(".modal__content", modal);
  content?.focus();

  trapFocus(modal);
}

function closeModal() {
  const modal = $("#projectModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  releaseFocusTrap();
  if (lastFocus) lastFocus.focus();
}

function trapFocus(modal) {
  const focusables = $$(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
    modal,
  ).filter((el) => el.offsetParent !== null);

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  focusTrapHandler = (e) => {
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    if (e.key !== "Tab") return;

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  document.addEventListener("keydown", focusTrapHandler);
}

function releaseFocusTrap() {
  if (focusTrapHandler)
    document.removeEventListener("keydown", focusTrapHandler);
  focusTrapHandler = null;
}

function initModal() {
  $$('#projectModal [data-close="modal"]').forEach((el) =>
    el.addEventListener("click", closeModal),
  );
  $("#nextShot")?.addEventListener("click", nextShot);
  $("#prevShot")?.addEventListener("click", prevShot);

  // keyboard arrows for carousel
  document.addEventListener("keydown", (e) => {
    const modalOpen = $("#projectModal")?.classList.contains("is-open");
    if (!modalOpen) return;
    if (e.key === "ArrowRight") nextShot();
    if (e.key === "ArrowLeft") prevShot();
  });
}

/* Contact form validation + Formspree send if action set */
function initContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  const setError = (field, msg) => {
    const el = $(`[data-error-for="${field}"]`);
    if (el) el.textContent = msg || "";
  };

  const validate = () => {
    let ok = true;
    const name = ($("#name")?.value || "").trim();
    const email = ($("#email")?.value || "").trim();
    const message = ($("#message")?.value || "").trim();

    setError("name", "");
    setError("email", "");
    setError("message", "");

    if (name.length < 2) {
      setError("name", "Please enter your name.");
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email", "Please enter a valid email.");
      ok = false;
    }
    if (message.length < 10) {
      setError("message", "Please write at least 10 characters.");
      ok = false;
    }

    // Honeypot
    const gotcha = form.querySelector('input[name="_gotcha"]')?.value || "";
    if (gotcha.trim().length) ok = false;

    return ok;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast("Please fix form errors.");
      return;
    }

    const action = form.getAttribute("action") || "";
    const canSendOnline = action.startsWith("https://formspree.io/");

    if (!canSendOnline) {
      showToast("No Formspree endpoint set. Use 'Open Email App'.");
      return;
    }

    // send to Formspree
    const fd = new FormData(form);
    const btn = $("#sendBtn");
    if (btn) btn.disabled = true;

    try {
      const res = await fetch(action, {
        method: "POST",
        body: fd,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        form.reset();
        showToast("Message sent successfully.");
      } else {
        showToast("Could not send. Try again or use email app.");
      }
    } catch {
      showToast("Network error. Use email app.");
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  $("#mailToBtn")?.addEventListener("click", () => {
    const name = ($("#name")?.value || "").trim();
    const email = ($("#email")?.value || "").trim();
    const message = ($("#message")?.value || "").trim();

    const subject = encodeURIComponent(
      `Portfolio Contact — ${name || "Visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n---\nSent from Muhammad Faheem portfolio website.`,
    );
    window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
  });
}

/* Print resume */
function initPrint() {
  const print = () => {
    openPanel("resume");
    setTimeout(() => window.print(), 250);
  };
  $("#printResume")?.addEventListener("click", print);
  $("#printResume2")?.addEventListener("click", print);
}

/* Resume PDF export (multi-page) */
async function exportResumePDF() {
  openPanel("resume");
  const area = $("#resumeExportArea");
  if (!area) return;

  showToast("Preparing PDF...");
  await new Promise((r) => setTimeout(r, 250));

  const canvas = await html2canvas(area, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff", // stable PDF background
  });

  const imgData = canvas.toDataURL("image/png");
  const { jsPDF } = window.jspdf;

  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    pdf.addPage();
    position = -(imgHeight - heightLeft);
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save("Muhammad_Faheem_Resume.pdf");
  showToast("Resume PDF downloaded.");
}

function initPdfButtons() {
  $("#downloadResumePdf")?.addEventListener("click", exportResumePDF);
  $("#downloadResumePdf2")?.addEventListener("click", exportResumePDF);
}

/* vCard */
function initVCard() {
  $("#downloadVCard")?.addEventListener("click", () => {
    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${data.name}`,
      `TITLE:${data.title}`,
      `TEL;TYPE=CELL:${data.phone}`,
      `EMAIL;TYPE=INTERNET:${data.email}`,
      `ADR;TYPE=HOME:;;${data.address};;;;`,
      `URL:${data.linkedin}`,
      "END:VCARD",
    ].join("\n");

    const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Muhammad_Faheem.vcf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    showToast("vCard downloaded.");
  });
}

/* Sidebar drawer + backdrop */
function openSidebar() {
  $("#sidebar")?.classList.add("is-open");
  $("#sidebarBackdrop")?.classList.add("is-show");
  $("#sidebarBackdrop")?.setAttribute("aria-hidden", "false");
}
function closeSidebar() {
  $("#sidebar")?.classList.remove("is-open");
  $("#sidebarBackdrop")?.classList.remove("is-show");
  $("#sidebarBackdrop")?.setAttribute("aria-hidden", "true");
}
function initSidebarDrawer() {
  $("#openSidebar")?.addEventListener("click", openSidebar);
  $("#closeSidebar")?.addEventListener("click", closeSidebar);
  $("#sidebarBackdrop")?.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebar();
  });
}

/* Year */
function setYear() {
  const y = String(new Date().getFullYear());
  $("#year") && ($("#year").textContent = y);
  $("#year2") && ($("#year2").textContent = y);
}

/* Init */
document.addEventListener("DOMContentLoaded", () => {
  setDynamicText();
  setYear();

  initPanelButtons();
  initTheme();
  initCopyButtons();
  initPhotoUpload();

  initPortfolioTools();
  renderProjects();

  initModal();
  initContactForm();

  initPrint();
  initPdfButtons();
  initVCard();
  initSidebarDrawer();

  openPanel("about");
});
