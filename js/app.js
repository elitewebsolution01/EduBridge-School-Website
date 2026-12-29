/* =========================================================
   EDUBRIDGE SCHOOL - MAIN JAVASCRIPT
   This file controls the shared navigation, demo forms,
   demo portal login and small interface interactions.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  setupMobileNavigation();
  setupDemoForms();
  setupDemoLogin();
  setupDemoLinks();
  setupScrollAnimations();
});

/* 1. Shared website navigation */
function renderHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navigation = [
    ["Home", "index.html"],
    ["About", "about.html"],
    ["Academics", "academics.html"],
    ["Teachers", "teachers.html"],
    ["Admissions", "admissions.html"],
    ["News", "news.html"],
    ["Contact", "contact.html"]
  ];

  const links = navigation.map(([label, url]) => {
    const activeClass = currentPage === url ? "active" : "";
    return `<a class="${activeClass}" href="${url}">${label}</a>`;
  }).join("");

  header.innerHTML = `
    <header class="site-header">
      <nav class="navbar">
        <a class="brand" href="index.html">
          <span class="brand-mark">E</span>
          <span>EduBridge School</span>
        </a>
        <button class="nav-toggle" id="nav-toggle" aria-label="Open navigation" aria-expanded="false">☰</button>
        <div class="nav-links" id="nav-links">
          ${links}
          <a class="btn btn-primary" href="login.html">Portal login</a>
        </div>
      </nav>
    </header>`;
}

/* 2. Shared footer */
function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  footer.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div>
          <a class="brand" href="index.html"><span class="brand-mark">E</span><span>EduBridge School</span></a>
          <p>Learn with purpose. Grow with confidence.</p>
          <p>© ${new Date().getFullYear()} EduBridge School. Demo project.</p>
        </div>
        <div class="footer-links">
          <a href="admissions.html">Admissions</a>
          <a href="gallery.html">Gallery</a>
          <a href="contact.html">Contact</a>
          <a href="student-dashboard.html">Student portal</a>
          <a href="teacher-dashboard.html">Teacher portal</a>
          <a href="admin-dashboard.html">Admin portal</a>
        </div>
      </div>
    </footer>`;
}

/* 3. Mobile menu open/close */
function setupMobileNavigation() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.textContent = isOpen ? "✕" : "☰";
  });
}

/* 4. Demo form handling */
function setupDemoForms() {
  const forms = [
    { id: "contact-form", message: "Thank you. Your demo message has been recorded in this browser." },
    { id: "admission-form", message: "Your demo admission enquiry has been saved in this browser." }
  ];

  forms.forEach(({ id, message }) => {
    const form = document.getElementById(id);
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = Object.fromEntries(new FormData(form).entries());
      const storageKey = id === "contact-form" ? "edubridgeMessages" : "edubridgeApplications";
      const savedItems = JSON.parse(localStorage.getItem(storageKey) || "[]");

      savedItems.push({
        ...formData,
        submittedAt: new Date().toISOString()
      });

      localStorage.setItem(storageKey, JSON.stringify(savedItems));
      form.reset();
      const feedback = form.querySelector(".form-feedback");
      if (feedback) feedback.textContent = message;
    });
  });
}

/* 5. Demo portal login - not real authentication */
function setupDemoLogin() {
  const form = document.getElementById("login-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const role = formData.get("role");
    const destination = {
      student: "student-dashboard.html",
      teacher: "teacher-dashboard.html",
      admin: "admin-dashboard.html"
    };

    // This is only a role-based preview. A real website needs
    // secure server-side authentication and access permissions.
    window.location.href = destination[role] || "student-dashboard.html";
  });
}

/* 6. Demo buttons inside dashboards */
function setupDemoLinks() {
  document.querySelectorAll("[data-demo-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("This is a sample dashboard link. Connect this module to your school database to make it functional.");
    });
  });
}

/* 7. Reveal elements gently as they enter the screen */
function setupScrollAnimations() {
  const elements = document.querySelectorAll(
    ".feature-card, .stat-card, .panel, .person-card, .gallery-grid img, .split-image"
  );

  elements.forEach((element) => element.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach((element) => observer.observe(element));
}
